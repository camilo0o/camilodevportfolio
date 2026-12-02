import { CONTACT } from "../data/portfolioData";

export default function WhatsAppButton() {
  const phone = CONTACT.phone.replace(/\D/g, "");
  const message = encodeURIComponent(
    "Hola Camilo, vi tu portfolio y me gustaría contactarte.",
  );

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar a Camilo por WhatsApp"
      title="Escribime por WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40 transition hover:scale-105 hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-7 w-7"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20l1.2-4.1a8.5 8.5 0 1 1 15.8-4.4Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.8 8.2c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .7.6 1 1.4 1.8 2.4 2.3.3.2.5.2.7-.1l.8-.9c.2-.2.4-.2.7-.1l1.6.8c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.5-1.3.7-2 .6-1-.2-2.2-.7-3.5-1.8-1.7-1.5-2.8-3.3-3.1-4.3-.3-1 .1-1.8.5-2.1Z"
        />
      </svg>
    </a>
  );
}
