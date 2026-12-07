function toggleVersion() {
    var page = document.getElementById("main-page");
    var status = document.getElementById("status-text");
    if (page.className === "version-1") {
        page.className = "version-2";
        status.innerText = "الإصدار 2.0 (المحدّث بتقنية UX/UI) ✨";
    } else {
        page.className = "version-1";
        status.innerText = "الإصدار 1.0 (الأساسي)";
    }
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    var btn = document.getElementById("darkBtn");
    btn.innerText = document.body.classList.contains("dark-mode") ? "☀️ وضع نهاري" : "🌙 وضع ليلي";
}

function filterCategory(category, btn) {
    var buttons = document.getElementsByClassName("filter-btn");
    for (var i = 0; i < buttons.length; i++) buttons[i].classList.remove("active");
    btn.classList.add("active");

    var cards = document.getElementsByClassName("card");
    for (var i = 0; i < cards.length; i++) {
        if (category === "all" || cards[i].getAttribute("data-category") === category) {
            cards[i].style.display = "";
        } else {
            cards[i].style.display = "none";
        }
    }
}

function searchCards() {
    var input = document.getElementById("searchInput").value.toLowerCase();
    var cards = document.getElementsByClassName("card");
    for (var i = 0; i < cards.length; i++) {
        cards[i].style.display = cards[i].innerText.toLowerCase().includes(input) ? "" : "none";
    }
}

function openService(type) {
    var modal = document.getElementById("serviceModal");
    var body = document.getElementById("modalBody");
    if (type === "schedule") {
        body.innerHTML = `<h3>📅 جدول الحصص</h3><p>الأحد: برمجة (10 ص) | الثلاثاء: رياضيات (12 م) | الخميس: فيزياء (2 م)</p>`;
    } else if (type === "books") {
        body.innerHTML = `<h3>📚 بنك الملخصات</h3><button class="btn survey-btn" onclick="alert('تم بدء التحميل ✅')">📥 تحميل ملخص البرمجة والذكاء الاصطناعي</button>`;
    } else if (type === "results") {
        body.innerHTML = `<h3>🏆 استعلام النتائج</h3><input type="text" id="studentCode" class="code-input" placeholder="اكتب كود الطالب (مثال: 101)..."><br><button class="btn survey-btn" onclick="checkGrade()">عرض النتيجة</button><p id="gradeResult" style="font-weight:bold; margin-top:10px;"></p>`;
    }
    modal.style.display = "flex";
}

function checkGrade() {
    var code = document.getElementById("studentCode").value;
    document.getElementById("gradeResult").innerText = code ? "🎉 الطالب (" + code + "): ممتاز (96%) - الأول على الدفعة" : "⚠️ أدخل الكود أولاً";
}

function countSurvey() {
    var num = document.getElementById("countNum");
    num.innerText = parseInt(num.innerText) + 1;
    document.getElementById("surveyCounter").innerHTML = "🎉 شكراً لمشاركتك! تم تسجيل دخولك للاستبيان (الإجمالي الآن: <strong>" + num.innerText + "</strong> مشارك)";
}

function closeModal() {
    document.getElementById("serviceModal").style.display = "none";
}

