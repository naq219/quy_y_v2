export default defineEventHandler(async (event) => {
    const db = hubDatabase()

    // Clear products table
    await db.prepare('DELETE FROM products').run()

    // Clear categories table
    await db.prepare('DELETE FROM categories').run()

    // Reset auto increment
    await db.prepare("DELETE FROM sqlite_sequence WHERE name='products' OR name='categories'").run()

    return {
        success: true,
        message: 'Đã xóa tất cả dữ liệu trong database'
    }
})
