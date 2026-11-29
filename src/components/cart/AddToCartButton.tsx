"use client";

import { ShoppingCart, Check, ArrowRight, X } from 'lucide-react';
import { useCart, CartItem } from '@/hooks/useCart';
import { useState } from 'react';
import Link from 'next/link';

interface AddToCartButtonProps {
  product: Omit<CartItem, 'quantity'> & { quantity?: number };
  disabled?: boolean;
  fullWidth?: boolean;
  size?: 'sm' | 'lg';
}

export function AddToCartButton({ product, disabled, fullWidth, size = 'sm' }: AddToCartButtonProps) {
  const addItem = useCart((state) => state.addItem);
  const [showModal, setShowModal] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault(); 
    e.stopPropagation();
    
    addItem(product);
    setShowModal(true);
  };

  const isLg = size === 'lg';

  return (
    <>
      <button 
        disabled={disabled}
        onClick={handleAdd}
        className={`flex items-center justify-center gap-2 font-bold transition-all
          ${fullWidth ? 'w-full flex-1' : ''}
          ${isLg ? 'py-4 rounded-xl text-base' : 'py-3 text-sm'}
          ${disabled 
            ? 'bg-muted text-muted-foreground cursor-not-allowed'
            : 'bg-primary text-primary-foreground hover:bg-primary-hover shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5'
          }
        `}
      >
        <ShoppingCart className={isLg ? "h-5 w-5" : "h-4 w-4"} />
        {disabled ? 'Indisponível' : 'Comprar'}
      </button>

      {/* Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={(e) => { e.preventDefault(); e.stopPropagation(); setShowModal(false); }}>
          <div 
            className="bg-card w-full max-w-md rounded-2xl p-6 shadow-2xl transform animate-in zoom-in-95 duration-200" 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3 text-green-600 dark:text-green-500">
                <div className="h-10 w-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Adicionado!</h3>
              </div>
              <button onClick={(e) => { e.preventDefault(); setShowModal(false); }} className="text-muted-foreground hover:text-foreground p-1">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <p className="text-muted-foreground mb-6">
              O produto <strong>{product.name}</strong> foi adicionado ao seu carrinho.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <Link 
                href="/carrinho"
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary-hover transition-colors"
                onClick={() => setShowModal(false)}
              >
                Ir para o carrinho
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button 
                onClick={(e) => { e.preventDefault(); setShowModal(false); }}
                className="flex-1 py-3 bg-muted text-foreground font-semibold rounded-xl hover:bg-accent transition-colors border border-border"
              >
                Continuar comprando
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
