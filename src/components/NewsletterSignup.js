import React, {useState} from 'react';
import './NewsletterSignup.css';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async(e) => {
    e.preventDefault();
    setStatus('Loading...');

    try {
      const res = await fetch('/.netlify/functions/subscribe', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({email})
      });

      const data = await res.json();

      if(res.ok){
        setStatus('🎉 You’re subscribed!');
        setEmail('');
      } else {
        setStatus(`❌ ${data.error}`);
      }
    } catch {
      setStatus('Something went wrong.');
    }
  };

  return (
    <section className="newsletter-container">
      <h2 className="newsletter-title">Stay Updated</h2>
      <p className="newsletter-text">Join our newsletter for the latest Apple product updates and insights.</p>

      <form onSubmit={handleSubmit} className="newsletter-form">
        <input 
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
          className="newsletter-input"
        />
        <button type="submit" className="newsletter-btn">Subscribe</button>
      </form>

      {status && <p className="newsletter-status">{status}</p>}
    </section>
  );
};

export default NewsletterSignup;
