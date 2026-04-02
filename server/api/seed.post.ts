import { products as sampleProducts, categories as sampleCategories } from '~/data/products'

export default defineEventHandler(async (event) => {
    const db = hubDatabase()

    // Check if products already exist
    const existingProducts = await db.prepare('SELECT COUNT(*) as count FROM products').first()
    if (existingProducts && (existingProducts as any).count > 0) {
        return {
            success: false,
            message: 'Database đã có sản phẩm. Để seed lại, vui lòng xóa dữ liệu trước.'
        }
    }

    // Get existing categories or insert new ones
    const categoryMap: Record<string, number> = {}

    // First, check what categories already exist
    const existingCategories = await db.prepare('SELECT id, slug FROM categories').all()
    const existingCatMap: Record<string, number> = {}
    for (const cat of (existingCategories.results || []) as any[]) {
        existingCatMap[cat.slug] = cat.id
    }

    // Insert categories that don't exist yet (skip 'all')
    for (const cat of sampleCategories.filter(c => c.id !== 'all')) {
        if (existingCatMap[cat.id]) {
            // Category already exists, use existing ID
            categoryMap[cat.id] = existingCatMap[cat.id]
        } else {
            // Insert new category
            const result = await db.prepare(`
        INSERT INTO categories (name, slug) VALUES (?, ?)
      `).bind(cat.name, cat.id).run()
            categoryMap[cat.id] = result.meta.last_row_id as number
        }
    }

    // Insert products
    let insertedCount = 0
    for (const product of sampleProducts) {
        const categoryId = categoryMap[product.category]
        if (!categoryId) {
            console.log(`Skipping product ${product.name}: category ${product.category} not found`)
            continue
        }

        await db.prepare(`
      INSERT INTO products (
        name, price, category_id, category_label,
        description, full_description, image, images, craft_note
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
            product.name,
            product.price,
            categoryId,
            product.categoryLabel,
            product.description,
            product.fullDescription,
            product.image,
            JSON.stringify(product.images),
            product.craftNote || ''
        ).run()
        insertedCount++
    }

    return {
        success: true,
        message: `Đã seed ${Object.keys(categoryMap).length} danh mục và ${insertedCount} sản phẩm thành công`
    }
})

