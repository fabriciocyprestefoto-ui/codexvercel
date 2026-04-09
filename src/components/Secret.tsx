import { Beaker, Sparkles, Zap, Shield } from 'lucide-react';

export default function Secret() {
  const ingredients = [
    {
      name: 'Nano Resveratrol',
      benefit: 'Aumenta colágeno e reduz vermelhidão',
      description: 'Antioxidante poderoso que protege a pele e estimula a produção natural de colágeno.',
      icon: '1'
    },
    {
      name: 'Niacinamida',
      benefit: 'Uniformiza tom e rejuvenesce',
      description: 'Melhora a textura, controla oleosidade e deixa a pele mais radiante e uniforme.',
      icon: '2'
    },
    {
      name: 'Nano Retinol',
      benefit: 'Suaviza rugas e melhora textura',
      description: 'Estimula renovação celular, reduzindo linhas finas e prevenindo acne.',
      icon: '3'
    },
    {
      name: 'Ácido Hialurônico',
      benefit: 'Hidrata profundamente',
      description: 'Retém até 1000x seu peso em água, deixando a pele plump e suave.',
      icon: '4'
    },
    {
      name: 'Colágeno Vegetal',
      benefit: 'Devolve firmeza e elasticidade',
      description: 'Reforça a estrutura da pele, reduzindo flacidez e melhorando a resistência.',
      icon: '5'
    }
  ];

  return (
    <section id="secret" className="section-padding bg-gradient-to-b from-white to-secondary/20 relative">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4 scroll-animate">
            <Beaker className="text-accent animate-pulse" size={20} />
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">
              A Fórmula Secreta
            </span>
          </div>
          <h2 className="mb-4 scroll-animate">
            A Combinação Exclusiva Que Transforma a Pele
          </h2>
          <p className="text-lg text-muted-foreground scroll-animate">
            Cada ingrediente foi selecionado cientificamente para trabalhar em sinergia, potencializando os resultados.
          </p>
        </div>

        {/* Main Content - Grid with Product */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left - Product Image */}
          <div className="relative order-2 lg:order-1 scroll-animate-left">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent rounded-3xl transform rotate-6"></div>
            <img
              src="/produto.jpeg"
              alt="Produto Segredo da Pele"
              className="relative z-10 w-full max-w-md mx-auto rounded-2xl shadow-2xl"
            />
            {/* Floating Badge */}
            <div className="absolute -bottom-4 -right-4 bg-accent text-white px-6 py-3 rounded-full shadow-lg z-20 animate-float">
              <p className="font-bold text-sm">5 Ativos Premium</p>
            </div>
          </div>

          {/* Right - Ingredients List */}
          <div className="space-y-4 order-1 lg:order-2">
            {ingredients.map((ingredient, index) => (
              <div
                key={index}
                className="scroll-animate-right bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300 border border-secondary/30"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-accent to-pink-400 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                    <span className="text-white font-bold text-sm">{ingredient.icon}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-foreground">
                      {ingredient.name}
                    </h4>
                    <p className="text-sm text-accent font-semibold">
                      {ingredient.benefit}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA - Benefits Grid */}
        <div className="scroll-animate bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-secondary/30">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl mb-2">
              Uma Fórmula Completa Para Quem Busca
            </h3>
            <p className="text-muted-foreground">Resultados visíveis já nas primeiras semanas</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="scroll-animate text-center p-6 rounded-2xl bg-gradient-to-br from-secondary/30 to-secondary/10 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-float">
                <Sparkles className="text-accent w-8 h-8" />
              </div>
              <p className="text-accent font-bold text-xl mb-2">✨ Luminosidade</p>
              <p className="text-muted-foreground text-sm">Pele radiante e brilhante</p>
            </div>
            <div className="scroll-animate text-center p-6 rounded-2xl bg-gradient-to-br from-secondary/30 to-secondary/10 hover:shadow-lg transition-all" style={{ transitionDelay: '100ms' }}>
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-float" style={{ animationDelay: '500ms' }}>
                <Zap className="text-accent w-8 h-8" />
              </div>
              <p className="text-accent font-bold text-xl mb-2">🎯 Juventude</p>
              <p className="text-muted-foreground text-sm">Rugas reduzidas e prevenção</p>
            </div>
            <div className="scroll-animate text-center p-6 rounded-2xl bg-gradient-to-br from-secondary/30 to-secondary/10 hover:shadow-lg transition-all" style={{ transitionDelay: '200ms' }}>
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-float" style={{ animationDelay: '1000ms' }}>
                <Shield className="text-accent w-8 h-8" />
              </div>
              <p className="text-accent font-bold text-xl mb-2">💎 Resultados Reais</p>
              <p className="text-muted-foreground text-sm">Transformação visível</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
