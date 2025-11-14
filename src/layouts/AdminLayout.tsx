import { Sidebar } from '@/components/Sidebar'
import { TopBar } from '@/components/TopBar'
import { Outlet } from 'react-router-dom'

export function AdminLayout() {
    return (
        <div className="flex h-screen w-screen bg-white">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
                <TopBar />
                <main className="flex-1 overflow-y-auto bg-white p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

