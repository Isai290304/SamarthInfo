'use strict';

// Mobile navigation
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
        const isOpen = navigation.classList.toggle('open');
        menuButton.setAttribute('aria-expanded', String(isOpen));
        menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });

    navigation.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navigation.classList.remove('open');
            menuButton.setAttribute('aria-expanded', 'false');
        });
    });
}

// Keep the copyright year current.
document.querySelectorAll('[data-year]').forEach(element => {
    element.textContent = new Date().getFullYear();
});

// The static site has no server-side form endpoint. Prepare an email instead.
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', event => {
        event.preventDefault();
        if (!contactForm.reportValidity()) return;

        const formData = new FormData(contactForm);
        const name = `${formData.get('firstName')} ${formData.get('lastName') || ''}`.trim();
        const subject = `Website enquiry - ${formData.get('subject')}`;
        const body = [
            `Name: ${name}`,
            `Email: ${formData.get('email')}`,
            `Phone: ${formData.get('phone') || 'Not provided'}`,
            `Service: ${formData.get('subject')}`,
            '',
            'Message:',
            formData.get('message') || 'No additional message.'
        ].join('\n');

        const mailto = `mailto:sales@theitworldindia.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailto;
        const note = document.querySelector('#formNote');
        if (note) note.textContent = 'Your email application should open with the enquiry details. Send the email to complete your enquiry.';
    });
}
