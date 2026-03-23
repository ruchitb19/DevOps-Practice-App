// Functionality for Home Page - Fetching initial submissions
document.addEventListener('DOMContentLoaded', () => {
    const submissionsList = document.getElementById('submissions-list');
    
    if (submissionsList) {
        fetch('/api/submissions')
            .then(res => res.json())
            .then(data => {
                const loadingText = document.getElementById('loading-text');
                if (loadingText) loadingText.remove();

                if (data.data.length === 0) {
                    submissionsList.innerHTML = `<p class="col-span-full text-gray-500 italic">No submissions yet. Go to <a href="/contact" class="text-blue-500 underline">Contact</a> to add one.</p>`;
                    return;
                }

                data.data.forEach(sub => {
                    const card = document.createElement('div');
                    card.className = "bg-white p-4 rounded shadow border border-gray-200";
                    card.innerHTML = `
                        <h4 class="font-bold text-lg text-blue-600">${sub.name}</h4>
                        <p class="text-gray-700 mt-2">${sub.message}</p>
                        <p class="text-xs text-gray-400 mt-3">${new Date(sub.date).toLocaleString()}</p>
                    `;
                    submissionsList.appendChild(card);
                });
            })
            .catch(err => {
                console.error("Error fetching submissions:", err);
                submissionsList.innerHTML = `<p class="text-red-500">Failed to load submissions.</p>`;
            });
    }

    // Functionality for Contact Page - Form Submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const message = document.getElementById('message').value;
            const alertBox = document.getElementById('alert-box');
            
            try {
                const response = await fetch('/api/submit', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, message })
                });
                
                const data = await response.json();
                
                alertBox.classList.remove('hidden', 'bg-red-100', 'text-red-800');
                
                if (data.success) {
                    alertBox.classList.add('bg-green-100', 'text-green-800');
                    alertBox.innerText = 'Submission successful!';
                    contactForm.reset();
                } else {
                    alertBox.classList.add('bg-red-100', 'text-red-800');
                    alertBox.innerText = data.error || 'Submission failed.';
                }
            } catch (err) {
                console.error("Error submitting form:", err);
                alertBox.classList.remove('hidden', 'bg-green-100', 'text-green-800');
                alertBox.classList.add('bg-red-100', 'text-red-800');
                alertBox.innerText = 'Network error occurred.';
            }
        });
    }
});
