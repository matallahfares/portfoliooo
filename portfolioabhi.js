// ============================
// TYPING EFFECT
// ============================

const text = "Hello, I'm Fares Matallah";
let index = 0;

function typeWriter() {
    const typingElement = document.getElementById("typing-text");

    if (!typingElement) return;

    if (index < text.length) {
        typingElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 100);
    }
}

window.addEventListener("load", () => {
    typeWriter();
});

// ============================
// SMOOTH SCROLLING
// ============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});

// ============================
// SCROLL REVEAL ANIMATION
// ============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    },
    {
        threshold: 0.15
    }
);

sections.forEach(section => {
    observer.observe(section);
});

// ============================
// THEME TOGGLE
// ============================

const themeButton =
    document.getElementById("theme-toggle");

if (themeButton) {

    const savedTheme =
        localStorage.getItem("theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        themeButton.textContent = "💡";
    }

    themeButton.addEventListener("click", () => {

        document.body.classList.toggle(
            "light-mode"
        );

        const isLight =
            document.body.classList.contains(
                "light-mode"
            );

        localStorage.setItem(
            "theme",
            isLight ? "light" : "dark"
        );

    });

}

// ============================
// CONTACT FORM
// ============================

const contactForm =
    document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();

            const name =
                document.getElementById("name").value;

            const email =
                document.getElementById("email").value;

            const message =
                document.getElementById("message").value;

            if (
                name.trim() &&
                email.trim() &&
                message.trim()
            ) {

                alert(
                    "Thank you! Your message has been received."
                );

                this.reset();

            } else {

                alert(
                    "Please complete all fields."
                );

            }

        }
    );

}

// ============================
// 3D CARD EFFECT
// ============================

const cards =
    document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect =
            card.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const rotateX =
            (y - centerY) / 15;

        const rotateY =
            (centerX - x) / 15;

        card.style.transform =
            `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.03)
            `;
    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            `
            perspective(1000px)
            rotateX(0deg)
            rotateY(0deg)
            scale(1)
            `;

    });

});

// ============================
// HEADER SHADOW ON SCROLL
// ============================

window.addEventListener("scroll", () => {

    const header =
        document.querySelector("header");

    if (!header) return;

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 5px 25px rgba(139,92,246,0.25)";

    } else {

        header.style.boxShadow =
            "none";

    }

});

// ============================
// AVATAR GLOW EFFECT
// ============================

const avatar =
    document.querySelector(".avatar");

if (avatar) {

    let glow = 0;

    setInterval(() => {

        glow += 0.05;

        const shadow =
            25 + Math.sin(glow) * 15;

        avatar.style.boxShadow =
            `
            0 0 ${shadow}px rgba(139,92,246,.6),
            0 0 ${shadow * 1.5}px rgba(236,72,153,.4)
            `;

    }, 50);

}

// ============================
// CONSOLE MESSAGE
// ============================

console.log(
    "Portfolio Developed by Fares Matallah 🚀"
);