'use client'

import React from 'react';
import { Edit3, Trash2, Package, ChevronRight, AlertCircle } from 'lucide-react';

interface ProductTableProps {
  productos: any[];
  onEdit: (product: any) => void;
  onDelete: (id: string) => void;
}

export default function ProductTable({ productos, onEdit, onDelete }: ProductTableProps) {
  // Estado de carga o vacío
  if (!productos || productos.length === 0) {
    return (
      <div className="bg-white rounded-[3rem] p-24 text-center border border-stone-100 shadow-sm">
        <div className="bg-stone-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Package className="text-stone-300" size={32} strokeWidth={1} />
        </div>
        <p className="font-serif italic text-stone-400 text-xl tracking-tight">
          El inventario está esperando nuevas fragancias.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[3rem] shadow-sm border border-stone-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50/80 border-b border-stone-100">
              <th className="px-10 py-8 text-[10px] uppercase tracking-[0.3em] text-stone-400 font-black">
                Detalle del Producto
              </th>
              <th className="px-10 py-8 text-[10px] uppercase tracking-[0.3em] text-stone-400 font-black text-center">
                Stock
              </th>
              <th className="px-10 py-8 text-[10px] uppercase tracking-[0.3em] text-stone-400 font-black text-center">
                Precio Público
              </th>
              <th className="px-10 py-8 text-[10px] uppercase tracking-[0.3em] text-stone-400 font-black text-right">
                Gestión
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-50 text-stone-700">
            {productos.map((prod, idx) => (
              <tr 
                key={prod.id} 
                className={`group transition-all duration-300 ${
                  idx % 2 === 0 ? 'bg-white' : 'bg-[#FAFAF9]'
                } hover:bg-amber-50/30`}
              >
                {/* Columna: Nombre y Etiquetas */}
                <td className="px-10 py-7">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <span className="text-[9px] font-black uppercase tracking-widest text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md">
                        {prod.marcas?.nombre || 'General'}
                      </span>
                      <ChevronRight size={10} className="text-stone-300" />
                      <span className="text-[9px] font-black uppercase tracking-widest text-stone-400 bg-stone-100 px-2.5 py-1 rounded-md">
                        {prod.categorias?.nombre || 'Fragancia'}
                      </span>
                    </div>
                    <p className="font-bold text-stone-800 text-xl tracking-tight leading-none group-hover:text-stone-900 transition-colors">
                      {prod.nombre}
                    </p>
                    {prod.submarcas?.nombre && (
                      <span className="text-[10px] text-stone-400 italic mt-1">
                        Línea: {prod.submarcas.nombre}
                      </span>
                    )}
                  </div>
                </td>
                
                {/* Columna: Stock con alerta */}
                <td className="px-10 py-7 text-center">
                  <div className="flex flex-col items-center gap-1">
                    <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black border transition-all ${
                      prod.stock <= 2 
                        ? 'bg-red-50 text-red-600 border-red-100 shadow-sm shadow-red-50 animate-pulse' 
                        : 'bg-stone-100 text-stone-500 border-stone-200'
                    }`}>
                      {prod.stock <= 2 && <AlertCircle size={10} className="mr-1.5" />}
                      {prod.stock} {prod.stock === 1 ? 'UNIDAD' : 'UNIDADES'}
                    </span>
                    {prod.stock === 0 && (
                      <span className="text-[9px] text-red-400 font-bold uppercase tracking-tighter">Sin stock</span>
                    )}
                  </div>
                </td>

                {/* Columna: Precio */}
                <td className="px-10 py-7 text-center">
                  <span className="font-serif text-2xl text-stone-800 tracking-tighter">
                    ${Number(prod.precio).toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                  </span>
                </td>

                {/* Columna: Acciones (Hover) */}
                <td className="px-10 py-7 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                    <button 
                      onClick={() => onEdit(prod)}
                      className="p-3 text-stone-400 hover:text-stone-900 hover:bg-white rounded-full transition-all shadow-sm hover:shadow-md border border-transparent hover:border-stone-100"
                      aria-label="Editar"
                    >
                      <Edit3 size={18} />
                    </button>
                    <button 
                      onClick={() => onDelete(prod.id)}
                      className="p-3 text-stone-400 hover:text-red-600 hover:bg-white rounded-full transition-all shadow-sm hover:shadow-md border border-transparent hover:border-red-50"
                      aria-label="Eliminar"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}