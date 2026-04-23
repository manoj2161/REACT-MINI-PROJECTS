function Contact() {
    return (
        <section id="contact">
            <h2 className="section-title">Get In Touch</h2>

            <form>
                <input type="text" placeholder="Your Name" />
                <input type="email" placeholder="Email" />
                <textarea placeholder="Message"></textarea>

                <button>Send</button>
            </form>
        </section>
    );
}

export default Contact;