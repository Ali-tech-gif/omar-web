// 1. دالة التبديل بين الإصدار 1.0 والإصدار 2.0
function toggleVersion() { // تعريف الدالة التي تعمل عند الضغط على زر الترقية
    var page = document.getElementById("main-page"); // إحضار عنصر الصفحة الرئيسية للتحكم في شكله
    var status = document.getElementById("status-text"); // إحضار النص العلوي لتحديث اسم الإصدار

    if (page.className === "version-1") { // التحقق: هل الصفحة حالياً على الإصدار الأول؟
        page.className = "version-2"; // تحويل شكل الصفحة إلى الإصدار الثاني المطور
        status.innerText = "الإصدار 2.0 (المحدّث بتقنية UX/UI) ✨"; // تحديث النص العلوي ليوضح الترقية
    } else { // في حالة كانت الصفحة بالفعل على الإصدار الثاني
        page.className = "version-1"; // إرجاعها للإصدار الأول للمقارنة
        status.innerText = "الإصدار 1.0 (الأساسي)"; // تحديث النص العلوي
    } // نهاية جملة الشرط
} // نهاية دالة التبديل

// 2. دالة البحث الفوري في الكروت
function searchCards() { // تعريف دالة البحث التي تعمل مع كل حرف يكتبه المستخدم
    var input = document.getElementById("searchInput").value.toLowerCase(); // قراءة الكلمة المكتوبة في مربع البحث
    var cards = document.getElementsByClassName("card"); // إحضار جميع الكروت الموجودة في الصفحة

    for (var i = 0; i < cards.length; i++) { // حلقة تكرارية للمرور على كل كارت على حدة
        cards[i].style.display = cards[i].innerText.toLowerCase().includes(input) ? "" : "none"; // إظهار الكارت إذا احتوى على كلمة البحث وإخفاؤه إذا لم يحتوِ عليها
    } // نهاية الحلقة التكرارية
} // نهاية دالة البحث

// 3. دالة فتح النوافذ التفاعلية للأزرار والاستبيان
function openService(type) { // دالة تستقبل نوع الزر المضغوط (جدول، كتب، نتائج، استبيان)
    var modal = document.getElementById("serviceModal"); // إحضار عنصر النافذة المنبثقة
    var body = document.getElementById("modalBody"); // إحضار المنطقة الداخلية للنافذة لوضع المحتوى فيها

    if (type === "schedule") { // إذا ضغط المستخدم على زر عرض الجدول
        body.innerHTML = `<h3>📅 جدول الحصص</h3><p>الأحد: برمجة (10 ص) | الثلاثاء: رياضيات (12 م) | الخميس: فيزياء (2 م)</p>`; // عرض مواعيد الحصص
    } 
    else if (type === "books") { // إذا ضغط المستخدم على زر بنك الملخصات
        body.innerHTML = `<h3>📚 بنك الملخصات</h3><button class="btn survey-btn" onclick="alert('تم تحميل الملخص ✅')">📥 تحميل ملخص البرمجة والذكاء الاصطناعي</button>`; // عرض زر تحميل الملخص
    } 
    else if (type === "results") { // إذا ضغط المستخدم على زر استعلام النتائج
        body.innerHTML = `<h3>🏆 استعلام النتائج</h3><input type="text" id="studentCode" class="code-input" placeholder="اكتب كود الطالب..."><br><button class="btn survey-btn" onclick="checkGrade()">عرض النتيجة</button><p id="gradeResult"></p>`; // عرض خانة إدخال الكود وزر النتيجة
    }
    else if (type === "survey") { // إذا ضغط المستخدم على زر شارك برأيك الآن
        body.innerHTML = `
            <h3>📝 شارك برأيك المباشر</h3>
            <select id="userVersion" class="form-select">
                <option value="الإصدار 2.0 ✨">الإصدار 2.0 (المحدّث)</option>
                <option value="الإصدار 1.0">الإصدار 1.0 (الأساسي)</option>
            </select>
            <select id="userRating" class="form-select">
                <option value="⭐⭐⭐⭐⭐ (5/5)">⭐⭐⭐⭐⭐ (5/5)</option>
                <option value="⭐⭐⭐⭐ (4/5)">⭐⭐⭐⭐ (4/5)</option>
            </select>
            <input type="text" id="userComment" class="code-input" placeholder="اكتب رأيك هنا...">
            <br><button class="btn survey-btn" onclick="addReview()">إضافة للجدول فوراً 🚀</button>`; // عرض نموذج الاستبيان السريع داخل النافذة
    }

    modal.style.display = "flex"; // إظهار النافذة المنبثقة في منتصف الشاشة
} // نهاية دالة فتح النوافذ

// 4. دالة عرض نتيجة الطالب
function checkGrade() { // دالة تعمل عند الضغط على زر عرض النتيجة
    var code = document.getElementById("studentCode").value; // قراءة رقم الكود الذي أدخله الطالب
    document.getElementById("gradeResult").innerText = code ? "🎉 الطالب (" + code + "): ممتاز (96%)" : "⚠️ أدخل الكود أولاً"; // عرض التقدير إذا كتب كوداً أو تنبيهه إذا ترك الخانة فارغة
} // نهاية دالة النتيجة

// 5. دالة إضافة رأي الزائر فوراً في الجدول
function addReview() { // دالة تعمل عند الضغط على زر إضافة للجدول فوراً
    var version = document.getElementById("userVersion").value; // قراءة الإصدار الذي اختاره الزائر
    var rating = document.getElementById("userRating").value; // قراءة عدد النجوم التي اختارها الزائر
    var comment = document.getElementById("userComment").value; // قراءة التعليق المكتوب

    if (comment === "") return alert("اكتب رأيك أولاً!"); // منع الإرسال إذا ترك الزائر خانة التعليق فارغة

    var table = document.getElementById("reviewsBody"); // إحضار جسم جدول التقييمات
    var row = table.insertRow(0); // إنشاء صف جديد في أعلى الجدول
    row.innerHTML = `<td><span class="pill-v2">${version}</span></td><td>${rating}</td><td>"${comment}"</td>`; // وضع بيانات الزائر داخل خلايا الصف الجديد
    closeModal(); // إغلاق النافذة المنبثقة تلقائياً بعد الإضافة
} // نهاية دالة إضافة الرأي

// 6. دالة إغلاق النافذة المنبثقة
function closeModal() { // دالة تعمل عند الضغط على علامة الإغلاق (X)
    document.getElementById("serviceModal").style.display = "none"; // إخفاء النافذة المنبثقة
} // نهاية دالة الإغلاق
// 7. تحديث عداد المشاركين ورسالة الشكر عند الضغط على زر الاستبيان
function countSurvey() {
    var num = document.getElementById("countNum");
    num.innerText = parseInt(num.innerText) + 1;
    document.getElementById("surveyCounter").innerHTML = 
        "🎉 شكراً لمشاركتك! تم تسجيل دخولك للاستبيان (الإجمالي الآن: <strong>" + num.innerText + "</strong> مشارك)";
}