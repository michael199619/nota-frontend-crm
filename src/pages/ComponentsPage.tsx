import { Table } from '@/components/Table'
import { componentsApi } from '@/services/api'
import { GetComponents } from '@/types/api-types'
import { useEffect,useState } from 'react'
import { useNavigate } from 'react-router-dom'

const TYPE: Record<GetComponents['type'],string>={
    "NOTE_ALCOHOL": 'Спиртовая нота',
    "NOTE_ETHEREAL": 'Маслянная нота',
    "ALCOHOL": 'Спирт',
    "ETHEREAL": 'Масло'
}

export function ComponentsPage() {
    const [components,setComponents]=useState<GetComponents[]>([])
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
            const response=await componentsApi.getComponents({ search,page: 1,limit: 10 })
            setComponents(response.data.data)
        } catch (err: any) {
            setError(err.response?.data?.message||'Ошибка загрузки компонентов')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Table
            title='Компоненты'
            loading={loading}
            emptyMessage='Нет компонентов'
            error={error}
            data={components.map((component) =>
            ({
                ...component,
                type: TYPE[component.type]
            }))}
            onChange={load}
            columns={[
                { key: 'name',col: 'Название' },
                { key: 'type',col: 'Нота' },
            ]}
            onRowClick={getPage}
        />
    )
}

