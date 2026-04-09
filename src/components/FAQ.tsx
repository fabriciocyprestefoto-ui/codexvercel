import { ChevronDown, HelpCircle, MessageCircle, Mail } from 'lucide-react';
import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Para quem é indicado o Segredo da Pele?',
      answer: 'O Segredo da Pele é indicado para mulheres acima de 25 anos que desejam combater sinais de envelhecimento, melhorar a textura da pele e obter um glow natural. É seguro para todos os tipos de pele, inclusive sensível. Se você estiver grávida ou amamentando, consulte seu dermatologista antes de usar.'
    },
    {
      question: 'Quanto tempo leva para ver resultados?',
      answer: 'Os primeiros resultados aparecem em 7 dias: pele mais hidratada e luminosa. Em 14 dias, você notará rugas finas começando a suavizar. A transformação completa acontece em 30 dias de uso consistente, 2 vezes ao dia. Resultados podem variar conforme o tipo de pele.'
    },
    {
      question: 'Tem contraindicações ou efeitos colaterais?',
      answer: 'O Segredo da Pele é formulado com ingredientes naturais e seguros. Alguns usuários podem sentir leve ressecamento nos primeiros dias (processo de renovação). Não recomendamos para grávidas, lactantes ou pessoas com alergia a qualquer ingrediente. Faça um teste de sensibilidade antes de usar.'
    },
    {
      question: 'A composição é natural?',
      answer: 'Sim! O Segredo da Pele contém 95% de ingredientes naturais, incluindo Nano Resveratrol, Niacinamida, Nano Retinol, Ácido Hialurônico e Colágeno Vegetal. Todos os ingredientes são clinicamente testados e aprovados dermatologicamente.'
    },
    {
      question: 'O produto é vegano ou cruelty-free?',
      answer: 'Sim, o Segredo da Pele é 100% vegano e cruelty-free. Não realizamos testes em animais e todos os nossos ingredientes são de origem vegetal ou sintética. Temos certificação internacional de bem-estar animal.'
    },
    {
      question: 'Como fazer o uso correto do produto?',
      answer: 'Use 2-3 gotas no rosto limpo e seco, massageando suavemente até absorver. Aplique manhã e noite. Pode ser usado antes do hidratante. Não use em excesso - um pouco rende muito! Espere 2-3 minutos para absorção completa antes de aplicar outros produtos.'
    },
    {
      question: 'Qual é o prazo de entrega?',
      answer: 'O frete é grátis para todo Brasil! Entregamos em 3-5 dias úteis para a maioria das regiões. Você receberá um código de rastreamento por email assim que seu pedido for enviado. Regiões remotas podem levar até 7 dias.'
    },
    {
      question: 'O resultado do produto é garantido?',
      answer: 'Sim! Oferecemos garantia de 30 dias de satisfação. Se não notar mudanças visíveis em sua pele, devolvemos 100% do seu dinheiro, sem perguntas. Basta entrar em contato conosco dentro de 30 dias da compra.'
    },
    {
      question: 'O produto tem frete grátis para todas as regiões?',
      answer: 'Sim! Oferecemos frete grátis para todo o Brasil, inclusive regiões remotas. Não há taxa de envio adicional. O valor que você vê é o preço final do produto.'
    },
    {
      question: 'Posso combinar com outros produtos?',
      answer: 'Sim, o Segredo da Pele pode ser combinado com outros produtos de skincare. Recomendamos: Limpador → Tônico → Segredo da Pele → Hidratante → Protetor Solar (dia). À noite, use sem protetor solar. Evite combinar com outros retinóides.'
    }
  ];

  return (
    <section id="faq" className="section-padding bg-gradient-to-br from-accent via-pink-500 to-accent relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 scroll-animate">
            <HelpCircle className="text-white animate-pulse" size={20} />
            <span className="text-sm font-semibold text-white uppercase tracking-wider">
              FAQ
            </span>
          </div>
          <h2 className="mb-4 text-white scroll-animate">
            Perguntas Frequentes
          </h2>
          <p className="text-lg text-white/80 scroll-animate">
            Tudo que você precisa saber sobre o Segredo da Pele
          </p>
        </div>

        {/* FAQ Accordion - Glassmorphism Style */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="scroll-animate bg-white/15 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 hover:bg-white/20 transition-all duration-300"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left group"
              >
                <h3 className="text-base md:text-lg font-bold text-white pr-4 group-hover:text-white/90 transition-colors">
                  {faq.question}
                </h3>
                <div className={`flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 ${
                  openIndex === index ? 'rotate-180 bg-white text-accent' : ''
                }`}>
                  <ChevronDown
                    size={18}
                    className={openIndex === index ? 'text-accent' : 'text-white'}
                  />
                </div>
              </button>

              <div className={`overflow-hidden transition-all duration-500 ease-out ${
                openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <div className="px-6 pb-6 border-t border-white/10">
                  <p className="text-white/90 leading-relaxed pt-5">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA - Glassmorphism */}
        <div className="mt-16 max-w-2xl mx-auto text-center scroll-animate">
          <div className="bg-white/15 backdrop-blur-lg rounded-3xl p-10 border border-white/20">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <HelpCircle className="text-white" size={32} />
            </div>
            <p className="text-2xl text-white mb-3 font-bold">
              Ainda tem dúvidas?
            </p>
            <p className="text-white/80 mb-8">
              Nossa equipe está pronta para ajudar você com qualquer questão sobre o produto.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/5527996715390"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-white text-accent font-bold rounded-2xl hover:bg-gray-100 transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center justify-center gap-3"
              >
                <MessageCircle size={22} />
                Falar no WhatsApp
              </a>
              <a
                href="mailto:suporte@segredodapele.com.br"
                className="w-full sm:w-auto px-8 py-4 border-2 border-white/40 text-white font-bold rounded-2xl hover:bg-white/10 hover:border-white/60 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3"
              >
                <Mail size={22} />
                Enviar Email
              </a>
            </div>
          </div>
        </div>

        {/* Bottom decoration */}
        <div className="mt-16 flex items-center justify-center gap-3 scroll-animate">
          <div className="h-1 w-16 bg-white/30 rounded-full"></div>
          <div className="h-2 w-2 bg-white/50 rounded-full"></div>
          <div className="h-1 w-16 bg-white/30 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}