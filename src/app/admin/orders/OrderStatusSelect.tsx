"use client";

import { useState } from "react";
import { updateOrderStatus } from "../actions";
import { Loader2 } from "lucide-react";

const statusTranslations: Record<string, string> = {
  IN_PROGRESS: "Em Andamento",
  COMPLETED: "Concluído",
  CANCELLED: "Cancelado",
};

const statusColors: Record<string, string> = {
  IN_PROGRESS: "bg-yellow-100 text-yellow-800 border-yellow-200",
  COMPLETED: "bg-green-100 text-green-800 border-green-200",
  CANCELLED: "bg-red-100 text-red-800 border-red-200",
};

interface OrderStatusSelectProps {
  orderId: string;
  currentStatus: string;
}

export default function OrderStatusSelect({ orderId, currentStatus }: OrderStatusSelectProps) {
  const [isPending, setIsPending] = useState(false);
  
  // Available statuses for the dropdown
  const availableStatuses = [
    "IN_PROGRESS",
    "COMPLETED",
    "CANCELLED"
  ];

  async function handleStatusChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newStatus = e.target.value;
    setIsPending(true);
    
    try {
      await updateOrderStatus(orderId, newStatus);
    } catch (error) {
      console.error("Failed to update status", error);
      alert("Ocorreu um erro ao tentar atualizar o status do pedido.");
    } finally {
      setIsPending(false);
    }
  }

  const currentColorClass = statusColors[currentStatus] || "bg-slate-100 text-slate-800 border-slate-200";

  return (
    <div className="relative inline-flex items-center">
      <select
        value={currentStatus}
        onChange={handleStatusChange}
        disabled={isPending}
        className={`appearance-none px-3 py-1.5 pr-8 rounded-full text-xs font-semibold border focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 transition-colors cursor-pointer disabled:opacity-70 ${currentColorClass}`}
      >
        {availableStatuses.map(status => (
          <option key={status} value={status} className="bg-white text-slate-800 font-medium">
            {statusTranslations[status]}
          </option>
        ))}
      </select>
      
      {/* Custom arrow or loader icon */}
      <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center">
        {isPending ? (
          <Loader2 className="h-3 w-3 animate-spin text-current opacity-70" />
        ) : (
          <svg className="h-3 w-3 text-current opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        )}
      </div>
    </div>
  );
}
