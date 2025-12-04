import { useState } from "react";

function isValidEmail(email: string): boolean {

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export default function UserForm() {
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (username.trim().length < 3) {
      setError("Username must be at least 3 characters.");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSuccess("Form submitted successfully!");
  };




  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          data-testid="username-input"
        />
      </div>

      <div>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          data-testid="email-input"
        />
      </div>

      <button type="submit" data-testid="submit-btn">
        Submit
      </button>

      {error && (
        <p data-testid="error-message" style={{ color: "red" }}>
          {error}
        </p>
      )}

      {success && (
        <p data-testid="success-message" style={{ color: "green" }}>
          {success}
        </p>
      )}
    </form>
  );





}
