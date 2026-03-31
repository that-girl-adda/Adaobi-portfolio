document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for reaching out, Adaobi will get back to you shortly!');
    this.reset();
});