import { Eye, Users, Clock, Award, Sparkles } from 'lucide-react';

export default function BeforeAfter() {
  const cases = [
    {
      name: 'Maria Silva',
      age: '42 anos',
      result: 'Rugas reduzidas em 70%',
      duration: 'Resultado em 30 dias'
    },
    {
      name: 'Ana Costa',
      age: '38 anos',
      result: 'Manchas praticamente desaparecidas',
      duration: 'Resultado em 21 dias'
    },
    {
      name: 'Juliana Santos',
      age: '45 anos',
      result: 'Pele firme e radiante',
      duration: 'Resultado em 30 dias'
    }
  ];

  const stats = [
    {
      value: '98%',
      label: 'Satisfação dos clientes',
      icon: Award,
      description: 'Clientes satisfeitos com resultados'
    },
    {
      value: '50k+',
      label: 'Clientes transformados',
      icon: Users,
      description: 'Mulheres que mudaram suas vidas'
    },
    {
      value: '7 dias',
      label: 'Primeiros resultados',
      icon: Clock,
      description: 'Visíveis já na primeira semana'
    },
    {
      value: '30 dias',
      label: 'Transformação completa',
      icon: Sparkles,
      description: 'Resultados visíveis em 1 mês'
    }
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-accent via-pink-500 to-accent relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 scroll-animate">
            <Eye className="text-white animate-pulse" size={20} />
            <span className="text-sm font-semibold text-white uppercase tracking-wider">
              Resultados Reais
            </span>
          </div>
          <h2 className="mb-6 text-white scroll-animate">
            Antes e Depois: Transformações Comprovadas
          </h2>
          <p className="text-lg text-white/80 scroll-animate">
            Veja a transformação real de mulheres que usaram nosso sérum. Sem filtros, sem edição.
          </p>
        </div>

        {/* Before/After Image */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="scroll-animate relative">
            <div className="absolute inset-0 bg-white/20 backdrop-blur-sm rounded-3xl"></div>
            <div className="relative image-frame overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310419663029278662/5pacpigAXqNQxD8EDtTXzY/before-after-skin-bzaVZ9NoSH7cQcn44rWJwx.webp"
                alt="Comparação Antes e Depois"
                className="w-full transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
          <p className="text-center text-white/70 mt-4 italic scroll-animate">
            Resultados reais de clientes Segredo da Pele. Fotos tiradas com mesma iluminação e ângulo.
          </p>
        </div>

        {/* Case Studies */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
          {cases.map((caseItem, index) => (
            <div
              key={index}
              className="scroll-animate bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:-translate-y-2"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="mb-6">
                <p className="text-2xl font-bold text-white mb-2">{caseItem.name}</p>
                <p className="text-white/70">{caseItem.age}</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-4">
                <p className="text-lg font-bold text-white mb-2">
                  {caseItem.result}
                </p>
                <p className="text-sm text-white/80 font-semibold">
                  {caseItem.duration}
                </p>
              </div>

              <div className="flex items-center gap-2 text-white">
                <span className="text-2xl">⭐⭐⭐⭐⭐</span>
                <span className="font-bold">5.0</span>
              </div>
            </div>
          ))}
        </div>

        {/* Statistics - Premium Grid */}
        <div className="max-w-5xl mx-auto">
          <div className="scroll-animate text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Números que impressionam
            </h3>
            <p className="text-white/70">
              Resultados comprovados com milhares de clientes
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="scroll-animate group relative bg-white/15 backdrop-blur-md rounded-3xl p-8 border border-white/20 hover:bg-white/25 transition-all duration-500 hover:-translate-y-3 overflow-hidden"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full transform translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-500"></div>

                {/* Icon */}
                <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="text-white" size={24} />
                </div>

                {/* Value */}
                <p className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:scale-105 transition-transform duration-300">
                  {stat.value}
                </p>

                {/* Label */}
                <p className="text-white font-semibold mb-1">
                  {stat.label}
                </p>

                {/* Description */}
                <p className="text-white/60 text-xs">
                  {stat.description}
                </p>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-white/40 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Final Message */}
        <div className="mt-16 max-w-3xl mx-auto text-center scroll-animate">
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-white/20">
            <p className="text-xl md:text-2xl text-white font-bold mb-4">
              Sua transformação pode ser a próxima!
            </p>
            <p className="text-white/70">
              Junte-se a milhares de mulheres que já descobriram o segredo para uma pele radiante e jovem.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}