"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { User, LogOut, LayoutDashboard, ShoppingBag } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function UserNavigation() {
  const { data: session, status } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (status === "loading") {
    return <div className="h-8 w-8 animate-pulse bg-slate-200 rounded-full"></div>;
  }

  if (status === "unauthenticated" || !session) {
    return (
      <div className="flex items-center gap-2">
        <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors hidden sm:block">
          Entrar
        </Link>
        <Link href="/cadastro" className="text-sm font-medium bg-primary text-primary-foreground px-3 py-1.5 rounded-md hover:bg-primary/90 transition-colors hidden sm:block">
          Cadastrar
        </Link>
        <Link href="/login" className="sm:hidden p-2 text-foreground hover:text-primary transition-colors">
          <User className="h-6 w-6" />
        </Link>
      </div>
    );
  }

  return (
    <div className="relative" ref={menuRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-2 rounded-full hover:bg-slate-100 transition-colors"
      >
        <div className="h-8 w-8 bg-primary/10 text-primary flex items-center justify-center rounded-full font-bold">
          {session.user?.name?.charAt(0).toUpperCase() || 'U'}
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-slate-100">
          <div className="px-4 py-2 border-b border-slate-100">
            <p className="text-sm font-medium text-slate-900 truncate">{session.user?.name}</p>
            <p className="text-xs text-slate-500 truncate">{session.user?.email}</p>
          </div>
          
          {(session.user?.role === "ADMIN" || session.user?.role === "ATTENDANT") && (
            <Link 
              href="/admin" 
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
            >
              <LayoutDashboard className="h-4 w-4" />
              Painel Admin
            </Link>
          )}

          <Link 
            href="/minha-conta" 
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
          >
            <ShoppingBag className="h-4 w-4" />
            Meus Pedidos
          </Link>

          <button 
            onClick={() => {
              setIsOpen(false);
              signOut({ callbackUrl: '/' });
            }}
            className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left"
          >
            <LogOut className="h-4 w-4" />
            Sair
          </button>
        </div>
      )}
    </div>
  );
}
