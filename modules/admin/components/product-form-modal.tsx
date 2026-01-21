'use client'

import { useState, useEffect } from 'react';
import { X, Save, UploadCloud } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductFormModal({ isOpen, onClose, product, meta, onSave }: any) {
  const [form, setForm] = useState<any>({});
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>('');

  // Sincronizamos el estado cuando el modal se abre o cambia el producto
  useEffect(() => {
    // Solo ejecutamos la lógica si el modal está abierto
    if (isOpen) {
      if (product) {
        setForm({
          id: product.id,
          nombre: product.nombre || '',
          precio: product.precio || '',
          stock: product.stock || '',
          descripcion: product.descripcion || '',
          marca_id: product.marca_id || '',
          categoria_id: product.categoria_id || '',
          genero_id: product.genero_id || '',
          submarca_id: product.submarca_id || ''
        });
        setPreview(product.imagen_url || '');
      } else {
        // Reset para nuevo producto
        setForm({
          nombre: '',
          precio: '',
          stock: '',
          descripcion: '',
          marca_id: '',
          categoria_id: '',
          genero_id: '',
          submarca_id: ''
        });
        setPreview('');
      }
      setImageFile(null);
    }
    // IMPORTANTE: Mantener las dependencias constantes
  }, [isOpen, product]); 

  if (!isOpen) return null;
  const isEditing = !!product?.id;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ product: form, imageFile });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-2xl rounded-[3rem] p-10 shadow-2xl overflow-y-auto max-h-[90vh] relative border border-stone-200"
      >
        
        <header className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-serif font-bold text-stone-800">
            {isEditing ? 'Editar Fragancia' : 'Nueva Fragancia'}
          </h2>
          <button onClick={onClose} className="text-stone-300 hover:text-stone-800 transition-colors">
            <X size={28} />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Selector de Imagen */}
          <div className="flex flex-col items-center justify-center border-2 border-dashed border-stone-200 rounded-[2rem] p-8 bg-stone-50 relative group hover:bg-stone-100/50 transition-colors">
            {preview ? (
              <img src={preview} alt="Vista previa" className="h-44 w-44 object-cover rounded-2xl shadow-lg" />
            ) : (
              <div className="flex flex-col items-center text-stone-400">
                <UploadCloud size={48} strokeWidth={1} />
                <span className="text-[10px] font-black mt-2 uppercase tracking-widest">Subir Imagen</span>
              </div>
            )}
            <input 
              type="file" 
              accept="image/*" 
              className="absolute inset-0 opacity-0 cursor-pointer" 
              onChange={handleFileChange} 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-stone-700">
            <div className="md:col-span-2">
              <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-2">Nombre Comercial</label>
              <input 
                required 
                className="w-full mt-2 px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:bg-white focus:ring-2 focus:ring-amber-500/10 transition-all font-medium" 
                value={form.nombre || ''} 
                onChange={(e) => setForm({...form, nombre: e.target.value})} 
              />
            </div>

            {/* Selectores */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-2">Marca</label>
              <select 
                className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none appearance-none cursor-pointer"
                value={form.marca_id || ''} 
                onChange={(e) => setForm({...form, marca_id: e.target.value})}
              >
                <option value="">Seleccionar...</option>
                {meta?.marcas?.map((m: any) => <option key={m.id} value={m.id}>{m.nombre}</option>)}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-2">Categoría</label>
              <select 
                className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none appearance-none cursor-pointer"
                value={form.categoria_id || ''} 
                onChange={(e) => setForm({...form, categoria_id: e.target.value})}
              >
                <option value="">Seleccionar...</option>
                {meta?.categorias?.map((c: any) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-2">Precio ($)</label>
              <input 
                type="number" 
                required 
                className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none font-bold" 
                value={form.precio || ''} 
                onChange={(e) => setForm({...form, precio: e.target.value})} 
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-2">Stock</label>
              <input 
                type="number" 
                required 
                className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none font-bold" 
                value={form.stock || ''} 
                onChange={(e) => setForm({...form, stock: e.target.value})} 
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-stone-900 text-white py-6 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-amber-800 transition-all shadow-xl active:scale-95"
          >
            <Save size={18} className="inline mr-2" /> 
            {isEditing ? 'Guardar Cambios' : 'Registrar Producto'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}