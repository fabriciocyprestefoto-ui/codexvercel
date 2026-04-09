const WHATSAPP_URL = 'https://api.whatsapp.com/send/?phone=5527996715390&text=Ol%C3%A1%21+Quero+saber+mais+sobre+o+S%C3%A9rum+Facial+Segredo+da+Pele.&type=phone_number&app_absent=0';

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 hover:scale-110 transition-transform duration-300 group"
      aria-label="Falar no WhatsApp"
    >
      <img
        src="/WhatsApp.svg.webp"
        alt="WhatsApp"
        className="w-full h-full drop-shadow-lg"
      />

      {/* Tooltip */}
      <span className="absolute right-full mr-3 px-3 py-1.5 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
        Fale conosco no WhatsApp
      </span>
    </a>
  );
}
