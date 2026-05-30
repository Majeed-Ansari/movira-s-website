import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/971545586455"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="bg-green-500 p-4 rounded-full shadow-xl">
        <FaWhatsapp size={28} color="white" />
      </div>
    </a>
  );
}