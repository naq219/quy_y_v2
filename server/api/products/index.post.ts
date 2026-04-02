import { getTursoClient } from '../../utils/turso'

export default defineEventHandler(async (event) => {
    const db = getTursoClient()
    const body = await readBody(event)

    // Validate required fields
    if (!body.name || !body.price || !body.category_id) {
        throw createError({
            statusCode: 400,
            message: 'Tên, giá và danh mục là bắt buộc'
        })
    }

    // Get category info
    const catResult = await db.execute({
        sql: 'SELECT name FROM categories WHERE id = ?',
        args: [body.category_id]
    })

    const categoryLabel = catResult.rows.length > 0 ? (catResult.rows[0] as any).name : ''

    const result = await db.execute({
        sql: `INSERT INTO products (
          name, price, category_id, category_label, 
          description, full_description, image, images, craft_note, is_visible
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
            body.name,
            body.price,
            body.category_id,
            categoryLabel,
            body.description || '',
            body.full_description || '',
            body.image || '',
            JSON.stringify(body.images || []),
            body.craft_note || '',
            body.is_visible !== undefined ? body.is_visible : true
        ]
    })

    return {
        success: true,
        id: Number(result.lastInsertRowid),
        message: 'Đã thêm sản phẩm thành công'
    }
})
