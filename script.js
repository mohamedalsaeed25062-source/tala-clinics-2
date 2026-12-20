function show(id, el) { document.querySelectorAll('.section').forEach(s => s.classList.remove('active')); document.getElementById(id).classList.add('active'); if (el) { document.querySelectorAll('.nav button').forEach(b => b.classList.remove('active')); el.classList.add('active') } window.scrollTo(0, 0); if (id === 'followups') renderFollowups(); if (id === 'adminBookings') renderBookings(); }
let isEn = localStorage.getItem('talaLang') === 'en';
function T(ar, en) { return isEn ? en : ar; }
function applyLang() {
    document.documentElement.lang = isEn ? 'en' : 'ar'; document.body.dir = isEn ? 'ltr' : 'rtl';
    document.getElementById('langBtn').innerText = isEn ? 'العربية' : 'English';
    document.getElementById('darkBtn').innerText = document.body.classList.contains('dark') ? (isEn ? 'Light Mode ☀️' : 'الوضع الفاتح ☀️') : (isEn ? 'Dark Mode 🌙' : 'الوضع الليلي 🌙');
    document.querySelectorAll('[data-ar]').forEach(el => { if (el.tagName === 'OPTION') { el.textContent = isEn ? el.getAttribute('data-en') : el.getAttribute('data-ar'); return; } el.querySelectorAll('[data-ar]').forEach(inner => { if (inner.tagName === 'OPTION') inner.textContent = isEn ? inner.getAttribute('data-en') : inner.getAttribute('data-ar'); else if (!inner.querySelector('[data-ar]')) inner.textContent = isEn ? inner.getAttribute('data-en') : inner.getAttribute('data-ar'); }); if (!el.querySelector('[data-ar]') && !el.querySelector('img') && !el.querySelector('input')) { el.textContent = isEn ? el.getAttribute('data-en') : el.getAttribute('data-ar'); } });
    document.querySelectorAll('select option[data-ar]').forEach(o => { o.textContent = isEn ? o.getAttribute('data-en') : o.getAttribute('data-ar') });
    let ph = { search: ['ابحث باسم الطبيب أو التخصص...', 'Search by doctor or specialty...'], followSearch: ['ابحث باسم المريض أو رقم الهاتف...', 'Search by patient name or phone...'], patientPhoneSearch: ['بحث برقم الهاتف', 'Search by phone'], bookFirstName: ['الاسم الأول *', 'First Name *'], bookLastName: ['الاسم الأخير', 'Last Name'], bookPhone: ['رقم التليفون * - الادمن هيتصل بيك عليه', 'Phone * - Admin will call you'], bookEmail: ['الايميل', 'Email'], bookNotes: ['بتشتكي من ايه؟ اكتب الأعراض هنا...', 'What are you complaining of?'], labFirstName: ['الاسم الأول *', 'First Name *'], labLastName: ['الاسم الأخير', 'Last Name'], labPhone: ['رقم التليفون * - الادمن هيتصل بيك عليه', 'Phone * - Admin will call you'], labEmail: ['الايميل', 'Email'], labNotes: ['بتشتكي من ايه؟ اكتب الأعراض هنا...', 'What are you complaining of?'], fName: ['اسم المريض *', 'Patient Name *'], fPhone: ['رقم هاتف المريض *', 'Patient Phone *'], fNotes: ['ملاحظات الطبيب - العلاج - التحاليل المطلوبة', 'Doctor notes - Treatment - Tests'], cfName: ['اسم المريض *', 'Patient Name *'], cfPhone: ['رقم هاتف المريض *', 'Patient Phone *'], cfNotes: ['بتشتكي من ايه دلوقتي؟ اكتب الأعراض هنا... / العلاج اللي بتاخده', 'What are you complaining of now? / Your medication'], newName: ['اسم الطبيب عربي', 'Doctor Name Arabic'], newNameEn: ['Doctor Name in English', 'Doctor Name in English'], newSpec: ['التخصص عربي', 'Specialty Arabic'], newSpecEn: ['Specialty in English', 'Specialty in English'], newPrice: ['سعر الكشف - مثال: 220 جنيه', 'Consultation Price - e.g. 220 EGP'], newPriceEn: ['Price in English - مثال: 220 EGP', 'Price in English'], newFollowPrice: ['سعر المتابعة', 'Follow-up Price'], newFollowPriceEn: ['Follow-up Price in English', 'Follow-up Price in English'], newExp: ['الخبرة عربي', 'Experience Arabic'], newExpEn: ['Experience in English', 'Experience in English'], newTime: ['مواعيد العمل عربي', 'Working Hours Arabic'], newTimeEn: ['Working Hours in English', 'Working Hours in English'], newAbout: ['نبذة عن الطبيب عربي', 'About Doctor Arabic'], newAboutEn: ['About Doctor in English', 'About Doctor in English'], newDegreeEn: ['Degree in English', 'Degree in English'], newImg: ['سيتم ملؤه تلقائيا عند اختيار صورة', 'Auto-filled when you choose a photo'], adminPass: ['كلمة المرور - أول مرة فقط', 'Password - First time only'] };
    Object.keys(ph).forEach(id => { let e = document.getElementById(id); if (e) e.placeholder = T(ph[id][0], ph[id][1]) });
    localStorage.setItem('talaLang', isEn ? 'en' : 'ar'); let fn = document.getElementById('featuredName'); if (fn && doctors[0]) fn.textContent = dName(doctors[0]); renderCatButtons(); renderDoctors(); renderFollowups(); renderBookings(); renderOffers();
}
function toggleLang() { isEn = !isEn; applyLang(); }
function toggleDark() { let d = document.body.classList.toggle('dark'); localStorage.setItem('talaDark', d ? '1' : '0'); let btn = document.getElementById('darkBtn'); if (btn) btn.innerText = d ? (isEn ? 'Light Mode ☀️' : 'الوضع الفاتح ☀️') : (isEn ? 'Dark Mode 🌙' : 'الوضع الليلي 🌙'); }
if (localStorage.getItem('talaDark') === '1') { document.body.classList.add('dark'); }
let ADMIN_PASS = "tala123", isAdmin = false, editingId = null;
function enterAdmin() { isAdmin = true; sessionStorage.setItem('talaAdminTemp', '1'); document.getElementById('adminLogin').style.display = "none"; document.getElementById('adminForm').style.display = "block"; document.getElementById('passMsg').innerText = ""; document.getElementById('deleteDocBtn').style.display = "block"; document.getElementById('editDocBtn').style.display = "block"; document.getElementById('followFormBox').style.display = "block"; document.getElementById('followLoginHint').style.display = "none"; document.getElementById('navBookings').style.display = "inline-block"; renderAdminList(); renderFollowups(); renderBookings(); }
function checkAdminPass() { let p = document.getElementById('adminPass').value.trim(); if (p === ADMIN_PASS) { localStorage.setItem('talaFingerRegistered', '1'); enterAdmin(); alert(T("✅ تم تسجيل الدخول كمسؤول", "✅ Logged in as admin")) } else document.getElementById('passMsg').innerText = T("كلمة المرور غير صحيحة - كلمة المرور هي tala123", "Wrong password - Password is tala123") }
async function loginWithFingerprint() { if (localStorage.getItem('talaFingerRegistered') !== '1') { document.getElementById('fingerMsg').innerText = T("لم يتم تسجيل بصمة بعد، ادخل بكلمة المرور أول مرة", "No fingerprint yet, login with password first"); return } try { if (window.PublicKeyCredential && navigator.credentials) { await navigator.credentials.get({ publicKey: { challenge: new Uint8Array(32), timeout: 60000, userVerification: "required" } }); enterAdmin() } else if (confirm(T("اضغط موافق للدخول بالبصمة", "Press OK to login with fingerprint"))) enterAdmin() } catch (e) { document.getElementById('fingerMsg').innerText = T("تم إلغاء البصمة، ادخل بكلمة المرور", "Fingerprint cancelled, login with password") } }
function resetFingerprint() { localStorage.removeItem('talaFingerRegistered'); document.getElementById('fingerMsg').innerText = T("تم مسح البصمة", "Fingerprint cleared") }
function logoutAdmin() { isAdmin = false; sessionStorage.removeItem('talaAdminTemp'); document.getElementById('adminLogin').style.display = "block"; document.getElementById('adminForm').style.display = "none"; document.getElementById('deleteDocBtn').style.display = "none"; document.getElementById('editDocBtn').style.display = "none"; document.getElementById('followFormBox').style.display = "none"; document.getElementById('followLoginHint').style.display = "block"; document.getElementById('navBookings').style.display = "none"; document.getElementById('adminPass').value = ""; cancelEdit(); renderFollowups(); }
if (sessionStorage.getItem('talaAdminTemp') === '1') { setTimeout(() => { isAdmin = true; document.getElementById('adminLogin').style.display = "none"; document.getElementById('adminForm').style.display = "block"; document.getElementById('deleteDocBtn').style.display = "block"; document.getElementById('editDocBtn').style.display = "block"; document.getElementById('followFormBox').style.display = "block"; document.getElementById('followLoginHint').style.display = "none"; document.getElementById('navBookings').style.display = "inline-block"; renderAdminList(); renderFollowups() }, 100) }
function cleanImage(img) { if (!img) return ""; if (img.startsWith("data:") && img.length > 500000) return ""; return img; }
function clearStorageAndReload() { if (confirm(T("تنظيف المساحة وإعادة الأطباء الأصليين؟", "Clear storage and restore original doctors?"))) { localStorage.clear(); location.reload() } }
function uploadDoctorImage(inp) { let f = inp.files[0]; if (!f) return; let reader = new FileReader(); reader.onload = function (e) { let img = new Image(); img.onload = function () { let canvas = document.createElement('canvas'); let max = 400; let w = img.width, h = img.height; if (w > h) { if (w > max) { h = h * max / w; w = max } } else { if (h > max) { w = w * max / h; h = max } } canvas.width = w; canvas.height = h; canvas.getContext('2d').drawImage(img, 0, 0, w, h); let small = canvas.toDataURL('image/jpeg', 0.6); document.getElementById('newImg').value = small; let p = document.getElementById('newImgPreview'); p.src = small; p.style.display = "block"; alert(T("✅ تمت إضافة الصورة - اضغط الآن 💾 حفظ التعديل", "✅ Photo added - Now click Save Edit")); }; img.src = e.target.result; }; reader.readAsDataURL(f); }
function uploadCertImage(inp, num) { let f = inp.files[0]; if (!f) return; let reader = new FileReader(); reader.onload = function (e) { let img = new Image(); img.onload = function () { let canvas = document.createElement('canvas'); let max = 500; let w = img.width, h = img.height; if (w > max) { h = h * max / w; w = max } canvas.width = w; canvas.height = h; canvas.getContext('2d').drawImage(img, 0, 0, w, h); let small = canvas.toDataURL('image/jpeg', 0.6); document.getElementById('newCertImg' + num).value = small; showCertPreview(); }; img.src = e.target.result; }; reader.readAsDataURL(f); }
function showCertPreview() { let el = document.getElementById('certPreview'); if (!el) return; let a = document.getElementById('newCertImg1')?.value || ""; let b = document.getElementById('newCertImg2')?.value || ""; el.innerHTML = ""; if (a) el.innerHTML += `<img src="${a}">`; if (b) el.innerHTML += `<img src="${b}">`; }
let bookAnalysisImages = [], labAnalysisImages = [], followAnalysisImages = [];
function compressImage(file, cb) { let reader = new FileReader(); reader.onload = function (e) { let img = new Image(); img.onload = function () { let canvas = document.createElement('canvas'); let max = 800; let w = img.width, h = img.height; if (w > max) { h = h * max / w; w = max } canvas.width = w; canvas.height = h; canvas.getContext('2d').drawImage(img, 0, 0, w, h); cb(canvas.toDataURL('image/jpeg', 0.7)); }; img.src = e.target.result; }; reader.readAsDataURL(file); }
function uploadBookAnalysis(inp) { bookAnalysisImages = []; let files = Array.from(inp.files || []).slice(0, 5); let preview = document.getElementById('bookAnalysisPreview'); if (!preview) return; preview.innerHTML = "جاري تحميل الصور..."; let done = 0; if (files.length === 0) { preview.innerHTML = ""; return; } files.forEach(f => { compressImage(f, (small) => { bookAnalysisImages.push(small); done++; if (done === files.length) { preview.innerHTML = bookAnalysisImages.map(s => `<img src="${s}">`).join(''); } }) }) }
function uploadLabAnalysis(inp) { labAnalysisImages = []; let files = Array.from(inp.files || []).slice(0, 5); let preview = document.getElementById('labAnalysisPreview'); if (!preview) return; preview.innerHTML = "جاري تحميل الصور..."; let done = 0; if (files.length === 0) { preview.innerHTML = ""; return; } files.forEach(f => { compressImage(f, (small) => { labAnalysisImages.push(small); done++; if (done === files.length) { preview.innerHTML = labAnalysisImages.map(s => `<img src="${s}">`).join(''); } }) }) }
function uploadFollowAnalysis(inp) { followAnalysisImages = []; let files = Array.from(inp.files || []).slice(0, 5); let preview = document.getElementById('cfAnalysisPreview'); if (!preview) return; preview.innerHTML = "جاري تحميل الصور..."; let done = 0; if (files.length === 0) { preview.innerHTML = ""; return; } files.forEach(f => { compressImage(f, (small) => { followAnalysisImages.push(small); done++; if (done === files.length) { preview.innerHTML = followAnalysisImages.map(s => `<img src="${s}">`).join(''); } }) }) }
function catEN(cat) { let m = { "جراحة": "Surgery", "باطنة": "Internal Medicine", "نساء وتوليد": "Obstetrics & Gynecology", "أطفال": "Pediatrics", "عظام": "Orthopedics", "مخ وأعصاب": "Neurology", "نفسية": "Psychiatry", "جلدية": "Dermatology", "قلب": "Cardiology", "تغذية": "Nutrition", "أنف وأذن": "ENT", "علاج طبيعي": "Physiotherapy", "معمل": "Lab", "أخرى": "Other" }; return m[cat] || cat }
function catLabel(cat) { return isEn ? catEN(cat) : cat }
const doctorEN = { "د. طارق شكري أبو علو": { name: "Dr. Tarek Shokry Abu Allou", spec: "Senior Consultant General, Laparoscopic & Bariatric Surgery", time: "Daily except Thursday", price: "400 EGP", follow: "180 EGP", exp: "25+ Years Experience", degree: "Senior Consultant - PhD in Surgery", about: "Member of Royal College of Surgeons - Sleeve Gastrectomy - Gastric Bypass - Hernia - Gallbladder" }, "د. أحمد عصام": { name: "Dr. Ahmed Essam", spec: "General Surgeon", time: "Monday & Tuesday", price: "220 EGP", follow: "100 EGP", exp: "General Surgeon", degree: "General Surgeon", about: "General Surgeon at Damanhour Teaching Hospital" }, "د. محمد أبو عيسى": { name: "Dr. Mohamed Abu Eissa", spec: "Consultant General Surgery & Hemorrhoids Surgery", time: "Sunday Weekly", price: "300 EGP", follow: "140 EGP", exp: "Consultant", degree: "Consultant General Surgery", about: "Hemorrhoids & Fistula Laser Surgery" }, "د. استشاري المسالك البولية": { name: "Dr. Urology Consultant", spec: "Senior Consultant Urology & Laparoscopic Surgery", time: "Tuesday Weekly", price: "350 EGP", follow: "180 EGP", exp: "Senior Consultant", degree: "Senior Consultant Urology", about: "Prostatectomy - Stone Lithotripsy - Kidney Transplant" }, "د. عمر أسامة": { name: "Dr. Omar Osama", spec: "Specialist Internal Medicine, Rheumatology & Immunology", time: "Saturday & Tuesday", price: "250 EGP", follow: "120 EGP", exp: "Specialist", degree: "Specialist Internal Medicine", about: "Internal Medicine, Rheumatology & Immunology" }, "د. أحمد بلال": { name: "Dr. Ahmed Bilal", spec: "Consultant Internal Medicine, Gastroenterology, Diabetes & Heart", time: "Sunday, Monday & Wednesday", price: "280 EGP", follow: "140 EGP", exp: "Consultant", degree: "Consultant Internal Medicine", about: "Member of American Gastroenterology Association - Colon - GERD - Diabetes" }, "د. محمود صوان": { name: "Dr. Mahmoud Sawan", spec: "Consultant Internal Medicine & Nephrology", time: "Saturday & Monday", price: "350 EGP", follow: "140 EGP", exp: "Consultant", degree: "PhD Internal Medicine & Nephrology", about: "Kidney Failure - Dialysis - Kidney Stones - Abdominal Ultrasound" }, "د. مروة العريني": { name: "Dr. Marwa El Ariny", spec: "Consultant Endocrinology & Diabetes", time: "Tuesday Weekly", price: "350 EGP", follow: "140 EGP", exp: "Consultant", degree: "PhD Endocrinology", about: "Thyroid - Type 1 & 2 Diabetes - Insulin Pumps" }, "د. منال العطار": { name: "Dr. Manal El Attar", spec: "Consultant Obstetrics, Gynecology & IVF", time: "Daily except Tuesday", price: "280 EGP", follow: "140 EGP", exp: "Consultant", degree: "Consultant Ob & Gyn", about: "IVF - Natural & Cesarean Delivery - Hormonal IUD" }, "د. إيمان موسى": { name: "Dr. Eman Moussa", spec: "Consultant Ob & Gyn, IVF, Endoscopy & Cosmetic Gynecology", time: "Tuesday Weekly", price: "300 EGP", follow: "150 EGP", exp: "Consultant", degree: "Consultant Ob & Gyn", about: "Ovary Removal - IVF - Delivery - Cosmetic Gynecology" }, "د. أحمد الدمنهوري": { name: "Dr. Ahmed El Damanhoury", spec: "Specialist Ob & Gyn, Endoscopy, Infertility & IVF", time: "Saturday, Tuesday & Thursday", price: "250 EGP", follow: "120 EGP", exp: "Specialist", degree: "Specialist Ob & Gyn", about: "Advanced Laparoscopy - IVF - High Risk Pregnancy" }, "د. أحمد شريف أبو علو": { name: "Dr. Ahmed Sherif Abu Allou", spec: "Specialist Obstetrics & Gynecology", time: "Saturday, Tuesday & Thursday", price: "220 EGP", follow: "120 EGP", exp: "Specialist", degree: "Specialist Ob & Gyn", about: "Pregnancy Follow-up - Puberty - Menopause - Infertility" }, "د. إشاء زايد": { name: "Dr. Eshaa Zayed", spec: "International Lactation Consultant", time: "Wednesday Weekly", price: "400 EGP", follow: "400 EGP", exp: "International Consultant", degree: "International Lactation Consultant", about: "Latching - Breast Engorgement - Milk Supply - Weaning" }, "د. مصطفى أبو علو": { name: "Dr. Mostafa Abu Allou", spec: "Specialist Pediatrics & Neonatology", time: "Sat, Mon, Wed & Thu", price: "220 EGP", follow: "120 EGP", exp: "Specialist", degree: "Master Pediatrics", about: "MRCPCH - Vaccinations - Growth Follow-up" }, "د. أسامة سيف": { name: "Dr. Osama Saif", spec: "Specialist Pediatrics Nutrition & Neonatology", time: "Tuesday Weekly", price: "250 EGP", follow: "120 EGP", exp: "Specialist", degree: "Specialist Pediatrics", about: "Child Nutrition & Growth - Malnutrition - Anemia - Allergy" }, "د. محمد الحايط": { name: "Dr. Mohamed El Hayet", spec: "Specialist Pediatrics, Neonatology & Pediatric Endocrinology", time: "Sat, Mon & Wed", price: "250 EGP", follow: "120 EGP", exp: "Specialist", degree: "Consultant Pediatrics", about: "Pediatric Diabetes & Endocrinology - Growth & Puberty Disorders" }, "د. سارة رضا باظة": { name: "Dr. Sara Reda Baza", spec: "Specialist Pediatrics, Neonatology & Tropical Medicine", time: "Monday & Wednesday", price: "200 EGP", follow: "100 EGP", exp: "Specialist", degree: "Specialist Pediatrics", about: "Fever & Infection - Cough - Diarrhea - Rash - Newborns" }, "د. أحمد مرعي": { name: "Dr. Ahmed Marei", spec: "Specialist Orthopedic Surgery & Fractures", time: "Sunday & Wednesday", price: "220 EGP", follow: "120 EGP", exp: "Specialist", degree: "Specialist Orthopedics", about: "Member Royal College of Surgeons England - Pelvis & Hip Surgery" }, "د. أحمد الكاشف": { name: "Dr. Ahmed El Kashef", spec: "Consultant Spine & Joint Pain Treatment Without Surgery", time: "Saturday Weekly", price: "300 EGP", follow: "150 EGP", exp: "Consultant", degree: "PhD Interventional Pain", about: "PhD Interventional Pain - Consultant at King Fahd Hospital Riyadh" }, "د. عماد شاهين": { name: "Dr. Emad Shahin", spec: "Professor of Neurology - Al-Azhar University", time: "Tuesday Weekly", price: "700 EGP", follow: "700 EGP", exp: "Professor", degree: "Professor Neurology", about: "Adult & Pediatric Neurology - Cerebral Palsy - Epilepsy - MS" }, "د. أحمد عبد العظيم": { name: "Dr. Ahmed Abdel Azim", spec: "Specialist Neurosurgery", time: "Wednesday Weekly", price: "280 EGP", follow: "180 EGP", exp: "Specialist", degree: "Specialist Neurosurgery", about: "Spine & Disc Surgery - Brain Tumors & Gamma Knife" }, "د. محمد الجوهري": { name: "Dr. Mohamed El Gohary", spec: "Psychiatrist & CBT Therapist", time: "Thursday Weekly", price: "500 EGP", follow: "500 EGP", exp: "Psychiatrist", degree: "Psychiatrist", about: "Psychiatrist at El Maamoura Hospital - Psychiatry Sessions - Addiction Treatment" }, "د. عادل عبد القادر": { name: "Dr. Adel Abdel Kader", spec: "Psychiatrist & Psychotherapist", time: "Sunday Weekly", price: "500 EGP", follow: "500 EGP", exp: "Psychiatrist", degree: "Psychiatrist", about: "Trauma - Depression - Anxiety - Phobia - OCD - Behavioral Addiction" }, "د. مارفيل سعد": { name: "Dr. Marvil Saad", spec: "Clinical Psychologist", time: "Sat, Mon & Wed", price: "400 EGP", follow: "400 EGP", exp: "Specialist", degree: "Clinical Psychologist", about: "Depression - Personality Disorders - Addiction - OCD - CBT" }, "د. شلتر تف": { name: "Dr. Shelter Tef", spec: "Specialist ENT", time: "Sunday & Wednesday", price: "250 EGP", follow: "120 EGP", exp: "Specialist", degree: "Specialist ENT", about: "Ear Wash - Nose Cleaning - Epistaxis - Hearing Loss - Vertigo" }, "د. لمياء أحمد المسيري": { name: "Dr. Lamyaa Ahmed El Mesiry", spec: "Consultant Clinical Pathology - Ain Shams University", time: "Daily", price: "Lab Tests", follow: "Lab Follow-up", exp: "Consultant", degree: "PhD Clinical Pathology", about: "Integrated Medical Analysis Lab - Tala Clinics" }, "د. بدرية حبشي": { name: "Dr. Badreya Habashy", spec: "Consultant Dermatology & Cosmetology", time: "Sat & Tue", price: "250 EGP", follow: "120 EGP", exp: "Consultant", degree: "Consultant Dermatology", about: "Skin Diseases - Laser - Cosmetic Dermatology" }, "د. تقى شلبي": { name: "Dr. Toka Shalaby", spec: "Specialist Dermatology & Cosmetology", time: "Sun & Wed", price: "220 EGP", follow: "120 EGP", exp: "Specialist", degree: "Specialist Dermatology", about: "Skin Care - Acne - Hair Loss - Cosmetic" }, "د. رولا رجب": { name: "Dr. Rola Ragab", spec: "Specialist Clinical Nutrition", time: "Mon & Thu", price: "250 EGP", follow: "120 EGP", exp: "Specialist", degree: "Specialist Nutrition", about: "Weight Loss - Therapeutic Nutrition - Sports Nutrition" }, "د. مروة العربي": { name: "Dr. Marwa El Araby", spec: "Specialist Cardiology", time: "Tue & Thu", price: "280 EGP", follow: "140 EGP", exp: "Specialist", degree: "Specialist Cardiology", about: "ECG - Echo - Hypertension - Heart Diseases" }, "د. نور إبراهيم": { name: "Dr. Nour Ibrahim", spec: "Specialist Physiotherapy", time: "Daily", price: "200 EGP", follow: "150 EGP", exp: "Specialist", degree: "Specialist Physiotherapy", about: "Rehabilitation - Spine & Joint Physiotherapy" }, "د. آلاء فراج": { name: "Dr. Alaa Farrag", spec: "Specialist Dermatology & Laser", time: "Sat & Wed", price: "230 EGP", follow: "120 EGP", exp: "Specialist", degree: "Specialist Dermatology", about: "Skin Treatment - Laser - Mesotherapy" }, "د. إلهام عبد العزيز": { name: "Dr. Elham Abdel Aziz", spec: "Specialist Internal Medicine", time: "Sun & Tue", price: "240 EGP", follow: "120 EGP", exp: "Specialist", degree: "Specialist Internal Medicine", about: "Diabetes - Hypertension - Digestive System" }, "د. إسراء أبو العينين": { name: "Dr. Esraa Abu El Enein", spec: "Specialist Pediatrics", time: "Sat & Mon", price: "220 EGP", follow: "110 EGP", exp: "Specialist", degree: "Specialist Pediatrics", about: "Pediatrics - Neonatology - Growth Follow-up" }, "د. أحمد سراج": { name: "Dr. Ahmed Serag", spec: "Consultant Cardiology", time: "Wed Weekly", price: "300 EGP", follow: "150 EGP", exp: "Consultant", degree: "Consultant Cardiology", about: "Heart Catheterization - Echo - ECG - Hypertension" }, "د. أشرف مطاريد": { name: "Dr. Ashraf Matarid", spec: "Consultant Internal Medicine & Gastroenterology", time: "Mon & Thu", price: "300 EGP", follow: "150 EGP", exp: "Consultant", degree: "Consultant Internal Medicine", about: "Gastroenterology - Liver - Diabetes" } };

const defaultDoctors = [
    { id: 1, name: "د. طارق شكري أبو علو", cat: "جراحة", spec: "استشاري أول الجراحة العامة وجراحات المناظير والسمنة", time: "يومياً عدا الخميس", price: "400 جنيه", follow: "180 جنيه", exp: "خبرة تتجاوز 25 عاماً", degree: "استشاري أول - دكتوراه الجراحة", about: "عضو كلية الجراحين الملكية - تكميم المعدة - تحويل المسار - الفتق - المرارة", img: "images/دكتور طارق شكري ابوعلو 1 (1).JPG" },
    { id: 2, name: "د. أحمد عصام", cat: "جراحة", spec: "أخصائي الجراحة العامة", time: "الاثنين والثلاثاء", price: "220 جنيه", follow: "100 جنيه", exp: "أخصائي جراحة عامة", degree: "أخصائي الجراحة العامة", about: "أخصائي الجراحة العامة بمستشفى دمنهور التعليمي", img: "images/2ad7fed6-0208-42ef-9af3-4d9bd4dfe3d6.jpg" },
    { id: 3, name: "د. محمد أبو عيسى", cat: "جراحة", spec: "استشاري الجراحة العامة وجراحات الشرج بالليزر", time: "الأحد أسبوعياً", price: "300 جنيه", follow: "140 جنيه", exp: "استشاري", degree: "استشاري الجراحة العامة", about: "جراحات البواسير والناسور بالليزر", img: "images/د محمد ابو عيسى.JPG" },
    { id: 4, name: "د. استشاري المسالك البولية", cat: "جراحة", spec: "استشاري أول المسالك البولية وجراحات المناظير", time: "الثلاثاء أسبوعياً", price: "350 جنيه", follow: "180 جنيه", exp: "استشاري أول", degree: "استشاري أول مسالك بولية", about: "استئصال البروستاتا - تفتيت الحصوات - زراعة الكلى", img: "images/2ad7fed6-0208-42ef-9af3-4d9bd4dfe3d6.jpg" },
    { id: 5, name: "د. عمر أسامة", cat: "باطنة", spec: "أخصائي الباطنة والروماتيزم والمناعة", time: "السبت والثلاثاء", price: "250 جنيه", follow: "120 جنيه", exp: "أخصائي", degree: "أخصائي الباطنة العامة", about: "أمراض الباطنة والروماتيزم والمناعة", img: "images/د عمر اسامه.JPG" },
    { id: 6, name: "د. أحمد بلال", cat: "باطنة", spec: "استشاري الباطنة والجهاز الهضمي والسكر والقلب", time: "الأحد والاثنين والأربعاء", price: "280 جنيه", follow: "140 جنيه", exp: "استشاري", degree: "استشاري الباطنة العامة", about: "عضو الجمعية الأمريكية للجهاز الهضمي - القولون - ارتجاع المريء - السكر", img: "images/د احمد بلال.JPG" },
    { id: 7, name: "د. محمود صوان", cat: "باطنة", spec: "استشاري الباطنة وأمراض الكلى", time: "السبت والاثنين", price: "350 جنيه", follow: "140 جنيه", exp: "استشاري", degree: "دكتوراه الباطنة والكلى", about: "الفشل الكلوي - الغسيل الكلوي - حصوات الكلى - سونار البطن", img: "images/د محمود صوان.JPG" },
    { id: 8, name: "د. مروة العريني", cat: "باطنة", spec: "استشاري الغدد الصماء والسكر", time: "الثلاثاء أسبوعياً", price: "350 جنيه", follow: "140 جنيه", exp: "استشاري", degree: "دكتوراه الغدد الصماء", about: "الغدة الدرقية - السكر النوع الأول والثاني - مضخات الأنسولين", img: "images/2ad7fed6-0208-42ef-9af3-4d9bd4dfe3d6.jpg" },
    { id: 9, name: "د. منال العطار", cat: "نساء وتوليد", spec: "استشاري النساء والتوليد والحقن المجهري", time: "يومياً عدا الثلاثاء", price: "280 جنيه", follow: "140 جنيه", exp: "استشاري", degree: "استشاري النساء والتوليد", about: "الحقن المجهري - الولادة الطبيعية والقيصرية - اللولب الهرموني", img: "images/د منال العطار.JPG" },
    { id: 10, name: "د. إيمان موسى", cat: "نساء وتوليد", spec: "استشاري النساء والتوليد والحقن المجهري والمناظير والتجميل النسائي", time: "الثلاثاء أسبوعياً", price: "300 جنيه", follow: "150 جنيه", exp: "استشاري", degree: "استشاري النساء والتوليد", about: "أورام المبيض - الحقن المجهري - الولادة - التجميل النسائي", img: "images/2ad7fed6-0208-42ef-9af3-4d9bd4dfe3d6.jpg" },
    { id: 11, name: "د. أحمد الدمنهوري", cat: "نساء وتوليد", spec: "أخصائي النساء والتوليد والمناظير وتأخر الإنجاب", time: "السبت والثلاثاء والخميس", price: "250 جنيه", follow: "120 جنيه", exp: "أخصائي", degree: "أخصائي النساء والتوليد", about: "مناظير متقدمة - الحقن المجهري - متابعة الحمل الحرج", img: "images/د احمد الدمنهوري.JPG" },
    { id: 12, name: "د. أحمد شريف أبو علو", cat: "نساء وتوليد", spec: "أخصائي النساء والتوليد", time: "السبت والثلاثاء والخميس", price: "220 جنيه", follow: "120 جنيه", exp: "أخصائي", degree: "أخصائي النساء والتوليد", about: "متابعة الحمل - البلوغ - سن اليأس - تأخر الإنجاب", img: "images/2ad7fed6-0208-42ef-9af3-4d9bd4dfe3d6.jpg" },
    { id: 13, name: "د. إشاء زايد", cat: "نساء وتوليد", spec: "استشاري دولي رضاعة طبيعية", time: "الأربعاء أسبوعياً", price: "400 جنيه", follow: "400 جنيه", exp: "استشاري دولي", degree: "استشاري دولي رضاعة طبيعية", about: "مشاكل الرضاعة الطبيعية - احتقان الثدي - إدرار اللبن - الفطام", img: "images/د اسراء زايد.JPG" },
    { id: 14, name: "د. مصطفى أبو علو", cat: "أطفال", spec: "أخصائي طب الأطفال وحديثي الولادة", time: "السبت والاثنين والأربعاء والخميس", price: "220 جنيه", follow: "120 جنيه", exp: "أخصائي", degree: "ماجستير طب الأطفال", about: "زمالة بريطانية - التطعيمات - متابعة النمو", img: "images/د مصطفى ابوعلو.JPG" },
    { id: 15, name: "د. أسامة سيف", cat: "أطفال", spec: "أخصائي تغذية الأطفال وحديثي الولادة", time: "الثلاثاء أسبوعياً", price: "250 جنيه", follow: "120 جنيه", exp: "أخصائي", degree: "أخصائي طب الأطفال", about: "تغذية ونمو الطفل - سوء التغذية - الأنيميا - الحساسية", img: "images/2ad7fed6-0208-42ef-9af3-4d9bd4dfe3d6.jpg" },
    { id: 16, name: "د. محمد الحايط", cat: "أطفال", spec: "أخصائي طب الأطفال وحديثي الولادة والغدد الصماء للأطفال", time: "السبت والاثنين والأربعاء", price: "250 جنيه", follow: "120 جنيه", exp: "أخصائي", degree: "استشاري طب الأطفال", about: "سكر الأطفال والغدد الصماء - اضطرابات النمو والبلوغ", img: "images/د محمد الحاطي.JPG" },
    { id: 17, name: "د. سارة رضا باظة", cat: "أطفال", spec: "أخصائي طب الأطفال وحديثي الولادة والحميات", time: "الاثنين والأربعاء", price: "200 جنيه", follow: "100 جنيه", exp: "أخصائي", degree: "أخصائي طب الأطفال", about: "الحمى والعدوى - الكحة - الإسهال - الطفح الجلدي - حديثي الولادة", img: "images/د سارة باظه.jpg" },
    { id: 18, name: "د. أحمد مرعي", cat: "عظام", spec: "أخصائي جراحة العظام والكسور", time: "الأحد والأربعاء", price: "220 جنيه", follow: "120 جنيه", exp: "أخصائي", degree: "أخصائي جراحة العظام", about: "عضو كلية الجراحين الملكية بإنجلترا - جراحات الحوض والفخذ", img: "images/2ad7fed6-0208-42ef-9af3-4d9bd4dfe3d6.jpg" },
    { id: 19, name: "د. أحمد الكاشف", cat: "عظام", spec: "استشاري علاج آلام العمود الفقري والمفاصل بدون جراحة", time: "السبت أسبوعياً", price: "300 جنيه", follow: "150 جنيه", exp: "استشاري", degree: "دكتوراه علاج الألم التداخلي", about: "دكتوراه علاج الألم التداخلي - استشاري بمستشفى الملك فهد بالرياض", img: "images/د احمد الكاشف.png" },
    { id: 20, name: "د. عماد شاهين", cat: "مخ وأعصاب", spec: "أستاذ المخ والأعصاب - جامعة الأزهر", time: "الثلاثاء أسبوعياً", price: "700 جنيه", follow: "700 جنيه", exp: "أستاذ دكتور", degree: "أستاذ المخ والأعصاب", about: "مخ وأعصاب الكبار والأطفال - الشلل الدماغي - الصرع - التصلب المتعدد", img: "images/د عماد شاهين.JPG" },
    { id: 21, name: "د. أحمد عبد العظيم", cat: "مخ وأعصاب", spec: "أخصائي جراحة المخ والأعصاب والعمود الفقري", time: "الأربعاء أسبوعياً", price: "280 جنيه", follow: "180 جنيه", exp: "أخصائي", degree: "أخصائي جراحة المخ والأعصاب", about: "جراحات العمود الفقري والغضروف - أورام المخ والجاما نايف", img: "images/د احمد عبدالعظيم.JPG" },
    { id: 22, name: "د. محمد الجوهري", cat: "نفسية", spec: "طبيب نفسي ومعالج معرفي سلوكي", time: "الخميس أسبوعياً", price: "500 جنيه", follow: "500 جنيه", exp: "طبيب نفسي", degree: "طبيب نفسي", about: "طبيب نفسي بمستشفى المعمورة - جلسات نفسية - علاج الإدمان", img: "images/د محمد الجوهري.JPG" },
    { id: 23, name: "د. عادل عبد القادر", cat: "نفسية", spec: "طبيب نفسي ومعالج نفسي", time: "الأحد أسبوعياً", price: "500 جنيه", follow: "500 جنيه", exp: "طبيب نفسي", degree: "طبيب نفسي", about: "الصدمات - الاكتئاب - القلق - الفوبيا - الوسواس القهري - الإدمان السلوكي", img: "images/د عادل عبدالقادر.JPG" },
    { id: 24, name: "د. مارفيل سعد", cat: "نفسية", spec: "أخصائي علم النفس الإكلينيكي", time: "السبت والاثنين والأربعاء", price: "400 جنيه", follow: "400 جنيه", exp: "أخصائي", degree: "أخصائي نفسي إكلينيكي", about: "الاكتئاب - اضطرابات الشخصية - الإدمان - الوسواس القهري - CBT", img: "images/د مارفيل سعد.JPG" },
    { id: 25, name: "د. شلتر تف", cat: "أنف وأذن", spec: "أخصائي الأنف والأذن والحنجرة", time: "الأحد والأربعاء", price: "250 جنيه", follow: "120 جنيه", exp: "أخصائي", degree: "أخصائي أنف وأذن", about: "غسيل الأذن - تنظيف الأنف - نزيف الأنف - ضعف السمع - الدوار", img: "images/2ad7fed6-0208-42ef-9af3-4d9bd4dfe3d6.jpg" },
    { id: 26, name: "د. بدرية حبشي", cat: "جلدية", spec: "استشاري الأمراض الجلدية والتجميل والليزر", time: "السبت والثلاثاء", price: "250 جنيه", follow: "120 جنيه", exp: "استشاري", degree: "استشاري الجلدية", about: "الأمراض الجلدية - الليزر - التجميل", img: "images/د بدرية حبشي.JPG" },
    { id: 27, name: "د. تقى شلبي", cat: "جلدية", spec: "أخصائي الجلدية والتجميل", time: "الأحد والأربعاء", price: "220 جنيه", follow: "120 جنيه", exp: "أخصائي", degree: "أخصائي الجلدية", about: "العناية بالبشرة - حب الشباب - تساقط الشعر", img: "images/د تقى شلبي.JPG" },
    { id: 28, name: "د. آلاء فراج", cat: "جلدية", spec: "أخصائي الجلدية والليزر", time: "السبت والأربعاء", price: "230 جنيه", follow: "120 جنيه", exp: "أخصائي", degree: "أخصائي الجلدية", about: "علاج الأمراض الجلدية - الليزر - الميزوثيرابي", img: "images/د الاء فراج.JPG" },
    { id: 29, name: "د. أحمد سراج", cat: "قلب", spec: "استشاري أمراض القلب والأوعية الدموية", time: "الأربعاء أسبوعياً", price: "300 جنيه", follow: "150 جنيه", exp: "استشاري", degree: "استشاري القلب", about: "رسم القلب - إيكو - ضغط الدم - أمراض الشرايين", img: "images/د احمد سراج.JPG" },
    { id: 30, name: "د. مروة العربي", cat: "قلب", spec: "أخصائي أمراض القلب", time: "الثلاثاء والخميس", price: "280 جنيه", follow: "140 جنيه", exp: "أخصائي", degree: "أخصائي القلب", about: "رسم القلب - إيكو - متابعة ضغط الدم", img: "images/د مروه العربي.JPG" },
    { id: 31, name: "د. رولا رجب", cat: "تغذية", spec: "أخصائي التغذية العلاجية والسمنة والنحافة", time: "الاثنين والخميس", price: "250 جنيه", follow: "120 جنيه", exp: "أخصائي", degree: "أخصائي التغذية العلاجية", about: "برامج إنقاص الوزن - التغذية العلاجية - تغذية الرياضيين", img: "images/د رولا رجب.JPG" },
    { id: 32, name: "د. نور إبراهيم", cat: "علاج طبيعي", spec: "أخصائي العلاج الطبيعي والتأهيل", time: "يومياً", price: "200 جنيه", follow: "150 جنيه", exp: "أخصائي", degree: "أخصائي العلاج الطبيعي", about: "تأهيل المفاصل والعمود الفقري وإصابات الملاعب", img: "images/د نور ابراهيم.JPG" },
    { id: 33, name: "د. لمياء أحمد المسيري", cat: "معمل", spec: "استشاري الباثولوجيا الإكلينيكية - جامعة عين شمس", time: "يومياً", price: "حسب التحليل", follow: "متابعة التحاليل", exp: "استشاري", degree: "دكتوراه الباثولوجيا الإكلينيكية", about: "معمل تحاليل متكامل بأحدث الأجهزة في عيادات تالا", img: "images/د لمياء المسيري المعمل.jpg" },
    { id: 34, name: "د. أشرف مطاريد", cat: "باطنة", spec: "استشاري الباطنة والجهاز الهضمي", time: "الاثنين والخميس", price: "300 جنيه", follow: "150 جنيه", exp: "استشاري", degree: "استشاري الباطنة", about: "أمراض الجهاز الهضمي والكبد والسكر", img: "images/د اشرف مطاريد (1).JPG" },
    { id: 35, name: "د. إسراء أبو العينين", cat: "أطفال", spec: "أخصائي طب الأطفال وحديثي الولادة", time: "السبت والاثنين", price: "220 جنيه", follow: "110 جنيه", exp: "أخصائي", degree: "أخصائي طب الأطفال", about: "طب الأطفال وحديثي الولادة ومتابعة النمو", img: "images/د اسراء ابوالعينين.JPG" },
    { id: 36, name: "د. إلهام عبد العزيز", cat: "باطنة", spec: "أخصائي الباطنة العامة", time: "الأحد والثلاثاء", price: "240 جنيه", follow: "120 جنيه", exp: "أخصائي", degree: "أخصائي الباطنة", about: "أمراض السكر والضغط والجهاز الهضمي", img: "images/د الهام عبدالعزيز.JPG" }
];

let doctors = [];
try {
    let saved = JSON.parse(localStorage.getItem('talaDoctors'));
    doctors = (Array.isArray(saved) && saved.length > 0) ? saved : JSON.parse(JSON.stringify(defaultDoctors));
} catch (e) {
    doctors = JSON.parse(JSON.stringify(defaultDoctors));
}

function saveDoctors() {
    try { localStorage.setItem('talaDoctors', JSON.stringify(doctors)); } catch (e) { }
}

function dName(d) { return (isEn && (d.nameEn || doctorEN[d.name]?.name)) ? (d.nameEn || doctorEN[d.name].name) : d.name; }
function dSpec(d) { return (isEn && (d.specEn || doctorEN[d.name]?.spec)) ? (d.specEn || doctorEN[d.name].spec) : d.spec; }
function dTime(d) { return (isEn && (d.timeEn || doctorEN[d.name]?.time)) ? (d.timeEn || doctorEN[d.name].time) : d.time; }
function dPrice(d) { return (isEn && (d.priceEn || doctorEN[d.name]?.price)) ? (d.priceEn || doctorEN[d.name].price) : d.price; }
function dFollow(d) { return (isEn && (d.followEn || doctorEN[d.name]?.follow)) ? (d.followEn || doctorEN[d.name].follow) : d.follow; }
function dExp(d) { return (isEn && (d.expEn || doctorEN[d.name]?.exp)) ? (d.expEn || doctorEN[d.name].exp) : d.exp; }
function dDegree(d) { return (isEn && (d.degreeEn || doctorEN[d.name]?.degree)) ? (d.degreeEn || doctorEN[d.name].degree) : d.degree; }
function dAbout(d) { return (isEn && (d.aboutEn || doctorEN[d.name]?.about)) ? (d.aboutEn || doctorEN[d.name].about) : d.about; }

let currentCat = "الكل";

function getCategories() {
    let cats = ["الكل"];
    doctors.forEach(d => { if (d.cat && !cats.includes(d.cat)) cats.push(d.cat); });
    return cats;
}

function renderCatButtons() {
    let cats = getCategories();
    let html = cats.map(c => {
        let lbl = c === "الكل" ? T("الكل", "All") : catLabel(c);
        return `<button class="cat-btn ${currentCat === c ? 'active' : ''}" onclick="filterByCat('${c}')">${lbl}</button>`;
    }).join('');
    let b1 = document.getElementById('catButtons');
    let b2 = document.getElementById('catButtons2');
    if (b1) b1.innerHTML = html;
    if (b2) b2.innerHTML = html;
}

function filterByCat(cat) {
    currentCat = cat;
    renderCatButtons();
    renderDoctors();
    let t = document.getElementById('catPageTitle');
    if (t) t.textContent = cat === "الكل" ? T("جميع الأطباء", "All Doctors") : catLabel(cat);
    show('doctors', document.querySelectorAll('.nav button')[1]);
}

function doctorCardHTML(d, idx) {
    let imgSrc = cleanImage(d.img) || "images/2ad7fed6-0208-42ef-9af3-4d9bd4dfe3d6.jpg";
    return `<div class="card" onclick="openDoctor(${idx})">
        <img src="${imgSrc}" onerror="this.src='images/2ad7fed6-0208-42ef-9af3-4d9bd4dfe3d6.jpg'" alt="${dName(d)}">
        <div class="card-body">
            <span class="badge-cyan">${catLabel(d.cat)}</span>
            <h4>${dName(d)}</h4>
            <div class="spec">${dSpec(d)}</div>
            <div class="meta">🕒 ${dTime(d)}</div>
            <div class="price">${dPrice(d)}</div>
        </div>
    </div>`;
}

function renderDoctors() {
    let specEl = document.getElementById('specCards');
    if (specEl) {
        let cats = getCategories().filter(c => c !== "الكل");
        specEl.innerHTML = cats.map(c => {
            let count = doctors.filter(d => d.cat === c).length;
            return `<div class="card spec-card" onclick="filterByCat('${c}')">
                <div class="card-body" style="text-align:center">
                    <h4>${catLabel(c)}</h4>
                    <div class="meta">${count} ${T("أطباء", "Doctors")}</div>
                    <span class="badge-gold">${T("عرض الأطباء", "View Doctors")}</span>
                </div>
            </div>`;
        }).join('');
    }
    let listEl = document.getElementById('doctorsByCat');
    if (listEl) {
        let filtered = currentCat === "الكل" ? doctors : doctors.filter(d => d.cat === currentCat);
        listEl.innerHTML = filtered.map(d => doctorCardHTML(d, doctors.indexOf(d))).join('');
    }
    let labEl = document.getElementById('labGrid');
    if (labEl) {
        let labDocs = doctors.filter(d => d.cat === "معمل");
        labEl.innerHTML = labDocs.map(d => doctorCardHTML(d, doctors.indexOf(d))).join('');
    }
    let bookSel = document.getElementById('bookDoctor');
    if (bookSel) {
        bookSel.innerHTML = `<option value="">${T("اختار الدكتور", "Choose Doctor")}</option>` +
            doctors.map(d => `<option value="${dName(d)}">${dName(d)} - ${catLabel(d.cat)}</option>`).join('');
    }
    let cfSel = document.getElementById('cfDoctor');
    if (cfSel) {
        cfSel.innerHTML = `<option value="">${T("اختار الدكتور اللي كشفت معاه", "Choose your doctor")}</option>` +
            doctors.map(d => `<option value="${dName(d)}">${dName(d)}</option>`).join('');
    }
}

function doSearch() {
    let q = (document.getElementById('search')?.value || "").trim().toLowerCase();
    let res = document.getElementById('result');
    if (!res) return;
    if (!q) { res.innerHTML = ""; return; }
    let matches = doctors.filter(d =>
        dName(d).toLowerCase().includes(q) ||
        d.name.toLowerCase().includes(q) ||
        dSpec(d).toLowerCase().includes(q) ||
        d.spec.toLowerCase().includes(q) ||
        catLabel(d.cat).toLowerCase().includes(q) ||
        d.cat.toLowerCase().includes(q)
    );
    if (matches.length === 0) {
        res.innerHTML = `<p style="padding:10px;color:var(--muted)">${T("لا توجد نتائج", "No results found")}</p>`;
        return;
    }
    res.innerHTML = `<div class="grid" style="margin-top:12px">${matches.slice(0, 6).map(d => doctorCardHTML(d, doctors.indexOf(d))).join('')}</div>`;
}

function openDoctor(idx) {
    let d = doctors[idx];
    if (!d) return;
    let imgSrc = cleanImage(d.img) || "images/2ad7fed6-0208-42ef-9af3-4d9bd4dfe3d6.jpg";
    let certsHTML = "";
    if (d.cert1 || d.cert2) {
        certsHTML = `<div class="cert-grid">${d.cert1 ? `<img src="${d.cert1}">` : ''}${d.cert2 ? `<img src="${d.cert2}">` : ''}</div>`;
    }
    document.getElementById('profileBox').innerHTML = `<div class="profile">
        <div class="profile-top">
            <span class="badge-gold">${catLabel(d.cat)}</span>
            <h2 style="margin-top:8px">${dName(d)}</h2>
            <p>${dSpec(d)}</p>
            <img src="${imgSrc}" onerror="this.src='images/2ad7fed6-0208-42ef-9af3-4d9bd4dfe3d6.jpg'" alt="${dName(d)}">
        </div>
        <div class="profile-body">
            <div class="info-row"><b>${T("الدرجة العلمية", "Degree")}</b><span>${dDegree(d)}</span></div>
            <div class="info-row"><b>${T("الخبرة", "Experience")}</b><span>${dExp(d)}</span></div>
            <div class="info-row"><b>${T("مواعيد العمل", "Working Hours")}</b><span>${dTime(d)}</span></div>
            <div class="info-row"><b>${T("سعر الكشف", "Consultation")}</b><span>${dPrice(d)}</span></div>
            <div class="info-row"><b>${T("سعر المتابعة", "Follow-up")}</b><span>${dFollow(d)}</span></div>
            <div class="info-row"><b>${T("نبذة", "About")}</b><span>${dAbout(d)}</span></div>
            ${certsHTML}
            <button class="btn btn-green" style="width:100%;margin-top:16px" onclick="bookWithDoctor('${dName(d).replace(/'/g, "\\'")}')">${T("احجز مع الطبيب الآن", "Book with Doctor Now")}</button>
        </div>
    </div>`;
    show('doctorProfile', null);
}

function bookWithDoctor(docName) {
    show('book', document.querySelectorAll('.nav button')[4]);
    let sel = document.getElementById('bookDoctor');
    if (sel) sel.value = docName;
}

const offersData = [
    { img: "images/20.jpg", titleAr: "عيادات تالا التخصصية - صحتك أولويتنا", titleEn: "Tala Clinics - Your Health is Our Priority" },
    { img: "images/د لمياء المسيري المعمل.jpg", titleAr: "معمل عيادات تالا للتحاليل الطبية", titleEn: "Tala Clinics Medical Lab" },
    { img: "images/د سارة باظه.jpg", titleAr: "عيادة الأطفال وحديثي الولادة", titleEn: "Pediatrics & Neonatology Clinic" },
    { img: "images/د بدرية حبشي.JPG", titleAr: "عيادة الجلدية والليزر والتجميل", titleEn: "Dermatology & Laser Clinic" },
    { img: "images/2.jpg", titleAr: "استقبال عيادات تالا التخصصية", titleEn: "Tala Clinics Reception" }
];
let offerIdx = 0;

function renderOffers() {
    let track = document.getElementById('offersTrack');
    let dots = document.getElementById('offerDots');
    let all = document.getElementById('allOffers');
    if (track && offersData[offerIdx]) {
        let o = offersData[offerIdx];
        track.innerHTML = `<img src="${o.img}" alt="${isEn ? o.titleEn : o.titleAr}">`;
    }
    if (dots) {
        dots.innerHTML = offersData.map((_, i) => `<span class="${i === offerIdx ? 'active' : ''}" onclick="offerIdx=${i};renderOffers()"></span>`).join('');
    }
    if (all) {
        all.innerHTML = offersData.map(o => `<div class="card"><img src="${o.img}" style="aspect-ratio:16/10"><div class="card-body"><h4>${isEn ? o.titleEn : o.titleAr}</h4></div></div>`).join('');
    }
}
function prevOffer() { offerIdx = (offerIdx - 1 + offersData.length) % offersData.length; renderOffers(); }
function nextOffer() { offerIdx = (offerIdx + 1) % offersData.length; renderOffers(); }

function getSavedList(key) {
    try { let v = JSON.parse(localStorage.getItem(key)); return Array.isArray(v) ? v : []; } catch (e) { return []; }
}

function sendBooking() {
    let fn = document.getElementById('bookFirstName').value.trim();
    let ln = document.getElementById('bookLastName').value.trim();
    let phone = document.getElementById('bookPhone').value.trim();
    let doc = document.getElementById('bookDoctor').value;
    let type = document.getElementById('bookType').value;
    let time = document.getElementById('bookTime').value;
    let notes = document.getElementById('bookNotes').value.trim();
    if (!fn || !phone) { alert(T("من فضلك اكتب الاسم ورقم التليفون", "Please enter name and phone")); return; }
    let list = getSavedList('talaBookings');
    list.unshift({ id: Date.now(), name: fn + (ln ? " " + ln : ""), phone, doctor: doc, type, time, notes, date: new Date().toLocaleDateString() });
    localStorage.setItem('talaBookings', JSON.stringify(list));
    let msg = `حجز جديد - عيادات تالا%0Aالاسم: ${fn} ${ln}%0Aالهاتف: ${phone}%0Aالطبيب: ${doc}%0Aالنوع: ${type}%0Aالموعد: ${time}%0Aملاحظات: ${notes}`;
    window.open(`https://wa.me/201555181614?text=${msg}`, '_blank');
    alert(T("✅ تم تسجيل الحجز بنجاح", "✅ Booking saved"));
}

function sendLabBooking() {
    let fn = document.getElementById('labFirstName').value.trim();
    let ln = document.getElementById('labLastName').value.trim();
    let phone = document.getElementById('labPhone').value.trim();
    let type = document.getElementById('labType').value;
    let time = document.getElementById('labTime').value;
    let notes = document.getElementById('labNotes').value.trim();
    if (!fn || !phone) { alert(T("من فضلك اكتب الاسم ورقم التليفون", "Please enter name and phone")); return; }
    let list = getSavedList('talaBookings');
    list.unshift({ id: Date.now(), name: fn + (ln ? " " + ln : ""), phone, doctor: "معمل عيادات تالا", type, time, notes, date: new Date().toLocaleDateString() });
    localStorage.setItem('talaBookings', JSON.stringify(list));
    let msg = `حجز معمل - عيادات تالا%0Aالاسم: ${fn} ${ln}%0Aالهاتف: ${phone}%0Aالتحليل: ${type}%0Aالموعد: ${time}%0Aملاحظات: ${notes}`;
    window.open(`https://wa.me/201555181614?text=${msg}`, '_blank');
    alert(T("✅ تم تسجيل حجز المعمل بنجاح", "✅ Lab booking saved"));
}

function sendClientFollowup() {
    let name = document.getElementById('cfName').value.trim();
    let phone = document.getElementById('cfPhone').value.trim();
    let doc = document.getElementById('cfDoctor').value;
    let date = document.getElementById('cfDate').value;
    let time = document.getElementById('cfTime').value;
    let notes = document.getElementById('cfNotes').value.trim();
    if (!name || !phone) { alert(T("من فضلك اكتب الاسم ورقم الهاتف", "Please enter name and phone")); return; }
    let list = getSavedList('talaFollowups');
    list.unshift({ id: Date.now(), name, phone, doctor: doc, date, time, notes });
    localStorage.setItem('talaFollowups', JSON.stringify(list));
    renderFollowups();
    let msg = `طلب متابعة - عيادات تالا%0Aالمريض: ${name}%0Aالهاتف: ${phone}%0Aالطبيب: ${doc}%0Aالتاريخ: ${date}%0Aالوقت: ${time}%0Aملاحظات: ${notes}`;
    window.open(`https://wa.me/201555181614?text=${msg}`, '_blank');
}

function addFollowup() {
    let name = document.getElementById('fName').value.trim();
    let phone = document.getElementById('fPhone').value.trim();
    let date = document.getElementById('fDate').value;
    let notes = document.getElementById('fNotes').value.trim();
    if (!name || !phone) { alert(T("من فضلك اكتب الاسم ورقم الهاتف", "Please enter name and phone")); return; }
    let list = getSavedList('talaFollowups');
    list.unshift({ id: Date.now(), name, phone, date, notes });
    localStorage.setItem('talaFollowups', JSON.stringify(list));
    document.getElementById('fName').value = "";
    document.getElementById('fPhone').value = "";
    document.getElementById('fNotes').value = "";
    renderFollowups();
}

function deleteFollowup(id) {
    let list = getSavedList('talaFollowups').filter(f => f.id !== id);
    localStorage.setItem('talaFollowups', JSON.stringify(list));
    renderFollowups();
}

function renderFollowups() {
    let el = document.getElementById('followList');
    if (!el) return;
    let q = (document.getElementById('followSearch')?.value || "").trim().toLowerCase();
    let list = getSavedList('talaFollowups').filter(f => !q || f.name.toLowerCase().includes(q) || f.phone.includes(q));
    if (list.length === 0) {
        el.innerHTML = `<p class="hint">${T("لا توجد متابعات مسجلة", "No follow-ups found")}</p>`;
        return;
    }
    el.innerHTML = list.map(f => `<div class="form-card" style="margin:10px 0">
        <b>${f.name}</b> - <span>${f.phone}</span> ${f.date ? `<small>(${f.date})</small>` : ''}
        ${f.doctor ? `<div class="spec">${f.doctor}</div>` : ''}
        <p>${f.notes || ""}</p>
        ${isAdmin ? `<button class="btn btn-red" style="margin-top:8px;padding:6px 12px;font-size:13px" onclick="deleteFollowup(${f.id})">${T("حذف", "Delete")}</button>` : ''}
    </div>`).join('');
}

function deleteBooking(id) {
    let list = getSavedList('talaBookings').filter(b => b.id !== id);
    localStorage.setItem('talaBookings', JSON.stringify(list));
    renderBookings();
}

function renderBookings() {
    let el = document.getElementById('bookingsList');
    if (!el) return;
    let q = (document.getElementById('patientPhoneSearch')?.value || "").trim();
    let list = getSavedList('talaBookings').filter(b => !q || b.phone.includes(q));
    if (list.length === 0) {
        el.innerHTML = `<p class="hint">${T("لا توجد حجوزات", "No bookings")}</p>`;
        return;
    }
    el.innerHTML = list.map(b => `<div class="form-card" style="margin:10px 0">
        <b>${b.name}</b> - <a href="tel:${b.phone}">${b.phone}</a>
        <div>${b.doctor || ""} | ${b.type || ""} | ${b.time || ""}</div>
        <p>${b.notes || ""}</p>
        <button class="btn btn-red" style="margin-top:8px;padding:6px 12px;font-size:13px" onclick="deleteBooking(${b.id})">${T("حذف", "Delete")}</button>
    </div>`).join('');
}

function renderAdminList() {
    let el = document.getElementById('adminList');
    if (!el) return;
    el.innerHTML = doctors.map(d => `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px;border-bottom:1px solid var(--border)">
        <span>${dName(d)}</span>
        <button class="btn btn-outline" style="padding:4px 10px;font-size:12px" onclick="editDoctor(${d.id})">${T("تعديل", "Edit")}</button>
    </div>`).join('');
}

function editDoctor(id) {
    let d = doctors.find(x => x.id === id);
    if (!d) return;
    editingId = id;
    document.getElementById('newName').value = d.name || "";
    document.getElementById('newNameEn').value = d.nameEn || "";
    document.getElementById('newCatSelect').value = d.cat || "";
    document.getElementById('newSpec').value = d.spec || "";
    document.getElementById('newSpecEn').value = d.specEn || "";
    document.getElementById('newPrice').value = d.price || "";
    document.getElementById('newPriceEn').value = d.priceEn || "";
    document.getElementById('newFollowPrice').value = d.follow || "";
    document.getElementById('newFollowPriceEn').value = d.followEn || "";
    document.getElementById('newExp').value = d.exp || "";
    document.getElementById('newExpEn').value = d.expEn || "";
    document.getElementById('newTime').value = d.time || "";
    document.getElementById('newTimeEn').value = d.timeEn || "";
    document.getElementById('newAbout').value = d.about || "";
    document.getElementById('newAboutEn').value = d.aboutEn || "";
    document.getElementById('newDegreeEn').value = d.degreeEn || "";
    document.getElementById('newImg').value = d.img || "";
    document.getElementById('newCertImg1').value = d.cert1 || "";
    document.getElementById('newCertImg2').value = d.cert2 || "";
    showCertPreview();
}

function addDoctor() {
    let name = document.getElementById('newName').value.trim();
    let cat = document.getElementById('newCatSelect').value || document.getElementById('newSpec').value.trim();
    if (!name || !cat) { alert(T("أدخل اسم الطبيب والتخصص", "Enter doctor name and specialty")); return; }
    doctors.push({
        id: Date.now(),
        name,
        nameEn: document.getElementById('newNameEn').value.trim(),
        cat,
        spec: document.getElementById('newSpec').value.trim() || cat,
        specEn: document.getElementById('newSpecEn').value.trim(),
        price: document.getElementById('newPrice').value.trim(),
        priceEn: document.getElementById('newPriceEn').value.trim(),
        follow: document.getElementById('newFollowPrice').value.trim(),
        followEn: document.getElementById('newFollowPriceEn').value.trim(),
        exp: document.getElementById('newExp').value.trim(),
        expEn: document.getElementById('newExpEn').value.trim(),
        time: document.getElementById('newTime').value.trim(),
        timeEn: document.getElementById('newTimeEn').value.trim(),
        about: document.getElementById('newAbout').value.trim(),
        aboutEn: document.getElementById('newAboutEn').value.trim(),
        degree: document.getElementById('newExp').value.trim(),
        degreeEn: document.getElementById('newDegreeEn').value.trim(),
        img: document.getElementById('newImg').value.trim(),
        cert1: document.getElementById('newCertImg1').value,
        cert2: document.getElementById('newCertImg2').value
    });
    saveDoctors();
    cancelEdit();
    renderDoctors();
    renderCatButtons();
    renderAdminList();
    alert(T("✅ تمت إضافة الطبيب", "✅ Doctor added"));
}

function saveEditDoctor() {
    if (!editingId) return;
    let d = doctors.find(x => x.id === editingId);
    if (!d) return;
    d.name = document.getElementById('newName').value.trim() || d.name;
    d.nameEn = document.getElementById('newNameEn').value.trim();
    d.cat = document.getElementById('newCatSelect').value || d.cat;
    d.spec = document.getElementById('newSpec').value.trim() || d.spec;
    d.specEn = document.getElementById('newSpecEn').value.trim();
    d.price = document.getElementById('newPrice').value.trim();
    d.priceEn = document.getElementById('newPriceEn').value.trim();
    d.follow = document.getElementById('newFollowPrice').value.trim();
    d.followEn = document.getElementById('newFollowPriceEn').value.trim();
    d.exp = document.getElementById('newExp').value.trim();
    d.expEn = document.getElementById('newExpEn').value.trim();
    d.time = document.getElementById('newTime').value.trim();
    d.timeEn = document.getElementById('newTimeEn').value.trim();
    d.about = document.getElementById('newAbout').value.trim();
    d.aboutEn = document.getElementById('newAboutEn').value.trim();
    d.degreeEn = document.getElementById('newDegreeEn').value.trim();
    d.img = document.getElementById('newImg').value.trim() || d.img;
    d.cert1 = document.getElementById('newCertImg1').value;
    d.cert2 = document.getElementById('newCertImg2').value;
    saveDoctors();
    cancelEdit();
    renderDoctors();
    renderCatButtons();
    renderAdminList();
    alert(T("💾 تم حفظ التعديل", "💾 Changes saved"));
}

function deleteDoctor() {
    if (!editingId) return;
    if (!confirm(T("حذف هذا الطبيب؟", "Delete this doctor?"))) return;
    doctors = doctors.filter(x => x.id !== editingId);
    saveDoctors();
    cancelEdit();
    renderDoctors();
    renderCatButtons();
    renderAdminList();
}

function cancelEdit() {
    editingId = null;
    ['newName', 'newNameEn', 'newCatSelect', 'newSpec', 'newSpecEn', 'newPrice', 'newPriceEn', 'newFollowPrice', 'newFollowPriceEn', 'newExp', 'newExpEn', 'newTime', 'newTimeEn', 'newAbout', 'newAboutEn', 'newDegreeEn', 'newImg', 'newCertImg1', 'newCertImg2'].forEach(id => {
        let el = document.getElementById(id);
        if (el) el.value = "";
    });
    let p = document.getElementById('newImgPreview');
    if (p) p.style.display = "none";
    showCertPreview();
}

function restoreDoctors() {
    if (!confirm(T("استرجاع الأطباء الأصليين؟", "Restore original doctors?"))) return;
    doctors = JSON.parse(JSON.stringify(defaultDoctors));
    saveDoctors();
    renderDoctors();
    renderCatButtons();
    renderAdminList();
}

applyLang();
