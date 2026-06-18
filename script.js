const menuBtn =
document.getElementById("menuBtn");

const mobileMenu =
document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});

// Typing Effect

const text = "Full Stack Developer";

let index = 0;

function typeText() {

    if (index < text.length) {

        document.getElementById("typingText")
        .innerHTML += text.charAt(index);

        index++;

        setTimeout(typeText, 100);
    }
}

typeText();


// ========================
// EmailJS Contact Form
// ========================

emailjs.init("AxMIVLr-VwvV6cvdo");

const contactForm =
document.getElementById("contactForm");

if(contactForm){

    contactForm.addEventListener(
        "submit",
        function(e){

            e.preventDefault();

            const btn =
            contactForm.querySelector("button");

            btn.innerHTML = "Sending...";

            emailjs.send(
                "service_17lh65j",
                "template_pxbqfdc",
                {
                    name:
                    document.getElementById("name").value,

                    email:
                    document.getElementById("email").value,

                    message:
                    document.getElementById("message").value
                }
            )
            .then(() => {

                btn.innerHTML =
                "Message Sent ✓";

                contactForm.reset();

                setTimeout(() => {

                    btn.innerHTML =
                    "Send Message";

                }, 3000);

            })
            .catch((error) => {

                console.error(error);

                btn.innerHTML =
                "Failed to Send";

                setTimeout(() => {

                    btn.innerHTML =
                    "Send Message";

                }, 3000);

            });

        }
    );

}
function showTab(tabId){

    document
    .querySelectorAll(".tab-content")
    .forEach(tab => {

        tab.classList.remove("active");

    });

    document
    .querySelectorAll(".tab-btn")
    .forEach(btn => {

        btn.classList.remove("active");

    });

    document
    .getElementById(tabId)
    .classList.add("active");

    event.target.classList.add("active");
}