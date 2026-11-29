import { CartClient } from "@/components/cart/CartClient";
import Link from "next/link";

export const metadata = {
  title: 'Meu Carrinho | Best Option Notebook',
  description: 'Gerencie os itens do seu carrinho e avance para a solicitação de compra.',
};

export default function CartPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-muted-foreground mb-8 flex items-center gap-2">
        <Link href="/" className="hover:text-primary">Início</Link>
        <span>/</span>
        <span className="text-foreground">Carrinho</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-3xl font-bold">Meu Carrinho</h1>
        <p className="text-muted-foreground mt-1">
          Revise seus produtos antes de prosseguir com a solicitação.
        </p>
      </div>

      <CartClient />
    </div>
  );
}
