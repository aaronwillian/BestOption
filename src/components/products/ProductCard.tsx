import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Eye } from 'lucide-react';
import { AddToCartButton } from '@/components/cart/AddToCartButton';

export interface ProductCardProps {
  id: string;
  slug: string;
  name: string;
  brand?: string;
  price: number;
  promotionalPrice?: number | null;
  imageUrl?: string;
  condition: 'NEW' | 'LIKE_NEW' | 'GOOD' | 'FAIR' | 'POOR' | 'NEEDS_REPAIR';
  status: 'AVAILABLE' | 'RESERVED' | 'SOLD' | 'ARCHIVED';
}

const conditionMap = {
  NEW: 'Novo',
  LIKE_NEW: 'Seminovo',
  GOOD: 'Ótimo estado',
  FAIR: 'Bom estado',
  POOR: 'Marcas de uso',
  NEEDS_REPAIR: 'Necessita reparo',
};

const statusMap = {
  AVAILABLE: { label: 'Disponível', color: 'bg-green-500/10 text-green-600 dark:text-green-400' },
  RESERVED: { label: 'Reservado', color: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400' },
  SOLD: { label: 'Vendido', color: 'bg-red-500/10 text-red-600 dark:text-red-400' },
  ARCHIVED: { label: 'Arquivado', color: 'bg-gray-500/10 text-gray-600 dark:text-gray-400' },
};

export function ProductCard({
  id,
  slug,
  name,
  brand,
  price,
  promotionalPrice,
  imageUrl,
  condition,
  status,
}: ProductCardProps) {
  const isAvailable = status === 'AVAILABLE';
  const displayPrice = promotionalPrice || price;
  
  return (
    <div className="group flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-lg transition-all">
      {/* Image Area */}
      <Link href={`/produto/${slug}`} className="relative aspect-square bg-muted overflow-hidden">
        {imageUrl ? (
          <Image 
            src={imageUrl} 
            alt={name} 
            fill 
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
            Sem imagem
          </div>
        )}
        
        {/* Status Badge */}
        <div className="absolute top-2 right-2 flex flex-col gap-1 items-end">
          <span className={`px-2 py-1 text-xs font-semibold rounded-md ${statusMap[status].color}`}>
            {statusMap[status].label}
          </span>
          {promotionalPrice && (
            <span className="px-2 py-1 text-xs font-semibold rounded-md bg-primary text-primary-foreground">
              Oferta
            </span>
          )}
        </div>
      </Link>

      {/* Content Area */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <div className="flex justify-between items-start gap-2">
          <div>
            {brand && <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{brand}</span>}
            <Link href={`/produto/${slug}`}>
              <h3 className="font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors mt-1">
                {name}
              </h3>
            </Link>
          </div>
        </div>

        <div className="text-xs text-muted-foreground">
          Estado: <span className="font-medium text-foreground">{conditionMap[condition]}</span>
        </div>

        <div className="mt-auto pt-4 flex items-end justify-between">
          <div className="flex flex-col">
            {promotionalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(price)}
              </span>
            )}
            <span className="font-bold text-lg text-foreground">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(displayPrice)}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-px bg-border border-t border-border mt-auto">
        <Link 
          href={`/produto/${slug}`}
          className="flex items-center justify-center gap-2 py-3 bg-card hover:bg-muted text-sm font-medium transition-colors"
        >
          <Eye className="h-4 w-4" />
          Ver detalhes
        </Link>
        <AddToCartButton 
          disabled={!isAvailable} 
          product={{
            id,
            slug,
            name,
            price: price,
            promotionalPrice,
            imageUrl,
            maxQuantity: 1, // Will be provided by real data later
          }}
        />
      </div>
    </div>
  );
}
