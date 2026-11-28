
/* jshint esversion: 8 */

// Contact form
const contactForm = document.querySelector("#contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const message = document.querySelector("#message").value.trim();
        const result = document.querySelector("#formResult");

        const namePattern = /^[A-Za-z\s]{2,}$/;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const messagePattern = /^[A-Za-z0-9\s.,!?'"()-]{10,}$/;

        if (!namePattern.test(name)) {
            result.textContent = "Please enter a valid name.";
            result.className = "error";
        } else if (!emailPattern.test(email)) {
            result.textContent = "Please enter a valid email.";
            result.className = "error";
        } else if (!messagePattern.test(message)) {
            result.textContent = "Please enter a valid message with at least 10 characters.";
            result.className = "error";
        } else {
            result.textContent = "Your details passed validation.";
            result.className = "success";
            contactForm.reset();
        }
    });
}

// API Ninjas
const sampleForm = document.querySelector("#sampleForm");

if (sampleForm) {
    sampleForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const apiKey = document.querySelector("#apiKey").value.trim();
        const type = document.querySelector("#apiType").value;
        const search = document.querySelector("#searchInput").value.trim();
        const result = document.querySelector("#sampleResult");

        if (!apiKey || !search) {
            result.textContent = "Please fill in all fields.";
            return;
        }

        let url = "";

        if (type === "dictionary") {
            url = "https://api.api-ninjas.com/v1/dictionary?word=" + encodeURIComponent(search);
        } else {
            url = "https://api.api-ninjas.com/v2/randomquotes?categories=" + encodeURIComponent(search);
        }

        result.textContent = "Loading...";

        try {
            const response = await fetch(url, {
                headers: {
                    "X-Api-Key": apiKey
                }
            });

            if (!response.ok) {
                const errorMessage = await response.text();
                result.textContent = "API Error: " + response.status + " - " + errorMessage;
                return;
            }

            const data = await response.json();

            if (type === "dictionary") {
                result.textContent = data.definition || "No definition found.";
            } else if (data.length > 0) {
                result.textContent = '"' + data[0].quote + '" - ' + data[0].author;
            } else {
                result.textContent = "No quotes found.";
            }

        } catch (error) {
            result.textContent = "Something went wrong. Please try again.";
        }
    });
}