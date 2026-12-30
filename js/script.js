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

// Shared site interactions: reveal animations, mobile navigation and back-to-top.
document.addEventListener('DOMContentLoaded', function () {
    // Reveal elements when they enter the viewport.
    var revealItems = document.querySelectorAll('.rv');
    if ('IntersectionObserver' in window) {
        var revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        revealItems.forEach(function (item) { revealObserver.observe(item); });
    } else {
        revealItems.forEach(function (item) { item.classList.add('in'); });
    }

    // Mobile navigation.
    var burger = document.querySelector('.burger');
    var nav = document.querySelector('.nav');
    if (burger && nav) {
        burger.addEventListener('click', function () {
            var isOpen = nav.classList.toggle('open');
            burger.setAttribute('aria-expanded', String(isOpen));
        });
        nav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                nav.classList.remove('open');
                burger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Back-to-top button.
    var topButton = document.querySelector('.top');
    if (topButton) {
        window.addEventListener('scroll', function () {
            topButton.classList.toggle('on', window.scrollY > 500);
        });
        topButton.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Keep the footer year current.
    var year = document.getElementById('yr');
    if (year) year.textContent = new Date().getFullYear();
});
