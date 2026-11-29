import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { Package, User } from "lucide-react";

export default async function MinhaContaPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/login?callbackUrl=/minha-conta");
  }

  const orders = await prisma.order.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
    include: {
      items: true,
    },
  });

  const getStatusText = (status: string) => {
    switch (status) {
      case "IN_PROGRESS": return "Em Andamento";
      case "COMPLETED": return "Concluído";
      case "CANCELLED": return "Cancelado";
      default: return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "IN_PROGRESS": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "COMPLETED": return "bg-green-100 text-green-800 border-green-200";
      case "CANCELLED": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-slate-100 text-slate-800 border-slate-200";
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 space-y-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
            <div className="h-16 w-16 bg-primary/10 text-primary flex items-center justify-center rounded-full font-bold text-2xl mb-4">
              {session.user.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <h2 className="font-bold text-lg text-slate-900">{session.user.name}</h2>
            <p className="text-sm text-slate-500">{session.user.email}</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="flex flex-col">
              <Link href="/minha-conta" className="flex items-center gap-3 px-6 py-4 bg-primary/5 text-primary border-l-4 border-primary font-medium">
                <Package className="h-5 w-5" />
                Meus Pedidos
              </Link>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h1 className="text-2xl font-bold text-slate-900">Meus Pedidos</h1>
              <p className="text-slate-500 mt-1">Acompanhe o status das suas compras.</p>
            </div>

            <div className="p-6">
              {orders.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-slate-900 mb-2">Você ainda não fez nenhum pedido</h3>
                  <p className="text-slate-500 mb-6">Que tal explorar nossos produtos?</p>
                  <Link href="/produtos" className="inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 transition-colors">
                    Ver Produtos
                  </Link>
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-slate-200 rounded-xl overflow-hidden">
                      <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <p className="text-sm text-slate-500">Pedido <span className="font-medium text-slate-900">{order.orderNumber}</span></p>
                          <p className="text-xs text-slate-500 mt-1">
                            {new Date(order.createdAt).toLocaleDateString('pt-BR', {
                              day: '2-digit',
                              month: 'long',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(order.status)}`}>
                            {getStatusText(order.status)}
                          </span>
                          <span className="font-bold text-slate-900">
                            R$ {Number(order.total).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </span>
                        </div>
                      </div>
                      <div className="px-6 py-4">
                        <h4 className="text-sm font-medium text-slate-900 mb-3">Itens do pedido:</h4>
                        <ul className="space-y-3">
                          {order.items.map((item) => (
                            <li key={item.id} className="flex justify-between items-center text-sm">
                              <span className="text-slate-600">
                                {item.quantity}x {item.productNameSnapshot}
                              </span>
                              <span className="font-medium text-slate-900">
                                R$ {Number(item.subtotal).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
