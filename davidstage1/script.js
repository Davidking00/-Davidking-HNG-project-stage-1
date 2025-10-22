const form = document.querySelector('[data-testid="contact-form"]');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const subjectInput = document.querySelector('#subject');
const messageInput = document.querySelector('#message');
const nameError = document.querySelector('[data-testid="name-error"]');
const emailError = document.querySelector('[data-testid="email-error"]');
const subjectError = document.querySelector('[data-testid="subject-error"]');
const messageError = document.querySelector('[data-testid="message-error"]');
const successMessage = document.querySelector('[data-testid="success-message"]');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const isValid = validateForm();
    if (isValid) {
        // Send form data to server
        successMessage.textContent = 'Message sent successfully!';
        form.reset();
    }
});

function validateForm() {
    let isValid = true;
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    if (name === '') {
        nameError.textContent = 'Name is required';
        isValid = false;
    } else {
        nameError.textContent = '';
    }

    if (email === '') {
        emailError.textContent = 'Email is required';
        isValid = false;
    } else if (!validateEmail(email)) {
        emailError.textContent = 'Invalid email format';
        isValid = false;
    } else {
        emailError.textContent = '';
    }

    if (subject === '') {
        subjectError.textContent = 'Subject is required';
        isValid = false;
    } else {
        subjectError.textContent = '';
    }

    if (message === '') {
        messageError.textContent = 'Message is required';
        isValid = false;
    } else {
        messageError.textContent = '';
    }

    return isValid;
}

function validateEmail(email) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
}
