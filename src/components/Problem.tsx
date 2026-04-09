import { AlertCircle, Frown, Sun, Droplets, Sparkles } from 'lucide-react';

export default function Problem() {
  const problems = [
    {
      title: 'Rugas e Linhas de Expressão',
      description: 'O colágeno diminui naturalmente com a idade, criando rugas profundas que envelhecem a aparência.',
      icon: Frown
    },
    {
      title: 'Manchas e Hiperpigmentação',
      description: 'Exposição solar acumulada causa manchas escuras que deixam a pele opaca e irregular.',
      icon: Sun
    },
    {
      title: 'Flacidez e Perda de Firmeza',
      description: 'A elastina se degrada, deixando a pele caída e sem definição no rosto e pescoço.',
      icon: Droplets
    },
    {
      title: 'Pele Opaca e Sem Brilho',
      description: 'Acúmulo de células mortas e falta de hidratação deixam a pele sem luminosidade natural.',
      icon: Sparkles
    }
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-white to-secondary/20 relative">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 scroll-animate">
          <div className="inline-flex items-center gap-2 mb-4">
            <AlertCircle className="text-accent animate-pulse" size={20} />
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">
              O Problema Real
            </span>
          </div>
          <h2 className="mb-4 scroll-animate">
            O Erro Que Está Envelhecendo Sua Pele Todos os Dias
          </h2>
          <p className="text-lg text-muted-foreground scroll-animate">
            Você não está sozinha. Milhões de mulheres lutam contra estes problemas de pele. Mas há uma solução que funciona.
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {problems.map((problem, index) => (
            <div
              key={index}
              className={`scroll-animate bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-secondary/20 hover:-translate-y-1`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-accent/10 to-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <problem.icon className="text-accent w-7 h-7" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2">{problem.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {problem.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="mt-12 max-w-2xl mx-auto text-center scroll-animate">
          <div className="bg-gradient-to-r from-accent/10 to-accent/5 rounded-2xl p-8 border border-accent/20">
            <p className="text-lg text-foreground">
              <span className="font-bold text-accent animate-text-shimmer">A boa notícia?</span> Todos estes problemas podem ser revertidos com a tecnologia certa.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
