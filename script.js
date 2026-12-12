// 1. Dynamic Typing Effect

const words = [
    "CSE Student",
    "Programmer",
    "Full Stack Developer",
    "AI & ML Explorer",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingEl = document.getElementById("typingText");

function type() {

    if (!typingEl) return;

    const currentWord = words[wordIndex];

    if (isDeleting) {
        typingEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(type, 1500);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, 400);
    } else {
        setTimeout(type, isDeleting ? 50 : 100);
    }
}

type();


// 2. 3D Tilt Effect

const card = document.getElementById("tiltPhoto");

if (card) {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        card.style.transform =
            `rotateY(${x / 10}deg) rotateX(${-y / 10}deg) scale(1.03)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";

    });

}


// 3. Skills Filtering

const filterBtns = document.querySelectorAll(".filter-btn");
const skillCards = document.querySelectorAll(".skill-card");

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        filterBtns.forEach(b => b.classList.remove("active"));

        btn.classList.add("active");

        const category = btn.getAttribute("data-category");

        skillCards.forEach(card => {

            if (
                category === "all" ||
                card.getAttribute("data-category") === category
            ) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }

        });

    });

});


// 4. Particle Background

const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();


class Particle {

    constructor() {

        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;

        this.size = Math.random() * 2 + 1;

        this.speedX = (Math.random() - 0.5) * 1.2;
        this.speedY = (Math.random() - 0.5) * 1.2;

    }

    update() {

        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) {
            this.speedX *= -1;
        }

        if (this.y < 0 || this.y > canvas.height) {
            this.speedY *= -1;
        }

    }

    draw() {

        ctx.fillStyle = "rgba(56, 189, 248, 0.5)";

        ctx.beginPath();

        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

        ctx.fill();

    }

}


for (let i = 0; i < 45; i++) {

    particles.push(new Particle());

}


function animateParticles() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {

        p.update();
        p.draw();

        for (let j = index + 1; j < particles.length; j++) {

            const dx = p.x - particles[j].x;
            const dy = p.y - particles[j].y;

            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 120) {

                ctx.strokeStyle =
                    `rgba(56, 189, 248, ${0.15 - (dist / 120) * 0.15})`;

                ctx.beginPath();

                ctx.moveTo(p.x, p.y);
                ctx.lineTo(particles[j].x, particles[j].y);

                ctx.stroke();

            }

        }

    });

    requestAnimationFrame(animateParticles);

}

animateParticles();


// 5. Statistics Counter

const counters = document.querySelectorAll(".counter");

let counted = false;

window.addEventListener("scroll", () => {

    const statsSection = document.querySelector(".stats-section");

    if (!statsSection || counted) return;

    const statsPos = statsSection.offsetTop - window.innerHeight;

    if (window.scrollY > statsPos) {

        counters.forEach(counter => {

            const target = Number(counter.getAttribute("data-target"));

            let count = 0;

            if (target === 0) {
                counter.innerText = "0";
                return;
            }

            const step = Math.ceil(target / 40);

            const timer = setInterval(() => {

                count += step;

                if (count >= target) {

                    counter.innerText = target + "+";
                    clearInterval(timer);

                } else {

                    counter.innerText = count;

                }

            }, 35);

        });

        counted = true;

    }

});


// 6. Interactive Terminal CLI

const termModal = document.getElementById("terminalModal");

const openTerm = document.getElementById("openTerminal");
const closeTerm = document.getElementById("closeTerminal");

const termInput = document.getElementById("termInput");
const termOutput = document.getElementById("termOutput");


if (openTerm && closeTerm && termModal) {

    openTerm.addEventListener("click", () => {

        termModal.style.display = "flex";
        termInput.focus();

    });


    closeTerm.addEventListener("click", () => {

        termModal.style.display = "none";

    });


    termModal.addEventListener("click", (e) => {

        if (e.target === termModal) {
            termModal.style.display = "none";
        }

    });


    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape") {
            termModal.style.display = "none";
        }

    });


    termInput.addEventListener("keydown", (e) => {

        if (e.key === "Enter") {

            const cmd = termInput.value.trim().toLowerCase();

            if (!cmd) return;

            const newLine = document.createElement("p");

            newLine.textContent = "$ " + cmd;

            termOutput.appendChild(newLine);

            const res = document.createElement("p");

            switch (cmd) {

                case "help":

                    res.textContent =
                        "Available commands: skills, about, hire, social, clear";

                    break;

                case "skills":

                    res.textContent =
                        "C, Python, DSA, HTML, CSS, JavaScript, Linux.";

                    break;

                case "about":

                    res.textContent =
                        "B.Tech CSE student passionate about Software Development.";

                    break;

                case "hire":

                    res.textContent =
                        "Contact me through the Contact section.";

                    break;

                case "social":

                    res.textContent =
                        "Visit the Social section to connect with me.";

                    break;

                case "clear":

                    termOutput.innerHTML = "";
                    termInput.value = "";
                    return;

                default:

                    res.textContent =
                        "Command not found. Type help.";

            }

            termOutput.appendChild(res);

            termInput.value = "";

            termOutput.scrollTop = termOutput.scrollHeight;

        }

    });

}
// ==================================
// SUPABASE BACKEND CONNECTION
// ==================================

const SUPABASE_URL = "https://dgejytcvtsgsplbvtrf.supabase.co";

const SUPABASE_KEY = "sb_publishable_sUg7hnFOyQY752cQVbeXPg_xPQwiA4l";

const portfolioSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// ==================================
// CONTACT FORM SUBMISSION
// ==================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const submitBtn = document.getElementById("submitBtn");
        const formStatus = document.getElementById("formStatus");

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";

        formStatus.textContent = "";

        try {

            const { error } = await portfolioSupabase
                .from("contact_messages")
                .insert([
                    {
                        name: name,
                        email: email,
                        subject: subject,
                        message: message
                    }
                ]);

            if (error) {
                throw error;
            }

            formStatus.textContent = "Message sent successfully!";
            contactForm.reset();

        } catch (error) {

            console.error("Submission error:", error);

            formStatus.textContent =
                "Something went wrong. Please try again.";

        } finally {

            submitBtn.disabled = false;
            submitBtn.textContent = "Send Message";

        }

    });

}
