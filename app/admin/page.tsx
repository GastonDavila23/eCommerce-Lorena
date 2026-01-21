'use client'

import React, { useState } from 'react';
import { useAdminProducts } from '@/modules/admin/hooks/use-admin-products';
import ProductTable from '@/modules/admin/components/product-table';
import ProductFormModal from '@/modules/admin/components/product-form-modal';
import { Plus, Sparkles } from 'lucide-react';

/**
 * Página principal de Administración para Lorena.
 * Gestiona el inventario de perfumes y cosméticos.
 */
export default function AdminPage() {
  // Obtenemos la lógica modularizada del hook personalizado
  const { productos, meta, isLoading, saveProduct, deleteProduct } = useAdminProducts();
  
  // Estado para controlar la apertura del modal y qué producto se está editando
  const [modal, setModal] = useState<{ open: boolean; data: any | null }>({ 
    open: false, 
    data: null 
  });

  /**
   * Abre el modal de formulario.
   * @param prod Si se pasa un producto, entra en modo edición. Si es null, modo creación.
   */
  const handleOpenModal = (prod: any = null) => {
    setModal({ open: true, data: prod });
  };

  const handleCloseModal = () => {
    setModal({ open: false, data: null });
  };

  /**
   * Maneja el guardado del producto (incluyendo la lógica de imagen definida en el hook).
   */
  const handleSave = (payload: { product: any; imageFile?: File }) => {
    saveProduct.mutate(payload, {
      onSuccess: () => {
        handleCloseModal();
      },
      onError: (error: any) => {
        alert("Hubo un problema al guardar: " + (error.message || "Error desconocido"));
      }
    });
  };

  /**
   * Maneja la eliminación definitiva de un producto.
   */
  const handleDelete = (id: string) => {
    if (confirm('¿Estás seguro de que deseas eliminar esta fragancia del sistema?')) {
      deleteProduct.mutate(id);
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#faf9f6]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-stone-200 border-t-amber-600 rounded-full animate-spin" />
          <p className="font-serif italic text-stone-400 text-lg">Preparando boutique...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] p-6 md:p-16 lg:p-24 font-sans text-stone-900">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Superior Estilo Boutique */}
        <header className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-8">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-amber-600 mb-3 uppercase tracking-[0.4em] text-[10px] font-black">
              <Sparkles size={14} /> Gestión de Inventario
            </div>
            <h1 className="text-6xl md:text-7xl font-serif font-bold text-stone-800 tracking-tighter">
              Lorena
            </h1>
          </div>
          
          <button 
            onClick={() => handleOpenModal()}
            className="group bg-stone-900 text-white px-10 py-5 rounded-full flex items-center gap-3 shadow-2xl hover:bg-amber-800 transition-all duration-300 font-bold text-xs uppercase tracking-[0.2em] active:scale-95 shadow-stone-200"
          >
            <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" /> 
            Nueva Fragancia
          </button>
        </header>

        {/* Tabla de Productos Modularizada */}
        <ProductTable 
          productos={productos} 
          onEdit={handleOpenModal} 
          onDelete={handleDelete} 
        />
        
        {/* Footer Informativo */}
        <footer className="mt-12 text-center">
          <p className="text-stone-400 text-[10px] uppercase tracking-widest font-medium">
            Sistema de Gestión Interna • San Martín, Mendoza
          </p>
        </footer>
      </div>

      {/* Modal de Formulario (Alta y Edición) */}
      <ProductFormModal 
        isOpen={modal.open} 
        onClose={handleCloseModal} 
        product={modal.data} 
        meta={meta}
        onSave={handleSave}
      />
    </div>
  );
}