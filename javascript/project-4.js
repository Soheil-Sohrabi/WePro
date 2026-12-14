document.addEventListener("DOMContentLoaded", function () {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // انیمیشن را فقط در صورت مشاهده شدن اجرا کن
            }
        });
    }, { threshold: 0.12 });

    // انتخاب تمامی لینک‌ها
    const links = document.querySelectorAll(".nav-link");
    const gallery = document.querySelector(".image-gallery");
    const hiddenElements = document.querySelectorAll('.hidden'); // انتخاب عناصر hidden

    links.forEach((link) => {
        link.addEventListener("click", function () {
            links.forEach(link => link.classList.remove("active"));
            this.classList.add("active");
            gallery.classList.add("show");

            // استفاده از dataset برای تغییر تصاویر
            const galleryData = {
                Wordpress: [
                    "../IMAGE/tab1.png",
                    "../IMAGE/tab2.png",
                    "../IMAGE/tab3.png",
                    "../IMAGE/tab4.png",
                    "../IMAGE/tab5.png",
                    "../IMAGE/tab6.png",
                ],
                Branding: [
                    "../IMAGE/tab-7.jpg",
                ],
                Statistics: [
                    "../IMAGE/tab-10.jpg",
                    "../IMAGE/tab-11.jpg",
                ],
                Ecommerce: [
                    "../IMAGE/tab-12.jpg",
                ],
                Photography: [
                    "../IMAGE/tab-13.jpg",
                    "../IMAGE/tab-14.jpg",
                ]
            };
            const selectedGallery = galleryData[this.textContent] || [];
            gallery.innerHTML = selectedGallery.map(src => `<img class="hidden" src="${src}" alt="${src}">`).join('');

            // تنظیم تدریجی نمایش عکس‌ها
            const cards = gallery.querySelectorAll('img');
            let delay = 500; // زمان تاخیر اولیه به میلی‌ثانیه

            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('show'); // اضافه کردن کلاس show برای نمایش
                }, delay * index); // زمان به تدریج افزایش می‌یابد
            });
        });
    });

    // تنظیم اولیه نمایش گالری عکس‌ها
    const firstLink = links[0];
    firstLink.click(); // به طور خودکار روی اولین لینک کلیک کنید

    // فعال‌سازی انیمیشن برای hiddenElements تنها بعد از بارگذاری کامل
    setTimeout(function() {
        hiddenElements.forEach(element => {
            observer.observe(element); // مجدداً انیمیشن را برای عناصر hidden فعال کن
        });
    });
});

window.onload = function() {
    const button = document.getElementById("scrollToTop");

    // نشان دادن یا مخفی کردن دکمه بر اساس موقعیت اسکرول
    window.onscroll = function() {
        if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
            button.style.display = "block"; // نمایش دکمه
        } else {
            button.style.display = "none"; // مخفی کردن دکمه
        }
    };

    // برگرداندن به بالای صفحه با کلیک بر روی دکمه
    button.addEventListener("click", function() {
        window.scrollTo({ top: 0, behavior: 'smooth' }); // اسکرول نرم به بالای صفحه
    });
};

document.addEventListener("DOMContentLoaded", function() {
    // show the page right away; the loader only covers the first paint
    setTimeout(function() {
        const loader = document.querySelector(".loader");
        const content = document.querySelector(".content");

        // مخفی کردن لودر
        loader.style.display = "none";

        // نمایش محتوای اصلی
        content.style.display = "block";

        // فعال کردن اسکرول صفحه
        document.body.style.overflow = "auto";
    }, 250);
});
