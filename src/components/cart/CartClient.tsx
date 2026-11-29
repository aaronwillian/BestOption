"use client";

import { useCart } from '@/hooks/useCart';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export function CartClient() {
  const [mounted, setMounted] = useState(false);
  const { items, removeItem, updateQuantity, getSubtotal, getTotalItems } = useCart();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="h-24 w-24 bg-muted rounded-full flex items-center justify-center mb-6 text-muted-foreground">
          <ShoppingBag className="h-12 w-12" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Seu carrinho está vazio</h2>
        <p className="text-muted-foreground mb-8 max-w-md">
          Você ainda não adicionou nenhum eletrônico ao seu carrinho. Que tal dar uma olhada em nossas ofertas?
        </p>
        <Link 
          href="/produtos" 
          className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary-hover transition-colors"
        >
          Explorar Produtos
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Lista de Itens */}
      <div className="lg:col-span-2 space-y-4">
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="text-xl font-bold mb-6 border-b border-border pb-4">
            Itens selecionados ({getTotalItems()})
          </h2>
          
          <div className="space-y-6">
            {items.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row gap-4 py-4 border-b border-border/50 last:border-0 last:pb-0">
                <div className="w-full sm:w-24 h-24 bg-muted rounded-lg border border-border shrink-0 relative overflow-hidden flex items-center justify-center">
                  {item.imageUrl ? (
                    <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                  ) : (
                    <ShoppingBag className="h-8 w-8 text-muted-foreground/30" />
                  )}
                </div>
                
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start gap-4">
                    <Link href={`/produto/${item.slug}`} className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-2">
                      {item.name}
                    </Link>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-muted-foreground hover:text-red-500 transition-colors p-1"
                      title="Remover"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mt-4 gap-4">
                    <div className="flex items-center border border-border rounded-lg bg-background overflow-hidden">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-muted text-foreground transition-colors disabled:opacity-50"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-10 text-center font-medium text-sm">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-muted text-foreground transition-colors disabled:opacity-50"
                        disabled={item.quantity >= item.maxQuantity}
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    
                    <div className="text-right">
                      {item.promotionalPrice && item.promotionalPrice < item.price && (
                        <div className="text-xs text-muted-foreground line-through">
                          {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price * item.quantity)}
                        </div>
                      )}
                      <div className="font-bold text-lg text-primary">
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format((item.promotionalPrice || item.price) * item.quantity)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Resumo */}
      <div className="lg:col-span-1">
        <div className="bg-muted border border-border rounded-xl p-6 sticky top-24">
          <h2 className="text-xl font-bold mb-6 border-b border-border pb-4">Resumo do Pedido</h2>
          
          <div className="space-y-4 mb-6">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal ({getTotalItems()} itens)</span>
              <span>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(getSubtotal())}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Entrega</span>
              <span>A calcular</span>
            </div>
          </div>
          
          <div className="border-t border-border pt-4 mb-6">
            <div className="flex justify-between items-end">
              <span className="font-bold text-lg">Total Estimado</span>
              <span className="font-black text-2xl text-primary">
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(getSubtotal())}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              O pagamento e a forma de entrega serão combinados diretamente pelo WhatsApp.
            </p>
          </div>
          
          <Link 
            href="/checkout"
            className="w-full flex items-center justify-center gap-2 py-4 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20"
          >
            Avançar para Solicitação
            <ArrowRight className="h-5 w-5" />
          </Link>
          
          <Link 
            href="/produtos"
            className="w-full flex items-center justify-center gap-2 py-4 mt-3 bg-card border-2 border-border text-foreground font-semibold rounded-xl hover:bg-muted transition-colors"
          >
            Continuar Comprando
          </Link>
        </div>
      </div>
    </div>
  );
}
