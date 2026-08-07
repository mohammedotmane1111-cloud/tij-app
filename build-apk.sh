#!/bin/bash

echo "═══════════════════════════════════════════════════════════════"
echo "🚀 تحويل تطبيق تجارة بالجملة إلى APK"
echo "═══════════════════════════════════════════════════════════════"
echo ""

# الخطوة 1
echo "📋 الخطوة 1️⃣: التحقق من المتطلبات..."
echo ""

if ! command -v node &> /dev/null; then
    echo "❌ Node.js غير مثبت"
    echo "📥 حمّل من: https://nodejs.org"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo "❌ npm غير مثبت"
    exit 1
fi

echo "✅ Node.js: $(node --version)"
echo "✅ npm: $(npm --version)"
echo ""

# الخطوة 2
echo "📋 الخطوة 2️⃣: تثبيت Capacitor..."
echo ""
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/app @capacitor/splash-screen @capacitor/status-bar
echo "✅ تم تثبيت Capacitor"
echo ""

# الخطوة 3
echo "📋 الخطوة 3️⃣: بناء ملفات الويب..."
echo ""
if [ -d "build" ]; then
    rm -rf build
fi
mkdir -p build
cp -r public/* build/ 2>/dev/null || cp -r views/* build/ 2>/dev/null
echo "✅ تم بناء ملفات الويب في مجلد build"
echo ""

# الخطوة 4
echo "📋 الخطوة 4️⃣: مزامنة Capacitor..."
echo ""
npx cap sync
echo "✅ تم المزامنة"
echo ""

# الخطوة 5
echo "═══════════════════════════════════════════════════════════════"
echo "✅ تم الإعداد! الآن:"
echo "═══════════════════════════════════════════════════════════════"
echo ""
echo "1️⃣  سيتم فتح Android Studio..."
echo "2️⃣  اضغط على: Build → Build Bundle(s) / APK(s) → Build APK(s)"
echo "3️⃣  انتظر حتى ينتهي (قد يستغرق 5-15 دقائق)"
echo "4️⃣  ستجد APK في:"
echo "    android/app/release/app-release.apk"
echo ""
echo "═══════════════════════════════════════════════════════════════"
echo ""

# فتح Android Studio
echo "🚀 فتح Android Studio..."
echo ""
npx cap open android

echo ""
echo "✨ تم! استمتع بتطبيقك! 🎉"
