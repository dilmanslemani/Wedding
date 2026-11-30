/* ==========================================================
   EDIT YOUR WEDDING DETAILS HERE (names & texts are below)
   ========================================================== */
window.WEDDING = {
  initials: '',                      // e.g. 'S & A'; leave empty to use the first letters of the names
  intro: { enabled: true, particles: 26 },  // envelope opening animation (also skip with ?intro=0)
  defaultLang: 'en',                 // 'en' | 'ar' | 'ckb'
  date: '2027-06-20', time: '17:00', utc: '+03:00',   // ceremony date, 24h time, timezone offset
  mapQuery: 'Sulaymaniyah, Kurdistan Region, Iraq',    // used to build the Google Maps links
  mapUrl: '', directionsUrl: '',     // optional: paste your own Google Maps links here
  heroImg: 'photo-1519741497674-611481863552',         // Unsplash id, or a path like 'assets/images/hero.jpg'
  venueImg: 'photo-1511795409834-ef04bbd61622',
  gallery: ['photo-1519741497674-611481863552','photo-1519225421980-715cb0215aed','photo-1519167758481-83f550bb49b3','photo-1529156069898-49953e39b3ac','photo-1522673607200-164d1b6ce486','photo-1465495976277-4387d4b0b4c6','photo-1469371670807-013ccf25f16a','photo-1511895426328-dc8714191300','photo-1537633552985-df8429e8048b','photo-1478146059778-26028b07395a','photo-1511795409834-ef04bbd61622','photo-1511578314322-379afb476865'],
  schedule: [['16:00','door-open'],['16:30','wine'],['17:00','heart'],['18:00','camera'],['19:30','utensils'],['21:00','music']],
  rules: ['clock','heart-handshake','armchair','volume-x','shield-check','camera','baby','landmark','megaphone','party-popper']
};

window.I18N = {
en: { dir:'ltr', label:'English', inv1:'You Have Been Specially Invited', inv2:'A Special Invitation Awaits You', tap:'Click to Open Your Invitation', enter:'Enter Our Wedding Website', request:'Request the pleasure of your company', onday:'On their Wedding Day', presence:'Your presence will make our day even more special.', replay:'Replay invitation', sound:'Sound effects', fmt:'{w}, {d} {m} {y}', am:'AM', pm:'PM',
  days:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
  months:['January','February','March','April','May','June','July','August','September','October','November','December'],
  b:'Sarah', g:'Ahmed', city:'Sulaymaniyah, Kurdistan', venue:'Rose Garden Hall', addr:'Salim Street, Sulaymaniyah, Kurdistan Region, Iraq',
  skip:'Skip to content', menu:'Menu', close:'Close', prev:'Previous photo', next:'Next photo', top:'Back to top',
  nav:['Details','Countdown','Venue','Schedule','Guidelines','Gallery'],
  together:'Together with our families', title:'Welcome to Our Wedding', invite:'Invite You to Celebrate Their Wedding Day', cta:'Explore Our Wedding Day',
  infoH:'Wedding Details', lb:['Bride','Groom','Date','Time','Location','Venue'],
  cdH:'Counting Down to Our Day', cd:['Days','Hours','Minutes','Seconds'], done:'Our Beautiful Day Has Arrived!',
  locH:'Wedding Location', addrL:'Address', map:'Open in Google Maps', dir_:'Get directions',
  schH:'Wedding Day Schedule',
  ev:[['Guest Arrival','Guests are welcomed and shown to their seats.'],['Welcome Drinks','A relaxed moment to greet one another before the ceremony.'],['Wedding Ceremony','The moment we begin our life together, with our families beside us.'],['Photography','Portraits with the couple, families and friends.'],['Dinner','A shared meal for everyone who came to celebrate.'],['Music & Celebration','Music, dancing and joy late into the night.']],
  ruleH:'Wedding Day Guidelines',
  rules:['Please arrive on time.','Respect the wedding ceremony and the families.','Please follow the seating arrangements.','Keep mobile phones silent during the ceremony.','Please respect the privacy of the bride and groom.',"Photography should follow the couple's wishes.",'Children must remain under adult supervision.','Please respect the venue and its staff.',"Follow the event organizers' instructions.",'Most importantly, enjoy the celebration!'],
  welH:'Welcome, Dear Guests',
  w1:'Your presence makes our special day even more beautiful. We are delighted to share this unforgettable moment with you. Thank you for celebrating love, happiness, and a new beginning with us.',
  w2:'Welcome, dear family and friends. Today is not just a celebration; it is the beginning of a beautiful story. We are grateful to have you with us.',
  galH:'Our Gallery', thanks:'Thank You For Being Part of Our Special Day', love:'With Love,' },
ar: { dir:'rtl', label:'العربية', inv1:'دُعيتم دعوةً خاصة', inv2:'دعوة خاصة بانتظاركم', tap:'اضغطوا لفتح دعوتكم', enter:'ادخلوا موقع زفافنا', request:'يتشرّفون بحضوركم', onday:'في يوم زفافهما', presence:'حضوركم سيجعل يومنا أجمل وأكثر تميّزاً.', replay:'إعادة عرض الدعوة', sound:'المؤثرات الصوتية', fmt:'{w}، {d} {m} {y}', am:'صباحاً', pm:'مساءً',
  days:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],
  months:['كانون الثاني','شباط','آذار','نيسان','أيار','حزيران','تموز','آب','أيلول','تشرين الأول','تشرين الثاني','كانون الأول'],
  b:'سارة', g:'أحمد', city:'السليمانية، كوردستان', venue:'قاعة حديقة الورد', addr:'شارع سالم، السليمانية، إقليم كوردستان، العراق',
  skip:'انتقل إلى المحتوى', menu:'القائمة', close:'إغلاق', prev:'الصورة السابقة', next:'الصورة التالية', top:'العودة للأعلى',
  nav:['التفاصيل','العد التنازلي','المكان','البرنامج','الإرشادات','المعرض'],
  together:'بمشاركة عائلتينا', title:'أهلاً بكم في حفل زفافنا', invite:'يدعونكم للاحتفال بيوم زفافهما', cta:'اكتشفوا يوم زفافنا',
  infoH:'تفاصيل الزفاف', lb:['العروس','العريس','التاريخ','الوقت','موقع الحفل','اسم القاعة'],
  cdH:'العد التنازلي ليومنا', cd:['يوم','ساعة','دقيقة','ثانية'], done:'لقد حلّ يومنا الجميل!',
  locH:'موقع الحفل', addrL:'العنوان', map:'افتح في خرائط جوجل', dir_:'احصل على الاتجاهات',
  schH:'برنامج يوم الزفاف',
  ev:[['وصول الضيوف','استقبال الضيوف وإرشادهم إلى أماكنهم.'],['مشروبات الترحيب','لحظات هادئة للتحية واللقاء قبل المراسم.'],['مراسم الزفاف','لحظة بداية حياتنا معاً، وعائلتانا إلى جانبنا.'],['التصوير','صور تذكارية مع العروسين والعائلتين والأصدقاء.'],['العشاء','وليمة يتشاركها كل من حضر للاحتفال.'],['الموسيقى والاحتفال','موسيقى ورقص وفرح حتى ساعات متأخرة من الليل.']],
  ruleH:'إرشادات يوم الزفاف',
  rules:['يُرجى الحضور في الموعد المحدد.','احترام مراسم الزفاف والعائلتين.','يُرجى الالتزام بترتيب الجلوس.','إبقاء الهواتف المحمولة صامتة أثناء المراسم.','يُرجى احترام خصوصية العروسين.','يلتزم التصوير برغبات العروسين.','يجب أن يبقى الأطفال تحت إشراف الكبار.','يُرجى احترام المكان وطاقم العمل فيه.','اتباع تعليمات منظّمي الحفل.','والأهم من ذلك، استمتعوا بالاحتفال!'],
  welH:'أهلاً بضيوفنا الأعزاء',
  w1:'حضوركم يجعل يومنا الخاص أجمل. يسعدنا أن نشارككم هذه اللحظة التي لا تُنسى. شكراً لاحتفالكم معنا بالحب والسعادة وبداية جديدة.',
  w2:'أهلاً بكم، أهلنا وأحباءنا. هذا اليوم ليس مجرد احتفال، بل هو بداية حكاية جميلة. نحن ممتنون لوجودكم معنا.',
  galH:'معرض الصور', thanks:'شكراً لكونكم جزءاً من يومنا الخاص', love:'بكل حب،' },
ckb: { dir:'rtl', label:'کوردی', inv1:'بە تایبەتی بانگهێشت کراون', inv2:'بانگهێشتنامەیەکی تایبەت چاوەڕێتانە', tap:'کلیک بکە بۆ کردنەوەی بانگهێشتنامەکەت', enter:'بچۆ ژوورەوە بۆ ماڵپەڕی هاوسەرگیریمان', request:'بە خۆشحاڵییەوە داوای ئامادەبوونتان دەکەین', onday:'لە ڕۆژی هاوسەرگیرییاندا', presence:'ئامادەبوونتان ڕۆژەکەمان زۆر تایبەتتر دەکات.', replay:'دووبارە پیشاندانی بانگهێشتنامە', sound:'دەنگی کاریگەری', fmt:'{w}، {d}ی {m}ی {y}', am:'بەیانی', pm:'ئێوارە',
  days:['یەکشەممە','دووشەممە','سێشەممە','چوارشەممە','پێنجشەممە','هەینی','شەممە'],
  months:['کانوونی دووەم','شوبات','ئازار','نیسان','ئایار','حوزەیران','تەمموز','ئاب','ئەیلوول','تشرینی یەکەم','تشرینی دووەم','کانوونی یەکەم'],
  b:'سارا', g:'ئەحمەد', city:'سلێمانی، کوردستان', venue:'هۆڵی باخچەی گوڵ', addr:'شەقامی سالم، سلێمانی، هەرێمی کوردستان، عێراق',
  skip:'بڕۆ بۆ ناوەڕۆک', menu:'لیست', close:'داخستن', prev:'وێنەی پێشوو', next:'وێنەی دواتر', top:'بگەڕێوە سەرەوە',
  nav:['زانیاری','ژمێرەری کات','شوێن','بەرنامە','ڕێنمایی','وێنەکان'],
  together:'پێکەوە لەگەڵ خێزانەکانمان', title:'بەخێربێن بۆ هاوسەرگیرییەکەمان', invite:'بانگهێشتتان دەکەن بۆ ئاهەنگی ڕۆژی هاوسەرگیرییان', cta:'ڕۆژی هاوسەرگیرییمان ببینە',
  infoH:'زانیاری هاوسەرگیری', lb:['بووک','زاوا','بەروار','کات','شوێنی ئاهەنگ','ناوی هۆڵ'],
  cdH:'ماوە بۆ ڕۆژە تایبەتەکەمان', cd:['ڕۆژ','کاتژمێر','خولەک','چرکە'], done:'ڕۆژە جوانەکەمان گەیشت!',
  locH:'شوێنی ئاهەنگ', addrL:'ناونیشان', map:'کردنەوە لە نەخشەی گووگڵ', dir_:'ڕێگای گەیشتن',
  schH:'بەرنامەی ڕۆژەکە',
  ev:[['گەیشتنی میوانان','بەخێرهاتنی میوانان و بردنیان بۆ شوێنی خۆیان.'],['خواردنەوەی بەخێرهاتن','کاتێکی ئارام بۆ دیدار پێش دەستپێکردنی ڕێوڕەسم.'],['ڕێوڕەسمی هاوسەرگیری','ساتی دەستپێکردنی ژیانی هاوبەشمان، لەگەڵ خێزانەکانمان.'],['وێنەگرتن','وێنەی یادگاری لەگەڵ بووک و زاوا و خێزان و هاوڕێیان.'],['نانی ئێوارە','خوانێکی هاوبەش بۆ هەموو ئەوانەی هاتوون.'],['مۆسیقا و ئاهەنگ','گۆرانی و سەما و شادی تا درەنگانی شەو.']],
  ruleH:'ڕێنماییەکانی ڕۆژی هاوسەرگیری',
  rules:['تکایە لە کاتی خۆیدا بگەن.','ڕێز لە ڕێوڕەسمەکە و خێزانەکان بگرن.','تکایە ڕێکخستنی شوێنی دانیشتن ڕەچاو بکەن.','لە کاتی ڕێوڕەسمەکەدا مۆبایلەکانتان بێدەنگ بکەن.','ڕێز لە تایبەتمەندی بووک و زاوا بگرن.','وێنەگرتن بەپێی ویستی بووک و زاوا بێت.','منداڵان دەبێت لەژێر چاودێری گەورەکان بن.','ڕێز لە شوێنەکە و کارمەندەکانی بگرن.','ڕێنماییەکانی ڕێکخەرانی ئاهەنگ جێبەجێ بکەن.','گرنگتر لە هەموو شتێک: چێژ لە ئاهەنگەکە وەربگرن!'],
  welH:'بەخێربێن، میوانە ئازیزەکان',
  w1:'ئامادەبوونی ئێوە ڕۆژە تایبەتەکەمان جوانتر دەکات. دڵخۆشین کە ئەم ساتە لەبیرنەکراوە لەگەڵ ئێوە بەش دەکەین. سوپاس بۆ ئەوەی لەگەڵمان خۆشەویستی و شادی و دەستپێکێکی نوێ ئاهەنگ دەگێڕن.',
  w2:'بەخێربێن، خێزان و هاوڕێ ئازیزەکان. ئەمڕۆ تەنها ئاهەنگێک نییە؛ دەستپێکی چیرۆکێکی جوانە. سوپاسگوزارین کە ئێوە لەگەڵمانن.',
  galH:'گەلەری وێنەکان', thanks:'سوپاس بۆ ئەوەی بەشێک بوون لە ڕۆژە تایبەتەکەمان', love:'بە خۆشەویستییەوە،' }
};
