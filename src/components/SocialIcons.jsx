import { FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";

export default function SocialIcons() {
  return (
    <div className="flex justify-center gap-6 mt-8 text-royalBrown">
      <a href="#" className="hover:text-royalGold" aria-label="Instagram">
        <FaInstagram size={20} />
      </a>
      <a href="#" className="hover:text-royalGold" aria-label="LinkedIn">
        <FaLinkedin size={20} />
      </a>
      <a href="#" className="hover:text-royalGold" aria-label="Twitter">
        <FaXTwitter size={20} />
      </a>
    </div>
  );
}
