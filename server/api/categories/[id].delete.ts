import { getTursoClient } from '../../utils/turso'

export default defineEventHandler(async (event) => {
    const db = getTursoClient()
    const id = getRouterParam(event, 'id')

    if (!id) {
        throw createError({
            statusCode: 400,
            message: 'ID danh mục là bắt buộc'
        })
    }

    // Check if category has products
    const productsCount = await db.execute({
        sql: 'SELECT COUNT(*) as count FROM products WHERE category_id = ?',
        args: [id]
    })

    if (productsCount.rows.length > 0 && (productsCount.rows[0] as any).count > 0) {
        throw createError({
            statusCode: 400,
            message: 'Không thể xóa danh mục có sản phẩm'
        })
    }

    await db.execute({
        sql: 'DELETE FROM categories WHERE id = ?',
        args: [id]
    })

    return {
        success: true,
        message: 'Đã xóa danh mục thành công'
    }
})
