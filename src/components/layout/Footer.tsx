import Link from 'next/link';
import { MonitorSmartphone, MessageCircle, Mail, MapPin } from 'lucide-react';
import prisma from '@/lib/prisma';

export async function Footer() {
  const categories = await prisma.category.findMany({
    where: { active: true },
    take: 5,
    orderBy: { displayOrder: 'asc' }
  });

  return (
    <footer className="bg-muted border-t border-border pt-12 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
            <MonitorSmartphone className="h-6 w-6" />
            <span>Best Option</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            A melhor opção de notebook está aqui. 
            Eletrônicos testados com transparência e qualidade.
          </p>
        </div>
        
        <div>
          <h3 className="font-semibold text-lg mb-4 text-foreground">Categorias</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {categories.map((cat) => (
              <li key={cat.id}>
                <Link href={`/categorias/${cat.slug}`} className="hover:text-primary transition-colors">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4 text-foreground">Institucional</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/sobre" className="hover:text-primary transition-colors">Sobre nós</Link></li>
            <li><Link href="/garantia" className="hover:text-primary transition-colors">Garantia e Devoluções</Link></li>
            <li><Link href="/politica-de-privacidade" className="hover:text-primary transition-colors">Política de Privacidade</Link></li>
            <li><Link href="/termos" className="hover:text-primary transition-colors">Termos de Uso</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4 text-foreground">Contato</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-primary" />
              <a href="https://wa.me/5561996765394" target="_blank" className="hover:text-primary transition-colors">(61) 99676-5394</a>
            </li>
            <li className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-primary"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <a href="https://www.instagram.com/bestoptionnotebook/" target="_blank" className="hover:text-primary transition-colors">@bestoptionnotebook</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Best+Option+Notebook,+Rua+7,+Norte+Aguas+Claras,+Brasilia,+DF" 
                target="_blank"
                rel="noopener noreferrer"
                className="leading-tight hover:text-primary transition-colors"
              >
                Rua 7, Nº Loja 41, Norte (Águas Claras)<br/>
                CEP: 71908-180 - Brasília/DF
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Best Option Notebook. Todos os direitos reservados.
      </div>
    </footer>
  );
}
