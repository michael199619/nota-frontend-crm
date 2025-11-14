import { Table } from '@/components/Table';
import { collectionsApi } from '@/services/api';
import { GetCollections } from '@/types/api-types';
import { useEffect,useState } from 'react';
import { useNavigate } from 'react-router-dom';

const STATUS: Record<GetCollections['status'],string>={
    DRAFT: 'Черновик',
    PENDING: 'Ожидает',
    PUBLISH: 'Опубликовано',
}

export function CollectionsPage() {
    const [collections,setCollections]=useState<(GetCollections)[]>([]);
    const navigation=useNavigate();
    const [loading,setLoading]=useState(true)
    const [error,setError]=useState('');

    useEffect(() => {
        load()
    },[])

    const getPage=(id: string) => {
        navigation(id)
    }

    const load=async (search?: string) => {
        try {
            setLoading(true)
            const response=await collectionsApi.getCollections({ search,page: 1,limit: 10 })
            setCollections(response.data.data)
        } catch (err: any) {
            setError(err.response?.data?.message||'Ошибка загрузки коллекций')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Table
            title='Коллекции'
            loading={loading}
            emptyMessage='Нет коллекций'
            error={error}
            data={collections.map((collection) =>
            ({
                ...collection,
                status: STATUS[collection.status]
            }))}
            onChange={load}
            columns={[
                { key: 'name',col: 'Название' },
                { key: 'description',col: 'Описание' },
                { key: 'status',col: 'статус' }
            ]}
            onRowClick={getPage}
        />
    )
}

