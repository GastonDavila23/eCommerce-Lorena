import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';

export function useAdminProducts() {
    const queryClient = useQueryClient();

    // 1. Productos con relaciones
    const productsQuery = useQuery({
        queryKey: ['productos-admin'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('productos')
                .select('*, marcas(nombre), categorias(nombre), submarcas(nombre), generos(nombre)')
                .order('created_at', { ascending: false });
            if (error) throw error;
            return data;
        }
    });

    // 2. Metadatos para los selectores (Lo que te daba error de 'meta')
    const metaQuery = useQuery({
        queryKey: ['meta-data'],
        queryFn: async () => {
            const [cat, mar, gen, sub] = await Promise.all([
                supabase.from('categorias').select('*').order('nombre'),
                supabase.from('marcas').select('*').order('nombre'),
                supabase.from('generos').select('*').order('nombre'),
                supabase.from('submarcas').select('*').order('nombre'),
            ]);
            return {
                categorias: cat.data || [],
                marcas: mar.data || [],
                generos: gen.data || [],
                submarcas: sub.data || []
            };
        }
    });

    // 3. Guardar con Imagen (Storage)
    const saveProduct = useMutation({
        mutationFn: async ({ product, imageFile }: { product: any, imageFile?: File }) => {
            let imageUrl = product.imagen_url;

            if (imageFile) {
                // Usamos un nombre de archivo limpio (timestamp + nombre original sanitizado)
                const fileExt = imageFile.name.split('.').pop();
                const fileName = `${Date.now()}.${fileExt}`;

                const { data: uploadData, error: uploadError } = await supabase.storage
                    .from('productos')
                    .upload(fileName, imageFile, {
                        cacheControl: '3600',
                        upsert: true // Si el archivo ya existe, lo pisa
                    });

                if (uploadError) throw uploadError;

                const { data: urlData } = supabase.storage
                    .from('productos')
                    .getPublicUrl(fileName);

                imageUrl = urlData.publicUrl;
            }

            const cleanPayload = {
                id: product.id,
                nombre: product.nombre,
                precio: parseFloat(product.precio),
                stock: parseInt(product.stock),
                descripcion: product.descripcion || '',
                imagen_url: imageUrl,
                marca_id: product.marca_id,
                categoria_id: product.categoria_id,
                genero_id: product.genero_id,
                submarca_id: product.submarca_id
            };

            if (!cleanPayload.id) delete cleanPayload.id;

            const { data, error } = await supabase.from('productos').upsert(cleanPayload).select();
            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['productos-admin'] });
            queryClient.invalidateQueries({ queryKey: ['productos'] });
        }
    });

    // 4. Eliminar (Lo que te daba error de 'deleteProduct')
    const deleteProduct = useMutation({
        mutationFn: async (id: string) => {
            const { error } = await supabase.from('productos').delete().eq('id', id);
            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['productos-admin'] });
        }
    });

    return {
        productos: productsQuery.data || [],
        meta: metaQuery.data,
        isLoading: productsQuery.isLoading || metaQuery.isLoading,
        saveProduct,
        deleteProduct
    };
}