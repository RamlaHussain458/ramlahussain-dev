import { useState } from 'react';
import { email } from '../data.js';

export default function Contact() {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copyLabel, setCopyLabel] = useState('Copy email address');
  const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyLabel('Email address copied');
    } catch {
      setCopyLabel('Select the address above to copy it');
    }
  };

  return (
    <section id="contact">
      <h2>Say hello</h2>
      <div className="grid">
        <div>
          <p>Have a question or an idea? Write to me. I speak Tamil, English and Sinhala.</p>
          <p><a href={`mailto:${email}`}>{email}</a></p>
          <button type="button" onClick={copy}>{copyLabel}</button>
        </div>
        <div className="soft">
          <label>Subject<input value={subject} onChange={(e) => setSubject(e.target.value)} /></label>
          <label>Message<textarea rows={5} value={message} onChange={(e) => setMessage(e.target.value)} /></label>
          <a className="btn solid" href={mailto}>Open in my email app</a>
        </div>
      </div>
    </section>
  );
}
