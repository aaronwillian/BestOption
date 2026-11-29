import { CheckoutForm } from "@/components/cart/CheckoutForm";
import Link from "next/link";

export const metadata = {
  title: 'Finalizar Solicitação | Best Option Notebook',
  description: 'Preencha seus dados para enviar a solicitação de compra.',
};

export default function CheckoutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-muted-foreground mb-8 flex items-center gap-2">
        <Link href="/" className="hover:text-primary">Início</Link>
        <span>/</span>
        <Link href="/carrinho" className="hover:text-primary">Carrinho</Link>
        <span>/</span>
        <span className="text-foreground">Finalizar Solicitação</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-3xl font-bold">Finalizar Solicitação</h1>
        <p className="text-muted-foreground mt-1">
          Preencha seus dados de contato e endereço para gerarmos o seu pedido.
        </p>
      </div>

      <CheckoutForm />
    </div>
  );
}
