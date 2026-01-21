'use client'

import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { ShoppingBag, Sparkles } from 'lucide-react';

/**
 * Catálogo Público de Perfumería Lorena
 */
export default function HomePage() {
  // 1. Traemos los productos incluyendo el campo imagen_url
  const { data: productos, isLoading } = useQuery({
    queryKey: ['productos-publicos'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('productos')
        .select('*, marcas(nombre), categorias(nombre)')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    }
  });

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#faf9f6]">
        <p className="font-serif italic text-stone-400 animate-pulse">Cargando fragancias...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900 font-sans">
      {/* Hero / Header */}
      <header className="py-20 px-8 text-center max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-2 text-amber-600 mb-4 uppercase tracking-[0.4em] text-[10px] font-black">
          <Sparkles size={14} /> Fragancias Exclusivas
        </div>
        <h1 className="text-7xl md:text-8xl font-serif font-bold text-stone-800 tracking-tighter mb-6">
          Lorena
        </h1>
        <p className="text-stone-500 font-serif italic text-xl">
          Encontrá tu aroma ideal en nuestra colección seleccionada.
        </p>
      </header>

      {/* Grilla de Productos */}
      <main className="max-w-7xl mx-auto px-8 pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
          {productos?.map((prod) => (
            <div key={prod.id} className="group cursor-pointer">
              {/* Contenedor de Imagen con Efecto Hover */}
              <div className="aspect-[4/5] bg-white rounded-[2.5rem] mb-6 overflow-hidden relative shadow-sm border border-stone-100 transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2">
                
                {prod.imagen_url ? (
                  <img 
                    src={prod.imagen_url} 
                    alt={prod.nombre} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-stone-50">
                    <ShoppingBag className="text-stone-200" size={48} strokeWidth={1} />
                  </div>
                )}

                {/* Badge de Marca */}
                <div className="absolute top-6 left-6">
                  <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm border border-stone-100">
                    {prod.marcas?.nombre || 'General'}
                  </span>
                </div>
              </div>

              {/* Información del Producto */}
              <div className="px-2">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-700/60 mb-1">
                  {prod.categorias?.nombre || 'Perfumería'}
                </p>
                <h3 className="text-2xl font-serif font-bold text-stone-800 mb-2 leading-tight">
                  {prod.nombre}
                </h3>
                <div className="flex justify-between items-center">
                  <p className="text-xl font-medium text-stone-900 tracking-tighter">
                    ${Number(prod.precio).toLocaleString('es-AR')}
                  </p>
                  <button className="text-[10px] font-black uppercase tracking-widest text-stone-400 group-hover:text-amber-700 transition-colors underline underline-offset-8">
                    Ver detalle
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mensaje si no hay productos */}
        {productos?.length === 0 && (
          <div className="text-center py-20 border-2 border-dashed border-stone-200 rounded-[3rem]">
            <p className="font-serif italic text-stone-400">Próximamente nuevas fragancias disponibles.</p>
          </div>
        )}
      </main>
    </div>
  );
}