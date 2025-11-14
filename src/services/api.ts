
import { Api } from '@/types/api-types';
import { isTokenExpired } from '@/utils/jwt';
import { AxiosError,InternalAxiosRequestConfig } from 'axios';

const api=new Api({
    baseURL: 'http://localhost:2004/', //todo: перенести в энвы
    withCredentials: true,
});

let isRefreshing=false
let failedQueue: Array<{
    resolve: (value?: any) => void
    reject: (error?: any) => void
}>=[]

const processQueue=(error: AxiosError|null,token: string|null=null) => {
    failedQueue.forEach((prom) => {
        if (error) {
            prom.reject(error)
        } else {
            prom.resolve(token)
        }
    })
    failedQueue=[]
}

const refreshToken=async (): Promise<string|null> => {
    try {
        const response=await api.auth.authControllerRefreshTokenUser();

        if (response.data.accessToken) {
            localStorage.setItem('accessToken',response.data.accessToken)
            if (response.data.refreshToken) {
                localStorage.setItem('refreshToken',response.data.refreshToken)
            }
            return response.data.accessToken
        }
        return null
    } catch (error) {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        window.location.href='/login'
        return null
    }
}

api.instance.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
        if (config.url?.includes('/auth/refresh-token')) {
            return config
        }

        const accessToken=localStorage.getItem('accessToken')

        if (accessToken) {
            if (isTokenExpired(accessToken)) {
                if (!isRefreshing) {
                    isRefreshing=true
                    const newToken=await refreshToken()
                    isRefreshing=false

                    if (newToken) {
                        processQueue(null,newToken)
                        config.headers.Authorization=`Bearer ${newToken}`
                    } else {
                        const error=new Error('Failed to refresh token')
                        processQueue(error as AxiosError,null)
                        return Promise.reject(error)
                    }
                } else {
                    return new Promise<InternalAxiosRequestConfig>((resolve,reject) => {
                        failedQueue.push({
                            resolve: (token: any) => {
                                if (typeof token==='string') {
                                    config.headers.Authorization=`Bearer ${token}`
                                }
                                resolve(config)
                            },
                            reject
                        })
                    })
                }
            } else {
                config.headers.Authorization=`Bearer ${accessToken}`
            }
        }

        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

api.instance.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest=error.config as InternalAxiosRequestConfig&{ _retry?: boolean }

        if (error.response?.status===401&&!originalRequest._retry) {
            originalRequest._retry=true

            if (!isRefreshing) {
                isRefreshing=true
                const newToken=await refreshToken()
                isRefreshing=false

                if (newToken) {
                    processQueue(null,newToken)
                    if (originalRequest.headers) {
                        originalRequest.headers.Authorization=`Bearer ${newToken}`
                    }
                    return api.instance(originalRequest)
                } else {
                    processQueue(error,null)
                    return Promise.reject(error)
                }
            } else {
                return new Promise((resolve,reject) => {
                    failedQueue.push({
                        resolve: (token: string) => {
                            if (originalRequest.headers) {
                                originalRequest.headers.Authorization=`Bearer ${token}`
                            }
                            resolve(api.instance(originalRequest))
                        },
                        reject: (err) => reject(err),
                    })
                })
            }
        }

        return Promise.reject(error)
    }
)

// Auth API
export const authApi={
    login: api.auth.authControllerLoginUser,
    logout: api.auth.authControllerLogoutUser,
    refreshToken: api.auth.authControllerRefreshTokenUser,
    getProfile: api.auth.authControllerGetProfile,
}

// Collections API
export const collectionsApi={
    getCollections: api.collections.collectionControllerGetCollections,
    getCollectionById: api.collections.collectionControllerGetCollectionById,
}

// Perfumes API
export const perfumesApi={
    getPerfumes: api.perfumes.perfumeControllerGetPerfumes,
    getPerfumeById: api.perfumes.perfumeControllerGetPerfumeById,
}

// Products API
export const productsApi={
    // getProducts: api.products.productControllerGetProductById,
}

// Providers API
export const providersApi={
    getProviders: api.providers.providerControllerGetProviders,
}

// Components API
export const componentsApi={
    getComponents: api.components.componentControllerGetComponents,
}

// Users API
export const usersApi={
    getUsers: api.users.userControllerGetAll,

}

// Musics API
export const musicsApi={
    getMusics: api.music.musicControllerGetMusics,

}

export default api

