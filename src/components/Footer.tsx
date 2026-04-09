import { Mail, Phone, Facebook, Instagram, Linkedin, Home, Sparkles, Star, HelpCircle, ShoppingBag } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickActions = [
    { icon: Home, label: 'Início', href: '#' },
    { icon: Sparkles, label: 'Benefícios', href: '#benefits' },
    { icon: Star, label: 'Depoimentos', href: '#testimonials' },
    { icon: HelpCircle, label: 'FAQ', href: '#faq' },
    { icon: ShoppingBag, label: 'Comprar', href: '#offer' },
  ];

  return (
    <>
      {/* Mobile Bottom Action Bar - Only visible on mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
        <div className="flex items-center justify-around py-3 px-2">
          {quickActions.map((action, index) => (
            <a
              key={index}
              href={action.href}
              className="flex flex-col items-center gap-1 min-w-[60px] py-1"
            >
              <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                <action.icon size={18} className="text-accent" />
              </div>
              <span className="text-xs text-foreground font-medium">
                {action.label}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Main Footer - Spacer for mobile bottom bar */}
      <footer className="bg-accent text-white py-16 pb-24 md:pb-16">
        <div className="container">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <img src="/rodape.png" alt="Segredo da Pele" className="h-24 w-auto" />
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-lg mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-white/80 text-sm">
                <li>
                  <a href="#benefits" className="hover:text-white transition-colors">
                    Benefícios
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-white transition-colors">
                    Como Funciona
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="hover:text-white transition-colors">
                    Depoimentos
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-lg mb-4">Fale Conosco</h4>
              <ul className="space-y-3 text-white/80 text-sm">
                <li className="flex items-center gap-2">
                  <Phone size={16} />
                  <a href="tel:+5527996715390" className="hover:text-white transition-colors">
                    (27) 99671-5390
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={16} />
                  <a href="mailto:suporte@segredodapele.com.br" className="hover:text-white transition-colors">
                    suporte@segredodapele.com.br
                  </a>
                </li>
              </ul>
              <div className="mt-4">
                <p className="text-xs text-white/60">Horário de funcionamento</p>
                <p className="text-sm text-white/80">Seg - Sex: 8:00 - 23:00</p>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="font-bold text-lg mb-4">Redes Sociais</h4>
              <div className="flex gap-4">
                <a
                  href="https://facebook.com/segredodapele"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <Facebook size={18} className="text-white" />
                </a>
                <a
                  href="https://instagram.com/segredodapele"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <Instagram size={18} className="text-white" />
                </a>
                <a
                  href="https://linkedin.com/company/segredodapele"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <Linkedin size={18} className="text-white" />
                </a>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/20 my-8"></div>

          {/* Bottom Footer */}
          <div className="grid md:grid-cols-2 gap-8 text-white/60 text-sm">
            <div>
              <p>
                © {currentYear} Segredo da Pele. Todos os direitos reservados.
              </p>
            </div>
            <div className="flex gap-6 justify-end">
              <a href="#" className="hover:text-white transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Termos de Serviço
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Trocas e Devoluções
              </a>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-8 p-4 bg-white/10 rounded-lg text-xs text-white/60">
            <p>
              <span className="font-bold">Aviso Legal:</span> Os resultados variam de pessoa para pessoa. As imagens e depoimentos são de clientes reais. Este produto não substitui consulta médica. Consulte um dermatologista antes de usar se tiver condições de pele específicas.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}