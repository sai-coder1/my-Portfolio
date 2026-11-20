const burger = document.querySelector(".nav-burger");
const navLinks = document.querySelector(".nav-links");
const icon = burger.querySelector("i");

burger.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    if (isOpen) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(item => {

    item.addEventListener("click", () => {

        navLinks.classList.remove("active");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});

// ==========================================
// Contact Form Integration & Validation
// ==========================================

// Web3Forms Configuration
// 1. Visit https://web3forms.com and enter your email to get a free Access Key.
// 2. Paste your access key into the constant below:
const WEB3FORMS_ACCESS_KEY = "50596980-a64e-4aa3-8b55-8d22a42237e3";

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");
    const submitBtn = document.getElementById("contact-submit-btn");
    const formStatus = document.getElementById("form-status");

    const fields = [
        {
            input: nameInput,
            errorEl: document.getElementById("name-error"),
            validate: (value) => {
                if (!value.trim()) return "Full name is required.";
                if (value.trim().length < 2) return "Name must be at least 2 characters.";
                return "";
            }
        },
        {
            input: emailInput,
            errorEl: document.getElementById("email-error"),
            validate: (value) => {
                if (!value.trim()) return "Email address is required.";
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
                if (!emailRegex.test(value.trim())) return "Please enter a valid email address.";
                return "";
            }
        },
        {
            input: subjectInput,
            errorEl: document.getElementById("subject-error"),
            validate: (value) => {
                if (!value.trim()) return "Subject is required.";
                if (value.trim().length < 3) return "Subject must be at least 3 characters.";
                return "";
            }
        },
        {
            input: messageInput,
            errorEl: document.getElementById("message-error"),
            validate: (value) => {
                if (!value.trim()) return "Message cannot be empty.";
                if (value.trim().length < 10) return "Message must be at least 10 characters.";
                return "";
            }
        }
    ];

    // Show or hide field error
    const setFieldError = (field, errorMessage) => {
        const wrapper = field.input.closest(".input-wrapper");
        if (errorMessage) {
            field.input.classList.add("invalid");
            field.input.setAttribute("aria-invalid", "true");
            if (wrapper) wrapper.classList.add("has-error");
            if (field.errorEl) {
                field.errorEl.textContent = errorMessage;
                field.errorEl.classList.add("show");
            }
        } else {
            field.input.classList.remove("invalid");
            field.input.removeAttribute("aria-invalid");
            if (wrapper) wrapper.classList.remove("has-error");
            if (field.errorEl) {
                field.errorEl.textContent = "";
                field.errorEl.classList.remove("show");
            }
        }
    };

    // Attach real-time validation on input and blur
    fields.forEach((field) => {
        if (!field.input) return;

        field.input.addEventListener("input", () => {
            // Clear error when user starts typing if it was previously invalid
            if (field.input.classList.contains("invalid")) {
                const error = field.validate(field.input.value);
                setFieldError(field, error);
            }
            // Also dismiss form-level status banner on new input
            if (formStatus && formStatus.classList.contains("show")) {
                formStatus.classList.remove("show");
            }
        });

        field.input.addEventListener("blur", () => {
            // Validate on blur if field has a value or was touched
            const error = field.validate(field.input.value);
            setFieldError(field, error);
        });
    });

    const clearAllErrors = () => {
        fields.forEach((field) => setFieldError(field, ""));
    };

    const showStatus = (type, htmlMessage) => {
        if (!formStatus) return;
        formStatus.className = `form-status show ${type}`;
        formStatus.innerHTML = htmlMessage;
        formStatus.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };

    const setFormSubmitting = (isSubmitting) => {
        submitBtn.disabled = isSubmitting;
        fields.forEach((field) => {
            if (field.input) field.input.disabled = isSubmitting;
        });

        if (isSubmitting) {
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>Sending...</span>';
        } else {
            submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> <span>Send Message</span>';
        }
    };

    // Form submission handler
    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        // 1. Validate all fields
        let hasErrors = false;
        let firstInvalidField = null;

        fields.forEach((field) => {
            const error = field.validate(field.input.value);
            setFieldError(field, error);
            if (error) {
                hasErrors = true;
                if (!firstInvalidField) {
                    firstInvalidField = field.input;
                }
            }
        });

        if (hasErrors) {
            if (firstInvalidField) firstInvalidField.focus();
            showStatus("error", '<i class="fa-solid fa-circle-exclamation"></i> Please fill in all required fields correctly.');
            return;
        }

        // 2. Check for configured access key
        if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY_HERE") {
            showStatus(
                "info",
                '<i class="fa-solid fa-circle-info"></i> <strong>Form ready:</strong> Please add your free Web3Forms Access Key in <code>main.js</code> to start receiving messages directly to your inbox. Get one free at <a href="https://web3forms.com" target="_blank" rel="noopener noreferrer" style="color: var(--accent); text-decoration: underline;">web3forms.com</a>.'
            );
            return;
        }

        // 3. Submit data to Web3Forms API
        setFormSubmitting(true);
        showStatus("info", '<i class="fa-solid fa-spinner fa-spin"></i> Sending your message, please wait...');

        try {
            const formData = new FormData(contactForm);
            formData.append("access_key", WEB3FORMS_ACCESS_KEY);
            formData.append("from_name", "Portfolio Contact Form");

            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            });

            const data = await response.json();

            if (response.ok && data.success) {
                showStatus(
                    "success",
                    '<i class="fa-solid fa-circle-check"></i> Thank you! Your message has been sent successfully. I will get back to you soon.'
                );
                contactForm.reset();
                clearAllErrors();
            } else {
                const errorMsg = data.message || "Failed to deliver message. Please try again or reach out directly.";
                showStatus("error", `<i class="fa-solid fa-circle-exclamation"></i> ${errorMsg}`);
            }
        } catch (error) {
            showStatus(
                "error",
                '<i class="fa-solid fa-triangle-exclamation"></i> Unable to send message due to a network error. Please check your connection and try again.'
            );
        } finally {
            setFormSubmitting(false);
        }
    });
}