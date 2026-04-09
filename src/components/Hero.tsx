import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-[70vh] min-h-[28rem] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/banner-novo.jpeg"
          alt="Banner Segredo da Pele"
          className="w-full h-full object-cover hero-banner"
        />
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <ChevronDown className="text-white" size={24} />
      </div>
    </section>
  );
}
