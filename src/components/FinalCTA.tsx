import { Heart, Sparkles } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section id="cta" className="section-padding bg-gradient-to-b from-secondary/30 to-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-accent rounded-full opacity-10 blur-3xl animate-pulse"></div>

      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Icon */}
          <div className="flex justify-center mb-8 scroll-animate">
            <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center shadow-lg animate-pulse-glow">
              <Heart className="text-white" size={40} />
            </div>
          </div>

          {/* Main Headline */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 scroll-animate">
            Transforme Sua Pele Hoje
          </h2>

          {/* Subheadline */}
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-8 leading-relaxed scroll-animate">
            Não espere mais para ter a pele que você sempre desejou. Milhares de mulheres já transformaram sua aparência com o Segredo da Pele.
          </p>

          {/* Key Points */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '✓', label: 'Resultados em 7 dias' },
              { icon: '✓', label: 'Garantia de 30 dias' },
              { icon: '✓', label: 'Frete grátis' }
            ].map((item, index) => (
              <div
                key={index}
                className="scroll-animate bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <p className="text-3xl mb-2 text-accent font-bold">{item.icon}</p>
                <p className="font-bold text-foreground">{item.label}</p>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 scroll-animate">
            <button className="btn-primary text-lg py-6 px-12 animate-pulse-glow">
              Quero Transformar Minha Pele
            </button>
            <button className="btn-secondary text-lg py-6 px-12">
              Ver Mais Depoimentos
            </button>
          </div>

          {/* Final Message */}
          <div className="scroll-animate bg-white rounded-2xl p-8 border-2 border-accent shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="text-accent animate-pulse" size={24} />
              <span className="text-lg font-bold text-accent animate-text-shimmer">Oferta Limitada</span>
            </div>
            <p className="text-foreground text-lg mb-2">
              <span className="font-bold">-34% de Desconto</span> apenas para os próximos 50 clientes
            </p>
            <p className="text-muted-foreground">
              Após atingir a cota, o preço volta ao normal. Não perca esta oportunidade!
            </p>
          </div>

          {/* Trust Seal */}
          <div className="mt-12 flex items-center justify-center gap-8 flex-wrap scroll-animate">
            {[
              { icon: '🔒', label: 'Compra 100% Segura' },
              { icon: '⭐', label: '4.9/5 Avaliações' },
              { icon: '🚚', label: 'Frete Grátis' },
              { icon: '💳', label: 'Parcelado 12x' }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center hover:scale-110 transition-transform duration-300"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <p className="text-2xl mb-1">{item.icon}</p>
                <p className="text-sm text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
