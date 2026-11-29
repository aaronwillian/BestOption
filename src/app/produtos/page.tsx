import { ProductCard } from '@/components/products/ProductCard';
import { SlidersHorizontal } from 'lucide-react';

import prisma from '@/lib/prisma';

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    where: { published: true, status: 'AVAILABLE' },
    orderBy: { createdAt: 'desc' },
    include: { brand: true, images: true, category: true }
  });

  const categories = await prisma.category.findMany({
    where: { active: true },
    orderBy: { displayOrder: 'asc' }
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold">Catálogo de Produtos</h1>
          <p className="text-muted-foreground mt-1">Encontre o eletrônico ideal para você.</p>
        </div>
        
        {/* Sort Options */}
        <div className="w-full md:w-auto">
          <select className="w-full md:w-auto bg-card border border-border rounded-lg px-4 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none">
            <option value="recent">Mais recentes</option>
            <option value="price_asc">Menor preço</option>
            <option value="price_desc">Maior preço</option>
            <option value="name_asc">Nome (A-Z)</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 shrink-0 space-y-6">
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center gap-2 font-semibold mb-4 border-b border-border pb-2">
              <SlidersHorizontal className="h-5 w-5" />
              <span>Filtros</span>
            </div>
            
            {/* Categoria */}
            <div className="mb-6">
              <h3 className="font-medium mb-3 text-sm">Categoria</h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <label key={cat.id} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                    <input type="checkbox" className="rounded border-border text-primary focus:ring-primary" />
                    {cat.name}
                  </label>
                ))}
              </div>
            </div>

            {/* Condição */}
            <div className="mb-6">
              <h3 className="font-medium mb-3 text-sm">Estado</h3>
              <div className="space-y-2">
                {['Novo', 'Seminovo', 'Ótimo estado', 'Bom estado', 'Marcas de uso'].map((cond) => (
                  <label key={cond} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                    <input type="checkbox" className="rounded border-border text-primary focus:ring-primary" />
                    {cond}
                  </label>
                ))}
              </div>
            </div>

            {/* Preço (Simples) */}
            <div>
              <h3 className="font-medium mb-3 text-sm">Faixa de Preço</h3>
              <div className="flex items-center gap-2">
                <input type="number" placeholder="Min" className="w-full bg-muted border border-transparent rounded p-2 text-sm focus:border-primary focus:bg-background outline-none" />
                <span>-</span>
                <input type="number" placeholder="Max" className="w-full bg-muted border border-transparent rounded p-2 text-sm focus:border-primary focus:bg-background outline-none" />
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {products.length > 0 ? products.map((product) => (
              <ProductCard 
                key={product.id}
                id={product.id}
                slug={product.slug}
                name={product.name}
                brand={product.brand?.name || "Sem Marca"}
                price={Number(product.price)}
                promotionalPrice={product.promotionalPrice ? Number(product.promotionalPrice) : undefined}
                imageUrl={product.images?.[0]?.url}
                condition={product.condition}
                status={product.status}
              />
            )) : (
              <div className="col-span-full py-12 text-center text-muted-foreground">
                Nenhum produto encontrado.
              </div>
            )}
          </div>
          
          {/* Pagination (Mock) */}
          <div className="mt-12 flex justify-center">
            <nav className="flex items-center gap-2">
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary transition-colors disabled:opacity-50">
                &lt;
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-primary-foreground font-medium">
                1
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-border bg-card hover:border-primary transition-colors">
                2
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-border bg-card hover:border-primary transition-colors">
                3
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary transition-colors">
                &gt;
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
