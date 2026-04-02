import { getTursoClient } from '../../utils/turso'

export default defineEventHandler(async (event) => {
    const db = getTursoClient()
    const id = getRouterParam(event, 'id')

    if (!id) {
        throw createError({
            statusCode: 400,
            message: 'ID sản phẩm là bắt buộc'
        })
    }

    await db.execute({
        sql: 'DELETE FROM products WHERE id = ?',
        args: [id]
    })

    return {
        success: true,
        message: 'Đã xóa sản phẩm thành công'
    }
})
