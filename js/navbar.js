
document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");

    // klik navbar → smooth scroll + active
    navLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);
            if (!targetSection) return;

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            navLinks.forEach(l => l.classList.remove("active"));
            this.classList.add("active");
        });
    });

    // scroll manual → navbar auto aktif
    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute("id");

                    navLinks.forEach(link => {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === "#" + id
                        );
                    });
                }
            });
        },
        {
            threshold: 0.6 // 60% section terlihat
        }
    );

    sections.forEach(section => observer.observe(section));
});

