import { authApi } from '@/services/api'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export function LoginPage() {
    const [login,setLogin]=useState('')
    const [password,setPassword]=useState('')
    const [error,setError]=useState('')
    const [loading,setLoading]=useState(false)
    const navigate=useNavigate()

    const handleSubmit=async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const response=await authApi.login({ login,password })
            localStorage.setItem('accessToken',response.data.accessToken)
            localStorage.setItem('refreshToken',response.data.refreshToken)
            navigate('/admin/collections')
        } catch (err: any) {
            setError(err.response?.data?.message||'Ошибка входа')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen w-screen relative overflow-hidden">
            {/* Background Image - черно-белая фотография */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('/login-bg.png')`,

                }}
            />
            {/* Темный оверлей */}
            <div className="absolute inset-0 bg-black/30" style={{ width: 35+'%' }} />

            {/* Контейнер для формы и логотипа */}
            <div className="absolute inset-0 flex items-center z-20 px-20">
                {/* Login Form - слева */}
                <div className="flex-shrink-0">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <h2 className="text-5xl font-light text-white mb-12 tracking-tight">Вход</h2>

                        <div className="space-y-8">
                            <div>
                                <input
                                    type="text"
                                    value={login}
                                    onChange={(e) => setLogin(e.target.value)}
                                    placeholder="Логин"
                                    className="bg-transparent border-0 border-b border-white/30 text-white text-xl focus:outline-none focus:border-white transition-colors w-64 pb-2 placeholder:text-white/50 font-light"
                                    required
                                />
                            </div>

                            <div>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Пароль"
                                    className="bg-transparent border-0 border-b border-white/30 text-white text-xl focus:outline-none focus:border-white transition-colors w-64 pb-2 placeholder:text-white/50 font-light"
                                    required
                                />
                            </div>
                        </div>

                        {error&&(
                            <div className="text-red-400 text-sm mt-4">{error}</div>
                        )}

                        <button
                            style={{ float: 'right' }}
                            type="submit"
                            disabled={loading}
                            className="mt-8 text-white hover:text-white/80 transition-colors disabled:opacity-50 focus:outline-none"
                        >
                            <img
                                src="/arrow.svg"
                                alt="Submit"
                                className="w-[75px] h-[8px]"
                            />
                        </button>
                    </form>
                </div>

                {/* Logo and Tagline - справа от формы, перекрывает фон */}
                <div className="flex-1 flex justify-end items-center pr-20">
                    <div className="text-white">
                        <img
                            src="/nota-logo.png"
                            alt="nota"
                            className="mb-4 w-auto h-auto"
                            style={{ maxWidth: '400px' }}
                        />
                        <p className="text-xl font-light text-white/90">Парфюмерия, которая звучит</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

