import prisma from "@/lib/prisma";
import { DollarSign, ShoppingBag, Package, Users } from "lucide-react";
import Link from "next/link";

export default async function AdminDashboard() {
  const [totalOrders, totalProducts, latestOrders] = await Promise.all([
    prisma.order.count(),
    prisma.product.count(),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
    }),
  ]);

  // Aggregate total revenue (sum of all completed/paid orders)
  const revenueAggregation = await prisma.order.aggregate({
    _sum: {
      total: true,
    },
    where: {
      status: "COMPLETED",
    },
  });

  const totalRevenue = Number(revenueAggregation._sum.total || 0);

  const metrics = [
    { title: "Receita Total", value: `R$ ${totalRevenue.toFixed(2)}`, icon: DollarSign, color: "bg-emerald-500" },
    { title: "Total de Pedidos", value: totalOrders.toString(), icon: ShoppingBag, color: "bg-blue-500" },
    { title: "Produtos Cadastrados", value: totalProducts.toString(), icon: Package, color: "bg-indigo-500" },
    { title: "Visitas", value: "---", icon: Users, color: "bg-orange-500" }, // Mocked metric
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.title} className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-lg ${metric.color} flex items-center justify-center text-white`}>
                <Icon size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">{metric.title}</p>
                <p className="text-2xl font-bold text-slate-800">{metric.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 mt-8">
        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-slate-800">Últimos Pedidos</h2>
          <Link href="/admin/orders" className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
            Ver todos
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
                <th className="px-6 py-3 font-medium">Pedido</th>
                <th className="px-6 py-3 font-medium">Cliente</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {latestOrders.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                    Nenhum pedido encontrado.
                  </td>
                </tr>
              ) : (
                latestOrders.map((order) => (
                  <tr key={order.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-800">#{order.orderNumber}</td>
                    <td className="px-6 py-4 text-slate-600">{order.customerName}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-medium text-slate-800">
                      R$ {Number(order.total).toFixed(2)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
