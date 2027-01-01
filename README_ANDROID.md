# راهنمای ساخت و دانلود فایل APK بازی «جاسوس»

پروژه بازی **جاسوس** به‌طور کامل با **Capacitor 6** برای اندروید آماده شده است (شامل آیکون اختصاصی، نام فارسی «جاسوس»، جهت عمودی، پشتیبانی از دکمه Back اندروید، لرزش لمسی، رنگ تیره نوار وضعیت `#070c12` و سازگاری با ناچ/حاشیه گوشی).

---

## روش ۱: تولید خودکار APK با GitHub Actions (بدون نصب Android SDK روی سیستم)

این سریع‌ترین و سبک‌ترین روش است — سرور رایگان GitHub فایل `.apk` آماده نصب را برایتان می‌سازد:

1. در [GitHub](https://github.com/new) یک مخزن (Repository) جدید بسازید (مثلاً `persian-spy-game`).
2. در ترمینال داخل همین پوشه (`persian-spy-game`) دستورات زیر را اجرا کنید:

```powershell
git init
git add .
git commit -m "Initial Persian Spy Android app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/persian-spy-game.git
git push -u origin main
```

3. وارد تب **Actions** در مخزن GitHub شوید.
4. workflow با نام **Build Persian Spy Android APK** به‌صورت خودکار اجرا می‌شود (حدود ۲ تا ۴ دقیقه طول می‌کشد).
   - *(همچنین هر زمان می‌توانید از همان‌جا روی **Run workflow** بزنید.)*
5. پس از سبز شدن تیک (✓)، روی آن کلیک کنید و از بخش **Artifacts** فایل **`Jasoos-Persian-Spy-APK`** را دانلود کنید.
6. فایل ZIP را باز کرده، **`Jasoos-Persian-Spy-v1.0.apk`** را به گوشی اندروید منتقل کنید و نصب کنید!

> **نکته:** اگر هنگام نصب روی گوشی پیام «نصب از منابع ناشناس» نمایش داده شد، اجازه نصب برای مرورگر یا فایل‌منیجر را فعال کنید.

---

## روش ۲: ساخت لوکال با Android Studio (اختیاری)

اگر بعداً روی سیستم خودتان Android Studio و Node.js داشتید:

```powershell
npm install
npm run copy:web
npx cap add android
node scripts/configure-android.js
npx cap sync android
npx cap open android
```

سپس در Android Studio از منوی **Build → Build Bundle(s) / APK(s) → Build APK(s)** خروجی بگیرید.

---

## ساختار فایل‌های اضافه‌شده برای اندروید

- `package.json` — وابستگی‌های Capacitor 6 (`@capacitor/core`, `@capacitor/android`, `@capacitor/app`, `@capacitor/status-bar`).
- `capacitor.config.json` — شناسه بسته `ir.jasoos.spygame`، نام فارسی `جاسوس` و رنگ تم تاریک `#070c12`.
- `scripts/copy-web.js` — کپی فایل‌های اصلی بازی وب به پوشه `www/`.
- `scripts/configure-android.js` — تنظیم خودکار `AndroidManifest.xml` (قفل portrait، `VIBRATE`، `supportsRtl`)، `strings.xml`، `styles.xml` و پس‌زمینه آیکون.
- `assets/icon.png` — آیکون اختصاصی نئو-نوآر بازی.
- `.github/workflows/build-apk.yml` — پایپ‌لاین خودکار تولید فایل APK در GitHub Actions.
