import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:biswajit.kabi1@gmail.com" data-cursor="disable">
                biswajit.kabi1@gmail.com
              </a>
            </p>
            <h4>Education</h4>
            <p>BTech from Jain University, Bangalore</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://wa.me/918144308300"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
              aria-label="Chat on WhatsApp"
            >
              WhatsApp <MdArrowOutward />
            </a>
            <a
              href="https://discord.com/users/459808326126010389"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
              aria-label="Connect on Discord"
            >
              Discord <MdArrowOutward />
            </a>
            <a
              href="tel:+918144308300"
              data-cursor="disable"
              className="contact-social"
              aria-label="Call phone number"
            >
              Phone <MdArrowOutward />
            </a>
            <a
              href="https://www.instagram.com/biswajit.kabi1/"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
              aria-label="Follow on Instagram"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Biswajit Kabi</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
