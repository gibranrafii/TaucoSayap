document.addEventListener("DOMContentLoaded", function () {

    const slides = [
        {
            // Kategori: EMBER 10 KG (VIP, EMAS, EXCLUSIVE, SUPER)
            src: "foto/10KG.png", // Pastikan foto ember besar
            title: "Kemasan Ember Jumbo (10 Kg)",
            label: "Best Seller Catering",
            desc: "Solusi hemat untuk usaha kuliner & restoran. <br>" +
                  "<b>VIP:</b> Rp 255.000       | <b>EMAS:</b> Rp 215.000 <br>" +
                  "<b>EXCLUSIVE:</b> Rp 205.000 | <b>SUPER:</b> Rp 195.000"
        },
        {
            // Kategori: EMBER 5 KG (VIP, EXCLUSIVE)
            src: "foto/5KG.png", // Pastikan foto ember sedang
            title: "Kemasan Ember Sedang (5 Kg)",
            label: "Rumah Tangga",
            desc: "Ukuran pas untuk stok dapur, wadah higienis & praktis. <br>" +
                  "<b>VIP:</b> Rp 135.000 <br>" +
                  "<b>Exclusive:</b> Rp 105.000"
        },
        {
            // Kategori: EKONOMIS (Kantong & Dus)
            src: "foto/3KG.png", // Gunakan foto dus/kantong
            title: "Paket Ekonomis & Refill",
            label: "Hemat",
            desc: "Pilihan cerdas harga bersahabat. Rasa tetap juara. <br>" +
                  "<b>Kantong EKONOMI (5 Kg):</b> Rp 82.500 <br>" +
                  "<b>Dus SUPER (3 Kg):</b> Rp 68.000"
        },
        {
            // Kategori: BESEK (EMAS & SUPER)
            src: "foto/0,5KG.png", // Gunakan foto besek
            title: "Kemasan Tradisional Besek (0,5 Kg)",
            label: "Oleh-Oleh",
            desc: "Kemasan anyaman bambu estetik. Cocok untuk buah tangan. <br>" +
                  "<b>Besek EMAS:</b> Rp 19.000 <br>" +
                  "<b>Besek SUPER:</b> Rp 14.000"
        },

    ];

    const main = document.querySelector(".slider-main");
    const thumbsWrap = document.querySelector(".slider-thumbs");
    const captionEl = document.querySelector(".slide-caption");

    if (!main || !thumbsWrap || !captionEl) return;

    let current = 0;
    let timer;
    const AUTOPLAY_DELAY = 4000;

    slides.forEach((s, i) => {
        const slide = document.createElement("div");
        slide.className = "slider-slide";
        slide.innerHTML = `
            <div class="slide-image">
                <img src="${s.src}" alt="${s.title}">
            </div>
            <div class="slide-desc">
                <h3>${s.title}</h3>
                <p>${s.desc}</p>
            </div>`;
        main.appendChild(slide);

        const thumb = document.createElement("button");
        thumb.className = "thumb";
        thumb.innerHTML = `<img src="${s.src}" alt="${s.title}">`;
        thumb.addEventListener("click", () => goTo(i));
        thumbsWrap.appendChild(thumb);
    });

    const slideEls = document.querySelectorAll(".slider-slide");
    const thumbEls = document.querySelectorAll(".thumb");

    function render() {
        slideEls.forEach((el, i) => el.classList.toggle("active", i === current));
        thumbEls.forEach((el, i) => el.classList.toggle("active", i === current));

        const s = slides[current];
        captionEl.innerHTML = `<span class="label">${s.label}</span> ${s.title}`;
    }

    function goTo(i) {
        current = (i + slides.length) % slides.length;
        render();
        restart();
    }

    function start() {
        timer = setInterval(() => goTo(current + 1), AUTOPLAY_DELAY);
    }

    function stop() {
        clearInterval(timer);
    }

    function restart() {
        stop();
        start();
    }

    main.addEventListener("mouseenter", stop);
    main.addEventListener("mouseleave", start);

    render();
    start();
});
