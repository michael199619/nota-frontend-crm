import { BrowserRouter,Navigate,Route,Routes } from 'react-router-dom'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AdminLayout } from './layouts/AdminLayout'
import { CollectionPage } from './pages/CollectionPage'
import { CollectionsPage } from './pages/CollectionsPage'
import { ComponentsPage } from './pages/ComponentsPage'
import { LoginPage } from './pages/LoginPage'
import { MusicsPage } from './pages/MusicsPage'
import { PerfumesPage } from './pages/PerfumesPage'
import { ProductsPage } from './pages/ProductsPage'
import { ProvidersPage } from './pages/ProvidersPage'
import { UsersPage } from './pages/UsersPage'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LoginPage />} />
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute>
                            <AdminLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route path="collections" element={<CollectionsPage />} />
                    <Route path="products" element={<ProductsPage />} />
                    <Route path="providers" element={<ProvidersPage />} />
                    <Route path="components" element={<ComponentsPage />} />
                    <Route path="collections/:id" element={<CollectionPage />} />
                    <Route path="perfumes" element={<PerfumesPage />} />
                    <Route path="users" element={<UsersPage />} />
                    <Route path="musics" element={<MusicsPage />} />

                    <Route index element={<Navigate to="collections" replace />} />
                </Route>
                <Route path="/" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App

