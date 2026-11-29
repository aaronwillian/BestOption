import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle, ShieldCheck, Check, Truck, AlertTriangle } from 'lucide-react';
import { AddToCartButton } from '@/components/cart/AddToCartButton';

import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  
  const product = await prisma.product.findUnique({
    where: { slug, published: true },
    include: { brand: true, images: true }
  });

  if (!product) {
    notFound();
  }

  const isAvailable = product.status === 'AVAILABLE';

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-muted-foreground mb-8 flex items-center gap-2">
        <Link href="/" className="hover:text-primary">Início</Link>
        <span>/</span>
        <Link href="/produtos" className="hover:text-primary">Produtos</Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Col: Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-square bg-muted rounded-2xl overflow-hidden relative border border-border flex items-center justify-center">
            {product.images?.[0] ? (
              <Image src={product.images[0].url} alt={product.name} fill className="object-cover" />
            ) : (
              <span className="text-muted-foreground">Sem imagem</span>
            )}
          </div>
          {product.images && product.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2">
              {product.images.map((img, i) => (
                <button key={img.id} className="relative w-24 h-24 shrink-0 rounded-lg border border-border bg-muted overflow-hidden flex items-center justify-center hover:border-primary transition-colors">
                  <Image src={img.url} alt={`Foto ${i+1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Col: Product Info */}
        <div className="flex flex-col">
          <div className="mb-2 flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{product.brand?.name || "Sem Marca"}</span>
            <span className="text-xs px-2 py-1 bg-muted rounded-md text-muted-foreground border border-border">Cód: {product.internalCode || product.id.slice(0,8).toUpperCase()}</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {product.name}
          </h1>

          {/* Pricing */}
          <div className="mb-6 p-6 rounded-xl bg-muted/50 border border-border">
            {product.promotionalPrice && (
              <div className="text-sm text-muted-foreground line-through mb-1">
                De: {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(product.price))}
              </div>
            )}
            <div className="text-4xl font-extrabold text-primary flex items-baseline gap-2">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(product.promotionalPrice || product.price))}
              <span className="text-base font-normal text-muted-foreground">à vista</span>
            </div>
            
            <p className="mt-2 text-sm text-muted-foreground">
              {isAvailable ? (
                <span className="text-green-600 dark:text-green-400 flex items-center gap-1"><Check className="h-4 w-4"/> Em estoque ({product.quantity} unid.)</span>
              ) : (
                <span className="text-red-600 dark:text-red-400">Produto Indisponível</span>
              )}
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <AddToCartButton 
              disabled={!isAvailable} 
              fullWidth
              size="lg"
              product={{
                id: product.id,
                slug,
                name: product.name,
                price: Number(product.price),
                promotionalPrice: product.promotionalPrice ? Number(product.promotionalPrice) : undefined,
                imageUrl: product.images?.[0]?.url,
                maxQuantity: product.quantity,
              }}
            />
            {(() => {
              const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
              const productUrl = `${baseUrl}/produto/${slug}`;
              const whatsappNumber = process.env.NEXT_PUBLIC_DEFAULT_WHATSAPP || '5561996765394';
              
              const message = `Olá, tenho uma dúvida sobre o produto:\n*${product.name}*\nCód: ${product.internalCode || product.id.slice(0,8).toUpperCase()}\nCaracterísticas: ${product.shortDescription || 'Consulte na página'}\n\nLink: ${productUrl}`;
              
              return (
                <Link 
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold border-2 border-border hover:border-green-500 hover:text-green-600 dark:hover:text-green-400 transition-colors bg-card text-foreground"
                >
                  <MessageCircle className="h-5 w-5" />
                  Tirar dúvidas via WhatsApp
                </Link>
              );
            })()}
          </div>

          {/* Features / Trust signals */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <div className="text-sm">
                <p className="font-semibold text-foreground">Garantia</p>
                <p className="text-muted-foreground text-xs">{product.warranty || "3 meses"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card">
              <Truck className="h-6 w-6 text-primary" />
              <div className="text-sm">
                <p className="font-semibold text-foreground">Entrega</p>
                <p className="text-muted-foreground text-xs">Para todo Brasil</p>
              </div>
            </div>
          </div>

          {/* Details Tabs / Content */}
          <div className="space-y-6 pt-6 border-t border-border">
            <div>
              <h3 className="text-lg font-bold mb-3">Sobre o Produto</h3>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{product.fullDescription}</p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3">Especificações</h3>
              <div className="p-4 bg-muted rounded-xl border border-border">
                <p className="text-muted-foreground whitespace-pre-line font-mono text-sm leading-relaxed">{product.specifications}</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3">Estado de Conservação</h3>
              <div className="flex items-start gap-3 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-800 dark:text-yellow-200">
                <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold mb-1">
                    Classificação: {
                      {
                        NEW: 'Novo',
                        LIKE_NEW: 'Seminovo',
                        GOOD: 'Ótimo estado',
                        FAIR: 'Bom estado',
                        POOR: 'Marcas de uso',
                        NEEDS_REPAIR: 'Necessita reparo',
                      }[product.condition] || product.condition
                    }
                  </p>
                  <p className="opacity-90">{product.conditionNotes || "Nenhuma ressalva."}</p>
                </div>
              </div>
            </div>
            
            {product.includedItems && (
              <div>
                <h3 className="text-lg font-bold mb-3">Itens Inclusos</h3>
                <p className="text-muted-foreground">{product.includedItems}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
