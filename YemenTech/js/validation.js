$(document).ready(function () {
    // التحقق من صحة بيانات تسجيل الدخول
    $('#loginForm').on('submit', function (e) {
        e.preventDefault();

        let isValid = true;
        const username = $('#username').val().trim();
        const password = $('#password').val();

        // التحقق من اسم المستخدم
        if (username === '') {
            $('#username').addClass('is-invalid');
            isValid = false;
        } else {
            $('#username').removeClass('is-invalid');
        }

        // التحقق من كلمة المرور
        if (password === '') {
            $('#password').addClass('is-invalid');
            isValid = false;
        } else {
            $('#password').removeClass('is-invalid');
        }

        if (isValid) {
            // محاكاة عملية تسجيل الدخول الناجحة
            simulateLogin(username, password);
        }
    });

    // وظيفة محاكاة تسجيل الدخول
    function simulateLogin(username, password) {
        // هنا عادةً ستكون هناك طلب AJAX للخادم
        // ولكن لأغراض العرض، سنستخدم محاكاة

        // عرض إشعار بنجاح تسجيل الدخول
        showToast('تم تسجيل الدخول بنجاح!', 'success');

        // إعادة التوجيه إلى الصفحة الرئيسية بعد ثانيتين
        setTimeout(function () {
            window.location.href = 'index.html';
        }, 2000);
    }

    // وظيفة لعرض الإشعارات
    function showToast(message, type = 'info') {
        // سنستخدم مكتبة Toast لعرض الإشعارات
        // هذا تنفيذ مبسط، وسيتم استبداله بمكتبة Toast الفعلية
        alert(message); // هذا مؤقت وسيتم استبداله
    }
});

/* للتحقق من النماذج for other html bages */
// js/validation.js - إضافة هذه الدوال
$(document).ready(function () {
    // التحقق من نموذج الاتصال
    $('#contactForm').on('submit', function (e) {
        e.preventDefault();

        let isValid = true;
        const firstName = $('#firstName').val().trim();
        const lastName = $('#lastName').val().trim();
        const email = $('#email').val().trim();
        const subject = $('#subject').val();
        const message = $('#message').val().trim();

        // التحقق من الاسم الأول
        if (firstName === '') {
            $('#firstName').addClass('is-invalid');
            isValid = false;
        } else {
            $('#firstName').removeClass('is-invalid');
        }

        // التحقق من الاسم الأخير
        if (lastName === '') {
            $('#lastName').addClass('is-invalid');
            isValid = false;
        } else {
            $('#lastName').removeClass('is-invalid');
        }

        // التحقق من البريد الإلكتروني
        if (email === '' || !isValidEmail(email)) {
            $('#email').addClass('is-invalid');
            isValid = false;
        } else {
            $('#email').removeClass('is-invalid');
        }

        // التحقق من الموضوع
        if (subject === '') {
            $('#subject').addClass('is-invalid');
            isValid = false;
        } else {
            $('#subject').removeClass('is-invalid');
        }

        // التحقق من الرسالة
        if (message === '') {
            $('#message').addClass('is-invalid');
            isValid = false;
        } else {
            $('#message').removeClass('is-invalid');
        }

        if (isValid) {
            // هنا سيتم إرسال النموذج عبر AJAX
            // لأغراض العرض، سنعرض نافذة Modal
            $('#contactModal').modal('show');

            // إظهار إشعار نجاح
            showNotification('تم إرسال رسالتك بنجاح!', 'success');

            // إعادة تعيين النموذج
            this.reset();
        }
    });

    // دالة للتحقق من صحة البريد الإلكتروني
    function isValidEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    // دالة لعرض الإشعارات
    function showNotification(message, type = 'info') {
        // استخدام مكتبة Toast لعرض الإشعارات
        // هذا تنفيذ مبسط، وسيتم استبداله بمكتبة Toast الفعلية
        alert(message); // هذا مؤقت وسيتم استبداله
    }
});