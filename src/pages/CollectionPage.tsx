import { collectionsApi } from '@/services/api'
import { GetCollectionByIdResponse } from '@/types/api-types'
import { useEffect,useState } from 'react'
import { useNavigate,useParams } from 'react-router-dom'

const statusLabels: Record<string,string>={
    DRAFT: 'Черновик',
    PENDING: 'Ожидает',
    PUBLISH: 'Опубликовано',
}

export function CollectionPage() {
    const [collection,setCollection]=useState<GetCollectionByIdResponse>();
    const { id }=useParams()
    const navigation=useNavigate();
    const [loading,setLoading]=useState(true)
    const [error,setError]=useState('');

    useEffect(() => {
        loadCollections()
    },[])

    const loadCollections=async () => {
        try {
            setLoading(true)
            const response=await collectionsApi.getCollectionById(id!)
            setCollection(response.data)
        } catch (err: any) {
            setError(err.response?.data?.message||'Ошибка загрузки коллекций')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-4xl font-light text-black">
                    {collection?.name} {collection?.description}
                </h1>

            </div>

            {error&&(
                <div className="bg-red-500/20 border border-red-500/50 text-red-400 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}


        </div>
    )
}

