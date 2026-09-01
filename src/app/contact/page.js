import React from "react";
import "@/styles/contact/contact.css";

export default function ContactPage() {
  return (
    <section className="container contact">
      <div className="contact_socailMedia">
        <p>Follow Us:</p>
        <div className="contact_socailMedia-links">
          {/* Facebook */}
          <div>
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="18" fill="#1877F2" />
              <path
                d="M22.5 21.5H25L25.5 18H22.5V16.5C22.5 15.5 22.8 15 24.2 15H25.5V12C24.9 11.9 23.8 11.8 22.6 11.8C19.8 11.8 18 13.4 18 16.7V18H15.5V21.5H18V30H22.5V21.5Z"
                fill="white"
              />
            </svg>
          </div>

          {/* Twitter */}
          <div>
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="18" fill="#1DA1F2" />
              <path
                d="M28 14.5C27.2 14.9 26.3 15.1 25.4 15.2C26.3 14.6 27.1 13.7 27.4 12.6C26.5 13.1 25.5 13.5 24.5 13.7C23.7 12.8 22.6 12.3 21.4 12.3C19.1 12.3 17.2 14.2 17.2 16.5C17.2 16.9 17.3 17.2 17.4 17.6C14.2 17.4 11.4 15.7 9.5 13.1C9.1 13.8 8.9 14.6 8.9 15.4C8.9 17 9.7 18.4 11 19.3C10.3 19.2 9.6 19 9 18.7V18.8C9 20.9 10.5 22.7 12.5 23.1C12.1 23.2 11.7 23.3 11.3 23.3C11 23.3 10.7 23.2 10.4 23.1C11 24.9 12.7 26.2 14.7 26.3C13.2 27.5 11.3 28.2 9.2 28.2C8.8 28.2 8.4 28.2 8 28.1C10 29.4 12.3 30.2 14.8 30.2C21.4 30.2 25 24.5 25 19.6C25 19.4 25 19.2 25 19C25.9 18.3 26.7 17.4 27.3 16.4C26.5 16.8 25.7 17 24.8 17.1C25.6 16.5 26.3 15.6 28 14.5Z"
                fill="white"
              />
            </svg>
          </div>

          {/* Instagram */}
          <div>
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="18" fill="#E4405F" />
              <rect
                x="13"
                y="13"
                width="14"
                height="14"
                rx="3"
                stroke="white"
                strokeWidth="1.5"
                fill="none"
              />
              <circle
                cx="20"
                cy="20"
                r="3.5"
                stroke="white"
                strokeWidth="1.5"
                fill="none"
              />
              <circle cx="25.5" cy="14.5" r="1.2" fill="white" />
            </svg>
          </div>
        </div>
      </div>

      <div className="contact_form">
        <h3>Any Question?</h3>

        <div className="contact_form-head">
          <h1>Contact us</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae
            fugit numquam quam mollitia sit reiciendis atque odit minus.
          </p>
        </div>
        <form className="contact_form-form" action="">
          <div className="contact_form-inputs">
            <input type="text" placeholder="Your name" />
            <input type="email" placeholder="Your eami" />
            <textarea name="" id="" placeholder="Your message"></textarea>
          </div>

          <button>Send Messgae</button>
        </form>
      </div>
    </section>
  );
}
