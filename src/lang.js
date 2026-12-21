/* ===== whole-app language: every visible text node is translated as it appears. Format: roman|english|urdu|arabic ===== */
const DICT=`Kutub|Books|کتب|كتب
Jaldi Rasai|Quick Access|فوری رسائی|وصول سريع
Zakat|Zakat|زکوٰۃ|الزكاة
Duain|Duas|دعائیں|الأدعية
Naqsha Auqat-e-Namaz|Prayer Timetable|نقشہ اوقاتِ نماز|جدول مواقيت الصلاة
Naqsha Namaz|Prayer Timetable|نقشہ نماز|جدول الصلاة
Din • Hafta • Mahina • Saal|Day • Week • Month • Year|دن • ہفتہ • مہینہ • سال|يوم • أسبوع • شهر • سنة
Din|Day|دن|يوم
Hafta|Week|ہفتہ|أسبوع
Mahina|Month|مہینہ|شهر
Saal|Year|سال|سنة
Tareekh|Date|تاریخ|التاريخ
Fajr|Fajr|فجر|الفجر
Tulu|Sunrise|طلوع|الشروق
Zuhr|Dhuhr|ظہر|الظهر
Asr|Asr|عصر|العصر
Maghrib|Maghrib|مغرب|المغرب
Magh|Magh|مغرب|المغرب
Isha|Isha|عشاء|العشاء
Zawal / Nisf-un-Nahar|Solar noon (Zawal)|زوال / نصف النہار|الزوال
Calculator|Calculator|کیلکولیٹر|الحاسبة
Bachon ka Quiz|Kids' Quiz|بچوں کا کوئز|مسابقة الأطفال
Aaj ka sabaq|Today's lesson|آج کا سبق|درس اليوم
Naye sawal|New questions|نئے سوال|أسئلة جديدة
Natija|Result|نتیجہ|النتيجة
Sahih jawab|Correct|درست جواب|إجابة صحيحة
Online sawal|Online questions|آن لائن سوال|أسئلة عبر الإنترنت
Darul Uloom online sawal|Darul Uloom online questions|دارالعلوم آن لائن سوال|أسئلة دار العلوم
Islami|Islamic|اسلامی|إسلامي
Rozmarra aur Talimi|Daily and Education|روزمرہ اور تعلیمی|يومي وتعليمي
Islami • Rozmarra • Talimi|Islamic • Daily • Education|اسلامی • روزمرہ • تعلیمی|إسلامي • يومي • تعليمي
Sona, chandi, naqad|Gold, silver, cash|سونا، چاندی، نقد|ذهب وفضة ونقد
Sadqa-e-Fitr|Sadaqat al-Fitr|صدقۂ فطر|صدقة الفطر
Fitrana aur sadqa record|Fitrana and charity log|فطرانہ اور صدقہ ریکارڈ|الفطرة وسجل الصدقة
Fidya|Fidya|فدیہ|الفدية
Qaza rozon ka fidya|Fidya for missed fasts|قضا روزوں کا فدیہ|فدية الصيام
Ushr|Ushr|عشر|العشر
Fasal ki zakat|Zakat on crops|فصل کی زکوٰۃ|زكاة الزروع
Namaz aur roza|Prayer and fasting|نماز اور روزہ|الصلاة والصيام
Aam Calculator|Basic Calculator|عام کیلکولیٹر|حاسبة عادية
Fisad (%)|Percentage (%)|فیصد (%)|النسبة المئوية
Fisad|Percentage|فیصد|النسبة
Number aur percentage|Number and percent|نمبر اور فیصد|العدد والنسبة
Imtehan ke number|Exam marks|امتحان کے نمبر|درجات الامتحان
Hasil shuda aur kul|Obtained and total|حاصل کردہ اور کل|المحصل والمجموع
Umar|Age|عمر|العمر
Tareekh-e-paidaish se|From date of birth|تاریخ پیدائش سے|من تاريخ الميلاد
Currency|Currency|کرنسی|العملة
Live rate|Live rate|تازہ ریٹ|السعر المباشر
Kitne roze|Number of fasts|کتنے روزے|عدد الأيام
Raqam|Amount|رقم|المبلغ
Fisad %|Percent %|فیصد %|النسبة %
Hasil shuda number|Marks obtained|حاصل کردہ نمبر|الدرجات المحصلة
Kul number|Total marks|کل نمبر|المجموع
Tareekh-e-paidaish|Date of birth|تاریخ پیدائش|تاريخ الميلاد
Sona (tola)|Gold (tola)|سونا (تولہ)|الذهب (تولة)
Chandi (tola)|Silver (tola)|چاندی (تولہ)|الفضة (تولة)
Naqad + Bank (Rs)|Cash + Bank (Rs)|نقد + بینک (روپے)|النقد والبنك
Maal-e-Tijarat (Rs)|Trade goods (Rs)|مالِ تجارت (روپے)|عروض التجارة
Wusool-talab qarz (Rs)|Money owed to you (Rs)|وصول طلب قرض (روپے)|ديون لك
Aap par qarz (Rs, minus)|Your debts (Rs, deducted)|آپ پر قرض (منہا)|ديون عليك
WAJIB ZAKAT|ZAKAT DUE|واجب زکوٰۃ|الزكاة الواجبة
Neeche apna maal likhein|Enter your assets below|نیچے اپنا مال لکھیں|أدخل مالك أدناه
Hisaab Karein|Calculate|حساب کریں|احسب
Fiqh Hanafi|Hanafi Fiqh|فقہ حنفی|الفقه الحنفي
Nisab: 52.5 tola chandi (612.36 g). Saal guzarna shart hai. Sirf sona ho to mufti sahib se poochein.|Nisab: 612.36 g silver. One lunar year must pass. If you hold only gold, ask a mufti.|نصاب: ساڑھے باون تولہ چاندی۔ سال گزرنا شرط ہے۔ صرف سونا ہو تو مفتی صاحب سے پوچھیں۔|النصاب 612.36 غرام فضة ويشترط الحول. إن كان ذهبا فقط فاسأل المفتي.
Apne shehar ka sarafa rate likhein|Enter your local market rate|اپنے شہر کا صرافہ ریٹ لکھیں|أدخل سعر السوق المحلي
Aap ka rate istemal ho raha hai|Using your rate|آپ کا ریٹ استعمال ہو رہا ہے|يستخدم سعرك
International rate se farq ho sakta hai|May differ from international rate|بین الاقوامی ریٹ سے فرق ہو سکتا ہے|قد يختلف عن السعر العالمي
Sona • Chandi • Currency|Gold • Silver • Currency|سونا • چاندی • کرنسی|ذهب • فضة • عملات
Currency Converter|Currency Converter|کرنسی کنورٹر|محول العملات
Se|From|سے|من
Mein|To|میں|إلى
Mausam load ho raha hai…|Loading weather…|موسم لوڈ ہو رہا ہے…|جار تحميل الطقس…
Internet on karein|Turn on internet|انٹرنیٹ آن کریں|شغل الإنترنت
Load ho raha hai…|Loading…|لوڈ ہو رہا ہے…|جار التحميل…
Is mahine ka sadqa|Charity this month|اس مہینے کا صدقہ|صدقة هذا الشهر
Sadqa ki raqam (Rs)|Charity amount (Rs)|صدقہ کی رقم|مبلغ الصدقة
Sadqa-e-Fitr aur record|Fitrana and log|صدقۂ فطر اور ریکارڈ|الفطرة والسجل
Sadqa-e-Fitr (fi fard)|Fitrana (per person)|صدقۂ فطر (فی فرد)|الفطرة للفرد
Ghar ke afraad|Family members|گھر کے افراد|أفراد الأسرة
Talash karein|Search|تلاش کریں|بحث
Nayi|New|نئی|جديد
Nayi Tasbeeh|New Tasbeeh|نئی تسبیح|تسبيح جديد
Naam|Name|نام|الاسم
Arabi matn (ikhtiyari)|Arabic text (optional)|عربی متن (اختیاری)|النص العربي (اختياري)
Ye tasbeeh hatayein|Remove this tasbeeh|یہ تسبیح ہٹائیں|حذف التسبيح
Chishtia Zikr|Chishtia Zikr|ذکرِ چشتیہ|الذكر الجشتي
Nayi aadat|New habit|نئی عادت|عادة جديدة
Nayi Aadat|New Habit|نئی عادت|عادة جديدة
Aadat ka naam|Habit name|عادت کا نام|اسم العادة
Quran Tilawat|Quran recitation|تلاوتِ قرآن|تلاوة القرآن
Durood Sharif|Durood|درود شریف|الصلاة على النبي
Warzish|Exercise|ورزش|الرياضة
Pani|Water|پانی|الماء
Waqt par neend|Sleep on time|وقت پر نیند|النوم المبكر
Roza|Fasting|روزہ|الصيام
Sadqa|Charity|صدقہ|الصدقة
Naya shamil karein|Add new|نیا شامل کریں|إضافة جديد
Unwan|Title|عنوان|العنوان
Tafseel / matn|Details / text|تفصیل / متن|التفاصيل
Aap ke shamil kiye hue|Added by you|آپ کے شامل کیے ہوئے|ما أضفته
Baqi hisse|Other sections|باقی حصے|بقية الأقسام
Delete|Delete|حذف کریں|حذف
Cancel|Cancel|منسوخ|إلغاء
Masnoon|Sunnah|مسنون|مأثورة
Apni dua shamil karein|Add your own dua|اپنی دعا شامل کریں|أضف دعاءك
Nayi Dua|New Dua|نئی دعا|دعاء جديد
Arabi matn|Arabic text|عربی متن|النص العربي
Tarjuma (ikhtiyari)|Translation (optional)|ترجمہ (اختیاری)|الترجمة (اختياري)
Ulama se tasdeeq karwayein|Pending scholar review|علماء سے تصدیق کروائیں|بانتظار مراجعة العلماء
Khane se pehle|Before eating|کھانے سے پہلے|قبل الطعام
Khane ke baad|After eating|کھانے کے بعد|بعد الطعام
Safar (sawari) ki dua|Travel dua|سواری کی دعا|دعاء الركوب
Ilm mein izafa|Increase in knowledge|علم میں اضافہ|زيادة العلم
Dunya o Akhirat ki bhalai|Good of both worlds|دنیا و آخرت کی بھلائی|خير الدارين
Mushkil ke waqt|In hardship|مشکل کے وقت|عند الشدة
Likhai ka andaz|Writing style|لکھائی کا انداز|نمط الخط
Arabi / Urdu / Farsi likhai|Arabic / Urdu / Farsi fonts|عربی / اردو / فارسی لکھائی|خطوط العربية والأردية والفارسية
Arabi|Arabic|عربی|العربية
Urdu|Urdu|اردو|الأردية
Farsi|Farsi|فارسی|الفارسية
Naye andaz pehli baar internet se load hote hain.|New styles load from the internet the first time.|نئے انداز پہلی بار انٹرنیٹ سے لوڈ ہوتے ہیں۔|تحمل الخطوط من الإنترنت أول مرة.
Quran ka tarjuma|Quran translation|ترجمۂ قرآن|ترجمة القرآن
Poora Quran offline save hai|Full Quran saved offline|مکمل قرآن آف لائن محفوظ ہے|القرآن كاملا محفوظ
Poora Quran download ho raha hai…|Downloading full Quran…|مکمل قرآن ڈاؤن لوڈ ہو رہا ہے…|جار تنزيل القرآن…
Internet on hote hi Quran download hoga|Quran downloads when online|انٹرنیٹ آن ہوتے ہی قرآن ڈاؤن لوڈ ہوگا|ينزل القرآن عند الاتصال
Likhein|Type|لکھیں|اكتب
Abhi koi bookmark nahi|No bookmarks yet|ابھی کوئی بک مارک نہیں|لا علامات بعد
Location talash ho rahi hai…|Finding location…|مقام تلاش ہو رہا ہے…|جار تحديد الموقع…
Location on karein|Turn on location|لوکیشن آن کریں|شغل الموقع
Sahih auqat ke liye aap ki jagah chahiye.|Your location is needed for correct times.|صحیح اوقات کے لیے آپ کی جگہ چاہیے۔|نحتاج موقعك لحساب المواقيت.
Auto detect|Auto detect|خود معلوم کریں|تحديد تلقائي
Khud chunein|Choose manually|خود چنیں|اختر يدويا
Abhi detect karein|Detect now|ابھی معلوم کریں|حدد الآن
Location abhi nahi mili|Location not found yet|مقام ابھی نہیں ملا|لم يحدد الموقع
Mulk|Country|ملک|الدولة
Shehar|City|شہر|المدينة
Qareebi shehar|Nearest city|قریبی شہر|أقرب مدينة
Latitude|Latitude|عرض البلد|خط العرض
Longitude|Longitude|طول البلد|خط الطول
Bulandi|Altitude|بلندی|الارتفاع
GPS accuracy|GPS accuracy|جی پی ایس درستگی|دقة الموقع
Time zone|Time zone|ٹائم زون|المنطقة الزمنية
Time zone kahan se|Zone source|ٹائم زون کہاں سے|مصدر المنطقة
Shehar ki list|City list|شہروں کی فہرست|قائمة المدن
Phone ki setting|Phone setting|فون کی سیٹنگ|إعدادات الهاتف
Wahan ka waqt|Local time|وہاں کا وقت|الوقت المحلي
Detect hua|Detected|معلوم ہوا|وقت التحديد
Chuni hui jagah|Selected place|چنی ہوئی جگہ|المكان المختار
Chunein…|Select…|چنیں…|اختر…
Manual|Manual|دستی|يدوي
Saalana naqsha|Yearly timetable|سالانہ نقشہ|الجدول السنوي
Naqsha dekhein|View timetable|نقشہ دیکھیں|عرض الجدول
Poora saal, baghair internet|Whole year, offline|پورا سال، بغیر انٹرنیٹ|السنة كاملة دون إنترنت
Bulandi ka asar|Altitude effect|بلندی کا اثر|أثر الارتفاع
Sirf Tulu aur Maghrib par|Sunrise and Maghrib only|صرف طلوع اور مغرب پر|للشروق والمغرب فقط
Masjid ke naqshe se milaan (minute)|Match your mosque (minutes)|مسجد کے نقشے سے ملان (منٹ)|مطابقة المسجد (دقائق)
Hanafi hisaab • apni masjid se milaan karein|Hanafi calculation • verify with your mosque|حنفی حساب • اپنی مسجد سے ملان کریں|حساب حنفي • طابق مع مسجدك
Ibadat|Worship|عبادت|العبادة
Quran o Hadith|Quran & Hadith|قرآن و حدیث|القرآن والحديث
Aqeedah o Fiqh|Creed & Fiqh|عقیدہ و فقہ|العقيدة والفقه
Seerat o Aulia|Seerah & Saints|سیرت و اولیاء|السيرة والأولياء
Mausam-e-Ibadat|Sacred seasons|موسمِ عبادت|مواسم العبادة
Ilm o Talim|Learning|علم و تعلیم|العلم والتعليم
Khandan|Family|خاندان|الأسرة
Sehat o Sukoon|Health & Peace|صحت و سکون|الصحة والسكينة
Media|Media|میڈیا|الإعلام
Karobar|Business|کاروبار|الأعمال
Community|Community|برادری|المجتمع
Tools|Tools|اوزار|الأدوات
Ye data abhi taiyar nahi|Content not ready yet|یہ مواد ابھی تیار نہیں|المحتوى غير جاهز بعد
Is ka data agle marhale mein, Ulama ki tasdeeq ke baad shamil hoga.|Content will be added after scholar review.|اس کا مواد علماء کی تصدیق کے بعد شامل ہوگا۔|يضاف المحتوى بعد مراجعة العلماء.
Ulama ki tasdeeq baqi|Pending scholar review|علماء کی تصدیق باقی|بانتظار مراجعة العلماء
Meri|Mine|میری|أدعيتي
App ke bare mein|About the app|ایپ کے بارے میں|حول التطبيق
Data Backup|Data Backup|ڈیٹا بیک اپ|نسخ احتياطي
Data Delete|Delete Data|ڈیٹا حذف کریں|حذف البيانات
Maslak ke Bunyadi Usool|Core Principles|مسلک کے بنیادی اصول|المبادئ الأساسية
Namaz times aur Qibla|Prayer times and Qibla|اوقاتِ نماز اور قبلہ|المواقيت والقبلة
Namaz ke waqt itla|Alerts at prayer time|نماز کے وقت اطلاع|تنبيه وقت الصلاة
Naat / Azan record|Record Naat / Azan|نعت / اذان ریکارڈ|تسجيل النشيد والأذان
Qibla compass|Qibla compass|قبلہ نما|بوصلة القبلة
Har ijazat aap ki marzi se|Every permission is your choice|ہر اجازت آپ کی مرضی سے|كل إذن باختيارك
North se Qibla ka zaawiya|Qibla angle from North|شمال سے قبلہ کا زاویہ|زاوية القبلة من الشمال
Phone seedha rakhein|Hold the phone flat|فون سیدھا رکھیں|ضع الهاتف مستويا
Aap Qibla rukh hain|You are facing the Qibla|آپ قبلہ رخ ہیں|أنت باتجاه القبلة
Sehri khatam|Suhoor ends|سحری ختم|نهاية السحور
Iftar|Iftar|افطار|الإفطار
Iftar ki Dua|Iftar dua|افطار کی دعا|دعاء الإفطار
Ihtiyatan Sehri chand minute pehle band karein.|Stop eating a few minutes early as a precaution.|احتیاطاً سحری چند منٹ پہلے بند کریں۔|أمسك قبل الوقت بدقائق احتياطا.
Qaza|Qada|قضا|القضاء
Mahine|Months|مہینے|أشهر
Reading settings|Reading settings|مطالعہ ترتیبات|إعدادات القراءة
Tarjuma dikhayein|Show translation|ترجمہ دکھائیں|إظهار الترجمة`;
const CATTR=`Creed|عقائدِ اہلِ سنت|عقائد أهل السنة;Kanzul Iman Quran|کنزالایمان قرآن|قرآن كنز الإيمان;Tafsir Rizvia|تفسیرِ رضویہ|التفسير الرضوي;Hadith|احادیث|الحديث;Fatawa Razvia|فتاویٰ رضویہ|الفتاوى الرضوية;Ala Hazrat Books|کتبِ اعلیٰ حضرت|كتب أعلى حضرت;Hanafi Prayer|نماز حنفی طریقہ|الصلاة الحنفية;Durood & Salam|درود و سلام|الصلاة والسلام;Milad|میلادِ مصطفیٰ ﷺ|المولد النبوي;Naat & Hamd|نعت و حمد|المديح والحمد;Tasbih Chishtia|تسبیح چشتیہ|التسبيح الجشتي;Zikr & Muraqaba|ذکر و مراقبہ|الذكر والمراقبة;Chishtia Order|سلسلہ چشتیہ|الطريقة الجشتية;Rizvia / Qadria|سلسلہ رضویہ قادریہ|الرضوية القادرية;Urs & Shrines|عرس و مزار|المزارات;Saints|اولیاء اللہ|أولياء الله;Sunnah Duas|مسنون دعائیں|الأدعية المأثورة;Qibla|قبلہ|القبلة;Fasting|روزہ|الصيام;Zakat|زکوٰۃ حنفی|الزكاة;Hajj & Umrah|حج و عمرہ|الحج والعمرة;Islamic Calendar|اسلامی کیلنڈر|التقويم الإسلامي;Seerah|سیرتِ مصطفیٰ ﷺ|السيرة النبوية;Companions & Ahl al-Bayt|صحابہ و اہلِ بیت|الصحابة وآل البيت;Hanafi Fiqh|فقہ حنفی|الفقه الحنفي;Halal Finance|حلال مالیات|المالية الحلال;Nikah & Family|نکاح و خاندان|النكاح والأسرة;Raising Children|بچوں کی تربیت|تربية الأبناء;Women's Section|خواتین سیکشن|قسم النساء;Adhan|اذان|الأذان;Mosque Finder|مسجد تلاش|دليل المساجد;Online Madrasa|آن لائن مدرسہ|المدرسة عن بعد;Learn Arabic|عربی سیکھیں|تعلم العربية;Library|اسلامی کتب|المكتبة;Islamic Quiz|اسلامی کوئز|المسابقة;Islamic Games|اسلامی کھیل|الألعاب;AI Assistant|اے آئی معاون|المساعد الذكي;Daily Routine|روزمرہ معمول|الروتين اليومي;Sunnah Health|سنت صحت|الصحة النبوية;Motivation|حوصلہ افزائی|التحفيز;News|اسلامی خبریں|الأخبار;Charity|صدقہ و خیرات|الصدقات;Social|اسلامی سماج|المجتمع;Live Stream|براہِ راست|البث المباشر;Podcast|پوڈکاسٹ|البودكاست;Video|اسلامی ویڈیو|الفيديو;Wallpaper|وال پیپر|الخلفيات;Ringtone|رنگ ٹون|النغمات;Planner|منصوبہ ساز|المخطط;Habit Tracker|عادت ٹریکر|متابعة العادات;Journal|ڈائری|اليوميات;Islamic Shop|اسلامی دکان|المتجر;Halal Food|حلال کھانا|الطعام الحلال;Halal Travel|حلال سفر|السفر الحلال;Halal Jobs|حلال ملازمت|الوظائف;Matrimony|اسلامی رشتہ|الزواج;Counselling|مشاورت|الاستشارة;Ask Scholars|علماء سے سوال|اسأل العلماء;Dream Meanings|خواب کی تعبیر|تعبير الرؤى;Islamic Names|اسلامی نام|الأسماء;Funeral & Grave|جنازہ و قبر|الجنائز;Serving Parents|والدین کی خدمت|بر الوالدين;Neighbours & Society|پڑوسی و معاشرہ|الجيران والمجتمع;Environment|ماحولیات|البيئة;Technology|ٹیکنالوجی|التقنية;Ramadan|رمضان|رمضان;Eid|عید|العيد;Muharram|محرم|محرم;Peace of Mind|ذہنی سکون|راحة النفس;Business|اسلامی کاروبار|التجارة;Leadership|قیادت|القيادة;Science|سائنس|العلوم;Calligraphy & Art|خطاطی و فن|الخط والفن;Photography|فوٹوگرافی|التصوير;Events|تقریبات|الفعاليات;Radio|ریڈیو|الإذاعة;Maps|اسلامی نقشہ|الخرائط;Weather|موسم|الطقس;Currency|کرنسی|العملات;University|اسلامی یونیورسٹی|الجامعة;Digital Library|لائبریری|المكتبة الرقمية;Dictionary|لغت|القاموس;Islamic Tools|اسلامی اوزار|الأدوات;Inheritance|وراثت|المواريث;Hajj Tracking|حج ٹریکنگ|تتبع الحج;Emergency|ہنگامی مدد|الطوارئ;Security|سیکیورٹی|الأمان;Widgets|ویجٹ|الودجت;Watch App|گھڑی ایپ|تطبيق الساعة;Islamic TV|اسلامی ٹی وی|التلفاز;Rewards|انعامات|المكافآت;Challenges|چیلنج|التحديات;Mentors|رہنما|المرشدون;Blog|بلاگ|المدونة;Forum|فورم|المنتدى;My Data|ڈیٹا|البيانات;Settings|ترتیبات|الإعدادات;Support|مدد|الدعم;Pro|پرو|برو;Kids' Corner|بچوں کی جنت|ركن الأطفال`.split(';').map(x=>x.split('|'));
/* column to use: en for en/fa/hi/tr, Urdu for ur/pa, Arabic for ar; Roman Urdu stays as written */
const col=()=>({rom:0,ur:2,pa:2,ar:3}[lang()]??1);
const MAP=new Map(DICT.split('\n').map(l=>l.split('|')).map(p=>[p[0],p]));
CATS.forEach((c,i)=>{const t=CATTR[i];if(t)MAP.set(nice(c[0]),[nice(c[0]),...t])});
KEYS.forEach((k,i)=>{const r=LANGS.rom[1].split('|')[i];if(!MAP.has(r))MAP.set(r,[r])});
let tr=s=>{const c=col();if(!c)return s;const p=MAP.get(s);if(p){const k=KEYS[LANGS.rom[1].split('|').indexOf(s)];return p[c]||(k?T(k):s)}return s};
const L3=(en,ur,ar,rom)=>[rom,en,ur,ar][col()];
const PATTERNS=[[/^(.+) mein baqi$/,m=>L3(`Time left to ${tr(m[1])}`,`${tr(m[1])} میں باقی`,`الباقي على ${tr(m[1])}`)],[/^Pichla: (.+)$/,m=>L3(`Previous: ${tr(m[1])}`,`پچھلا: ${tr(m[1])}`,`السابق: ${tr(m[1])}`)],[/^Agla: (.+)$/,m=>L3(`Next: ${tr(m[1])}`,`اگلا: ${tr(m[1])}`,`التالي: ${tr(m[1])}`)],
[/^(\d+) .+ ke hisse$/,m=>L3(`${m[1]} sections`,`${m[1]} حصے`,`${m[1]} أقسام`)],[/^(.+) \((\d+)\)$/,m=>`${tr(m[1])} (${m[2]})`],[/^Update (.+)$/,m=>L3(`Updated ${m[1]}`,`تازہ کاری ${m[1]}`,`حدث ${m[1]}`)],[/^(.+) • 1 tola$/,m=>L3(`${tr(m[1])} • 1 tola`,`${tr(m[1])} • 1 تولہ`,`${tr(m[1])} • تولة`)]];
function trText(n){const raw=n.nodeValue,s=raw.trim();if(!s||!col())return;let v=tr(s);if(v===s)for(const[r,f]of PATTERNS){const m=r.exec(s);if(m){v=f(m);break}}if(v!==s)n.nodeValue=raw.replace(s,v)}
function translate(root){if(!col())return;if(root.nodeType===3)return root.parentElement?.closest('.ar,.urd,.keep')?0:trText(root);if(root.nodeType!==1)return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))if(!n.parentElement.closest('.ar,.urd,.keep,textarea'))trText(n);
 root.querySelectorAll('input[placeholder]').forEach(i=>i.placeholder=tr(i.placeholder))}
new MutationObserver(list=>list.forEach(m=>m.addedNodes.forEach(translate))).observe(document.getElementById('app'),{childList:true,subtree:true});
/* dates in the chosen language */
const LOCALE={rom:'en-GB',en:'en-GB',ur:'ur-PK',pa:'ur-PK',ar:'ar-SA-u-ca-gregory',fa:'fa-IR-u-ca-gregory',hi:'hi-IN',tr:'tr-TR'};
gregText=()=>nowAt().toLocaleDateString(LOCALE[lang()],{weekday:'long',day:'numeric',month:'long',year:'numeric'})+L3(' (AD)',' (عیسوی)',' م',' (Eeswi)');
const hijriRom=hijri;
hijri=()=>{const s=hijriRom();if(!col()||!s)return s;try{const d=nowAt();d.setDate(d.getDate()+S.get('hadj',0));return new Intl.DateTimeFormat(({ur:'ur-PK',pa:'ur-PK',ar:'ar-SA',fa:'fa-IR',hi:'hi-IN',tr:'tr-TR',bn:'bn-BD',id:'id-ID',ms:'ms-MY',fr:'fr-FR',es:'es-ES',de:'de-DE',ru:'ru-RU',sw:'sw-KE',ps:'ps-AF',sd:'sd-PK',gu:'gu-IN',zh:'zh-CN'}[lang()]||'en')+'-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(d)}catch(e){return s}};
