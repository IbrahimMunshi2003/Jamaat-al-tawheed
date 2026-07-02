import "./Contact.css";

import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";

import { sendMessage } from "../../services/message.service";
import { sendNotificationEmail } from "../../utils/email";

function Contact() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const submit = async (e) => {

        e.preventDefault();

        if (
            !form.name ||
            !form.email ||
            !form.subject ||
            !form.message
        ) {
            toast.error("Please fill all required fields");
            return;
        }

        try {

            setLoading(true);

            // Save to MongoDB
            await sendMessage(form);

            // Send EmailJS notification
            await sendNotificationEmail(form);

            toast.success("Message sent successfully!");

            setForm({
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: "",
            });

        } catch (err) {

            console.error(err);
            toast.error("Failed to send message");

        } finally {

            setLoading(false);

        }

    };

    return (

        <section className="contact" id="contact">

            <ToastContainer />

            <div className="container">

                <div className="section-title">

                    <span>CONTACT US</span>

                    <h2>Get In Touch</h2>

                </div>

                <div className="contact-wrapper">

                    {/* Left Side */}

                    <div className="contact-info">

                        <h2>Get In Touch</h2>

                        <p>
                            We'd love to hear from you. Whether you have a question
                            about Islam, our activities, events or Dawah programs,
                            feel free to contact us.
                        </p>

                        <div className="contact-details">

                            <div className="contact-item">

                                <div className="contact-icon">📍</div>

                                <div>
                                    <h4>Address</h4>
                                    <span>Kazimar Street, Madurai, Tamil Nadu</span>
                                </div>

                            </div>

                            <div className="contact-item">

                                <div className="contact-icon">📞</div>

                                <div>
                                    <h4>Phone</h4>
                                    <span>+91 XXXXX XXXXX</span>
                                </div>

                            </div>

                            <div className="contact-item">

                                <div className="contact-icon">✉️</div>

                                <div>
                                    <h4>Email</h4>
                                    <span>info@jamaattawheed.org</span>
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Right Side */}

                    <form className="contact-form" onSubmit={submit}>

                        <h2>Send Us a Message</h2>

                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="phone"
                            placeholder="Phone Number"
                            value={form.phone}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="subject"
                            placeholder="Subject"
                            value={form.subject}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            name="message"
                            rows="6"
                            placeholder="Your Message"
                            value={form.message}
                            onChange={handleChange}
                            required
                        />

                        <button type="submit" disabled={loading}>

                            {loading ? "Sending..." : "Send Message"}

                        </button>

                    </form>

                </div>

            </div>

        </section>

    );

}

export default Contact;