import { getTursoClient } from '../../utils/turso'

export default defineEventHandler(async (event) => {
  const db = getTursoClient()

  const query = getQuery(event)
  const showHidden = query.showHidden === 'true'

  let sql = `
    SELECT 
      p.id, p.name, p.price, p.category_id, p.category_label,
      p.description, p.full_description, p.image, p.images, p.craft_note,
      p.is_visible,
      p.created_at
    FROM products p
  `

  // If not admin/showHidden, only show visible products
  if (!showHidden) {
    sql += ` WHERE p.is_visible = 1 OR p.is_visible IS NULL`
  }

  sql += ` ORDER BY p.id DESC`

  const result = await db.execute(sql)

  // Parse images from JSON string
  const parsedProducts = result.rows.map((p: any) => ({
    ...p,
    images: p.images ? (typeof p.images === 'string' ? JSON.parse(p.images) : p.images) : [],
    category: p.category_label
  }))

  return {
    products: parsedProducts
  }
})
