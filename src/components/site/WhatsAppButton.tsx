import { MessageCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export function WhatsAppButton() {
  const text = encodeURIComponent("Hi NeuroCode, I'd like to know more about your courses.");
  return (
    <a
      href={`https://wa.me/917339470191?text=${text}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 left-6 z-40 h-14 w-14 rounded-full bg-[#25D366] grid place-items-center shadow-2xl hover:scale-110 transition-transform animate-pulse-glow"
      style={{ boxShadow: "0 10px 40px -10px #25D36680" }}
    >
      <FaWhatsapp className="h-7 w-7 text-white" />
    </a>
  );
}
