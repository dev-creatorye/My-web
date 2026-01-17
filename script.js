document.getElementById('applicationForm').addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Thank you for applying! We will get back to you soon.');
    // Here, you could add code to send form data to a server (e.g., via fetch to a backend API).
});
