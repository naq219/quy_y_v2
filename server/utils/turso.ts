import { createClient } from '@libsql/client'

let db: ReturnType<typeof createClient> | null = null

export function useTurso() {
    if (db) return db

    const config = useRuntimeConfig()

    db = createClient({
        url: config.tursoUrl || process.env.TURSO_DATABASE_URL || '',
        authToken: config.tursoAuthToken || process.env.TURSO_AUTH_TOKEN || ''
    })

    return db
}

// Alternative: get fresh client each time (for serverless)
export function getTursoClient() {
    const config = useRuntimeConfig()

    return createClient({
        url: config.tursoUrl || process.env.TURSO_DATABASE_URL || '',
        authToken: config.tursoAuthToken || process.env.TURSO_AUTH_TOKEN || ''
    })
}
