import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState<string>("");
  const [agreed, setAgreed] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (email.trim() !== "" && agreed) {
      setSubmitted(true);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        data-testid="email-input"
      />

      <label>
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          data-testid="checkbox"
        />
        I agree to receive the newsletter
      </label>

      <button type="submit" data-testid="submit-btn">
        Submit
      </button>

      {submitted && (
        <p data-testid="success-message">
          Thank you! You are now subscribed.
        </p>
      )}
    </form>
  );
}
