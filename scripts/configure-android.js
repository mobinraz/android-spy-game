/* ============================================================================
   تنظیم خودکار پروژه اندروید پس از اجرای `npx cap add android`
   - قفل جهت صفحه روی حالت عمودی (portrait)
   - افزودن دسترسی VIBRATE برای بازخورد لمسی
   - هماهنگ‌سازی رنگ‌های تم و نوار وضعیت با #070c12
   - نام فارسی «جاسوس» در strings.xml
   ============================================================================ */

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const androidDir = path.join(root, 'android');

if (!fs.existsSync(androidDir)) {
  console.error('android/ directory not found. Run `npx cap add android` first.');
  process.exit(1);
}

// 1) AndroidManifest.xml
const manifestPath = path.join(androidDir, 'app', 'src', 'main', 'AndroidManifest.xml');
if (fs.existsSync(manifestPath)) {
  let manifest = fs.readFileSync(manifestPath, 'utf8');

  if (!manifest.includes('android.permission.VIBRATE')) {
    manifest = manifest.replace(
      '</manifest>',
      '    <uses-permission android:name="android.permission.VIBRATE" />\n</manifest>'
    );
  }

  if (!manifest.includes('android:screenOrientation')) {
    manifest = manifest.replace(
      /(<activity\b[^>]*MainActivity[^>]*)/,
      '$1\n            android:screenOrientation="portrait"'
    );
  }

  if (!manifest.includes('android:supportsRtl')) {
    manifest = manifest.replace(
      '<application',
      '<application\n        android:supportsRtl="true"'
    );
  }

  fs.writeFileSync(manifestPath, manifest, 'utf8');
  console.log('Updated AndroidManifest.xml');
}

// 2) strings.xml — نام فارسی اپلیکیشن
const stringsPath = path.join(androidDir, 'app', 'src', 'main', 'res', 'values', 'strings.xml');
if (fs.existsSync(stringsPath)) {
  let stringsXml = fs.readFileSync(stringsPath, 'utf8');
  stringsXml = stringsXml.replace(
    /<string name="app_name">[^<]*<\/string>/,
    '<string name="app_name">جاسوس</string>'
  );
  stringsXml = stringsXml.replace(
    /<string name="title_activity_main">[^<]*<\/string>/,
    '<string name="title_activity_main">جاسوس</string>'
  );
  fs.writeFileSync(stringsPath, stringsXml, 'utf8');
  console.log('Updated strings.xml');
}

// 3) styles.xml — رنگ تیره نوار وضعیت و پس‌زمینه پنجره
const stylesPath = path.join(androidDir, 'app', 'src', 'main', 'res', 'values', 'styles.xml');
if (fs.existsSync(stylesPath)) {
  let stylesXml = fs.readFileSync(stylesPath, 'utf8');
  if (!stylesXml.includes('android:statusBarColor')) {
    stylesXml = stylesXml.replace(
      /(<style name="AppTheme\.NoActionBar"[^>]*>)/,
      `$1\n        <item name="android:windowBackground">#070c12</item>\n        <item name="android:statusBarColor">#070c12</item>\n        <item name="android:navigationBarColor">#070c12</item>`
    );
  }
  fs.writeFileSync(stylesPath, stylesXml, 'utf8');
  console.log('Updated styles.xml');
}

// 4) ic_launcher_background.xml — رنگ پس‌زمینه آیکون تطبیقی
const bgPath = path.join(
  androidDir,
  'app',
  'src',
  'main',
  'res',
  'values',
  'ic_launcher_background.xml'
);
fs.mkdirSync(path.dirname(bgPath), { recursive: true });
fs.writeFileSync(
  bgPath,
  `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#070C12</color>\n</resources>\n`,
  'utf8'
);
console.log('Updated ic_launcher_background.xml');
