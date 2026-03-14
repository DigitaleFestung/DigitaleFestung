document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('#kontakt form');
    const submitBtn = contactForm ? contactForm.querySelector('button[type="submit"]') : null;
    const originalBtnText = submitBtn ? submitBtn.innerText : '';

    if (contactForm && submitBtn) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Form data (fictional processing)
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());
            console.log('Form submission simulation:', data);

            // UI Feedback: Sending
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Wird übertragen...
            `;
            submitBtn.classList.add('bg-slate-700');

            // Simulate Network Delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Success State
            submitBtn.classList.remove('bg-kbmBlue', 'bg-slate-700');
            submitBtn.classList.add('bg-kbmGreen');
            submitBtn.innerText = 'Erfolgreich gesendet';

            // Reset Form after another delay
            setTimeout(() => {
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerText = originalBtnText;
                submitBtn.classList.remove('bg-kbmGreen');
                submitBtn.classList.add('bg-kbmBlue');
            }, 3000);
        });
    }
});
