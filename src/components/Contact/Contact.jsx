import { useEffect, useRef, useState } from "react";
import "./Contact.css";
import SectionTitle from "../ui/SectionTitle";
import Deco3D from "../ui/Deco3D";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";
import { profile } from "../../data/site";

const ENDPOINT = "https://api.web3forms.com/submit";
// Set VITE_WEB3FORMS_KEY in a .env file to use your own key (see .env.example).
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "2a9fd55b-66d0-4795-b006-228c56fa1f1f";

const EMPTY = { name: "", email: "", message: "" };

function validate(v) {
  const errors = {};
  if (v.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) errors.email = "Please enter a valid email address.";
  if (v.message.trim().length < 10) errors.message = "Your message should be at least 10 characters.";
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [feedback, setFeedback] = useState("");
  const formRef = useRef(null);
  const abortRef = useRef(null);

  // Cancel any in-flight request if the component unmounts.
  useEffect(
    () => () => {
      abortRef.current?.abort();
      abortRef.current = null;
    },
    []
  );

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
    if (status === "success" || status === "error") setStatus("idle");
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    // Honeypot: real people never tick this hidden box.
    if (formRef.current?.elements.namedItem("botcheck")?.checked) {
      setValues(EMPTY);
      return;
    }

    setStatus("sending");
    setFeedback("");
    const controller = new AbortController();
    abortRef.current = controller;
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New portfolio message from ${values.name.trim()}`,
          from_name: "Portfolio contact form",
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || "Request failed");

      setValues(EMPTY);
      setStatus("success");
      setFeedback("Thanks! Your message has been sent. I'll get back to you soon.");
    } catch (err) {
      if (err.name === "AbortError" && !abortRef.current) return; // unmounted
      setStatus("error");
      setFeedback(
        err.name === "AbortError"
          ? "The request timed out. Please try again."
          : `Sorry, your message couldn't be sent. Please try again or email me at ${profile.email}.`
      );
    } finally {
      clearTimeout(timeout);
    }
  };

  const sending = status === "sending";

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <Deco3D kind="gyro" side="right" size={128} top="5%" />
      <div className="container">
        <SectionTitle id="contact-title" eyebrow="Say hello">Get in touch</SectionTitle>

        <div className="contact-grid">
          <Reveal className="contact-info">
            <h3 className="contact-heading gradient-text">Let&rsquo;s talk</h3>
            <p>
              I&rsquo;m always open to discussing new opportunities, projects, or just connecting.
              Feel free to reach out!
            </p>
            <ul className="contact-details">
              <li>
                <span className="detail-icon"><Icon name="mail" /></span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <span className="detail-icon"><Icon name="phone" /></span>
                <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
              </li>
              <li>
                <span className="detail-icon"><Icon name="map-pin" /></span>
                <span>{profile.location}</span>
              </li>
              <li>
                <span className="detail-icon"><Icon name="linkedin" /></span>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">{profile.name}</a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <form ref={formRef} className="card contact-form" onSubmit={onSubmit} noValidate>
              <div className="field">
                <label htmlFor="cf-name">Your name</label>
                <input
                  id="cf-name" name="name" type="text" autoComplete="name" placeholder="Enter your name"
                  value={values.name} onChange={onChange} disabled={sending}
                  aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "cf-name-err" : undefined}
                />
                {errors.name && <p id="cf-name-err" className="field-error">{errors.name}</p>}
              </div>

              <div className="field">
                <label htmlFor="cf-email">Your email</label>
                <input
                  id="cf-email" name="email" type="email" autoComplete="email" placeholder="Enter your email"
                  value={values.email} onChange={onChange} disabled={sending}
                  aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "cf-email-err" : undefined}
                />
                {errors.email && <p id="cf-email-err" className="field-error">{errors.email}</p>}
              </div>

              <div className="field">
                <label htmlFor="cf-message">Your message</label>
                <textarea
                  id="cf-message" name="message" rows="6" placeholder="Write your message here"
                  value={values.message} onChange={onChange} disabled={sending}
                  aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "cf-message-err" : undefined}
                />
                {errors.message && <p id="cf-message-err" className="field-error">{errors.message}</p>}
              </div>

              <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              <button type="submit" className="btn btn-primary contact-submit" data-magnetic disabled={sending}>
                {sending ? <>Sending<span className="dots" aria-hidden="true" /></> : <>Send message <Icon name="arrow-right" size={18} /></>}
              </button>

              <div role="status" aria-live="polite" className="form-status-wrap">
                {feedback && (
                  <p className={`form-status ${status === "success" ? "is-success" : "is-error"}`}>
                    <Icon name={status === "success" ? "check" : "alert"} size={18} />
                    <span>{feedback}</span>
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
