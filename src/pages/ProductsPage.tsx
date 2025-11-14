import { GetCollections } from '@/types/api-types'
import { useEffect,useState } from 'react'

export function ProductsPage() {
    const [products,setProducts]=useState<GetCollections[]>([])
    const [loading,setLoading]=useState(true)
    const [error,setError]=useState('')

    useEffect(() => {
        load()
    },[])

    const load=async () => {
        try {
            setLoading(true)

        } catch (err: any) {
            setError(err.response?.data?.message||'Ошибка загрузки продуктов')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>

        </div>
    )
}

