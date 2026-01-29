"use client";

import Image from "next/image";
import ReCAPTCHA from "react-google-recaptcha";
import toast, { Toaster } from "react-hot-toast";
import { useState } from "react";
import "./Contact.css";

export default function ContactMain() {
  const [captchaValue, setCaptchaValue] = useState<string | null>(null);

  const handleCaptchaChange = (value: string | null) => {
    setCaptchaValue(value);
    console.log("Captcha value:", value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // prevent default form submission

    if (!captchaValue) {
      toast.error("Please complete the CAPTCHA!");
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xaqjedgd", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        toast.success("Message sent successfully!");
        form.reset();          // clear form fields
        setCaptchaValue(null);  // reset captcha if needed
      } else {
        toast.error("Oops! Something went wrong.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to send message. Try again.");
    }
  };

  return (
    <main className="contact-page">
      <Toaster position="top-right" reverseOrder={false} />

      {/* Banner Section */}
      <section className="contact-banner">
        <Image
          src="/images/menu-bg.jpg"
          alt="Contact Us Banner"
          fill
          className="contact-bg"
        />
        <div className="contact-overlay" />
        <div className="contact-content">
          <h1>Contact Us</h1>
          <div className="contact-breadcrumb">
            <a href="/">Home</a> <span>/</span> <span>Contact</span>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section-split">
        <div className="contact-left">
          <p className="contact-small-heading">Get In Touch</p>
          <h2 className="contact-big-heading">
            We'd love to hear from you! Questions, feedback, or partnership inquiries.
          </h2>
          <p className="contact-paragraph">
            Reach out to us via phone, email, or by filling out the contact form.
          </p>
        </div>

        <div className="contact-right">
          <form className="contact-form" onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Your Name" required />

            <input
              type="tel"
              name="phone"
              placeholder="Your Phone Number"
              required
              pattern="[0-9]{10}"
              title="Please enter a valid 10-digit phone number"
            />

            <input type="email" name="email" placeholder="Your Email" required />

            <textarea name="message" placeholder="Your Message" required />

            <div className="contact-captcha">
              <ReCAPTCHA
                sitekey="6LfX4FksAAAAAKISDQn6w4fJkwh5JWXSvsLmOzfI"
                onChange={handleCaptchaChange}
              />
            </div>

            <button type="submit" className="contact-cta-button">
              Send Message
            </button>
          </form>
        </div>
      </section>

      <section className="contact-map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1750640.8890433386!2d74.09123647615435!3d31.02010608255213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391964aa569e7355%3A0x8fbd263103a38861!2sPunjab!5e0!3m2!1sen!2sin!4v1769674594915!5m2!1sen!2sin"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </main>
  );
}
