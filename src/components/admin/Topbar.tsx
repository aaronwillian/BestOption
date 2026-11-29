"use client";

import { useSession } from "next-auth/react";
import { User, Bell } from "lucide-react";

export function Topbar() {
  const { data: session } = useSession();

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10">
      <div>
        <h1 className="text-xl font-semibold text-slate-800">
          Olá, {session?.user?.name?.split(' ')[0] || "Administrador"}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700">
            <User size={18} />
          </div>
          <div className="hidden md:block text-sm">
            <p className="font-medium text-slate-700">{session?.user?.name || "Usuário"}</p>
            <p className="text-slate-500 text-xs">{session?.user?.email || "admin@admin.com"}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
