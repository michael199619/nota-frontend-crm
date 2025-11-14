import { Table } from '@/components/Table'
import { providersApi } from '@/services/api'
import { GetProviders } from '@/types/api-types'
import { useEffect,useState } from 'react'

export function ProvidersPage() {
    const [providers,setProviders]=useState<GetProviders[]>([])
    const [loading,setLoading]=useState(true)
    const [error,setError]=useState('')

    useEffect(() => {
        load()
    },[])

    const load=async (search?: string) => {
        try {
            setLoading(true)
            const response=await providersApi.getProviders({ search,page: 1,limit: 10 })
            setProviders(response.data.data)
        } catch (err: any) {
            setError(err.response?.data?.message||'Ошибка загрузки магазинов')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Table
            title='Магазины'
            loading={loading}
            emptyMessage='Нет магазинов'
            error={error}
            data={providers}
            onChange={load}
            columns={[
                { key: 'name',col: 'Название' },
            ]}
        />
    )
}

