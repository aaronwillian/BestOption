import Link from 'next/link';
import { ArrowRight, ShieldCheck, Truck, HeadphonesIcon, MonitorSmartphone, Laptop, Gamepad2, Headphones, Tags } from 'lucide-react';
import Image from 'next/image';
import { ProductCard } from '@/components/products/ProductCard';
import prisma from '@/lib/prisma';

export default async function Home() {
  const [categories, recentProducts] = await Promise.all([
    prisma.category.findMany({
      where: { active: true },
      take: 4,
      orderBy: { displayOrder: 'asc' },
    }),
    prisma.product.findMany({
      where: { status: 'AVAILABLE', published: true }, // assuming we only want to show published/available. actually let's just use status!
      take: 4,
      orderBy: { createdAt: 'desc' },
      include: { brand: true, images: true }
    })
  ]);

  const iconMap: Record<string, any> = {
    'notebooks': Laptop,
    'iphones': MonitorSmartphone,
    'smartphones': MonitorSmartphone,
    'videogames': Gamepad2,
    'acessorios': Headphones,
  };

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Banner */}
      <section className="relative bg-muted overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 pattern-dots" />
        <div className="container mx-auto px-4 py-24 relative z-10">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground">
              Eletrônicos usados, <span className="text-primary">testados</span> e com informações <span className="text-primary">transparentes.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Compre tecnologia de qualidade com segurança e garantia. Economize sem abrir mão do desempenho.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/produtos" className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary-hover transition-colors">
                Ver produtos
              </Link>
              <Link href="https://wa.me/5561996765394" target="_blank" className="inline-flex items-center justify-center px-6 py-3 bg-card border-2 border-primary/20 text-foreground font-semibold rounded-lg hover:border-primary transition-colors">
                Falar pelo WhatsApp
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Categorias em destaque</h2>
          <Link href="/categorias" className="text-primary flex items-center gap-1 hover:underline">
            Ver todas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.length === 0 ? (
            <div className="col-span-4 text-center text-slate-500 py-8">
              Nenhuma categoria encontrada. (Cadastre no painel admin!)
            </div>
          ) : categories.map((cat) => {
            const Icon = iconMap[cat.slug.toLowerCase()] || Tags;
            return (
              <Link key={cat.id} href={`/categorias/${cat.slug}`} className="group flex flex-col items-center justify-center p-6 bg-card border border-border rounded-xl hover:border-primary transition-all hover:shadow-md">
                <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="font-medium text-foreground">{cat.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Como Comprar */}
      <section className="bg-card border-y border-border py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-12">Como comprar na Best Option Notebook</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="h-16 w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold">1. Escolha com segurança</h3>
              <p className="text-muted-foreground">Todos os nossos aparelhos são rigorosamente testados e anunciados com fotos reais e descrição transparente do estado.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="h-16 w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                <Truck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold">2. Faça o pedido online</h3>
              <p className="text-muted-foreground">Adicione ao carrinho, preencha seus dados de entrega e gere o pedido de forma rápida e sem compromisso de pagamento imediato.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="h-16 w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                <HeadphonesIcon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold">3. Finalize pelo WhatsApp</h3>
              <p className="text-muted-foreground">Nosso atendimento confirmará a disponibilidade, tirará suas dúvidas finais e combinará o pagamento e envio com total suporte.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Recent Products */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Adicionados Recentemente</h2>
          <Link href="/produtos" className="text-primary flex items-center gap-1 hover:underline">
            Ver catálogo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {recentProducts.length === 0 ? (
            <div className="col-span-4 text-center text-slate-500 py-8">
              Nenhum produto encontrado. (Cadastre no painel admin!)
            </div>
          ) : recentProducts.map(product => (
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
          ))}
        </div>
      </section>
    </div>
  );
}
