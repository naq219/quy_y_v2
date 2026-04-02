import { getTursoClient } from '../../utils/turso'

export default defineEventHandler(async (event) => {
    const db = getTursoClient()
    const id = getRouterParam(event, 'id')
    const body = await readBody(event)

    if (!id) {
        throw createError({
            statusCode: 400,
            message: 'ID sản phẩm là bắt buộc'
        })
    }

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

    await db.execute({
        sql: `UPDATE products SET
          name = ?,
          price = ?,
          category_id = ?,
          category_label = ?,
          description = ?,
          full_description = ?,
          image = ?,
          images = ?,
          craft_note = ?,
          is_visible = ?
        WHERE id = ?`,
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
            body.is_visible !== undefined ? body.is_visible : true,
            id
        ]
    })

    return {
        success: true,
        message: 'Đã cập nhật sản phẩm thành công'
    }
})
