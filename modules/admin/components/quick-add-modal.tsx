'use client'
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { X, Save } from 'lucide-react';

export default function QuickAddModal({ table, title, onClose, onSuccess }: any) {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const save = async () => {
    setLoading(true);
    const { data, error } = await supabase.from(table).insert({ nombre: name }).select();
    if (!error) onSuccess(data[0]);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/20 backdrop-blur-sm">
      <div className="bg-white p-8 rounded-[2rem] shadow-2xl w-80 border border-stone-200">
        <h3 className="text-lg font-serif font-bold mb-4">Nueva {title}</h3>
        <input 
          autoFocus
          className="w-full px-4 py-3 bg-stone-50 border border-stone-100 rounded-xl mb-4 outline-none focus:ring-2 focus:ring-amber-500/20"
          placeholder="Nombre..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <div className="flex gap-2">
          <button onClick={onClose} className="flex-1 py-2 text-stone-400 font-bold text-xs uppercase">Cancelar</button>
          <button onClick={save} disabled={loading} className="flex-1 py-2 bg-stone-900 text-white rounded-xl font-bold text-xs uppercase">Guardar</button>
        </div>
      </div>
    </div>
  );
}