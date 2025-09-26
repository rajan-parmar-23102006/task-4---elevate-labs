// Simple script to add interactivity
document.addEventListener('DOMContentLoaded', function() {
    // Add click effect to navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // In a real site, this would navigate to the page
            alert('This would navigate to: ' + this.textContent);
        });
    });

    // Add a simple greeting based on time of day
    const header = document.querySelector('header h1');
    const hour = new Date().getHours();
    let greeting = '';


    header.innerHTML += `<span style="display:block; font-size:1rem; margin-top:10px;">${greeting}</span>`;
});