import EmailSignup from "./EmailSignup";
import SocialIcons from "./SocialIcons";
import logo from "../assets/logo.png"; 

export default function Hero() {
  return (
    <section className="max-w-3xl text-center">
      <img
        src={logo}
        alt="Chai Culture Logo"
        className="mx-auto mb-6 w-28"
      />

      <h1 className="font-serif text-4xl md:text-5xl text-royalBrown mb-4">
        Brew the Royal Tradition
      </h1>

      <p className="font-sans text-charcoal text-base md:text-lg leading-relaxed mb-8">
        A premium instant chai inspired by royal Indian households — rich in
        aroma, depth, and heritage.
      </p>

      <EmailSignup />

      <div className="mt-10 text-sm tracking-widest uppercase text-royalGold">
        — Launching Soon —
      </div>

      <SocialIcons />
    </section>
  );
}
