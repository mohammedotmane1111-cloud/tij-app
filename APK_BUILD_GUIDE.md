# تحويل تطبيق تجارة بالجملة إلى APK

## 📱 **الخطوات المفصلة:**

### **المرحلة الأولى: تثبيت المتطلبات**

#### **1. تثبيت Java JDK**
- حمّل من: https://www.oracle.com/java/technologies/downloads/
- اختر: **JDK 11 أو أحدث**
- ثبت عادياً
- تأكد من إضافة Java إلى PATH

```bash
java -version
```

#### **2. تثبيت Android Studio**
- حمّل من: https://developer.android.com/studio
- ثبت عادياً
- عند الفتح الأول:
  - **اختر**: Install Android SDK
  - **ثبت**: Android SDK 33 أو أحدث
  - **ثبت**: Build Tools
  - **ثبت**: Android Emulator (اختياري)

#### **3. تثبيت Node.js و npm**
- حمّل من: https://nodejs.org
- اختر: **LTS Version**
- ثبت عادياً

تحقق:
```bash
node --version
npm --version
```

---

### **المرحلة الثانية: تجهيز المشروع**

#### **الخطوة 1: فتح Terminal في مجلد المشروع**

```bash
cd path/to/tij-app
```

#### **الخطوة 2: تثبيت Capacitor**

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/app @capacitor/splash-screen @capacitor/status-bar
```

#### **الخطوة 3: بناء ملفات الويب**

```bash
mkdir -p build
cp -r public/* build/
```

أو على Windows:
```cmd
mkdir build
copy public\* build\
```

#### **الخطوة 4: إضافة منصة Android**

```bash
npx cap add android
```

هذا سينشئ مجلد `android/`

#### **الخطوة 5: مزامنة Capacitor**

```bash
npx cap sync
```

---

### **المرحلة الثالثة: بناء APK**

#### **الخطوة 6: فتح Android Studio**

```bash
npx cap open android
```

أو افتح مجلد `android` مباشرة في Android Studio

#### **الخطوة 7: بناء APK**

**في Android Studio:**

1. **انتظر** حتى تنتهي الفهرسة (Indexing)
2. **اضغط** على **Build** من القائمة العلوية
3. **اختر** **Build Bundle(s) / APK(s)**
4. **اختر** **Build APK(s)**
5. **انتظر** (قد يستغرق 5-15 دقيقة)
6. **سيظهر إشعار**: "Build Finished Successfully"

#### **الخطوة 8: حفظ APK**

ستجد APK في:
```
tij-app/android/app/release/app-release.apk
```

---

## ⚡ **طريقة سريعة (سكريبت تلقائي):**

### **على Windows (PowerShell):**

```powershell
# 1. افتح PowerShell كمسؤول
# 2. انتقل إلى مجلد المشروع
cd C:\path\to\tij-app

# 3. شغل الأمر
npm install @capacitor/core @capacitor/cli @capacitor/android && npx cap add android && npx cap sync && npx cap open android
```

### **على Mac/Linux:**

```bash
cd /path/to/tij-app
chmod +x build-apk.sh
./build-apk.sh
```

---

## 🔧 **حل المشاكل الشائعة:**

### **مشكلة: "Android SDK not found"**
```bash
# حل: اضبط متغير البيئة
# على Windows:
setx ANDROID_HOME "C:\Users\YourUsername\AppData\Local\Android\Sdk"

# على Mac/Linux:
export ANDROID_HOME=$HOME/Library/Android/Sdk
```

### **مشكلة: "Gradle build failed"**
```bash
# حل: نظف البيانات المؤقتة
cd android
.\gradlew clean  # Windows
./gradlew clean  # Mac/Linux
cd ..
npx cap sync
```

### **مشكلة: "Java version mismatch"**
```bash
# تحقق من Java
java -version

# يجب أن تكون 11 أو أحدث
```

---

## 📦 **خيارات البناء المختلفة:**

### **1. APK للاختبار (Debug APK)**
- أسرع للبناء
- أكبر حجماً
- للاختبار فقط

**الطريقة:**
- Build → Build Bundle(s) / APK(s) → Build APK(s)
- اختر Debug من القائمة

### **2. APK للإصدار (Release APK)**
- أصغر حجماً
- أسرع في الجهاز
- آمن للنشر

**الطريقة:**
- Build → Build Bundle(s) / APK(s) → Build APK(s)
- اختر Release من القائمة
- قد يطلب منك عمل "Signing"

---

## 📱 **تثبيت APK على الهاتف:**

### **الطريقة 1: عبر USB**
```bash
# تفعيل USB Debugging على الهاتف:
# Settings → Developer Options → USB Debugging (تشغيل)

# ثم:
adb install android/app/release/app-release.apk
```

### **الطريقة 2: نسخ مباشر**
1. انسخ ملف APK
2. أرسله إلى الهاتف عبر البريد أو Bluetooth
3. افتح مدير الملفات
4. اضغط على الملف
5. اختر Install

### **الطريقة 3: عبر Android Studio**
1. في Android Studio: Run → Run 'app'
2. اختر الجهاز
3. اضغط OK

---

## ✨ **نصائح مهمة:**

✅ **قبل البناء:**
- تأكد من أن الانترنت متصل
- اغلق أي برامج ثقيلة
- جهز وقتك (قد يستغرق وقتاً)

✅ **للتحسين:**
- استخدم Release APK للتوزيع
- قلل حجم البيانات الثابتة
- استخدم ProGuard للتحسين

✅ **للنشر:**
- انشئ حساب Google Play Developer
- وقّع APK بشهادة
- انشر على Google Play

---

## 📞 **تحتاج مساعدة؟**

إذا واجهت مشكلة:
1. تحقق من أن Java و Android SDK مثبتة
2. أعد محاولة الأوامر
3. أخبرني بالخطأ الذي تحصل عليه

---

**تم! 🎉 الآن يمكنك تثبيت التطبيق على أي جهاز Android**
