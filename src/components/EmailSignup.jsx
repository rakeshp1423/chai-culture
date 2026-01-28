import { useState } from "react";

export default function EmailSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setSubmitted(true);
  };

  return (
    <div>
      {!submitted ? (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <input
            type="email"
            required
            placeholder="Enter your email"
            className="px-4 py-3 rounded-md border border-royalBrown/30 bg-white focus:outline-none focus:border-royalGold font-sans"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-md bg-royalBrown text-parchment hover:bg-royalGold hover:text-royalBrown transition font-medium"
          >
            Notify Me
          </button>
        </form>
      ) : (
        <p className="text-royalBrown font-medium">
          Thank you. We’ll brew something special for you.
        </p>
      )}
    </div>
  );
}
