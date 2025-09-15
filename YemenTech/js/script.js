// js/script.js for index
$(document).ready(function () {
    // تفعيل WowSlider
    $('#wowslider-container1').wowSlider({
        effect: 'blur',
        prev: '',
        next: '',
        duration: 20 * 100,
        delay: 20 * 100,
        width: 960,
        height: 360,
        autoPlay: true,
        autoPlayVideo: false,
        playPause: true,
        stopOnHover: false,
        loop: false,
        bullets: 1,
        caption: true,
        captionEffect: 'parallax',
        controls: true,
        controlsThumb: false,
        responsive: 1,
        fullScreen: false,
        gestures: 2,
        onBeforeStep: 0,
        images: 0
    });

    // عداد الإحصائيات
    $('.counter').each(function () {
        $(this).prop('Counter', 0).animate({
            Counter: $(this).data('target')
        }, {
            duration: 2000,
            easing: 'swing',
            step: function (now) {
                $(this).text(Math.ceil(now));
            }
        });
    });

    // إظهار إشعار عند النقر على "اعرف أكثر"
    $('#learnMoreBtn').click(function () {
        // استخدام مكتبة Toast لعرض الإشعار
        // هذا مثال باستخدام alert مؤقت، سيتم استبداله بمكتبة Toast الفعلية
        alert('شكراً لاهتمامك! سنقوم بتوجيهك إلى صفحة الخدمات قريباً.');
    });

    // Modal للخدمات (سيتم تحميل المحتوى عبر AJAX)
    $('.service-modal-btn').click(function () {
        var serviceType = $(this).data('service');
        loadServiceDetails(serviceType);
    });
});

// js/ajax.js
function loadServiceDetails(serviceType) {
    // محاكاة تحميل البيانات من خلال AJAX
    // في التطبيق الحقيقي، سيتم جلب البيانات من الخادم

    var serviceData = {
        'web': {
            title: 'تطوير الويب',
            content: '<p>نقدم خدمات تطوير الويب المتكاملة التي تشمل:</p><ul><li>تصميم مواقع ويب متجاوبة</li><li>تطوير تطبيقات ويب ديناميكية</li><li>تحسين محركات البحث (SEO)</li><li>صيانة وتحديث المواقع</li></ul><p>نستخدم أحدث التقنيات مثل HTML5, CSS3, JavaScript, React, Vue.js, Node.js وغيرها.</p>'
        },
        'mobile': {
            title: 'تطبيقات الجوال',
            content: '<p>نقوم بتصميم وتطوير تطبيقات الجوال لكل من:</p><ul><li>نظام iOS باستخدام Swift</li><li>نظام Android باستخدام Kotlin</li><li>تطبيقات هجينة باستخدام React Native أو Flutter</li></ul><p>نسعى دائماً لتقديم تجربة مستخدم متميزة وأداء عالي.</p>'
        },
        'marketing': {
            title: 'التسويق الرقمي',
            content: '<p>خدمات التسويق الرقمي لدينا تشمل:</p><ul><liإدارة وسائل التواصل الاجتماعي</li><li>تحسين محركات البحث (SEO)</li><li>التسويق عبر محركات البحث (SEM)</li><li>التسويق عبر البريد الإلكتروني</li><li>تحليل البيانات وتقارير الأداء</li></ul>'
        },
        'cloud': {
            title: 'الحلول السحابية',
            content: '<p>نوفر حلول سحابية متكاملة تشمل:</p><ul><li>استضافة سحابية آمنة</li><li>تخزين سحابي للبيانات</li><li>حلول النسخ الاحتياطي</li><li>إدارة قواعد البيانات السحابية</li><li>تطبيقات SaaS مخصصة</li></ul>'
        }
    };

    if (serviceData[serviceType]) {
        $('#serviceModalLabel').text(serviceData[serviceType].title);
        $('#serviceModalBody').html(serviceData[serviceType].content);
        $('#serviceModal').modal('show');

        // إظهار إشعار نجاح
        showNotification('تم تحميل تفاصيل الخدمة بنجاح', 'success');
    } else {
        showNotification('عذراً، حدث خطأ في تحميل البيانات', 'error');
    }
}

function showNotification(message, type) {
    // استخدام مكتبة Toast لعرض الإشعارات
    // هذا مثال باستخدام alert مؤقت، سيتم استبداله بمكتبة Toast الفعلية
    alert(message);
}