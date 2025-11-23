document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const navList = document.getElementById('nav-list');

    if (menuToggle && navList) {
        menuToggle.addEventListener('click', () => {
            navList.classList.toggle('hidden');
        });
    }

    const greetingDiv = document.getElementById('dynamic-greeting');
    if (greetingDiv) {
        const date = new Date();
        const hour = date.getHours();
        let greeting;

        if (hour < 12) {
            greeting = "Good Morning! Start your day with self-care.";
        } else if (hour < 18) {
            greeting = "Good Afternoon! Take a moment for reflection.";
        } else {
            greeting = "Good Evening! We're here when you need support.";
        }
        
        greetingDiv.innerHTML = `<em>${greeting}</em>`;
    }

    const form = document.getElementById('appointment-form');
    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault(); 
            
            let isValid = true;
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const reason = document.getElementById('reason').value.trim();

            const validateField = (value, errorId, message) => {
                const errorElement = document.getElementById(errorId);
                if (value === "") {
                    errorElement.textContent = message;
                    isValid = false;
                } else {
                    errorElement.textContent = "";
                }
            };

            const validateEmail = (email, errorId) => {
                const errorElement = document.getElementById(errorId);
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    errorElement.textContent = "Please enter a valid email address.";
                    isValid = false;
                } else {
                    errorElement.textContent = "";
                }
            };
            
            validateField(name, 'name-error', 'Name is required.');
            validateEmail(email, 'email-error');
            validateField(reason, 'reason-error', 'Please tell us the reason for your contact.');
            
            if (isValid) {
                alert('Thank you for contacting MindWell Clinic! We will be in touch shortly.');
                form.reset(); 
            }
        });
    }
});



document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('appointment-form');
    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault(); 
            
            let isValid = true;
            const errorSummary = document.getElementById('form-error-summary');
            errorSummary.textContent = ""; // Clear previous errors
            
            // Get input values based on the new contact.html structure
            const firstName = document.getElementById('name').value.trim();
            const lastName = document.getElementById('last_name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('reason').value.trim(); // Changed ID to 'reason'
            const helpWith = document.getElementById('help_with').value;
            const heardAbout = document.getElementById('heard_about').value;

            // Simple validation functions
            const validateField = (value, fieldName) => {
                if (value === "") {
                    errorSummary.textContent += `${fieldName} is required. `;
                    isValid = false;
                }
            };

            const validateEmail = (email) => {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    errorSummary.textContent += "Please enter a valid email address. ";
                    isValid = false;
                }
            };
            
            // Run validations
            validateField(firstName, 'First Name');
            validateField(lastName, 'Last Name');
            validateEmail(email);
            validateField(message, 'Message');
            validateField(helpWith, 'Topic');
            validateField(heardAbout, 'Referral Source');
            
            if (isValid) {
                alert('Thank you for contacting MindWell Clinic! We will be in touch shortly.');
                form.reset(); 
            } else {
                // Ensure the form error summary is visible
                errorSummary.style.color = 'red';
                errorSummary.style.marginBottom = '1rem';
            }
        });
    }
});