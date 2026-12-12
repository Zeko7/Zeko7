# alphaagy.com — موقع وكالة ألفا

موقع Static بالعربي (RTL) والإنكليزي، بدون أي dependencies.

## التشغيل محلياً
```bash
npm run dev   # يبني الموقع ويفتحه على http://localhost:8787
```

## تعديل النصوص والبيانات
كل النصوص والأرقام ورقم الواتساب وقائمة العملاء في ملف واحد: `src/content.mjs`.
ابحث عن `TODO` و `X` واستبدلها بالبيانات الحقيقية قبل الإطلاق.

- فيديو الـ Showreel: ضع الملف في `src/assets/video/showreel.mp4` واكتب `'/assets/video/showreel.mp4'` في `site.showreel`.

## البنية
| المسار | الصفحة |
|---|---|
| `/` , `/en/` | الرئيسية |
| `/work/` | الأعمال |
| `/cases/` | دراسات الحالة |
| `/about/` | من نحن |
| `/contact/` | ابدأ مشروعك (الفورم يرسل على واتساب) |

## النشر على Cloudflare Pages
مشروع Pages اسمه `alpha` (رابط المعاينة: https://alpha-2qe.pages.dev) ويعيد النشر تلقائياً مع كل push.
- Build command: `npm run build`
- Output directory: `dist`
- بعد ربط `alphaagy.com` بالمشروع: احذف Redirect Rule الخاص بالإنستغرام وسجلّي A الوهميين (`192.0.2.1`).
