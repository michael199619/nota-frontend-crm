import { Table } from '@/components/Table';
import { musicsApi } from '@/services/api';
import { GetMusics } from '@/types/api-types';
import { useEffect,useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function MusicsPage() {
    const [musics,setMusics]=useState<(GetMusics)[]>([]);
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
            const response=await musicsApi.getMusics({ search,page: 1,limit: 10 })
            setMusics(response.data.data)
        } catch (err: any) {
            setError(err.response?.data?.message||'Ошибка загрузки музыки')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Table
            title='Музыка'
            loading={loading}
            emptyMessage='Нет музыки'
            error={error}
            data={musics}
            onChange={load}
            columns={[
                { key: 'name',col: 'Название' },
            ]}
            onRowClick={getPage}
        />
    )
}

