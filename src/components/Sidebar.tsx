import { authApi } from '@/services/api';
import { useEffect,useState } from 'react';
import { Link,useLocation,useNavigate } from 'react-router-dom';

const menuItems=[
    {
        title: 'Продукты',
        items: [
            { label: 'коллекции',path: '/admin/collections' },
            { label: 'продукты',path: '/admin/products' },
            { label: 'парфюмы',path: '/admin/perfumes' },
            { label: 'компоненты',path: '/admin/components' },
            { label: 'магазины',path: '/admin/providers' },
            { label: 'музыка',path: '/admin/musics' },
        ],
    },
    {
        title: 'Заказы',
        items: [
            { label: 'покупки',path: '/admin/purchases' },
            { label: 'клиенты',path: '/admin/clients' },
        ],
    },
    {
        title: 'Персонал',
        items: [
            { label: 'персонал',path: '/admin/users' },
            { label: 'зарплата',path: '/admin/salary' },
        ],
    },
    {
        title: 'Новости',
        items: [{ label: 'новости',path: '/admin/news' }],
    },
]

export function Sidebar() {
    const [getProfile,setProfile]=useState<{ name: string }|null>();
    const [error,setError]=useState<string>();

    const location=useLocation()
    const navigate=useNavigate();

    useEffect(
        () => { load() }
        ,[])

    const load=async () => {
        try {
            const response=await authApi.getProfile();
            setProfile(response.data)
        } catch (err: any) {
            setError(err.response?.data?.message||'Ошибка загрузки коллекций')
        }
    }

    const handleLogout=async () => {
        try {
            await authApi.logout()
            localStorage.removeItem('accessToken')
            localStorage.removeItem('refreshToken')
            setProfile(null)
            navigate('/')
        } catch (error) {
            console.error('Logout error:',error)
            localStorage.removeItem('accessToken')
            localStorage.removeItem('refreshToken')
            navigate('/')
        }
    }

    return (
        <aside className="w-64 bg-nota-gray flex flex-col h-full">
            {error??<div>{error}</div>}

            {/* Logo */}
            <div className="p-6 border-b border-nota-border">
                <img
                    src="/nota-logo.png"
                    alt="nota"
                    className="h-8 w-auto"
                />
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto p-4 space-y-6">
                {menuItems.map((section) => (
                    <div key={section.title}>
                        <h3 className="text-white/60 text-xs uppercase tracking-wider mb-3 px-2 font-medium">
                            {section.title}
                        </h3>
                        <ul className="space-y-0.5">
                            {section.items.map((item) => {
                                const isActive=location.pathname===item.path
                                return (
                                    <li key={item.path}>
                                        <Link
                                            to={item.path}
                                            className={`block px-3 py-2 text-white transition-colors font-light ${isActive
                                                ? 'bg-white/10 underline'
                                                :'hover:bg-white/5'
                                                }`}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                ))}
            </nav>

            {/* User Info */}
            <div className="p-4 border-t border-nota-border">
                <div className="text-white text-sm mb-2 font-light">{getProfile?.name}</div>
                <button
                    onClick={handleLogout}
                    className="text-white/60 hover:text-white text-sm transition-colors font-light"
                >
                    Выход
                </button>
            </div>
        </aside>
    )
}

