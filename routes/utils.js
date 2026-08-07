import PDFDocument from 'pdfkit';
import nodemailer from 'nodemailer';
import twilio from 'twilio';
import express from 'express';
import multer from 'multer';
import fs from 'fs';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

// Configure Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD
  }
});

// Configure Twilio for WhatsApp
const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// Generate PDF Report
router.post('/generate-pdf', (req, res) => {
  const { data, type, language } = req.body;
  const doc = new PDFDocument();
  
  res.setHeader('Content-Type', 'application/pdf');
  doc.pipe(res);
  
  // Add content based on type and language
  if (type === 'customer') {
    generateCustomerPDF(doc, data, language);
  } else if (type === 'supplier') {
    generateSupplierPDF(doc, data, language);
  }
  
  doc.end();
});

function generateCustomerPDF(doc, data, language) {
  const { customer, transactions, payments } = data;
  
  // Header
  doc.fontSize(20).text('كشف حساب العميل', { align: 'center' });
  doc.fontSize(12).text(`Customer Statement`, { align: 'center' });
  doc.fontSize(12).text(`Relevé de compte du client`, { align: 'center' });
  
  // Customer Info
  doc.moveDown();
  doc.fontSize(12).text(`الاسم: ${customer.name}`, { align: 'right' });
  doc.text(`الهاتف: ${customer.phone}`, { align: 'right' });
  doc.text(`البريد: ${customer.email}`, { align: 'right' });
  doc.text(`المدينة: ${customer.city}`, { align: 'right' });
  
  // Summary
  doc.moveDown();
  doc.fontSize(14).text('الملخص', { underline: true });
  doc.fontSize(11);
  doc.text(`الرصيد الحالي: ${customer.balance.toFixed(2)} دج`);
  doc.text(`إجمالي المشتريات: ${customer.total_purchases.toFixed(2)} دج`);
  doc.text(`إجمالي المدفوعات: ${customer.total_payments.toFixed(2)} دج`);
  
  // Transactions Table
  doc.moveDown();
  doc.fontSize(14).text('العمليات الشرائية', { underline: true });
  doc.fontSize(10);
  
  const transactionTableTop = doc.y + 20;
  const col1X = 50;
  const col2X = 150;
  const col3X = 250;
  const col4X = 350;
  
  doc.text('التاريخ', col1X, transactionTableTop);
  doc.text('الكمية', col2X, transactionTableTop);
  doc.text('السعر', col3X, transactionTableTop);
  doc.text('الإجمالي', col4X, transactionTableTop);
  
  let yPosition = transactionTableTop + 20;
  transactions.forEach(t => {
    doc.text(new Date(t.transaction_date).toLocaleDateString('ar-DZ'), col1X, yPosition);
    doc.text(t.quantity.toString(), col2X, yPosition);
    doc.text(t.price.toFixed(2), col3X, yPosition);
    doc.text(t.total_amount.toFixed(2), col4X, yPosition);
    yPosition += 20;
  });
  
  // Payments Table
  doc.moveDown(3);
  doc.fontSize(14).text('الدفعات المسجلة', { underline: true });
  doc.fontSize(10);
  
  const paymentTableTop = doc.y + 20;
  doc.text('التاريخ', col1X, paymentTableTop);
  doc.text('الطريقة', col2X, paymentTableTop);
  doc.text('المبلغ', col3X, paymentTableTop);
  
  yPosition = paymentTableTop + 20;
  payments.forEach(p => {
    doc.text(new Date(p.payment_date).toLocaleDateString('ar-DZ'), col1X, yPosition);
    doc.text(p.payment_method || '-', col2X, yPosition);
    doc.text(p.amount.toFixed(2), col3X, yPosition);
    yPosition += 20;
  });
}

function generateSupplierPDF(doc, data, language) {
  const { supplier, transactions, payments } = data;
  
  doc.fontSize(20).text('Supplier Statement', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text(`Name: ${supplier.name}`);
  doc.text(`Phone: ${supplier.phone}`);
  doc.text(`Email: ${supplier.email}`);
  
  doc.moveDown();
  doc.fontSize(14).text('Summary', { underline: true });
  doc.fontSize(11);
  doc.text(`Balance: ${supplier.balance.toFixed(2)} DA`);
  doc.text(`Total Purchases: ${supplier.total_purchases.toFixed(2)} DA`);
  doc.text(`Total Payments: ${supplier.total_payments.toFixed(2)} DA`);
}

// Send via WhatsApp
router.post('/whatsapp/send', upload.single('pdf'), async (req, res) => {
  try {
    const { phone } = req.body;
    const pdfPath = req.file.path;
    
    await twilioClient.messages.create({
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: `whatsapp:${phone}`,
      body: 'Please find your account statement attached',
      mediaUrl: `https://yourdomain.com/${pdfPath}`
    });
    
    // Clean up uploaded file
    fs.unlinkSync(pdfPath);
    
    res.json({ success: true, message: 'Message sent via WhatsApp' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Send via Email
router.post('/email/send', upload.single('pdf'), async (req, res) => {
  try {
    const { email } = req.body;
    const pdfPath = req.file.path;
    
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: email,
      subject: 'كشف حساب العميل - Account Statement',
      html: `
        <h2>كشف حسابك</h2>
        <p>يرجى العثور على كشف حسابك المفصل في الملف المرفق</p>
        <hr>
        <h2>Your Account Statement</h2>
        <p>Please find your detailed account statement in the attached file</p>
      `,
      attachments: [{
        filename: 'statement.pdf',
        path: pdfPath
      }]
    };
    
    await transporter.sendMail(mailOptions);
    
    // Clean up uploaded file
    fs.unlinkSync(pdfPath);
    
    res.json({ success: true, message: 'Email sent successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Gmail Backup
router.post('/backup/gmail', async (req, res) => {
  try {
    const data = req.body;
    const timestamp = new Date().toISOString();
    
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
      subject: `Wholesale App Backup - ${timestamp}`,
      html: '<p>Database backup attached</p>',
      attachments: [{
        filename: `backup_${timestamp}.json`,
        content: JSON.stringify(data, null, 2)
      }]
    };
    
    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: 'Backup sent to Gmail' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
