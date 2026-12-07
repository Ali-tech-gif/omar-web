// 1. التبديل بين الإصدار 1.0 و 2.0
function toggleVersion() {
    var page = document.getElementById("main-page");
    var status = document.getElementById("status-text");
    if (page.className === "version-2") {
        page.className = "version-1";
        status.innerText = "الإصدار 1.0 (الأساسي)";
    } else {
        page.className = "version-2";
        status.innerText = "الإصدار 2.0 (PDCA) ⚡";
    }
}

// 2. تبديل الوضع الليلي والنهاري
function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    var btn = document.getElementById("themeBtn");
    btn.innerText = document.body.classList.contains("dark-mode") ? "☀️ نهاري" : "🌙 ليلي";
}

// 3. فلترة الكروت حسب التصنيف
function filterCards(cat, btn) {
    var buttons = document.getElementsByClassName("filter-btn");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
    }
    btn.classList.add("active");

    var cards = document.getElementsByClassName("card");
    for (var i = 0; i < cards.length; i++) {
        if (cat === "all" || cards[i].getAttribute("data-cat") === cat) {
            cards[i].style.display = "";
        } else {
            cards[i].style.display = "none";
        }
    }
}

// 4. البحث الفوري أثناء الكتابة
function searchCards() {
    var input = document.getElementById("searchInput").value.toLowerCase();
    var cards = document.getElementsByClassName("card");
    for (var i = 0; i < cards.length; i++) {
        cards[i].style.display = cards[i].innerText.toLowerCase().includes(input) ? "" : "none";
    }
}

// 5. فتح النوافذ التفاعلية للكروت والاستبيان
function openModal(type) {
    var modal = document.getElementById("appModal");
    var content = document.getElementById("modalContent");

    if (type === "schedule") {
        content.innerHTML = `
            <h3>📅 جدول الحصص الأسبوعي</h3>
            <p>الأحد: البرمجة والذكاء الاصطناعي (10 ص)<br>
            الثلاثاء: الرياضيات البحتة (12 م)<br>
            الخميس: الفيزياء الحديثة (2 م)</p>`;
    } 
    else if (type === "books") {
        content.innerHTML = `
            <h3>📚 بنك الملخصات المركزة</h3>
            <button class="survey-cta" onclick="alert('تم بدء تحميل ملزمة المراجعة النهائية ✅')">
                📥 تحميل ملزمة البرمجة و UX/UI (PDF)
            </button>`;
    } 
    else if (type === "results") {
        content.innerHTML = `
            <h3>🏆 بوابة النتائج الذكية</h3>
            <input type="text" id="studentCode" class="code-input" placeholder="أدخل كود الطالب (جرب 101)..."><br>
            <button class="upgrade-btn" onclick="checkGrade()">عرض النتيجة الفورية</button>
            <p id="gradeResult" style="margin-top:15px; font-weight:bold;"></p>`;
    } 
    else if (type === "quiz") {
        content.innerHTML = `
            <h3>⏱️ سؤال سريع (UX/UI)</h3>
            <p>ما هو الهدف الأساسي من تطبيق دورة PDCA؟</p>
            <button class="upgrade-btn" onclick="alert('إجابة صحيحة 100%! التحسين المستمر لتجربة المستخدم 🎉')">
                التحسين المستمر لتجربة المستخدم
            </button>`;
    } 
    else if (type === "teachers") {
        content.innerHTML = `
            <h3>👨‍🏫 نخبة معلمي المنصة</h3>
            <p>أ. أحمد محمود — خبير البرمجة والذكاء الاصطناعي<br>
            أ. سارة علي — كبيرة معلمي الرياضيات</p>`;
    } 
    else if (type === "ai") {
        content.innerHTML = `
            <h3>💬 المساعد الدراسي الذكي</h3>
            <input type="text" class="code-input" placeholder="اكتب سؤالك في المنهج..."><br>
            <button class="upgrade-btn" onclick="alert('تم إرسال سؤالك للمساعد الذكي وسيتم الرد فوراً 🤖')">
                إرسال السؤال
            </button>`;
    }
    else if (type === "survey") {
        content.innerHTML = `
            <h3>📝 استبيان تقييم المنصة المباشر</h3>
            <p style="font-size:13px; color:#94a3b8;">اكتب بياناتك ليظهر تعليقك في جدول الموقع فوراً:</p>
            <input type="text" id="userName" class="code-input" placeholder="اكتب اسمك أو صفتك (مثال: موجه حاسب)...">
            <select id="userVersion" class="form-select">
                <option value="الإصدار 2.0 ⚡">الإصدار 2.0 (المحدّث بتقنية UX/UI)</option>
                <option value="الإصدار 1.0">الإصدار 1.0 (التصميم الأساسي)</option>
            </select>
            <select id="userRating" class="form-select">
                <option value="⭐⭐⭐⭐⭐ (5/5)">⭐⭐⭐⭐⭐ (5/5 - ممتاز ومبهر)</option>
                <option value="⭐⭐⭐⭐ (4/5)">⭐⭐⭐⭐ (4/5 - جيد جداً)</option>
                <option value="⭐⭐⭐ (3/5)">⭐⭐⭐ (3/5 - مقبول)</option>
            </select>
            <input type="text" id="userComment" class="code-input" placeholder="اكتب رأيك في تجربة الاستخدام...">
            <br>
            <button class="survey-cta" onclick="submitReview()">إرسال وعرض في الموقع فوراً 🚀</button>`;
    }

    modal.style.display = "flex";
}

// 6. فحص النتيجة
function checkGrade() {
    var code = document.getElementById("studentCode").value;
    document.getElementById("gradeResult").innerText = code 
        ? "🎉 الطالب كود (" + code + "): التقدير ممتاز 97% (الأول على الدفعة)" 
        : "⚠️ من فضلك أدخل كود الطالب";
}

// 7. إرسال الرأي وعرضه فوراً في الجدول + حفظه في المتصفح
function submitReview() {
    var name = document.getElementById("userName").value.trim() || "زائر كريم";
    var version = document.getElementById("userVersion").value;
    var rating = document.getElementById("userRating").value;
    var comment = document.getElementById("userComment").value.trim();

    if (comment === "") {
        alert("⚠️ من فضلك اكتب رأيك في خانة التعليق أولاً!");
        return;
    }

    // إضافة الرأي في أعلى الجدول فوراً
    addReviewRow(name, version, rating, comment, true);

    // تحديث عداد المشاركين
    var countEl = document.getElementById("voteCount");
    var newCount = parseInt(countEl.innerText) + 1;
    countEl.innerText = newCount;
    document.getElementById("liveCounter").innerHTML = 
        "🎉 تم تسجيل رأي <strong>" + name + "</strong> بنجاح! (الإجمالي: <strong>" + newCount + "</strong> مشارك)";

    // حفظ الرأي في ذاكرة المتصفح ليبقى حتى بعد إعادة تحميل الصفحة
    var saved = JSON.parse(localStorage.getItem("academyReviews") || "[]");
    saved.push({ name: name, version: version, rating: rating, comment: comment });
    localStorage.setItem("academyReviews", JSON.stringify(saved));

    closeModal();
}

// دالة مساعدة لإضافة الصف للجدول
function addReviewRow(name, version, rating, comment, isNew) {
    var tbody = document.getElementById("reviewsBody");
    var row = tbody.insertRow(0);
    if (isNew) row.style.background = "rgba(16, 185, 129, 0.15)";
    row.innerHTML = `
        <td><strong>${name}</strong> ${isNew ? '<span class="new-tag">الآن ✨</span>' : ''}</td>
        <td><span class="v2-badge">${version}</span></td>
        <td>${rating}</td>
        <td>"${comment}"</td>
    `;
}

// استرجاع الآراء المحفوظة تلقائياً عند فتح الموقع
window.onload = function() {
    var saved = JSON.parse(localStorage.getItem("academyReviews") || "[]");
    var countEl = document.getElementById("voteCount");
    countEl.innerText = 15 + saved.length;
    for (var i = 0; i < saved.length; i++) {
        addReviewRow(saved[i].name, saved[i].version, saved[i].rating, saved[i].comment, false);
    }
};

// 8. إغلاق النافذة
function closeModal() {
    document.getElementById("appModal").style.display = "none";
}

