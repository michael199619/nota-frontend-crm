import { Table } from '@/components/Table'
import { perfumesApi } from '@/services/api'
import { GetPerfume } from '@/types/api-types'
import { useEffect,useState } from 'react'
import { useNavigate } from 'react-router-dom'

const STATUS: Record<GetPerfume['status'],string>={
    "DRAFT": "Черновик",
    "PUBLISH": "Опубликовано"
}

export function PerfumesPage() {
    const [perfumes,setPerfumes]=useState<GetPerfume[]>([])
    const [loading,setLoading]=useState(true)
    const [error,setError]=useState('')
    const navigation=useNavigate();

    useEffect(() => {
        load()
    },[])

    const getPage=(id: string) => {
        navigation(id)
    }

    const load=async (search?: string) => {
        try {
            setLoading(true)
            const response=await perfumesApi.getPerfumes({ search,page: 1,limit: 10 })
            setPerfumes(response.data.data)
        } catch (err: any) {
            setError(err.response?.data?.message||'Ошибка загрузки парфюмов')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Table
            title='Парфюмы'
            loading={loading}
            emptyMessage='Нет парфюмов'
            error={error}
            data={perfumes.map((perfume) =>
            ({
                ...perfume,
                status: STATUS[perfume.status]
            }))}
            onChange={load}
            columns={[
                { key: 'name',col: 'Название' },
                { key: 'authorDescription',col: 'Описание' },
                { key: 'authorName',col: 'Автор' },
                { key: 'status',col: 'Статус' },
            ]}
            onRowClick={getPage}
        />
    )
}

