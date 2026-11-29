"use client";

import Link from 'next/link';
import { ShoppingCart, Search, Menu, MonitorSmartphone } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useEffect, useState } from 'react';
import { UserNavigation } from './UserNavigation';

export function Header() {
  const [mounted, setMounted] = useState(false);
  const items = useCart((state) => state.items);
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-primary">
          <MonitorSmartphone className="h-6 w-6" />
          <span className="hidden sm:inline">Best Option Notebook</span>
          <span className="sm:hidden">Best Option</span>
        </Link>

        {/* Search - Hidden on mobile, shown on md */}
        <div className="hidden md:flex flex-1 max-w-md relative">
          <input 
            type="text" 
            placeholder="Buscar eletrônicos..." 
            className="w-full pl-10 pr-4 py-2 bg-muted border border-transparent focus:border-primary focus:bg-background rounded-full outline-none transition-colors"
          />
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link href="/carrinho" className="relative p-2 text-foreground hover:text-primary transition-colors">
            <ShoppingCart className="h-6 w-6" />
            {mounted && totalItems > 0 && (
              <span className="absolute top-0 right-0 h-5 w-5 rounded-full bg-primary text-[10px] font-bold flex items-center justify-center text-primary-foreground border-2 border-background">
                {totalItems}
              </span>
            )}
          </Link>
          
          <UserNavigation />
          
          <button className="md:hidden p-2 text-foreground">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
      
      {/* Mobile Search - Shown only on small screens below header */}
      <div className="md:hidden p-4 border-t border-border bg-background">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Buscar eletrônicos..." 
            className="w-full pl-10 pr-4 py-2 bg-muted border border-transparent focus:border-primary focus:bg-background rounded-full outline-none transition-colors"
          />
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
        </div>
      </div>
    </header>
  );
}
