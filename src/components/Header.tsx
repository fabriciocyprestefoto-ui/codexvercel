import { useState } from 'react';
import { Menu, X, Mail, Phone, Facebook, Instagram, Linkedin, Twitter, ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartItems: number;
  onCartClick: () => void;
}

export default function Header({ cartItems, onCartClick }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar - Rosa */}
      <div className="bg-accent text-white py-2 px-4">
        <div className="container flex items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <a href="mailto:suporte@segredodapele.com.br" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Mail size={16} />
              <span>suporte@segredodapele.com.br</span>
            </a>
            <a href="tel:+5527996715390" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Phone size={16} />
              <span>(27) 99671-5390</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://facebook.com/segredodapele" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <Facebook size={16} />
            </a>
            <a href="https://twitter.com/segredodapele" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <Twitter size={16} />
            </a>
            <a href="https://instagram.com/segredodapele" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <Instagram size={16} />
            </a>
            <a href="https://linkedin.com/company/segredodapele" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <Linkedin size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="bg-white border-b border-pink-200 py-4">
        <div className="container flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Segredo da Pele" className="h-20 w-auto" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('hero')}
              className="text-foreground hover:text-accent transition-colors font-medium"
            >
              HOME
            </button>
            <div className="group relative">
              <button className="text-foreground hover:text-accent transition-colors font-medium flex items-center gap-1">
                BENEFÍCIOS
                <span className="text-xs">▼</span>
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <button onClick={() => scrollToSection('benefits')} className="block w-full text-left px-4 py-2 hover:bg-pink-50 text-foreground">
                  Ver Benefícios
                </button>
                <button onClick={() => scrollToSection('secret')} className="block w-full text-left px-4 py-2 hover:bg-pink-50 text-foreground">
                  Fórmula Secreta
                </button>
              </div>
            </div>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="text-foreground hover:text-accent transition-colors font-medium"
            >
              COMO FUNCIONA
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="text-foreground hover:text-accent transition-colors font-medium"
            >
              DEPOIMENTOS
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-foreground hover:text-accent transition-colors font-medium"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection('offer')}
              className="btn-primary"
            >
              Comprar Agora
            </button>
          </div>

          {/* Cart Button */}
          <button
            onClick={onCartClick}
            className="relative p-2 hover:bg-pink-50 rounded-full transition-colors"
          >
            <ShoppingBag className="text-foreground" size={24} />
            {cartItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-pink-50 rounded-lg transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-pink-200 bg-white">
            <div className="container py-4 flex flex-col gap-4">
              <button
                onClick={() => scrollToSection('hero')}
                className="text-left text-foreground hover:text-accent transition-colors font-medium py-2"
              >
                HOME
              </button>
              <button
                onClick={() => scrollToSection('benefits')}
                className="text-left text-foreground hover:text-accent transition-colors font-medium py-2"
              >
                BENEFÍCIOS
              </button>
              <button
                onClick={() => scrollToSection('how-it-works')}
                className="text-left text-foreground hover:text-accent transition-colors font-medium py-2"
              >
                COMO FUNCIONA
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="text-left text-foreground hover:text-accent transition-colors font-medium py-2"
              >
                DEPOIMENTOS
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="text-left text-foreground hover:text-accent transition-colors font-medium py-2"
              >
                FAQ
              </button>
              <button
                onClick={() => scrollToSection('offer')}
                className="btn-primary w-full"
              >
                Comprar Agora
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
