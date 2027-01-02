const el = id => document.getElementById(id);
let lang = localStorage.getItem("lang") || "ar";
const WA = "201555181614";
function go(id) { document.querySelectorAll('.drop').forEach(d => d.classList.remove('open')); el(id).scrollIntoView({ behavior: 'smooth' }) }
function toggleDrop(e, a) { e.preventDefault(); e.stopPropagation(); let d = a.parentElement, was = d.classList.contains('open'); document.querySelectorAll('.drop').forEach(x => x.classList.remove('open')); if (!was) d.classList.add('open') }
document.addEventListener('click', () => document.querySelectorAll('.drop').forEach(d => d.classList.remove('open')));
const specEn = { "جراحة": "Surgery", "باطنة": "Internal Medicine", "نساء وتوليد": "Obstetrics and Gynecology", "أطفال": "Pediatrics", "عظام": "Orthopedics", "مخ وأعصاب": "Neurology", "نفسية": "Psychiatry", "أخصائي نفسي إكلينيكي": "Clinical Psychology", "أنف وأذن": "ENT", "جلدية": "Dermatology", "تغذية": "Nutrition", "معمل": "Laboratory", "أخرى": "Other" };
const icons = { "جراحة": "🩺", "باطنة": "💊", "نساء وتوليد": "🤰", "أطفال": "👶", "عظام": "🦴", "مخ وأعصاب": "🧠", "نفسية": "💬", "أخصائي نفسي إكلينيكي": "🧩", "أنف وأذن": "👂", "جلدية": "✨", "تغذية": "🥗", "معمل": "🧪", "أخرى": "🏥" };
const CLINIC_LOGO = "images/2ad7fed6-0208-42ef-9af3-4d9bd4dfe3d6.jpg";
const doctorImageMap = [
  "images/doctor-tarek.png",
  CLINIC_LOGO,
  "images/د محمد ابو عيسى.JPG",
  "images/د اشرف مطاريد (1).JPG",
  "images/د عمر اسامه.JPG",
  "images/د احمد بلال.JPG",
  "images/د محمود صوان.JPG",
  "images/د مروه العربي.JPG",
  "images/د منال العطار.JPG",
  CLINIC_LOGO,
  "images/د احمد الدمنهوري.JPG",
  "images/د احمد سراج.JPG",
  "images/د اسراء زايد.JPG",
  "images/د مصطفى ابوعلو.JPG",
  CLINIC_LOGO,
  "images/د محمد الحاطي.JPG",
  "images/د سارة باظه.jpg",
  CLINIC_LOGO,
  "images/د احمد الكاشف.png",
  "images/د عماد شاهين.JPG",
  "images/د احمد عبدالعظيم.JPG",
  "images/د محمد الجوهري.JPG",
  "images/د عادل عبدالقادر.JPG",
  "images/د مارفيل سعد.JPG",
  "images/د تقى شلبي.JPG",
  "images/د اسراء ابوالعينين.JPG",
  "images/د نور ابراهيم.JPG",
  CLINIC_LOGO,
  "images/د الاء فراج.JPG",
  "images/د الهام عبدالعزيز.JPG",
  "images/د رولا رجب.JPG",
  "images/د بدرية حبشي.JPG",
  "images/د لمياء المسيري المعمل.jpg"
];
const defaultDoctors = [
  [ "د. طارق شكري أبو علو", "Dr. Tarek Shokry Abu Alou", "جراحة",
    "استشاري أول جراحة المناظير المتقدمة وجراحات السمنة المفرطة. وعضو كلية الجراحين الملكية البريطانية (لندن). الدكتور متخصص في الحالات التالية: إصلاح الفتق بالمنظار (الإربي - السري - الجارسري - الجراحي) مع تجميل السرة بالمنظار. إصلاح فتق الحجاب الحاجز وجراحات ارتجاع المريء بالمنظار. جراحات السمنة المفرطة (تكميم المعدة، تحويل المسار الكلاسيكي، تحويل المسار المصغر). استئصال أورام القولون بالمنظار. استئصال المرارة واستكشاف القنوات المرارية بالمنظار. استئصال الزائدة الدودية بالمنظار. استئصال دوالي الخصية المعلقة بالمنظار، تثبيت الخصية المعلقة بالمنظار.",
    "Senior Consultant of Advanced Laparoscopic Surgery and Bariatric Surgery. Member of the Royal College of Surgeons (London). The doctor specializes in: Laparoscopic hernia repair (inguinal, umbilical, paraumbilical, and incisional) with laparoscopic umbilical cosmetic repair. Laparoscopic hiatal hernia repair and gastroesophageal reflux surgery. Bariatric surgery (sleeve gastrectomy, classic gastric bypass, and mini gastric bypass). Laparoscopic colon tumor resection. Laparoscopic gallbladder removal and bile duct exploration. Laparoscopic appendectomy. Laparoscopic varicocele repair and orchiopexy for undescended testicle." ],
  [ "د. أحمد عصام", "Dr. Ahmed Essam", "أخرى" ], [ "د. محمد أبو عيسى", "Dr. Mohamed Abu Eissa", "جراحة" ], [ "د. أشرف مطاريد", "Dr. Ashraf Matarid", "جراحة" ],
  [ "د. عمر أسامة", "Dr. Omar Osama", "باطنة" ], [ "د. أحمد بلال", "Dr. Ahmed Bilal", "باطنة" ], [ "د. محمود صوان", "Dr. Mahmoud Sawan", "أخرى" ], [ "د. مروة العربي", "Dr. Marwa El Arabi", "باطنة" ],
  [ "د. منال العطار", "Dr. Manal El Attar", "نساء وتوليد" ], [ "د. إيمان موسى", "Dr. Eman Moussa", "نساء وتوليد" ], [ "د. أحمد الدمنهوري", "Dr. Ahmed El Damanhoury", "نساء وتوليد" ], [ "د. أحمد سراج أبو علو", "Dr. Ahmed Serag Abu Alou", "نساء وتوليد" ],
  [ "د. إسراء زايد", "Dr. Esraa Zayed", "أخرى" ], [ "د. مصطفى أبو علو", "Dr. Mostafa Abu Alou", "أطفال" ], [ "د. أسامة سيف", "Dr. Osama Seif", "أطفال" ], [ "د. محمد الحايط", "Dr. Mohamed El Hayet", "أطفال" ],
  [ "د. سارة رضا باظة", "Dr. Sara Reda Baza", "أطفال" ], [ "د. أحمد مرعي", "Dr. Ahmed Marei", "عظام" ], [ "د. أحمد الكاشف", "Dr. Ahmed El Kashef", "عظام" ], [ "د. عماد شاهين", "Dr. Emad Shahin", "مخ وأعصاب" ],
  [ "د. أحمد عبد العظيم", "Dr. Ahmed Abdel Azim", "أخرى" ], [ "د. محمد الجوهري", "Dr. Mohamed El Gohary", "نفسية" ], [ "د. عادل عبد القادر", "Dr. Adel Abdel Kader", "أخرى" ], [ "د. مارفيل سعد", "Dr. Marvel Saad", "أخصائي نفسي إكلينيكي" ],
  [ "د. تقى شلبي", "Dr. Toqa Shalaby", "أنف وأذن" ], [ "د. إسراء أبو العنين", "Dr. Esraa Abu El Enin", "جلدية" ], [ "د. نور إبراهيم", "Dr. Nour Ibrahim", "أخرى" ], [ "د. خالد الشرنوبي", "Dr. Khaled El Sharnoby", "أخرى" ],
  [ "د. آلاء فراج", "Dr. Alaa Farag", "أخرى" ], [ "د. إلهام عبد العزيز", "Dr. Elham Abdel Aziz", "أخرى" ], [ "د. رولا رجب", "Dr. Rola Ragab", "تغذية" ], [ "د. بدرية الحبشي", "Dr. Badria El Habashy", "أخرى" ],
  [ "د. لمياء أحمد المسيري", "Dr. Lamyaa Ahmed El Mesiry", "معمل", "استشاري الباثولوجيا الإكلينيكية", "Consultant of Clinical Pathology" ]
].map((d, i) => ({ name: d[ 0 ], nameEn: d[ 1 ], spec: d[ 2 ], specEn: specEn[ d[ 2 ] ], degree: "", degreeEn: "", exp: "", expEn: "", time: "", timeEn: "", title: d[ 3 ] || "", titleEn: d[ 4 ] || "", img: doctorImageMap[ i ] || CLINIC_LOGO }));
let doctors;
try { doctors = JSON.parse(localStorage.getItem("talaDoctors3")) || defaultDoctors } catch (e) { doctors = defaultDoctors }
let specs = [ ...new Set(doctors.map(d => d.spec)) ];
const dn = d => lang == "ar" ? d.name : d.nameEn;
const ds = d => lang == "ar" ? d.spec : d.specEn;
const sn = s => lang == "ar" ? s : (specEn[ s ] || (doctors.find(d => d.spec == s) || {}).specEn || s);
function toggleDark() { document.body.classList.toggle('dark'); localStorage.setItem("dark", document.body.classList.contains('dark')); applyLang() }
function toggleLang() { lang = lang == "ar" ? "en" : "ar"; localStorage.setItem("lang", lang); applyLang() }
el("langBtn").addEventListener("click", toggleLang);
el("darkBtn").addEventListener("click", toggleDark);
function applyLang() {
  specs = [ ...new Set(doctors.map(d => d.spec)) ];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang == "ar" ? "rtl" : "ltr";
  document.title = lang == "ar" ? "عيادات تالا التخصصية | دمنهور" : "Tala Specialized Clinics | Damanhour";
  el("langBtn").textContent = lang == "ar" ? "English" : "العربية";
  el("darkBtn").textContent = document.body.classList.contains('dark') ? (lang == "ar" ? "الوضع النهاري ☀️" : "Light Mode ☀️") : (lang == "ar" ? "الوضع الليلي 🌙" : "Dark Mode 🌙");
  document.querySelectorAll("[data-ar]").forEach(e => { e.textContent = e.getAttribute("data-" + lang) });
  document.querySelectorAll("[data-ph-ar]").forEach(e => { e.placeholder = e.getAttribute("data-ph-" + lang) });
  el("search").placeholder = lang == "ar" ? "ابحث باسم الطبيب أو التخصص" : "Search by doctor or specialty";
  el("statDoctors").textContent = doctors.length + "+";
  el("statSpecs").textContent = specs.length + "+";
  el("deptBtns").innerHTML = `<button onclick="filterDept('الكل')">${lang == "ar" ? "كل الأقسام" : "All Departments"}</button>` + specs.map(s => `<button onclick="filterDept('${s}')">${icons[ s ] || "🏥"} ${sn(s)}</button>`).join("");
  el("deptGrid").innerHTML = specs.map(s => `<div class="card dept" onclick="filterDept('${s}')"><i>${icons[ s ] || "🏥"}</i><h3>${sn(s)}</h3><p class="meta">${doctors.filter(d => d.spec == s).length} ${lang == "ar" ? "طبيب" : "Doctors"}</p><span class="btn">${lang == "ar" ? "عرض الأطباء" : "View Doctors"}</span></div>`).join("");
  el("sideFilters").innerHTML = `<label><input type="radio" name="spec" checked onchange="filterDept('الكل')"> ${lang == "ar" ? "كل التخصصات" : "All Specialties"} (${doctors.length})</label>` + specs.map(s => `<label><input type="radio" name="spec" onchange="filterDept('${s}')"> ${sn(s)} (${doctors.filter(d => d.spec == s).length})</label>`).join("");
  el("pdept").innerHTML = specs.map(s => `<option value="${sn(s)}">${sn(s)}</option>`).join("");
  el("followDoctor").innerHTML = doctors.map(d => `<option>${dn(d)} - ${ds(d)}</option>`).join("");
  el("adminSelect").innerHTML = doctors.map((d, i) => `<option value="${i}">${dn(d)} - ${ds(d)}</option>`).join("");
  el("docTitle").textContent = lang == "ar" ? "الأطباء" : "Doctors";
  show(doctors);
}
function show(list) {
  el("docGrid").innerHTML = list.map(d => `<div class="card clickable" onclick="profile(${doctors.indexOf(d)})">
<img src="${d.img}"><div><p>⭐ 4.9</p><h3>${dn(d)}</h3>
<p class="spec">${ds(d)}</p>
<p class="meta">${lang == "ar" ? "دمنهور" : "Damanhour"}</p>
<span class="btn">${lang == "ar" ? "عرض المزيد ←" : "View More →"}</span>
</div></div>`).join("")
    || `<p>${lang == "ar" ? "لا يوجد أطباء في هذا التخصص حاليا" : "No doctors in this specialty currently"}</p>`
}
function filterDept(s) { el("docTitle").textContent = s == "الكل" ? (lang == "ar" ? "الأطباء" : "Doctors") : sn(s); show(s == "الكل" ? doctors : doctors.filter(d => d.spec == s)); go('doctors') }
function profile(i) {
  let d = doctors[ i ];
  let msg = (lang == "ar" ? "أرغب في الحجز مع " : "I would like to book with ") + dn(d);
  el("modalBox").innerHTML = `<img src="${d.img}"><div>
<h2>${dn(d)}</h2><p class="spec">${ds(d)}</p>
<p>${lang == "ar" ? (d.degree || "") : (d.degreeEn || "")}</p>
<p>${lang == "ar" ? (d.exp || "") : (d.expEn || "")}</p>
<p>${lang == "ar" ? d.title : d.titleEn}</p>
<p>${lang == "ar" ? (d.time || "يتم تأكيد المواعيد عند الحجز") : (d.timeEn || "Appointments are confirmed upon booking")}</p>
<a class="btn green" target="_blank" href="https://wa.me/${WA}?text=${encodeURIComponent(msg)}">${lang == "ar" ? "احجز عبر واتساب" : "Book via WhatsApp"}</a>
<button class="btn blue" onclick="document.getElementById('modal').style.display='none'">${lang == "ar" ? "إغلاق" : "Close"}</button>
</div>`;
  el("modal").style.display = "block"
}
function openPhoto(src) {
  el("modalBox").innerHTML = `<img src="${src}" style="height:auto;max-height:80vh;object-fit:contain"><div>
<button class="btn blue" onclick="document.getElementById('modal').style.display='none'">${lang == "ar" ? "إغلاق" : "Close"}</button>
</div>`;
  el("modal").style.display = "block"
}
const placePhotoNums = [1,2,3,4,5,6,7,8,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24];
el("placePhotosGrid").innerHTML = placePhotoNums.map(n => `<img src="images/${n}.jpg" loading="lazy" onclick="openPhoto(this.src)">`).join("");
el("search").addEventListener("input", function() { let q = this.value.toLowerCase(); show(doctors.filter(d => (d.name + d.spec + d.nameEn + d.specEn).toLowerCase().includes(q))) });
function book(e, form) {
  e.preventDefault();
  let f = new FormData(form), lines = [ lang == "ar" ? "طلب حجز من موقع عيادات تالا" : "Booking request from Tala Clinics website" ];
  for (let [ k, v ] of f.entries()) { if (v) lines.push(k + ": " + v) }
  window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
}
function previewOnly(input, target) {
  let files = [ ...input.files ];
  el(target).innerHTML = "";
  el(target).style.display = "grid";
  el(target).style.gridTemplateColumns = "repeat(auto-fill,minmax(140px,1fr))";
  el(target).style.gap = "10px";
  files.forEach(function(f) {
    let r = new FileReader();
    r.onload = function() {
      let img = document.createElement("img");
      img.src = r.result;
      img.style.width = "100%";
      img.style.height = "180px";
      img.style.objectFit = "cover";
      img.style.borderRadius = "12px";
      img.style.display = "block";
      el(target).appendChild(img);
    };
    r.readAsDataURL(f);
  });
}
async function sendFiles(id) {
  let files = [ ...el(id).files ];
  if (!files.length) { alert(lang == "ar" ? "اختر الصور الأول" : "Choose images first"); return }
  let text = lang == "ar" ? "صور تحاليل مرسلة من موقع عيادات تالا، يرجى اختيار واتساب ثم رقم العيادات 01555181614" : "Lab images from Tala Clinics website. Please choose WhatsApp, then the clinic number 01555181614";
  if (navigator.canShare && navigator.canShare({ files })) {
    try { await navigator.share({ files: files, title: "Tala Clinics", text: text }); return } catch (e) { if (e.name == "AbortError") return }
  }
  alert(lang == "ar" ? "المتصفح لا يدعم إرسال الملفات مباشرة، سيتم فتح واتساب ويرجى إرفاق الصور يدويا من علامة المشبك" : "This browser cannot send files directly. WhatsApp will open, please attach the images manually");
  window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(text), "_blank");
}
function togglePass() { let p = el("adminPass"); p.type = p.type == "password" ? "text" : "password" }
el("adminPass").addEventListener("keydown", function(e) { if (e.key == "Enter") adminLogin() });
function adminLogin() {
  if (el("adminPass").value.trim() == "123") { el("adminMsg").textContent = ""; el("adminPanel").style.display = "block"; loadDoctor(); go('adminPanel') }
  else el("adminMsg").textContent = lang == "ar" ? "رمز الإدارة غير صحيح" : "Incorrect admin code";
}
function fingerprintLogin() { alert(lang == "ar" ? "يرجى استخدام رمز الإدارة 123 للدخول، وتفعيل البصمة يحتاج إعدادا على السيرفر" : "Please use admin code 123. Fingerprint login requires server setup") }
function adminLogout() { el("adminPanel").style.display = "none"; el("adminPass").value = ""; go('contact') }
function loadDoctor() {
  let d = doctors[ el("adminSelect").value ]; if (!d) return;
  el("aName").value = d.name || ""; el("aNameEn").value = d.nameEn || "";
  el("aSpec").value = d.spec || ""; el("aSpecEn").value = d.specEn || "";
  el("aDegree").value = d.degree || ""; el("aDegreeEn").value = d.degreeEn || "";
  el("aExp").value = d.exp || ""; el("aExpEn").value = d.expEn || "";
  el("aTime").value = d.time || ""; el("aTimeEn").value = d.timeEn || "";
  el("aTitle").value = d.title || ""; el("aTitleEn").value = d.titleEn || "";
  el("aImg").value = d.img || "";
  el("aImgPreview").src = d.img || "";
}
function pickDoctorImage(input) {
  let f = input.files[ 0 ]; if (!f) return;
  let r = new FileReader();
  r.onload = function() { el("aImg").value = r.result; el("aImgPreview").src = r.result };
  r.readAsDataURL(f);
}
function readDoctor() {
  return {
    name: el("aName").value, nameEn: el("aNameEn").value,
    spec: el("aSpec").value, specEn: el("aSpecEn").value,
    degree: el("aDegree").value, degreeEn: el("aDegreeEn").value,
    exp: el("aExp").value, expEn: el("aExpEn").value,
    time: el("aTime").value, timeEn: el("aTimeEn").value,
    title: el("aTitle").value, titleEn: el("aTitleEn").value,
    img: el("aImg").value || CLINIC_LOGO
  }
}
function persist(msg) { localStorage.setItem("talaDoctors3", JSON.stringify(doctors)); applyLang(); loadDoctor(); el("adminSaveMsg").textContent = msg }
function saveDoctor() { doctors[ el("adminSelect").value ] = readDoctor(); persist(lang == "ar" ? "تم حفظ التعديل بنجاح" : "Changes saved successfully") }
function addDoctor() { doctors.push(readDoctor()); persist(lang == "ar" ? "تمت إضافة الطبيب بنجاح" : "Doctor added successfully"); el("adminSelect").value = doctors.length - 1; loadDoctor() }
function deleteDoctor() { if (confirm(lang == "ar" ? "هل تريد حذف هذا الطبيب؟" : "Delete this doctor?")) { doctors.splice(el("adminSelect").value, 1); persist(lang == "ar" ? "تم حذف الطبيب" : "Doctor deleted") } }
function resetDoctors() { doctors = JSON.parse(JSON.stringify(defaultDoctors)); persist(lang == "ar" ? "تمت استعادة البيانات الأصلية" : "Original data restored") }
if (localStorage.getItem("dark") == "true") document.body.classList.add('dark');
applyLang();

// ===== سلايدر العروض =====
const offerImages = [
  'images/22.jpg',
  'images/1.jpg',
  'images/2.jpg',
  'images/12.jpg',
  'images/15.jpg'
];
let offerIndex = 0;
const offerImg = document.getElementById('offerImg');

function slide(dir) {
  offerIndex = (offerIndex + dir + offerImages.length) % offerImages.length;
  offerImg.style.opacity = 0;
  setTimeout(() => {
    offerImg.src = offerImages[offerIndex];
    offerImg.style.opacity = 1;
  }, 200);
}
setInterval(() => slide(1), 4000);


