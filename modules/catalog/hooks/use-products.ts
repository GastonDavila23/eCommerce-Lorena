import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'

export function useProducts() {
  return useQuery({
    queryKey: ['productos'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('productos')
        .select('*, marcas(nombre), submarcas(nombre)')
      
      if (error) throw new Error(error.message)
      return data
    }
  })
}