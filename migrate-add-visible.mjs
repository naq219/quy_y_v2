import { createClient } from '@libsql/client'

const db = createClient({
    url: 'libsql://hanghangctn-naq5219.aws-ap-northeast-1.turso.io',
    authToken: 'eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3Njg4MzY5MDMsImlkIjoiNzVkZmRmNzctYzY0Zi00MGZjLWFmYzQtYjllOTlhYzM3Y2MxIiwicmlkIjoiZjU4NWQwYmUtY2Y3NS00ZDhiLTljN2EtYzMxN2U3OWZmMTQ1In0.pIOsO3nuoEln9_d03XO8S8km6HQ3GfXIwXqnw9uMAHuMt5_A-reI9HoTGXpdPnEJRIMMTG1v6OgxoiVLFnFuCQ'
})

async function migrate() {
    console.log('🔄 Bắt đầu migration thêm cột is_visible...')
    try {
        await db.execute("ALTER TABLE products ADD COLUMN is_visible BOOLEAN DEFAULT 1")
        console.log('✅ Đã thêm cột is_visible thành công!')
    } catch (e) {
        if (e.message.includes('duplicate column')) {
            console.log('⚠️ Cột is_visible đã tồn tại.')
        } else {
            console.error('❌ Lỗi migration:', e)
        }
    }
}

migrate()
