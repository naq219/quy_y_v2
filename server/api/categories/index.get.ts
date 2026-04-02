import { getTursoClient } from '../../utils/turso'

export default defineEventHandler(async (event) => {
  const db = getTursoClient()

  const result = await db.execute(`
        SELECT id, name, slug
        FROM categories
        ORDER BY id ASC
    `)

  return {
    categories: result.rows
  }
})
