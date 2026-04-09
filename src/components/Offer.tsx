import { Zap, Truck, CreditCard, ShieldCheck, Package, ShoppingBag, Check } from 'lucide-react';

interface OfferProps {
  onAddToCart: (product: { id: number; name: string; price: number; image: string }) => void;
}

export default function Offer({ onAddToCart }: OfferProps) {
  const products = [
    {
      id: 1,
      name: 'Sérum Facial Segredo da Pele',
      subtitle: '1 Unidade',
      price: 147,
      installments: 12,
      installmentPrice: 15.20,
      image: '/1.webp',
      features: ['Receba em Casa', 'Aceitamos Pix', 'Em até 12x', '100% Seguro'],
      badge: null,
      hasFreeShipping: false,
      hasDiscount: false,
    },
    {
      id: 2,
      name: 'Kit Promocional',
      subtitle: '3 Unidades',
      price: 441,
      installments: 12,
      installmentPrice: 45.61,
      image: '/2.webp',
      features: ['Frete Grátis', 'Aceitamos Pix', 'Em até 12x', '100% Seguro'],
      badge: 'Mais Vendido',
      hasFreeShipping: true,
      hasDiscount: false,
    },
    {
      id: 3,
      name: 'Kit Completo',
      subtitle: '5 Unidades',
      price: 698.25,
      originalPrice: 735,
      installments: 12,
      installmentPrice: 72.22,
      image: '/3.webp',
      features: ['Frete Grátis', '5% de Desconto', 'Em até 12x', '100% Seguro'],
      badge: 'Melhor Valor',
      hasFreeShipping: true,
      hasDiscount: true,
    },
  ];

  return (
    <section id="offer" className="section-padding bg-gradient-to-b from-white to-secondary/20 relative">
      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4 scroll-animate">
            <Zap className="text-accent animate-pulse" size={20} />
            <span className="text-sm font-bold text-accent uppercase tracking-wider">
              Kits Exclusivos
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-4 scroll-animate">
            Escolha Seu Kit
          </h2>
          <p className="text-lg text-muted-foreground scroll-animate">
            Produtos exclusivos com preços especiais
          </p>
        </div>

        {/* Products Grid - Equal Height Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="scroll-animate relative bg-white rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 shadow-lg flex flex-col"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Badge */}
              <div className="absolute top-4 right-4 z-10">
                {product.badge ? (
                  <span className="bg-accent text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg animate-pulse">
                    {product.badge}
                  </span>
                ) : (
                  <span className="bg-gray-200 text-gray-400 text-xs font-bold px-4 py-2 rounded-full opacity-0">
                    Placeholder
                  </span>
                )}
              </div>

              {/* Product Image */}
              <div className="relative h-56 bg-gradient-to-br from-secondary/30 to-secondary/10 flex items-center justify-center overflow-hidden flex-shrink-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-auto object-contain transition-transform duration-500 hover:scale-110"
                />
                {/* Decorative circles */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-accent/10 rounded-full"></div>
                <div className="absolute -top-8 -left-8 w-24 h-24 bg-accent/5 rounded-full"></div>
              </div>

              {/* Product Info - Flex-grow to fill height */}
              <div className="p-6 flex flex-col flex-grow">
                {/* Title */}
                <div className="text-center mb-4">
                  <p className="text-sm text-accent font-semibold uppercase tracking-wider mb-1">
                    {product.subtitle}
                  </p>
                  <h3 className="text-lg font-bold text-foreground">
                    {product.name}
                  </h3>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 justify-center mb-6 min-h-[60px]">
                  {product.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 text-xs bg-secondary/50 px-3 py-1.5 rounded-full text-foreground"
                    >
                      <Check className="w-3 h-3 text-accent" />
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Price */}
                <div className="text-center mb-6 pb-6 border-b border-secondary/30 min-h-[80px] flex flex-col justify-center">
                  {product.originalPrice && (
                    <p className="text-sm text-muted-foreground mb-1">
                      <span className="line-through">R$ {product.originalPrice.toFixed(2).replace('.', ',')}</span>
                    </p>
                  )}
                  <p className="text-4xl font-bold text-accent mb-1">
                    R$ {product.price.toFixed(2).replace('.', ',')}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    ou em até {product.installments}x de R$ {product.installmentPrice.toFixed(2).replace('.', ',')}
                  </p>
                </div>

                {/* CTA Button - Always at bottom */}
                <button
                  onClick={() => onAddToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                  })}
                  className="w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105 bg-accent text-white hover:bg-accent/90 shadow-lg hover:shadow-xl mt-auto"
                >
                  <ShoppingBag size={20} />
                  Comprar Agora
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges - Premium Style */}
        <div className="mt-20 max-w-4xl mx-auto">
          <div className="scroll-animate bg-white rounded-3xl p-8 shadow-xl border border-secondary/30">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-3 hover:scale-110 transition-transform">
                  <Truck className="text-accent w-7 h-7" />
                </div>
                <p className="font-bold text-foreground text-sm">Frete Grátis</p>
                <p className="text-xs text-muted-foreground">Em kits selecionados</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-3 hover:scale-110 transition-transform">
                  <CreditCard className="text-accent w-7 h-7" />
                </div>
                <p className="font-bold text-foreground text-sm">Em até 12x</p>
                <p className="text-xs text-muted-foreground">Sem juros</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-3 hover:scale-110 transition-transform">
                  <ShieldCheck className="text-accent w-7 h-7" />
                </div>
                <p className="font-bold text-foreground text-sm">100% Seguro</p>
                <p className="text-xs text-muted-foreground">Compra protegida</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-3 hover:scale-110 transition-transform">
                  <Package className="text-accent w-7 h-7" />
                </div>
                <p className="font-bold text-foreground text-sm">Receba em Casa</p>
                <p className="text-xs text-muted-foreground">Entrega para todo Brasil</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}