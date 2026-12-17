import { useState } from 'react';
import { FaEnvelope, FaLocationDot, FaLanguage, FaPaperPlane } from 'react-icons/fa6';
import { email } from '../data.js';

export default function Contact() {
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);

  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const copy = () => navigator.clipboard.writeText(email).then(() => setCopied(true), () => {});

  return (
    <section id="contact">
      <div className="contact">
        <div className="aside">
          <h2>Get in touch</h2>
          <p>Have a role, a project or a question? Fill in the form, or email me directly.</p>
          <ul>
            <li>
              <FaEnvelope aria-hidden="true" />
              <div>
                <b>Email</b>
                <a href={`mailto:${email}`}>{email}</a>
                <button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
              </div>
            </li>
            <li><FaLocationDot aria-hidden="true" /><div><b>Based in</b>Sri Lanka</div></li>
            <li><FaLanguage aria-hidden="true" /><div><b>Languages</b>Tamil, English and Sinhala</div></li>
          </ul>
        </div>
        <form onSubmit={send}>
          <div className="pair">
            <label>Your name<input name="name" autoComplete="name" maxLength={100} required /></label>
            <label>Your email<input name="email" type="email" autoComplete="email" maxLength={200} required /></label>
          </div>
          <label>Subject<input name="subject" maxLength={150} required /></label>
          <label>Message<textarea name="message" rows={6} maxLength={4000} required /></label>
          <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="solid" disabled={status === 'sending'}>
            <FaPaperPlane aria-hidden="true" /> {status === 'sending' ? 'Sending' : 'Send message'}
          </button>
          <p role="status">
            {status === 'sent' && 'Message sent. Thank you!'}
            {status === 'failed' && `Your message was not sent. Please email ${email} instead.`}
          </p>
        </form>
      </div>
    </section>
  );
}
