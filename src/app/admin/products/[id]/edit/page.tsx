import { updateProduct } from "@/app/admin/actions";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { notFound } from "next/navigation";
import Image from "next/image";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  
  const product = await prisma.product.findUnique({
    where: { id: resolvedParams.id },
    include: { images: true }
  });

  if (!product) {
    notFound();
  }

  const categories = await prisma.category.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
  });

  const mainImage = product.images.find(img => img.isMain) || product.images[0];
  const updateProductWithId = updateProduct.bind(null, product.id);

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Link href="/admin/products" className="text-slate-500 hover:text-slate-700 transition-colors">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-2xl font-bold text-slate-800">Editar Produto</h1>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
        <form action={updateProductWithId} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                Nome do Produto
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                defaultValue={product.name}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="categoryId" className="block text-sm font-medium text-slate-700">
                Categoria
              </label>
              <select
                id="categoryId"
                name="categoryId"
                required
                defaultValue={product.categoryId}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none bg-white"
              >
                <option value="">Selecione uma categoria...</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="price" className="block text-sm font-medium text-slate-700">
                Preço (R$)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                id="price"
                name="price"
                required
                defaultValue={Number(product.price)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="quantity" className="block text-sm font-medium text-slate-700">
                Quantidade em Estoque
              </label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                defaultValue={product.quantity}
                min="0"
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
              />
            </div>
            
            <div className="space-y-4 md:col-span-2">
              <label className="block text-sm font-medium text-slate-700">
                Imagem Principal
              </label>
              {mainImage && (
                <div className="relative w-32 h-32 rounded-lg border overflow-hidden">
                  <Image src={mainImage.url} alt={product.name} fill className="object-cover" />
                </div>
              )}
              <div className="space-y-2">
                <label htmlFor="imageFile" className="block text-xs font-medium text-slate-500">
                  Substituir Imagem (Upload)
                </label>
                <input
                  type="file"
                  id="imageFile"
                  name="imageFile"
                  accept="image/*"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none bg-white"
                />
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="shortDescription" className="block text-sm font-medium text-slate-700">
              Descrição Curta
            </label>
            <textarea
              id="shortDescription"
              name="shortDescription"
              rows={3}
              defaultValue={product.shortDescription || ""}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none resize-none"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="specifications" className="block text-sm font-medium text-slate-700">
              Especificações Técnicas
            </label>
            <textarea
              id="specifications"
              name="specifications"
              rows={5}
              defaultValue={product.specifications || ""}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="condition" className="block text-sm font-medium text-slate-700">
                Estado de Conservação
              </label>
              <select
                id="condition"
                name="condition"
                required
                defaultValue={product.condition}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none bg-white"
              >
                <option value="NEW">Novo</option>
                <option value="LIKE_NEW">Seminovo</option>
                <option value="GOOD">Ótimo estado</option>
                <option value="FAIR">Bom estado</option>
                <option value="POOR">Marcas de uso</option>
                <option value="NEEDS_REPAIR">Necessita reparo</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="conditionNotes" className="block text-sm font-medium text-slate-700">
                Ressalvas (Notas sobre o estado)
              </label>
              <textarea
                id="conditionNotes"
                name="conditionNotes"
                rows={2}
                defaultValue={product.conditionNotes || ""}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none resize-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-4 border-t border-slate-100">
            <Link 
              href="/admin/products"
              className="px-6 py-2.5 rounded-lg font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              Cancelar
            </Link>
            <button 
              type="submit"
              className="px-6 py-2.5 rounded-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors flex items-center gap-2"
            >
              <Save size={18} />
              Salvar Alterações
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
