const SURAR='الفاتحة,البقرة,آل عمران,النساء,المائدة,الأنعام,الأعراف,الأنفال,التوبة,يونس,هود,يوسف,الرعد,إبراهيم,الحجر,النحل,الإسراء,الكهف,مريم,طه,الأنبياء,الحج,المؤمنون,النور,الفرقان,الشعراء,النمل,القصص,العنكبوت,الروم,لقمان,السجدة,الأحزاب,سبأ,فاطر,يس,الصافات,ص,الزمر,غافر,فصلت,الشورى,الزخرف,الدخان,الجاثية,الأحقاف,محمد,الفتح,الحجرات,ق,الذاريات,الطور,النجم,القمر,الرحمن,الواقعة,الحديد,المجادلة,الحشر,الممتحنة,الصف,الجمعة,المنافقون,التغابن,الطلاق,التحريم,الملك,القلم,الحاقة,المعارج,نوح,الجن,المزمل,المدثر,القيامة,الإنسان,المرسلات,النبأ,النازعات,عبس,التكوير,الانفطار,المطففين,الانشقاق,البروج,الطارق,الأعلى,الغاشية,الفجر,البلد,الشمس,الليل,الضحى,الشرح,التين,العلق,القدر,البينة,الزلزلة,العاديات,القارعة,التكاثر,العصر,الهمزة,الفيل,قريش,الماعون,الكوثر,الكافرون,النصر,المسد,الإخلاص,الفلق,الناس'.split(',');
const MORE=`Muharram|Muharram|محرم|محرم
Safar|Safar|صفر|صفر
Rabi-ul-Awwal|Rabi al-Awwal|ربیع الاول|ربيع الأول
Rabi-ul-Aakhir|Rabi al-Akhir|ربیع الآخر|ربيع الآخر
Jamadi-ul-Awwal|Jumada al-Ula|جمادی الاولیٰ|جمادى الأولى
Jamadi-ul-Aakhir|Jumada al-Akhirah|جمادی الآخرہ|جمادى الآخرة
Rajab|Rajab|رجب|رجب
Shaban|Shaban|شعبان|شعبان
Ramazan|Ramadan|رمضان|رمضان
Shawwal|Shawwal|شوال|شوال
Zul Qadah|Dhul Qadah|ذوالقعدہ|ذو القعدة
Zul Hijjah|Dhul Hijjah|ذوالحجہ|ذو الحجة
Sun|Sun|اتوار|الأحد
Mon|Mon|پیر|الاثنين
Tue|Tue|منگل|الثلاثاء
Wed|Wed|بدھ|الأربعاء
Thu|Thu|جمعرات|الخميس
Fri|Fri|جمعہ|الجمعة
Sat|Sat|ہفتہ|السبت
SubhanAllah|SubhanAllah|سبحان اللہ|سبحان الله
Alhamdulillah|Alhamdulillah|الحمد للہ|الحمد لله
Allahu Akbar|Allahu Akbar|اللہ اکبر|الله أكبر
Astaghfirullah|Astaghfirullah|استغفر اللہ|أستغفر الله
Pakistan|Pakistan|پاکستان|باكستان
India|India|بھارت|الهند
Saudi Arabia|Saudi Arabia|سعودی عرب|السعودية
UAE|UAE|متحدہ عرب امارات|الإمارات
Iran|Iran|ایران|إيران
Turkey|Turkey|ترکی|تركيا
UK|UK|برطانیہ|بريطانيا
USA|USA|امریکہ|أمريكا
Lahore|Lahore|لاہور|لاهور
Karachi|Karachi|کراچی|كراتشي
Islamabad|Islamabad|اسلام آباد|إسلام آباد
Multan|Multan|ملتان|ملتان
Faisalabad|Faisalabad|فیصل آباد|فيصل آباد
Delhi|Delhi|دہلی|دلهي
Mumbai|Mumbai|ممبئی|مومباي
Bareilly|Bareilly|بریلی|بريلي
Makkah|Makkah|مکہ مکرمہ|مكة المكرمة
Madinah|Madinah|مدینہ منورہ|المدينة المنورة
Dubai|Dubai|دبئی|دبي
Auto (GPS)|Auto (GPS)|خودکار (GPS)|تلقائي (GPS)
Mausam load nahi ho saka|Weather unavailable|موسم لوڈ نہیں ہو سکا|تعذر تحميل الطقس
Alerts app khuli hone par aate hain.|Alerts arrive while the app is open.|اطلاع ایپ کھلی ہونے پر آتی ہے۔|تصل التنبيهات والتطبيق مفتوح.
Location|Location|مقام|الموقع
Tarjuma download ho raha hai…|Downloading translation…|ترجمہ ڈاؤن لوڈ ہو رہا ہے…|جار تنزيل الترجمة…
Download nahi hua. Internet check karein|Download failed. Check internet|ڈاؤن لوڈ نہیں ہوا۔ انٹرنیٹ چیک کریں|فشل التنزيل. تحقق من الاتصال
Dusri zubanon ki list ke liye internet chahiye.|Internet is needed for the language list.|زبانوں کی فہرست کے لیے انٹرنیٹ چاہیے۔|قائمة اللغات تحتاج إلى الإنترنت.
Ye tarjume Kanzul Iman nahi (jab tak mutarjim ka naam na ho). Ulama ki tasdeeq baqi.|These are not Kanzul Iman and are pending scholar review.|یہ کنزالایمان نہیں، علماء کی تصدیق باقی ہے۔|هذه ليست كنز الإيمان وتنتظر مراجعة العلماء.`;
MORE.split('\n').forEach(l=>{const p=l.split('|');MAP.set(p[0],p)});
SUR.forEach((s,i)=>{if(!MAP.has(s[0]))MAP.set(s[0],[s[0],s[0],SURAR[i],SURAR[i]])});
PATTERNS.push([/^(.+) • Hanafi$/,m=>L3(`${m[1]} • Hanafi`,`${m[1]} • حنفی`,`${m[1]} • حنفي`)],
[/^(Sahih Bukhari|Sahih Muslim) (\d+)$/,m=>{const b=m[1].endsWith('Muslim');return L3(m[0],(b?'صحیح مسلم ':'صحیح بخاری ')+m[2],(b?'صحيح مسلم ':'صحيح البخاري ')+m[2])}],
[/^(\d+\/\d+) • (.+) sawal$/,m=>L3(`${m[1]} • ${m[2]} questions`,`${m[1]} • ${m[2]} سوال`,`${m[1]} • ${m[2]} سؤال`)],
[/^(\d+)\. (.+)$/,m=>`${m[1]}. ${tr(m[2])}`],[/^Jawab: (.+)$/,m=>L3(`Answer: ${m[1]}`,`جواب: ${tr(m[1])}`,`الجواب: ${tr(m[1])}`)]);
