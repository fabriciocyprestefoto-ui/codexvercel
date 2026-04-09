import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Carla Mendes',
      role: 'Empresária',
      rating: 5,
      text: 'Experimentei vários produtos caros, mas nada funcionava. O Segredo da Pele foi a primeira vez que vi resultados reais. Minhas rugas suavizaram muito em apenas 3 semanas!',
      image: 'https://randomuser.me/api/portraits/women/44.jpg'
    },
    {
      name: 'Beatriz Oliveira',
      role: 'Influenciadora',
      rating: 5,
      text: 'Recomendo para todas as minhas amigas. A pele fica radiante, hidratada e o glow é natural. Já é meu produto favorito de skincare.',
      image: 'https://randomuser.me/api/portraits/women/68.jpg'
    },
    {
      name: 'Fernanda Costa',
      role: 'Dermatologista',
      rating: 5,
      text: 'Como profissional, conheço a qualidade dos ingredientes. A fórmula é excelente e recomendo aos meus pacientes. Resultados comprovados.',
      image: 'https://randomuser.me/api/portraits/women/65.jpg'
    },
    {
      name: 'Patricia Alves',
      role: 'Mãe de 2 filhos',
      rating: 5,
      text: 'Aos 48 anos, achei que era tarde demais. Mas em um mês minha pele ficou tão melhor que minha filha perguntou o que eu estava fazendo diferente!',
      image: 'https://randomuser.me/api/portraits/women/89.jpg'
    },
    {
      name: 'Isabela Rocha',
      role: 'Professora',
      rating: 5,
      text: 'Uso há 2 meses e a transformação é incrível. Manchas desapareceram, rugas suavizaram e minha pele nunca esteve tão bonita.',
      image: 'https://randomuser.me/api/portraits/women/32.jpg'
    },
    {
      name: 'Mariana Dias',
      role: 'Executiva',
      rating: 5,
      text: 'Prático e eficaz. Levo para viajar, uso em qualquer lugar. Minha pele está sempre radiante e os colegas comentam sobre minha aparência.',
      image: 'https://randomuser.me/api/portraits/women/28.jpg'
    }
  ];

  return (
    <section id="testimonials" className="section-padding bg-white relative">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 scroll-animate">
            <Star className="text-accent animate-pulse" size={20} />
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">
              Depoimentos
            </span>
          </div>
          <h2 className="mb-6 scroll-animate">
            O Que Nossas Clientes Dizem
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4 scroll-animate">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="fill-accent text-accent" />
              ))}
            </div>
            <p className="text-lg font-bold text-accent">4.9/5 - 2.847 avaliações</p>
          </div>
          <p className="text-lg text-muted-foreground scroll-animate">
            Milhares de mulheres transformaram sua pele. Leia os depoimentos reais.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="scroll-animate bg-secondary rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Photo */}
              <div className="flex justify-center mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-20 h-20 rounded-full object-cover shadow-md border-2 border-white"
                />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4 justify-center">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground mb-4 leading-relaxed text-center text-sm italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="text-center">
                <p className="font-bold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '100%', label: 'Seguro', sublabel: 'Garantia de satisfação' },
              { value: 'Frete', label: 'Grátis', sublabel: 'Em todo Brasil' },
              { value: '12x', label: 'Parcelado', sublabel: 'Sem juros' },
              { value: 'SSL', label: '256-bit', sublabel: 'Compra Segura' }
            ].map((badge, index) => (
              <div
                key={index}
                className="scroll-animate bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <p className="text-3xl mb-2 text-accent font-bold">{badge.value}</p>
                <p className="font-bold text-foreground">{badge.label}</p>
                <p className="text-sm text-muted-foreground">{badge.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}