import { Sparkles, ShieldCheck, Droplet, Heart, Sun, Award } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Award,
      title: 'Redução de Rugas',
      description: 'Linhas finas e rugas profundas suavizadas em poucas semanas de uso consistente.'
    },
    {
      icon: ShieldCheck,
      title: 'Pele Firme',
      description: 'Colágeno regenerado deixa a pele com mais elasticidade e definição natural.'
    },
    {
      icon: Sparkles,
      title: 'Glow Natural',
      description: 'Luminosidade radiante que faz você parecer descansada e jovem.'
    },
    {
      icon: Droplet,
      title: 'Hidratação Profunda',
      description: 'Pele hidratada por 24 horas, macia e suave ao toque.'
    },
    {
      icon: Sun,
      title: 'Uniformização',
      description: 'Tom de pele uniforme, manchas reduzidas e textura melhorada.'
    },
    {
      icon: Heart,
      title: 'Proteção Anti-Idade',
      description: 'Antioxidantes potentes protegem contra danos ambientais e envelhecimento prematuro.'
    }
  ];

  return (
    <section id="benefits" className="section-padding bg-gradient-to-br from-accent via-pink-500 to-accent relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4 scroll-animate">
            <Sparkles className="text-white animate-pulse" size={20} />
            <span className="text-sm font-semibold text-white uppercase tracking-wider">
              Benefícios Comprovados
            </span>
          </div>
          <h2 className="mb-4 text-white scroll-animate">
            Transformação Visível em Cada Aplicação
          </h2>
          <p className="text-lg text-white/80 scroll-animate">
            Resultados reais que você pode ver e sentir. Clientes relatam mudanças notáveis já na primeira semana.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="scroll-animate bg-white/15 backdrop-blur-md rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300 hover:-translate-y-2 border border-white/20"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg animate-float">
                <benefit.icon className="text-white w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Highlight */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="scroll-animate bg-white/15 backdrop-blur-md rounded-2xl p-10 border border-white/20">
            <p className="text-xl text-white mb-4">
              <span className="font-bold">Resultado Garantido:</span> Se você não notar mudanças visíveis em 30 dias, devolvemos 100% do seu dinheiro. Sem perguntas.
            </p>
            <p className="text-white/70">
              Confiamos tanto na qualidade do nosso produto que oferecemos garantia completa de satisfação.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}