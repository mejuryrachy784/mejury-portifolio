import React from "react";

function Contact() {
    return (
        <footer className="footer">
            <h2>Get In Touch</h2>
            <p>
                Phone: <a href="tel:+263771635363">+263 77 163 5363</a>
            </p>
            <p>
                Email:{" "}
                <a href="mailto:mejuryzvarevashe7@gmail.com">
                    mejuryzvarevashe7@gmail.com
                </a>
            </p>

            <form className="contact-form">
                <input type="text" placeholder="Your Name" required />
                <input type="email" placeholder="Your Email" required />
                <textarea rows="5" placeholder="Your Message" required></textarea>
                <button type="submit">Send Message</button>
            </form>

            <p className="footer-note">
                © 2024 Mejury Zvarevashe. Made with ❤️ and lots of coffee.
            </p>
        </footer>
    );
}

export default Contact;
