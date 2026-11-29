# خطوات تشغيل الموقع

الموقع كله ملفات ثابتة، والحسابات والواجبات بتتخزن في **Supabase** (مجاني، من غير كارت بنكي).

## 1) اعمل مشروع Supabase
1. ادخل على **supabase.com** واعمل حساب مجاني.
2. اضغط **New project**، واختار اسم وباسورد لقاعدة البيانات (احفظه) ومنطقة قريبة (مثلًا Frankfurt).
3. استنى دقيقتين لحد ما المشروع يجهز.

## 2) اقفل تأكيد الإيميل
الطلاب بيسجلوا بالاسم والباسورد بس، فمفيش إيميل يتأكد:

**Authentication → Sign In / Providers → Email → اقفل خيار "Confirm email" → Save**

## 3) شغّل ملف الـSQL
1. من القائمة اختار **SQL Editor** → **New query**.
2. افتح ملف `supabase-setup.sql`، انسخ كل اللي فيه والصقه، واضغط **Run**.
3. المفروض يظهر Success.

## 4) اربط الموقع بالمشروع
1. روح **Project Settings → API** (أو **API Keys**).
2. انسخ **Project URL** و**anon public key**.
3. افتح ملف `config.js` وحطهم مكان `PASTE_PROJECT_URL_HERE` و`PASTE_ANON_KEY_HERE`.

> الـanon key مخصص يكون ظاهر في الموقع، والحماية بتتم من الصلاحيات اللي في ملف الـSQL. **متحطش** الـservice_role key أبدًا.

## 5) انشر الموقع برابط عام
1. حط كل الملفات في فولدر واحد:
   `index.html` `login.html` `lesson.html` `call.html` `homework.html` `solution.html` `admin.html` `app.js` `config.js`
   (ملفي `supabase-setup.sql` و`SETUP.md` مش لازم ترفعهم).
2. افتح **app.netlify.com/drop** واسحب الفولدر عليه.
3. هياخد رابط عام، ابعته للطلاب.

## 6) خلّي نفسك معلم
1. افتح الرابط واعمل **حساب جديد** باسمك.
2. ارجع لـ **SQL Editor** وشغّل السطر ده (غيّر الاسم لاسمك بالظبط زي ما كتبته):
   ```sql
   update public.profiles set is_admin = true where full_name = 'اسمك هنا';
   ```
3. اعمل Refresh للموقع، هيظهرلك زرار **لوحة المعلم** فوق، وفيها كل واجبات الطلاب مع أسمائهم وملفاتهم.

## ملاحظات
- **المشروع المجاني بيتوقف** لو محدش دخل عليه لمدة أسبوع. تقدر تشغّله تاني من لوحة Supabase بضغطة.
- المساحة المجانية 1 جيجا للملفات، والملف الواحد 20 ميجا (PDF أو Word أو صورة).
- كل طالب بيشوف واجباته هو بس، والمعلم بس اللي بيشوف الكل.
- **لو طالب نسي الباسورد** ومفيش طريقة استرجاع، تقدر تحط له باسورد جديد من SQL Editor:
  ```sql
  update auth.users
  set encrypted_password = extensions.crypt('الباسورد-الجديد', extensions.gen_salt('bf'))
  where id = (select id from public.profiles where full_name = 'اسم الطالب');
  ```
- الاسم هو اللي بيحدد الحساب، فمينفعش طالبين بنفس الاسم بالظبط. قولهم يضيفوا حرف أو رقم لو الاسم مكرر.
