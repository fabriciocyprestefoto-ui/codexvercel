import { useState } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, Check } from 'lucide-react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
  onClose: () => void;
}

export default function Cart({ items, onUpdateQuantity, onRemove, onClose }: CartProps) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    cep: '',
    endereco: '',
    bairro: '',
    cidade: '',
    estado: '',
    formaPagamento: '',
  });

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleSubmit = () => {
    const produtos = items.map(item =>
      `- ${item.name} (x${item.quantity}) - R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}`
    ).join('\n');

    const mensagem = `🛒 *NOVO PEDIDO - Segredo da Pele*\n\n` +
      `*Produtos:*\n${produtos}\n\n` +
      `*Total: R$ ${total.toFixed(2).replace('.', ',')}*\n\n` +
      `*Dados do Cliente:*\n` +
      `📋 Nome: ${formData.nome}\n` +
      `📱 WhatsApp: ${formData.whatsapp}\n` +
      `📍 Endereço: ${formData.endereco}, ${formData.bairro} - ${formData.cidade}/${formData.estado}\n` +
      `📮 CEP: ${formData.cep}\n\n` +
      `💳 Forma de Pagamento: ${formData.formaPagamento}`;

    const whatsappUrl = `https://wa.me/5527996715390?text=${encodeURIComponent(mensagem)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (showForm) {
    return (
      <div className="fixed inset-0 z-[100] bg-white overflow-y-auto">
        <div className="container mx-auto px-4 py-8 max-w-2xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-foreground">Finalizar Pedido</h1>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
              <X size={24} />
            </button>
          </div>

          {/* Order Summary */}
          <div className="bg-secondary rounded-2xl p-6 mb-6">
            <h3 className="font-bold text-lg mb-4">Seu Pedido</h3>
            {items.map(item => (
              <div key={item.id} className="flex justify-between items-center py-2 border-b border-muted last:border-0">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">x{item.quantity}</p>
                </div>
                <p className="font-bold text-accent">R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</p>
              </div>
            ))}
            <div className="flex justify-between items-center pt-4 mt-2 border-t border-muted">
              <p className="text-lg font-bold">Total</p>
              <p className="text-xl font-bold text-accent">R$ {total.toFixed(2).replace('.', ',')}</p>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-6">
            <div>
              <h3 className="font-bold text-lg mb-4">Dados Pessoais</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Nome Completo *</label>
                  <input
                    type="text"
                    name="nome"
                    value={formData.nome}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="Seu nome completo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">WhatsApp *</label>
                  <input
                    type="tel"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Endereço de Entrega</h3>
              <div className="grid gap-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="md:col-span-1">
                    <label className="block text-sm font-medium mb-2">CEP *</label>
                    <input
                      type="text"
                      name="cep"
                      value={formData.cep}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                      placeholder="00000-000"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Endereço *</label>
                  <input
                    type="text"
                    name="endereco"
                    value={formData.endereco}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="Rua, número, complemento"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Bairro *</label>
                    <input
                      type="text"
                      name="bairro"
                      value={formData.bairro}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                      placeholder="Bairro"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Cidade *</label>
                    <input
                      type="text"
                      name="cidade"
                      value={formData.cidade}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                      placeholder="Cidade"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Estado *</label>
                    <select
                      name="estado"
                      value={formData.estado}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                    >
                      <option value="">Selecione</option>
                      <option value="AC">Acre</option>
                      <option value="AL">Alagoas</option>
                      <option value="AP">Amapá</option>
                      <option value="AM">Amazonas</option>
                      <option value="BA">Bahia</option>
                      <option value="CE">Ceará</option>
                      <option value="DF">Distrito Federal</option>
                      <option value="ES">Espírito Santo</option>
                      <option value="GO">Goiás</option>
                      <option value="MA">Maranhão</option>
                      <option value="MT">Mato Grosso</option>
                      <option value="MS">Mato Grosso do Sul</option>
                      <option value="MG">Minas Gerais</option>
                      <option value="PA">Pará</option>
                      <option value="PB">Paraíba</option>
                      <option value="PR">Paraná</option>
                      <option value="PE">Pernambuco</option>
                      <option value="PI">Piauí</option>
                      <option value="RJ">Rio de Janeiro</option>
                      <option value="RN">Rio Grande do Norte</option>
                      <option value="RS">Rio Grande do Sul</option>
                      <option value="RO">Rondônia</option>
                      <option value="RR">Roraima</option>
                      <option value="SC">Santa Catarina</option>
                      <option value="SP">São Paulo</option>
                      <option value="SE">Sergipe</option>
                      <option value="TO">Tocantins</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Forma de Pagamento</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['Pix', 'Cartão de Crédito', 'Boleto', 'Mercado Pago', 'PicPay', 'Transferência'].map(method => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setFormData({ ...formData, formaPagamento: method })}
                    className={`p-4 border-2 rounded-xl text-center transition-all ${
                      formData.formaPagamento === method
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-gray-200 hover:border-accent/50'
                    }`}
                  >
                    {formData.formaPagamento === method && <Check className="w-5 h-5 mx-auto mb-1" />}
                    <span className="text-sm font-medium">{method}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={!formData.nome || !formData.whatsapp || !formData.cep || !formData.endereco || !formData.formaPagamento}
              className="w-full btn-primary py-6 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Finalizar Pedido via WhatsApp
            </button>
          </form>

          <button
            onClick={() => setShowForm(false)}
            className="w-full mt-4 py-3 text-accent font-medium hover:underline"
          >
            ← Voltar ao Carrinho
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-black/50">
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="text-accent" size={24} />
            <h2 className="text-xl font-bold">Carrinho</h2>
            <span className="bg-accent text-white text-xs px-2 py-1 rounded-full">
              {totalItems} {totalItems === 1 ? 'item' : 'itens'}
            </span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X size={24} />
          </button>
        </div>

        {/* Items */}
        <div className="p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">Seu carrinho está vazio</p>
              <button onClick={onClose} className="mt-4 text-accent font-medium hover:underline">
                Continuar Comprando
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 bg-secondary rounded-xl p-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-contain bg-white rounded-lg" />
                  <div className="flex-1">
                    <h4 className="font-bold text-sm mb-1">{item.name}</h4>
                    <p className="text-accent font-bold">R$ {item.price.toFixed(2).replace('.', ',')}</p>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                          className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-100"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center font-bold">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-100"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        onClick={() => onRemove(item.id)}
                        className="text-red-500 hover:text-red-600 p-2"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="sticky bottom-0 bg-white border-t border-gray-100 p-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold">Total</span>
              <span className="text-2xl font-bold text-accent">R$ {total.toFixed(2).replace('.', ',')}</span>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="w-full btn-primary py-4 text-lg"
            >
              Finalizar Compra
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
