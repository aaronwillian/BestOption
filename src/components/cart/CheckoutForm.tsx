"use client";

import { useCart } from '@/hooks/useCart';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { createOrderAction } from '@/modules/orders/actions';

export function CheckoutForm() {
  const { items, getSubtotal, clearCart, getTotalItems } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{ orderNumber: string } | null>(null);
  const router = useRouter();

  if (items.length === 0 && !successData) {
    router.push('/carrinho');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    
    // Prepare cart items for the server action
    const cartItems = items.map(item => ({
      id: item.id,
      name: item.name,
      price: item.promotionalPrice || item.price,
      quantity: item.quantity
    }));

    const result = await createOrderAction(formData, cartItems);

    if (result.success && result.orderNumber) {
      setSuccessData({ orderNumber: result.orderNumber });
      
      // Keep customer details in form to use for the WhatsApp link, or extract them here
      const name = formData.get('customerName') as string;
      const city = formData.get('city') as string;
      const delivery = formData.get('deliveryMethod') as string;
      
      const whatsappText = `Olá! Gostaria de solicitar a compra dos seguintes produtos:

Pedido: #${result.orderNumber}

${items.map(i => `${i.quantity}x ${i.name} — ${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(i.promotionalPrice || i.price)}`).join('\n')}

Total estimado: ${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(getSubtotal())}

Nome: ${name}
Cidade: ${city}
Forma de entrega: ${delivery}

Gostaria de confirmar a disponibilidade e combinar o pagamento e a entrega.`;

      // Clear the cart
      clearCart();

      // Open WhatsApp in a new tab
      const whatsappUrl = `https://wa.me/5561996765394?text=${encodeURIComponent(whatsappText)}`;
      window.open(whatsappUrl, '_blank');
      
    } else {
      setError(result.error || "Erro desconhecido");
    }
    
    setLoading(false);
  };

  if (successData) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center space-y-6">
        <div className="h-24 w-24 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-4">
          <CheckCircle2 className="h-12 w-12" />
        </div>
        <h2 className="text-3xl font-bold text-foreground">Solicitação Enviada!</h2>
        <p className="text-muted-foreground max-w-md">
          Seu pedido <strong>#{successData.orderNumber}</strong> foi gerado com sucesso.
        </p>
        <p className="text-sm text-muted-foreground bg-muted p-4 rounded-lg">
          Uma janela do WhatsApp foi aberta para você continuar o atendimento. Se ela não abriu ou você a fechou, clique no botão abaixo.
        </p>
        <div className="pt-4 flex gap-4">
          <button 
            onClick={() => window.open(`https://wa.me/5561996765394?text=${encodeURIComponent(`Olá, sobre o meu pedido #${successData.orderNumber}...`)}`, '_blank')}
            className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary-hover transition-colors"
          >
            Abrir WhatsApp Novamente
          </button>
          <button 
            onClick={() => router.push('/')}
            className="px-8 py-3 bg-card border border-border text-foreground font-semibold rounded-lg hover:bg-muted transition-colors"
          >
            Voltar ao Início
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div>
        <h2 className="text-2xl font-bold mb-6">Seus Dados</h2>
        
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-600 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label htmlFor="customerName" className="block text-sm font-medium mb-1">Nome Completo *</label>
              <input required type="text" id="customerName" name="customerName" className="w-full bg-muted border border-border rounded-lg p-3 outline-none focus:border-primary" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-1">Telefone *</label>
                <input required type="text" id="phone" name="phone" className="w-full bg-muted border border-border rounded-lg p-3 outline-none focus:border-primary" />
              </div>
              <div>
                <label htmlFor="whatsapp" className="block text-sm font-medium mb-1">WhatsApp *</label>
                <input required type="text" id="whatsapp" name="whatsapp" className="w-full bg-muted border border-border rounded-lg p-3 outline-none focus:border-primary" />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1">E-mail (opcional)</label>
              <input type="email" id="email" name="email" className="w-full bg-muted border border-border rounded-lg p-3 outline-none focus:border-primary" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="city" className="block text-sm font-medium mb-1">Cidade *</label>
                <input required type="text" id="city" name="city" className="w-full bg-muted border border-border rounded-lg p-3 outline-none focus:border-primary" />
              </div>
              <div>
                <label htmlFor="state" className="block text-sm font-medium mb-1">Estado *</label>
                <input required type="text" id="state" name="state" className="w-full bg-muted border border-border rounded-lg p-3 outline-none focus:border-primary" />
              </div>
            </div>

            <div>
              <label htmlFor="deliveryMethod" className="block text-sm font-medium mb-1">Forma de Entrega *</label>
              <select required id="deliveryMethod" name="deliveryMethod" className="w-full bg-muted border border-border rounded-lg p-3 outline-none focus:border-primary">
                <option value="">Selecione...</option>
                <option value="Retirada em mãos">Retirada em mãos (Brasília/DF)</option>
                <option value="Entrega local">Entrega local (Motoboy)</option>
                <option value="Correios">Correios (Para todo o Brasil)</option>
                <option value="Transportadora">Transportadora</option>
                <option value="A combinar">A combinar pelo WhatsApp</option>
              </select>
            </div>

            <div>
              <label htmlFor="notes" className="block text-sm font-medium mb-1">Observações (opcional)</label>
              <textarea id="notes" name="notes" rows={3} className="w-full bg-muted border border-border rounded-lg p-3 outline-none focus:border-primary"></textarea>
            </div>
            
            <div className="flex items-start gap-2 pt-2">
              <input required type="checkbox" id="privacy" name="privacy" className="mt-1 rounded border-border text-primary focus:ring-primary" />
              <label htmlFor="privacy" className="text-sm text-muted-foreground">
                Li e aceito os termos de uso e a política de privacidade, e concordo que os dados acima sejam utilizados para a geração do pedido e contato.
              </label>
            </div>
          </div>
        </form>
      </div>

      <div>
        <div className="bg-muted border border-border rounded-xl p-6 sticky top-24">
          <h2 className="text-xl font-bold mb-6 border-b border-border pb-4">Resumo do Pedido</h2>
          
          <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
            {items.map(item => (
              <div key={item.id} className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-3">
                  <span className="font-medium text-muted-foreground">{item.quantity}x</span>
                  <span className="line-clamp-1 flex-1">{item.name}</span>
                </div>
                <span className="font-medium">
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format((item.promotionalPrice || item.price) * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          
          <div className="border-t border-border pt-4 mb-6">
            <div className="flex justify-between items-end">
              <span className="font-bold text-lg">Total</span>
              <span className="font-black text-2xl text-primary">
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(getSubtotal())}
              </span>
            </div>
          </div>
          
          <button 
            type="submit"
            form="checkout-form"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-4 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
            ) : (
              <>
                Finalizar e Chamar no WhatsApp
                <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
