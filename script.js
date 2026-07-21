// ============================================================
// الولايات والبلديات مدمجة في الكود
// ============================================================
const WILAYAS_DATA = {
  "01 - أدرار": {
    price: 900, homePrice: 1100,
    communes: ["أدرار","رقان","تيميمون","بودة","أولف","تيت","شروين","أنزكم","سالي","فنوغيل","تسابيت","أولد سعيد","زاوية كنتة","تيمياوين","تالمين","بوداء","كوسان","أقبلي","مطارق","تيموكتن","دلدول","بودة","أولاد سعيد"]
  },
  "02 - الشلف": {
    price: 500, homePrice: 700,
    communes: ["الشلف","تنس","ابن سمير الحاج","عين مران","بوزغاية","الهرانفة","الكريمية","العطاف","بنايرية","زبوجة","سيدي عكاشة","واد الفضة","ابن سمير","أم الدروع","الأبيض سيدي الشيخ","تاجنة","مصدق","شتيبة","المرسى","أولاد فارس","سبت شرفاء"]
  },
  "03 - الأغواط": {
    price: 600, homePrice: 800,
    communes: ["الأغواط","آفلو","حاسي الرمل","الغيشة","سيدي مخلوف","قصر الهيران","برج بوناعمة","تيديكلت","بريدة","العسافية","الحاج المشري","سبعة","تاجموت","الجلفة"]
  },
  "04 - أم البواقي": {
    price: 550, homePrice: 750,
    communes: ["أم البواقي","عين البيضاء","عين مليلة","سوق نعمان","عين الفكرون","عين كشب","بحير الشرقي","فكيرينة","هنشير تومغني","كنز الطيور","مسكيانة","عين البيضاء","بلالة","أولاد حملة","ضلعة","الضلعة","الرحاية","مرسط","عين الزيتونة","سيغوس","عين الزيتونة"]
  },
  "05 - باتنة": {
    price: 550, homePrice: 750,
    communes: ["باتنة","عين جاسر","عين التوتة","عين يابوس","آريس","بريكة","بوزينة","بومقر","تازولت","تكوت","تيمقاد","جرمة","الحاسي","الرحبات","رأس العيون","سفيان","سريانة","الشمرة","طيبة الأصنام","عين ياقوت","فسديس","قيقبة","لمسان","مدوكال","معافة","منعة","مروانة","نقاوس","وادي الشعبة","ثنية العابد","لحروس","غسيرة","بومية","الجازية","الشير"]
  },
  "06 - بجاية": {
    price: 500, homePrice: 700,
    communes: ["بجاية","أقبو","أميزور","إيغرام","بني مليكش","تاسكريوت","تيشي","تيزي نبربر","جيجل","خراطة","سدوك","سيدي عيش","ضرموش","طيبان","عزازقة","قبلو","كميرة","وادي غير","يمالة","فنايا إيلماتن","بني ماوش","أوزلاقن","بوحمزة","برج مناية","تيفرا","تاغزوت"]
  },
  "07 - بسكرة": {
    price: 600, homePrice: 800,
    communes: ["بسكرة","أولاد جلال","طولقة","سيدي عقبة","زريبة الوادي","برانيس","الفيض","شتمة","مشونش","لوطاية","عين الناقة","القنطرة","ليشانة","مخادمة","الحاجب","البسباس","ورلال","تلوديت","أوماش","ذراع الطير","الحوش","سيدي زروق","المزيرعة","خنقة سيدي ناجي"]
  },
  "08 - بشار": {
    price: 750, homePrice: 950,
    communes: ["بشار","عين الصفراء","أبادلة","تاغيت","بن بادة","قصابي","كنادسة","لحمر","مريجة","ايقلي","البيض","بوكايس","ذرع","المزيرعة"]
  },
  "09 - البليدة": {
    price: 400, homePrice: 600,
    communes: ["البليدة","الأربعاء","بن خليل","بوعرفة","بوفاريك","بوينان","الشفة","شوفة","أولاد يايش","العفرون","موزاية","مفتاح","أولاد سلامة","أولاد يايش","الصومعة","بني مسوس","بن خليل"]
  },
  "10 - البويرة": {
    price: 450, homePrice: 650,
    communes: ["البويرة","سور الغزلان","لخضارية","عين بسام","المعمورة","القصر","آث منصور","أولاد رشيد","برج أوخريص","بكيرة","بودربالة","بئر غبالو","حيزر","حنيف","الحاجب","خليل","مزرعة","القديل","راس الوادي","رواتي","واد الحداد","زبار"]
  },
  "11 - تمنراست": {
    price: 900, homePrice: 1100,
    communes: ["تمنراست","عين صالح","عين قزام","إدلس","تازروك","إنجغار"]
  },
  "12 - تبسة": {
    price: 650, homePrice: 850,
    communes: ["تبسة","الشريعة","بئر العاتر","الكويف","مرسط","تليجان","أم علي","بكاريا","بولحاف دير","الحمامات","عين الزرقاء","عين الحمام","فركان","القطف","مزراعة","الواسطة","النقرين","ثليجان"]
  },
  "13 - تلمسان": {
    price: 600, homePrice: 800,
    communes: ["تلمسان","وهران","مغنية","بني صاف","بني بوسعيد","أندلس","العنصر","غزوات","ندرومة","سبدو","بني سنوس","صبرة","بني كهيل","عين يوسف","بني بوسعيد","أولاد ميمون","رمشي","سيدي دحو البحر","سوق الثلاثاء","تيرني"]
  },
  "14 - تيارت": {
    price: 550, homePrice: 750,
    communes: ["تيارت","فرندة","سوق اهراس","مهدية","الرحوية","عين الذهب","الحمادنة","قصر الشلالة","سيدي علي ملال","السوقر","سيدي بختي","دحمانية","ماحمد","نقاوس","التواجين","وادي ليلي","ملاكو","وادي بردة","تيارت"]
  },
  "15 - تيزي وزو": {
    price: 450, homePrice: 650,
    communes: ["تيزي وزو","أزفون","أقبيل","آث ذوالة","إفيغاء","بني يني","بوجيمة","تاورغة","تيقزيرت","تيزي رشد","تيزي غنيف","تيزي نتلات","درع الميزان","ذراع بن خدة","زقالة","سوق الإثنين أيث أحمد","عين الحمام","عين الزاوية","قروع","ماكودة","مخلوف","مقلع"]
  },
  "16 - الجزائر": {
    price: 400, homePrice: 600,
    communes: ["الجزائر الوسط","باب الوادي","بلوزداد","القصبة","سيدي محمد","أحمد بوقرة","بن عكنون","الأبيار","الدار البيضاء","الحراش","القبة","حسين داي","المحمدية","برج الكيفان","الرويبة","رغاية","حيدرة","بوزريعة","البيار","الحامة","الدرارية","بئر خادم","المرادية","شراقة","أولاد فايت","الخروبة","أولاد شبل","تيبازة"]
  },
  "17 - الجلفة": {
    price: 600, homePrice: 800,
    communes: ["الجلفة","عين وسارة","دار الشيوخ","بيرين","الإدريسية","عمورة","فيض البطمة","بوسعادة","حاسي بحبح","مجبارة","مسعد","القطارة","الرقيبة","سيدي بايزيد","سيدي لعجال","تعظيمت","ولتام","زكار","سلمانة"]
  },
  "18 - جيجل": {
    price: 550, homePrice: 750,
    communes: ["جيجل","الميلية","الشقفة","العوانة","زيامة منصورية","القنار صفرة","الطاهير","تاهير","بوسيف","السطارة","أولاد رابح","بوقانة","أولاد يحيى إخبان","سلمى بن زيادة","شقفة","كسكاس"]
  },
  "19 - سطيف": {
    price: 500, homePrice: 700,
    communes: ["سطيف","عين أزال","عين أرنات","عين الوهم","عين التركي","بعطوش","بئر العرش","برج بوعريريج","الدهامشة","العلمة","قجال","خراطة","مزلوق","أولاد سيدي أحمد","أولاد تبان","السطارة","عين الربيعة"]
  },
  "20 - سعيدة": {
    price: 650, homePrice: 850,
    communes: ["سعيدة","عين الحجر","الحسانة","مولاي لرباح","سيدي بوبكر","أولاد خالد","سيدي أحمد","يوب","تيرني","معمورة"]
  },
  "21 - سكيكدة": {
    price: 550, homePrice: 750,
    communes: ["سكيكدة","عنابة","القل","الحروش","عزابة","رأس الحدجر","بني بشير","زيغود يوسف","عين بازيز","التيساير","كركرة","عين شرب","الميلة"]
  },
  "22 - سيدي بلعباس": {
    price: 600, homePrice: 800,
    communes: ["سيدي بلعباس","تلمسان","أولاد سيدي إبراهيم","أحمر جل","عين تيلوت","بن بادة","المرينة","بوخنيفيس","حاسي زهانة","مرحوم","سفيزف","تنيرة","سيدي علي بومنجل","واد سبع","يلل"]
  },
  "23 - عنابة": {
    price: 500, homePrice: 700,
    communes: ["عنابة","البوني","الحجار","سرايدي","شطايبي","عين الباردة","اللوطة","الشرفة","برحال","قالمة"]
  },
  "24 - قالمة": {
    price: 600, homePrice: 800,
    communes: ["قالمة","عين مخلوف","بلخير","بوحشانة","دراع قنطيش","حمام دباغ","حمام النبايل","الفجوج","كمبة","قلعة بوصبع","خزارة","مجاز عمار","منجار","نباعة","رأس الشعفة","سلاوة عنانة","سدراتة","وادي الزنتي","بوحشانة"]
  },
  "25 - قسنطينة": {
    price: 500, homePrice: 700,
    communes: ["قسنطينة","الخروب","عين أبيض","بني حميدان","حامة بوزيان","ديدوش مراد","الزيادية","إبن زياد","مسكيانة","أولاد رحمون"]
  },
  "26 - المدية": {
    price: 450, homePrice: 650,
    communes: ["المدية","البرواقية","بن شقرون","بوعيش","بويسماعيل","الحمدانية","خمس ملوك","سيدي دامد","سيدي نعمان","تابلاط","أولاد دايد","قصر البخاري","ومرمة","واد الحمير","زعبلة"]
  },
  "27 - مستغانم": {
    price: 600, homePrice: 800,
    communes: ["مستغانم","موستاغانم","عشعاشة","عين نويسي","فارحان","حاسي ماماش","خضر","المزغران","منصورة","سيدي علي","سيدي لزرق","صافية","تزقايت","واد المقطع"]
  },
  "28 - المسيلة": {
    price: 600, homePrice: 800,
    communes: ["المسيلة","بوسعادة","السطارة","سيدي عيسى","عين الريش","عين الحجل","أولاد ماضي","بنهار","بريبيسة","الشلال","الحوضة","مقرة","سيدي عامر","عين الخضراء"]
  },
  "29 - معسكر": {
    price: 600, homePrice: 800,
    communes: ["معسكر","عين فارس","أولاد مامية","بوهني","فروحة","غريس","الغمري","حاسي ممبارك","المطمور","موهون","نسمة","واد الأبطال","سيق","تيغنيف","زهانة"]
  },
  "30 - ورقلة": {
    price: 700, homePrice: 900,
    communes: ["ورقلة","تقرت","حاسي مسعود","الرويسات","النقوسة","سيدي خويلد","طيبة","بليدة","بنقانة","عين البيضاء","الحجيرة","المنقر","نزلة","روض نواجعة","تماسين","الزاوية العابدية"]
  },
  "31 - وهران": {
    price: 500, homePrice: 700,
    communes: ["وهران","أرزيو","بطيوة","بئر الجير","بوسفر","حاسي بن عقة","الكرمة","مزغران","المرسى الكبير","سيدي الشحمي","سيدي موسى","عين الترك","البرية","طفراوي","واد تليلات"]
  },
  "32 - البيض": {
    price: 700, homePrice: 900,
    communes: ["البيض","بوقطب","الأبيض سيدي الشيخ","عريبة","استيتن","كسي","أولاد بوبكر","تروسين","سيدي سليمان","تيهمامين","خالد"]
  },
  "33 - إليزي": {
    price: 950, homePrice: 1150,
    communes: ["إليزي","جانت","برج عمر إدريس","دبداب"]
  },
  "34 - برج بوعريريج": {
    price: 500, homePrice: 700,
    communes: ["برج بوعريريج","برج بوعريريج","القصور","الأنصار","بئر قاصد علي","بن داود","حرازة","جعفر","منصورة","رأس الوادي","الشلال","تاقة","بن قشة","دراع القايد","غيلاسة","ثنية العابد"]
  },
  "35 - بومرداس": {
    price: 400, homePrice: 600,
    communes: ["بومرداس","بودواو","دلس","القليعة","خميس الخشنة","عمروش","حمادي","إسر","جنان جبور","لقاطة","أميزور","قدارة","سيدي داود","تاورقة","ثانية"]
  },
  "36 - الطارف": {
    price: 600, homePrice: 800,
    communes: ["الطارف","بن مهيدي","بوحجار","الذرعان","العيون","القل","شحنة","سوق أهراس","عين العسل","الكالة","الرمل السوق","زيتونة","بوثلجة"]
  },
  "37 - تيندوف": {
    price: 950, homePrice: 1150,
    communes: ["تيندوف","أم العسل"]
  },
  "38 - تيسمسيلت": {
    price: 600, homePrice: 800,
    communes: ["تيسمسيلت","الأزهرية","بوقايد","برج الأمير عبد القادر","لردجام","سيدي بوترشيم","سيدي العنتري","سيدي سليمان","تمالاحت","عمي موسى","خميستي","لاربعاء"]
  },
  "39 - الوادي": {
    price: 700, homePrice: 900,
    communes: ["الوادي","الرباح","الطالب العربي","بن قشة","الدبيلة","الحمراية","الرقيبة","المقرن","أولاد أحمد","رقيبة","سيدي عون","تاغزوت","الطريفاوي","ورماس","مقرين"]
  },
  "40 - خنشلة": {
    price: 650, homePrice: 850,
    communes: ["خنشلة","بابار","عين الطويلة","الهاشمي","الرميلة","تاوزيانت","بكارية","جلال","خيران","المحمل","ماستر","شلية","أبيض لرجام","خروب"]
  },
  "41 - سوق أهراس": {
    price: 600, homePrice: 800,
    communes: ["سوق أهراس","عين الزانة","أولاد إدريس","بير بوهشان","دريعة","الحنانشة","مداوروش","مشروحة","أم العدايم","راس الكنتور","سدراتة","تاورة","تيفاش","زعرورة"]
  },
  "42 - تيبازة": {
    price: 400, homePrice: 600,
    communes: ["تيبازة","تيبازة","أحمر","بوهارون","بومهنة","شرشال","قوراية","حجوط","خميستي","كولة","مرستو","مناصر","سيدي أمير","سيدي فرج","سيدي غيلاس","أولاد يايش"]
  },
  "43 - ميلة": {
    price: 550, homePrice: 750,
    communes: ["ميلة","أحمد راشدي","عين مليلة","عين التين","بئر الارش","شلغوم العيد","فرجيوة","الفجوج","حمالة","أولاد خلوف","راس الوادي","سيدي مروان","تاجنانت","بوحاتم"]
  },
  "44 - عين الدفلى": {
    price: 500, homePrice: 700,
    communes: ["عين الدفلى","خميس مليانة","الأربعاء","بن علال","بريبيسة","الأمير عبد القادر","بوعكاز","عريب","جوابر","عين الترك","بئر ولد خليفة","حمام ريغة","إليزر","مليانة"]
  },
  "45 - النعامة": {
    price: 750, homePrice: 950,
    communes: ["النعامة","المشرية","عسلة","صفيصيفة","تيوت","مقرة","البيوض"]
  },
  "46 - عين تموشنت": {
    price: 600, homePrice: 800,
    communes: ["عين تموشنت","حمام بوحجر","أولاد بن الحفاف","شطابي","عقب الليفة","شعبة اللحم","سيدي بن عدة","سيدي سعيد","طاهير"]
  },
  "47 - غرداية": {
    price: 700, homePrice: 900,
    communes: ["غرداية","متليلي","القرارة","بريان","بنورة","ضاية بن ضحوة","سبسب","حاسي فحل","زلفانة","منيعة","العطف"]
  },
  "48 - رليزان": {
    price: 600, homePrice: 800,
    communes: ["رليزان","جيلالي بن عمار","عمي موسى","الحمادنة","لواء","مازونة","واد رهيو","واد الجماعة","المنيا","سيدي خطاب","ماسرة","يلل"]
  },
  "49 - المغير": {
    price: 750, homePrice: 950,
    communes: ["المغير","جامعة","سيدي ندجم","المغير","العقلة"]
  },
  "50 - المنيعة": {
    price: 800, homePrice: 1000,
    communes: ["المنيعة","إن خيل","حاسي الغلة","تيميمون"]
  },
  "51 - أولاد جلال": {
    price: 650, homePrice: 850,
    communes: ["أولاد جلال","سيدي خالد","الدوسن","راس الميعاد","ليشانة"]
  },
  "52 - برج باجي مختار": {
    price: 950, homePrice: 1150,
    communes: ["برج باجي مختار","تيمياوين"]
  },
  "53 - بني عباس": {
    price: 800, homePrice: 1000,
    communes: ["بني عباس","بشار","الواتة","إقلي"]
  },
  "54 - عين صالح": {
    price: 900, homePrice: 1100,
    communes: ["عين صالح","فقارة الزوى","تيمقتن"]
  },
  "55 - عين قزام": {
    price: 950, homePrice: 1150,
    communes: ["عين قزام","إن غر"]
  },
  "56 - تقرت": {
    price: 700, homePrice: 900,
    communes: ["تقرت","النزلة","تبسبست","الحجيرة","باب الصحراء"]
  },
  "57 - جانت": {
    price: 950, homePrice: 1150,
    communes: ["جانت","إليزي"]
  },
  "58 - في تيمي": {
    price: 950, homePrice: 1150,
    communes: ["في تيمي","تيميمون"]
  }
};

// ============================================================
// State
// ============================================================
const state = {
  products: [],
  currentProduct: null,
  selectedColor: null,
  selectedSize: null,
  quantity: 1,
  deliveryPrice: 0,
};

// ============================================================
// تهيئة الصفحة
// ============================================================
document.addEventListener("DOMContentLoaded", function() {
  populateWilayaSelect();
  loadProducts();
});

// ============================================================
// ملء قائمة الولايات
// ============================================================
function populateWilayaSelect() {
  var select = document.getElementById("wilaya");
  var wilayas = Object.keys(WILAYAS_DATA);

  wilayas.forEach(function(wilaya) {
    var option = document.createElement("option");
    option.value = wilaya;
    option.textContent = wilaya;
    select.appendChild(option);
  });

  select.addEventListener("change", function() {
    updateCommunes(this.value);
    updatePriceSummary();
  });
}

// ============================================================
// ملء قائمة البلديات حسب الولاية
// ============================================================
function updateCommunes(wilaya) {
  var communeSelect = document.getElementById("commune");
  communeSelect.innerHTML = '<option value="">-- اختر البلدية --</option>';

  if (!wilaya || !WILAYAS_DATA[wilaya]) return;

  var communes = WILAYAS_DATA[wilaya].communes;
  communes.forEach(function(commune) {
    var option = document.createElement("option");
    option.value = commune;
    option.textContent = commune;
    communeSelect.appendChild(option);
  });
}

// ============================================================
// تحميل المنتجات
// ============================================================
async function loadProducts() {
  var loader  = document.getElementById("productsLoader");
  var grid    = document.getElementById("productsGrid");
  var errorEl = document.getElementById("productsError");

  loader.classList.remove("hidden");
  grid.classList.add("hidden");
  errorEl.classList.add("hidden");

  try {
    var res  = await fetch(window.API_URL + "/api/products");
    if (!res.ok) throw new Error("error");
    var json = await res.json();

    if (!json.success || !json.data || json.data.length === 0) {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:#9ca3af"><div style="font-size:48px;margin-bottom:12px">🛍️</div><p>لا توجد منتجات متاحة حالياً</p></div>';
      loader.classList.add("hidden");
      grid.classList.remove("hidden");
      return;
    }

    state.products = json.data;
    grid.innerHTML = state.products.map(function(p) {
      return buildProductCard(p);
    }).join("");

    loader.classList.add("hidden");
    grid.classList.remove("hidden");

  } catch (error) {
    loader.classList.add("hidden");
    errorEl.classList.remove("hidden");
  }
}

// ============================================================
// بناء بطاقة المنتج
// ============================================================
function buildProductCard(product) {
  var discount = 0;
  if (product.OldPrice && product.Price) {
    discount = Math.round((1 - product.Price / product.OldPrice) * 100);
  }

  var rating = parseFloat(product.Rating) || 5;
  var stars = "";
  for (var i = 1; i <= 5; i++) {
    stars += i <= Math.floor(rating)
      ? '<i class="fas fa-star"></i>'
      : '<i class="far fa-star"></i>';
  }

  return '<article class="product-card">' +
    '<div class="product-img-wrap">' +
      '<img src="' + (product.ImageUrl || "https://via.placeholder.com/400x500?text=صورة") + '"' +
           ' alt="' + product.Name + '" loading="lazy"' +
           ' onerror="this.src=\'https://via.placeholder.com/400x500?text=لا+صورة\'" />' +
      (discount > 0 ? '<span class="discount-badge">-' + discount + '%</span>' : "") +
    '</div>' +
    '<div class="product-info">' +
      '<h3 class="product-name">' + product.Name + '</h3>' +
      '<div class="product-rating">' + stars + '</div>' +
      '<div class="product-prices">' +
        '<span class="price-new">' + parseInt(product.Price).toLocaleString() + ' دج</span>' +
        (product.OldPrice ? '<span class="price-old">' + parseInt(product.OldPrice).toLocaleString() + ' دج</span>' : "") +
      '</div>' +
      '<button class="btn-order" onclick="openOrderModal(\'' + product.ID + '\')">' +
        '<i class="fas fa-shopping-bag"></i> اطلبي الآن 💖' +
      '</button>' +
    '</div>' +
  '</article>';
}

// ============================================================
// فتح نافذة الطلب
// ============================================================
function openOrderModal(productId) {
  var product = null;
  for (var i = 0; i < state.products.length; i++) {
    if (state.products[i].ID === productId) {
      product = state.products[i];
      break;
    }
  }
  if (!product) return;

  state.currentProduct = product;
  state.selectedColor  = null;
  state.selectedSize   = null;
  state.quantity       = 1;
  state.deliveryPrice  = 0;

  document.getElementById("orderProductInfo").innerHTML =
    '<img src="' + product.ImageUrl + '" alt="' + product.Name + '" />' +
    '<div>' +
      '<div class="order-product-name">' + product.Name + '</div>' +
      '<div class="order-product-price">' + parseInt(product.Price).toLocaleString() + ' دج</div>' +
    '</div>';

  buildColorOptions(product.Colors);
  buildSizeOptions(product.Sizes);

  document.getElementById("qtyDisplay").textContent = "1";
  document.getElementById("wilaya").value = "";
  document.getElementById("commune").innerHTML = '<option value="">-- اختر البلدية --</option>';
  document.getElementById("orderForm").reset();
  document.getElementById("wilaya").value = "";

  clearErrors();
  updatePriceSummary();

  document.getElementById("orderModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

// ============================================================
// بناء أزرار الألوان
// ============================================================
var COLOR_MAP = {
  "أحمر":"#e53935","أخضر":"#43a047","أزرق":"#1e88e5",
  "أصفر":"#fdd835","أبيض":"#f5f5f5","أسود":"#212121",
  "بني":"#6d4c41","برتقالي":"#fb8c00","وردي":"#e91e63",
  "رمادي":"#9e9e9e","بنفسجي":"#7b1fa2","بيج":"#f5f0e8",
  "نيلي":"#3f51b5","زيتي":"#558b2f","سماوي":"#00acc1",
  "كحلي":"#1a237e","ذهبي":"#f9a825","فضي":"#bdbdbd",
  "كريمي":"#fff8e1","nude":"#d4a5a5","BLUE":"#1a237e",
  "NOIR":"#212121","BEIGE":"#f5f0e8","ROUGE":"#e53935",
  "VERT":"#43a047","ROSE":"#e91e63","GRIS":"#9e9e9e",
  "BLANC":"#f5f5f5","MARRON":"#6d4c41","nudeROSE":"#f4c2c2",
  "blue":"#1e88e5","black":"#212121","white":"#f5f5f5",
  "red":"#e53935","green":"#43a047","gray":"#9e9e9e",
  "pink":"#e91e63","beige":"#f5f0e8",
};

function buildColorOptions(colorsStr) {
  var container = document.getElementById("colorOptions");
  var group     = document.getElementById("colorGroup");
  container.innerHTML = "";

  if (!colorsStr) {
    group.style.display = "none";
    return;
  }
  group.style.display = "flex";

  var colors = colorsStr.split(",");
  colors.forEach(function(colorRaw) {
    var color = colorRaw.trim();
    var btn   = document.createElement("button");
    btn.type  = "button";
    btn.className = "color-btn";
    btn.dataset.color = color;
    btn.innerHTML =
      '<div class="color-circle" style="background:' + (COLOR_MAP[color] || "#ccc") + '"></div>' +
      '<span class="color-label">' + color + '</span>';
    btn.onclick = function() {
      document.querySelectorAll(".color-btn").forEach(function(b) {
        b.classList.remove("selected");
      });
      btn.classList.add("selected");
      state.selectedColor = color;
      document.getElementById("colorError").textContent = "";
    };
    container.appendChild(btn);
  });
}

// ============================================================
// بناء أزرار المقاسات
// ============================================================
function buildSizeOptions(sizesStr) {
  var container = document.getElementById("sizeOptions");
  var group     = document.getElementById("sizeGroup");
  container.innerHTML = "";

  if (!sizesStr) {
    group.style.display = "none";
    return;
  }
  group.style.display = "flex";

  var sizes = sizesStr.split(",");
  sizes.forEach(function(sizeRaw) {
    var size = sizeRaw.trim();
    var btn  = document.createElement("button");
    btn.type = "button";
    btn.className = "size-btn";
    btn.textContent = size;
    btn.onclick = function() {
      document.querySelectorAll(".size-btn").forEach(function(b) {
        b.classList.remove("selected");
      });
      btn.classList.add("selected");
      state.selectedSize = size;
      document.getElementById("sizeError").textContent = "";
    };
    container.appendChild(btn);
  });
}

// ============================================================
// الكمية
// ============================================================
function changeQty(delta) {
  state.quantity = Math.max(1, Math.min(10, state.quantity + delta));
  document.getElementById("qtyDisplay").textContent = state.quantity;
  updatePriceSummary();
}

// ============================================================
// تحديث ملخص الأسعار
// ============================================================
function updatePriceSummary() {
  var product = state.currentProduct;
  if (!product) return;

  var productPrice = parseInt(product.Price) * state.quantity;
  var wilaya       = document.getElementById("wilaya").value;

  if (wilaya && WILAYAS_DATA[wilaya]) {
    state.deliveryPrice = WILAYAS_DATA[wilaya].price;
    document.getElementById("summaryDeliveryPrice").textContent =
      state.deliveryPrice.toLocaleString() + " دج";
    document.getElementById("summaryDeliveryPrice").style.color = "#e91e8c";
  } else {
    state.deliveryPrice = 0;
    document.getElementById("summaryDeliveryPrice").textContent = "اختر الولاية";
    document.getElementById("summaryDeliveryPrice").style.color = "#9ca3af";
  }

  document.getElementById("summaryProductPrice").textContent =
    productPrice.toLocaleString() + " دج";

  document.getElementById("summaryTotal").textContent =
    state.deliveryPrice > 0
      ? (productPrice + state.deliveryPrice).toLocaleString() + " دج"
      : "--";
}

// ============================================================
// إغلاق نافذة الطلب
// ============================================================
function closeOrderModal() {
  document.getElementById("orderModal").classList.add("hidden");
  document.body.style.overflow = "";
}

document.getElementById("orderModal").addEventListener("click", function(e) {
  if (e.target === this) closeOrderModal();
});

// ============================================================
// إرسال الطلب
// ============================================================
document.getElementById("orderForm").addEventListener("submit", async function(e) {
  e.preventDefault();
  if (!validateForm()) return;

  var product      = state.currentProduct;
  var wilaya       = document.getElementById("wilaya").value;
  var commune      = document.getElementById("commune").value;
  var productPrice = parseInt(product.Price) * state.quantity;
  var total        = productPrice + state.deliveryPrice;

  var orderData = {
    name:          document.getElementById("customerName").value.trim(),
    phone:         document.getElementById("customerPhone").value.trim(),
    wilaya:        wilaya,
    commune:       commune,
    address:       document.getElementById("address").value.trim(),
    product:       product.Name,
    color:         state.selectedColor || "غير محدد",
    size:          state.selectedSize  || "غير محدد",
    quantity:      state.quantity,
    deliveryPrice: state.deliveryPrice,
    totalPrice:    total,
  };

  var btn = document.getElementById("submitBtn");
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';

  try {
    var res  = await fetch(window.API_URL + "/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    });
    var json = await res.json();

    if (json.success) {
      closeOrderModal();
      document.getElementById("successModal").classList.remove("hidden");
    } else {
      showToast(json.error || "حدث خطأ", "error");
    }
  } catch (err) {
    showToast("تعذر الاتصال بالخادم", "error");
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> تأكيد الطلب 💖';
  }
});

// ============================================================
// التحقق من النموذج
// ============================================================
function validateForm() {
  var valid   = true;
  clearErrors();

  var name    = document.getElementById("customerName").value.trim();
  var phone   = document.getElementById("customerPhone").value.trim();
  var wilaya  = document.getElementById("wilaya").value;
  var commune = document.getElementById("commune").value;
  var address = document.getElementById("address").value.trim();

  if (name.length < 3) {
    showError("nameError", "customerName", "الاسم يجب أن يكون 3 أحرف على الأقل");
    valid = false;
  }
  if (!/^(05|06|07)\d{8}$/.test(phone)) {
    showError("phoneError", "customerPhone", "رقم هاتف جزائري صحيح مطلوب (05/06/07)");
    valid = false;
  }
  if (!wilaya) {
    showError("wilayaError", "wilaya", "اختر الولاية");
    valid = false;
  }
  if (!commune) {
    showError("communeError", "commune", "اختر البلدية");
    valid = false;
  }
  if (address.length < 5) {
    showError("addressError", "address", "أدخل عنواناً تفصيلياً");
    valid = false;
  }

  var colorGroup = document.getElementById("colorGroup");
  if (colorGroup.style.display !== "none" && !state.selectedColor) {
    document.getElementById("colorError").textContent = "اختر لوناً";
    valid = false;
  }
  var sizeGroup = document.getElementById("sizeGroup");
  if (sizeGroup.style.display !== "none" && !state.selectedSize) {
    document.getElementById("sizeError").textContent = "اختر مقاساً";
    valid = false;
  }

  return valid;
}

function showError(errorId, fieldId, message) {
  document.getElementById(errorId).textContent = message;
  var field = document.getElementById(fieldId);
  if (field) field.classList.add("error");
}

function clearErrors() {
  document.querySelectorAll(".field-error").forEach(function(el) {
    el.textContent = "";
  });
  document.querySelectorAll(".error").forEach(function(el) {
    el.classList.remove("error");
  });
}

// ============================================================
// إغلاق نافذة النجاح
// ============================================================
function closeSuccessModal() {
  document.getElementById("successModal").classList.add("hidden");
}

// ============================================================
// Toast
// ============================================================
function showToast(message, type) {
  var old = document.querySelector(".toast");
  if (old) old.remove();

  var toast = document.createElement("div");
  toast.className = "toast " + (type || "success");
  toast.textContent = message;
  document.body.appendChild(toast);

  requestAnimationFrame(function() {
    requestAnimationFrame(function() {
      toast.classList.add("show");
    });
  });

  setTimeout(function() {
    toast.classList.remove("show");
    setTimeout(function() { toast.remove(); }, 300);
  }, 3500);
}
