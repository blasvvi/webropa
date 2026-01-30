document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('recruitment-form');
    const statusDiv = document.getElementById('form-status');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Show loading state
        const submitBtn = form.querySelector('.btn-submit');
        const originalBtnText = submitBtn.innerText;
        submitBtn.innerText = 'Enviando...';
        submitBtn.disabled = true;
        statusDiv.innerText = '';
        statusDiv.className = 'form-status';

        // Collect form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Add metadata (optional)
        data.submittedAt = new Date().toISOString();
        data.source = 'webropa';

        const webhookUrl = 'https://uye2hzx2.rpcld.net/webhook/webropa';

        try {
            const response = await fetch(webhookUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                statusDiv.innerText = '¡Información enviada con éxito! Nos pondremos en contacto contigo pronto.';
                statusDiv.classList.add('success');
                form.reset();
            } else {
                throw new Error('Error en el envío');
            }
        } catch (error) {
            console.error('Error:', error);
            statusDiv.innerText = 'Hubo un error al enviar tu información. Por favor, intenta de nuevo más tarde.';
            statusDiv.classList.add('error');
        } finally {
            // Restore button state
            submitBtn.innerText = originalBtnText;
            submitBtn.disabled = false;
        }
    });
});