import React from "react";
import "./pages.css";
import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phonenumber: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e) => {
      e.preventDefault();

      try {
      
        await addDoc(collection(db, "messages"), {
          name: form.name,
          email: form.email,
          phone: form.phonenumber,
          message: form.message,
          dateSent: serverTimestamp(),
          read: false, 
        });

        setSubmitted(true);
        setForm({ name: "", email: "", phonenumber: "", message: "" }); 
      } catch (error) {
        console.error("Error sending message: ", error);
        alert("There was an error sending your message. Please try again.");
      }
    };

  return (
    <div>
      <div className="contacttop">
        <h1>Contact Us</h1>
        <p>
          Let's work together! Contact us Directly through our contacts or just
          fill out the form!
        </p>
      </div>
      <div className="othercontact">
        <div className="contactcard">
          <i className="fab fa-facebook-f"></i>
          <a
            href="https://www.facebook.com/"
            style={{ color: "#585858ff" }}
            target="_blank"
            rel="noopener"
          >
            Boundless_Moments
          </a>
        </div>
        <div className="contactcard">
          <i className="fab fa-instagram"></i>
          <a
            href="https://www.instagram.com/"
            style={{ color: "#585858ff" }}
            target="_blank"
            rel="noopener"
          >
            @boundlessmoments
          </a>
        </div>
        <div className="contactcard">
          <i className="fab fa-pinterest"></i>
          <a
            href="https://www.pinterest.com/"
            style={{ color: "#585858ff" }}
            target="_blank"
            rel="noopener"
          >
            @boundless_moment$
          </a>
        </div>
        <div className="contactcard">
          <i className="fa-brands fa-tiktok"></i>
          <a
            href="https://www.tiktok.com/"
            style={{ color: "#585858ff" }}
            target="_blank"
            rel="noopener"
          >
            @Bound_lessMoment$
          </a>
        </div>

        <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
          <i className="fa-solid fa-envelope"></i>
          <p>Email: boundlessmoments80@gmail.com</p>
        </div>
        <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
          <i className="fa-solid fa-phone"></i>
          <p>Phone: +977-9800000000</p>
        </div>
      </div>
      <br />
      <div className="twosection">
        <div className="form firstsection">
          {submitted ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexDirection:"column",
                textAlign:"center",
                justifyContent:"center",
                height:"100%",
                gap:"40px"
              }}
            >
              <i className="fa-solid fa-check-to-slot" style={{fontSize:"40px"}}></i>
              <h2>Thank you! We'll be in touch shortly.</h2>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <input
                className="inputfrom"
                placeholder="Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                className="inputfrom"
                placeholder="Email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <input
                className="inputfrom"
                placeholder="Phone Number"
                required
                value={form.phonenumber}
                onChange={(e) =>
                  setForm({ ...form, phonenumber: e.target.value })
                }
              />
              <textarea
                className="inputfrom"
                placeholder="Message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <button type="submit">Send</button>
            </form>
          )}
        </div>
        <div className="sndsection">
          {/* <img src={map} alt="" /> */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.111554768235!2d85.31147707545465!3d27.70895597620315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1909d1e0a10f%3A0x6e58a03ef1520d3e!2sKathmandu%2C%20Nepal!5e0!3m2!1sen!2snp!4v1698825000401!5m2!1sen!2snp"
            width="100%"
            height="450"
            loading="lazy"
          ></iframe>
        </div>
      </div>
      <br />
    </div>
  );
};

export default Contact;
