import { getTursoClient } from '../../utils/turso'

export default defineEventHandler(async (event) => {
    const db = getTursoClient()
    const body = await readBody(event)

    if (!body.name || !body.slug) {
        throw createError({
            statusCode: 400,
            message: 'Tên và slug danh mục là bắt buộc'
        })
    }

    // Check if slug already exists
    const existing = await db.execute({
        sql: 'SELECT id FROM categories WHERE slug = ?',
        args: [body.slug]
    })

    if (existing.rows.length > 0) {
        throw createError({
            statusCode: 400,
            message: 'Slug danh mục đã tồn tại'
        })
    }

    const result = await db.execute({
        sql: 'INSERT INTO categories (name, slug) VALUES (?, ?)',
        args: [body.name, body.slug]
    })

    return {
        success: true,
        id: Number(result.lastInsertRowid),
        message: 'Đã thêm danh mục thành công'
    }
})
