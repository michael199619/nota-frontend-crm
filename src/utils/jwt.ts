
export interface JWTPayload {
    sub: string
    exp: number
    iat?: number
    [key: string]: any
}

export function decodeJWT(token: string): JWTPayload|null {
    try {
        const parts=token.split('.')
        if (parts.length!==3) {
            return null
        }

        const payload=parts[1]
        const decoded=atob(payload.replace(/-/g,'+').replace(/_/g,'/'))
        return JSON.parse(decoded) as JWTPayload
    } catch (error) {
        console.error('Error decoding JWT:',error)
        return null
    }
}

export function isTokenExpired(token: string|null): boolean {
    if (!token) {
        return true
    }

    const payload=decodeJWT(token)
    if (!payload||!payload.exp) {
        return true
    }

    const now=Math.floor(Date.now()/1000)
    return payload.exp<now+30
}

export function getTokenExpiration(token: string|null): number|null {
    if (!token) {
        return null
    }

    const payload=decodeJWT(token)
    return payload?.exp||null
}

