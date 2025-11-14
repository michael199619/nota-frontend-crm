import { Table } from '@/components/Table';
import { usersApi } from '@/services/api';
import { GetAllUsers } from '@/types/api-types';
import { useEffect,useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ROLE: Record<string,string>={
    perfumer: 'Парфюмер',
}

export function UsersPage() {
    const [users,setUsers]=useState<(GetAllUsers)[]>([]);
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
            const response=await usersApi.getUsers({ search,page: 1,limit: 10 })
            setUsers(response.data.data)
        } catch (err: any) {
            setError(err.response?.data?.message||'Ошибка загрузки персонала')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Table
            title='Персонал'
            loading={loading}
            emptyMessage='Нет персонала'
            error={error}
            data={users.map((user) =>
            ({
                ...user,
                role: user.role.name
            }))}
            onChange={load}
            columns={[
                { key: 'name',col: 'Имя' },
                { key: 'role',col: 'Роль' },

            ]}
            onRowClick={getPage}
        />
    )
}

