# دفترچه تلفن (Contact Management System)

پروژه عملی درس آزمایشگاه مهندسی نرم‌افزار: برنامه‌ای تحت وب برای مدیریت مخاطبان شخصی با معماری سه‌لایه.

## قابلیت‌ها

- افزودن، ویرایش و حذف مخاطب (حذف پس از تأیید)
- جست‌وجو بر اساس نام، نام خانوادگی یا شماره تلفن
- فهرست مخاطبان و مشاهده جزئیات هر مخاطب
- اعتبارسنجی ورودی‌ها و جلوگیری از ثبت شماره تکراری
- مشخص شدن فیلد دارای خطا با کادر قرمز
- پاک کردن فرم
- رابط فارسی و راست‌به‌چپ با منوی همبرگری در موبایل

## فناوری‌ها

| بخش         | ابزار                        |
| ----------- | ---------------------------- |
| زبان        | JavaScript                   |
| فریم‌ورک    | Next.js (App Router)         |
| استایل      | Tailwind CSS                 |
| پایگاه داده | SQLite (با `better-sqlite3`) |
| ORM         | Drizzle ORM                  |
| تست         | Vitest                       |

## پیش‌نیاز

- Node.js نسخه 22.12 یا بالاتر
- npm

## نصب و اجرا

در پوشه پروژه:

```bash
npm install
npm run dev
```

سپس آدرس <http://localhost:3000> را باز کنید. فایل دیتابیس `phonebook.db` در اولین اجرا خودکار ساخته می‌شود.

برای اجرای نسخه نهایی:

```bash
npm run build
npm start
```

## تست‌ها

```bash
npm test
```

مجموعاً ۱۹ تست وجود دارد:

- ۱۲ تست واحد، منطق `ContactService` را با یک Repository ساختگی بررسی می‌کنند و به دیتابیس واقعی وابسته نیستند.
- ۷ تست یکپارچگی، `OrmContactRepository` را روی یک دیتابیس SQLite موقت در حافظه بررسی می‌کنند.

## ساختار پروژه

```
src/
├── app/                  صفحه‌ها (add, contacts, edit, delete, search)
├── presentation/         لایه نمایش
│   ├── components/       فرم، کارت، منو، مدال و جست‌وجو
│   ├── actions.js        Server Actionها
│   └── container.js      اتصال Service به Repository
├── business/             لایه منطق کسب‌وکار
│   ├── interfaces/       IContactService و IContactRepository
│   ├── models/           Contact
│   ├── services/         ContactService
│   └── validation/       اعتبارسنجی
└── data/                 لایه دسترسی به داده
    ├── db/               اتصال SQLite، ساخت جدول و تعریف Schema (Drizzle)
    └── repositories/     OrmContactRepository
tests/                    تست‌های واحد، تست‌های یکپارچگی و Repository ساختگی
public/icons/             آیکون‌ها
```

## معماری

- **Presentation** فقط با `ContactService` کار می‌کند.
- **Business Logic** قواعد را اجرا می‌کند و Repository را از طریق سازنده دریافت می‌کند (Dependency Injection).
- **Data Access** تنها لایه‌ای است که با پایگاه داده سروکار دارد و از طریق Drizzle ORM (با کوئری‌های پارامتری) به SQLite دسترسی پیدا می‌کند.

چون JavaScript ساختار `interface` ندارد، اینترفیس‌ها به صورت کلاس پایه پیاده شده‌اند.

## قواعد اعتبارسنجی

- نام و شماره تلفن الزامی‌اند.
- شماره تلفن ۳ تا ۱۵ رقم است و می‌تواند با `+` شروع شود. ارقام فارسی پذیرفته می‌شوند.
- ایمیل اختیاری است، ولی در صورت ورود باید قالب معتبر داشته باشد.
- شماره تلفن اصلی هر مخاطب یکتاست.
