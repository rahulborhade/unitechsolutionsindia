var f = document.getElementById('enq');

if (f) {
    f.addEventListener('submit', function(e) {
        e.preventDefault();

        var bad = 0;
        var s = document.getElementById('fs');

        f.querySelectorAll('[required]').forEach(function(i) {
            var v = i.value.trim();
            var ok = v && i.checkValidity();

            i.setAttribute('aria-invalid', !ok);

            if (!ok) bad++;
        });

        if (bad) {
            s.className = 'err';
            s.textContent = 'Please complete the highlighted fields correctly.';
            return;
        }

        var name = f.querySelector('[name="name"]').value.trim();
        var company = f.querySelector('[name="company"]').value.trim();
        var email = f.querySelector('[name="email"]').value.trim();
        var phone = f.querySelector('[name="phone"]').value.trim();
        var type = f.querySelector('[name="type"]').value;
        var msg = f.querySelector('[name="msg"]').value.trim();

        var whatsappMessage =
            "NEW WEBSITE ENQUIRY\n\n" +
            "Name: " + name + "\n" +
            "Company: " + (company || "Not Provided") + "\n" +
            "Email: " + email + "\n" +
            "Mobile: " + phone + "\n" +
            "Inquiry Type: " + type + "\n\n" +
            "Message:\n" + msg;

        var whatsappURL =
            "https://wa.me/918169085918?text=" +
            encodeURIComponent(whatsappMessage);

        s.className = 'ok';
        s.textContent = 'Redirecting to WhatsApp...';

        window.open(whatsappURL, '_blank');
    });
}
// Scroll Reveal Animation
document.addEventListener("DOMContentLoaded", function () {

    const revealElements = document.querySelectorAll(".rv");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

});