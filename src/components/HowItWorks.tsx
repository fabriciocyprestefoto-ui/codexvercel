import { CheckCircle2 } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Aplicar',
      description: 'Aplique 2-3 gotas no rosto limpo e seco, massageando suavemente até absorver completamente.',
      details: 'Use manhã e noite para melhores resultados. Pode ser aplicado antes do hidratante.'
    },
    {
      number: '2',
      title: 'Absorver',
      description: 'O sérum penetra profundamente na pele, ativando os mecanismos de renovação celular.',
      details: 'Espere 2-3 minutos para absorção completa antes de aplicar outros produtos.'
    },
    {
      number: '3',
      title: 'Renovar',
      description: 'Sua pele se regenera naturalmente, produzindo novo colágeno e elastina.',
      details: 'Resultados visíveis em 7 dias. Transformação completa em 30 dias de uso consistente.'
    }
  ];

  const timeline = [
    { day: '7 Dias', result: 'Pele mais hidratada e luminosa' },
    { day: '14 Dias', result: 'Rugas finas começam a suavizar' },
    { day: '21 Dias', result: 'Textura melhorada e tom uniforme' },
    { day: '30 Dias', result: 'Transformação completa e visível' }
  ];

  return (
    <section id="how-it-works" className="section-padding bg-white relative">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 scroll-animate">
            <CheckCircle2 className="text-accent animate-pulse" size={20} />
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">
              Modo de Uso
            </span>
          </div>
          <h2 className="mb-6 scroll-animate">
            Simples, Rápido e Eficaz
          </h2>
          <p className="text-lg text-muted-foreground scroll-animate">
            Apenas 3 passos para uma pele transformada. Leva menos de 1 minuto por dia.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative scroll-animate"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-20 -right-4 w-8 h-1 bg-accent z-20"></div>
              )}

              {/* Card */}
              <div className="bg-secondary rounded-2xl p-8 h-full relative z-10 hover:shadow-xl transition-all duration-300">
                {/* Step Number */}
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-6 mx-auto animate-pulse-glow">
                  <span className="text-white text-3xl font-bold">{step.number}</span>
                </div>

                <h3 className="text-2xl text-center mb-4 text-foreground">
                  {step.title}
                </h3>
                <p className="text-center text-muted-foreground mb-4 font-medium">
                  {step.description}
                </p>
                <p className="text-center text-sm text-muted-foreground italic">
                  {step.details}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl text-center mb-12 text-foreground scroll-animate">
            Cronograma de Resultados
          </h3>
          <div className="space-y-6">
            {timeline.map((item, index) => (
              <div
                key={index}
                className="scroll-animate flex items-center gap-6 bg-white border-l-4 border-accent p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent animate-pulse-glow">
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-lg font-bold text-accent">{item.day}</p>
                  <p className="text-foreground">{item.result}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Important Notes */}
        <div className="mt-16 max-w-3xl mx-auto scroll-animate">
          <div className="bg-secondary rounded-2xl p-8">
            <h4 className="text-xl font-bold text-foreground mb-4">📌 Dicas Importantes</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold mt-1">•</span>
                <span>Use protetor solar durante o dia para potencializar os resultados</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold mt-1">•</span>
                <span>Consistência é fundamental - use todos os dias para melhores resultados</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold mt-1">•</span>
                <span>Pode ser combinado com outros produtos de skincare</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold mt-1">•</span>
                <span>Indicado para todos os tipos de pele, inclusive sensível</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
