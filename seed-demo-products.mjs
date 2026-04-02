import { createClient } from '@libsql/client'

const db = createClient({
    url: 'libsql://hanghangctn-naq5219.aws-ap-northeast-1.turso.io',
    authToken: 'eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3Njg4MzY5MDMsImlkIjoiNzVkZmRmNzctYzY0Zi00MGZjLWFmYzQtYjllOTlhYzM3Y2MxIiwicmlkIjoiZjU4NWQwYmUtY2Y3NS00ZDhiLTljN2EtYzMxN2U3OWZmMTQ1In0.pIOsO3nuoEln9_d03XO8S8km6HQ3GfXIwXqnw9uMAHuMt5_A-reI9HoTGXpdPnEJRIMMTG1v6OgxoiVLFnFuCQ'
})

const products = [
    {
        name: 'Tượng Phật A Di Đà',
        price: 2500000,
        category_id: 1,
        category_label: 'Tượng Phật',
        description: 'Tượng Phật A Di Đà bằng đồng cao cấp',
        full_description: 'Tượng Phật A Di Đà được đúc thủ công bằng đồng nguyên chất, mạ vàng 24k. Cao 30cm, thích hợp để thờ tại gia hoặc làm quà tặng.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop'],
        craft_note: 'Đúc thủ công bởi nghệ nhân Hà Nội'
    },
    {
        name: 'Chuông Đồng Đại Hồng Chung',
        price: 15000000,
        category_id: 1,
        category_label: 'Tượng Phật',
        description: 'Chuông đồng nguyên chất, âm thanh vang vọng',
        full_description: 'Chuông Đại Hồng Chung được đúc từ đồng nguyên chất, khắc hoa văn tinh xảo. Đường kính 60cm, cao 100cm. Âm thanh ngân nga, thanh thoát.',
        image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=400&h=500&fit=crop'],
        craft_note: 'Làng đúc đồng Ý Yên, Nam Định'
    },
    {
        name: 'Bộ Lư Hương Đồng 3 Chân',
        price: 3500000,
        category_id: 1,
        category_label: 'Tượng Phật',
        description: 'Lư hương đồng cổ điển, chạm khắc hoa văn',
        full_description: 'Bộ lư hương đồng 3 chân kiểu dáng cổ điển, được chạm khắc hoa văn rồng phượng tinh xảo. Cao 25cm, thích hợp đặt bàn thờ gia tiên.',
        image: 'https://images.unsplash.com/photo-1600618528240-fb9fc964b853?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1600618528240-fb9fc964b853?w=400&h=500&fit=crop'],
        craft_note: 'Chế tác thủ công 100%'
    },
    {
        name: 'Trầm Hương Khánh Hòa Cao Cấp',
        price: 1200000,
        category_id: 3,
        category_label: 'Trầm Hương',
        description: 'Trầm hương tự nhiên nguyên chất 100%',
        full_description: 'Trầm hương Khánh Hòa loại đặc biệt, hương thơm thanh khiết, thích hợp dùng để thắp hương, thiền định hoặc làm quà biếu.',
        image: 'https://images.unsplash.com/photo-1602928321679-560bb453f190?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1602928321679-560bb453f190?w=400&h=500&fit=crop'],
        craft_note: 'Khai thác tự nhiên tại Khánh Hòa'
    },
    {
        name: 'Áo Tràng Lam Phật Tử',
        price: 450000,
        category_id: 2,
        category_label: 'Pháp Phục',
        description: 'Áo tràng lam truyền thống cho Phật tử',
        full_description: 'Áo tràng lam được may từ vải kate cao cấp, thoáng mát, không nhăn. Phù hợp mặc đi chùa lễ Phật hoặc tham gia các khóa tu.',
        image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop'],
        craft_note: 'May tại xưởng Phật tử Huế'
    },
    {
        name: 'Mõ Gỗ Mít Nguyên Khối',
        price: 800000,
        category_id: 1,
        category_label: 'Tượng Phật',
        description: 'Mõ gỗ mít tự nhiên, âm thanh trong trẻo',
        full_description: 'Mõ được làm từ gỗ mít nguyên khối, không ghép, không nứt. Âm thanh trong trẻo, vang xa. Kích thước 20cm x 15cm.',
        image: 'https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=400&h=500&fit=crop'],
        craft_note: 'Làng nghề mộc Đồng Kỵ'
    },
    {
        name: 'Chuỗi Hạt Bồ Đề 108 Hạt',
        price: 350000,
        category_id: 1,
        category_label: 'Tượng Phật',
        description: 'Chuỗi hạt bồ đề nguyên chất từ Nepal',
        full_description: 'Chuỗi 108 hạt bồ đề được nhập khẩu từ Nepal, kích thước hạt 8mm, có kèm túi gấm. Thích hợp để niệm Phật, thiền định.',
        image: 'https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=400&h=500&fit=crop'],
        craft_note: 'Nhập khẩu từ Nepal'
    },
    {
        name: 'Đèn Thờ Đồng Cao Cấp',
        price: 1800000,
        category_id: 1,
        category_label: 'Tượng Phật',
        description: 'Đèn thờ đồng chạm khắc hoa văn cổ điển',
        full_description: 'Đèn thờ được đúc từ đồng nguyên chất, chạm khắc hoa văn sen và chữ Phật. Cao 35cm, phù hợp đặt hai bên bàn thờ.',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=500&fit=crop'],
        craft_note: 'Đúc thủ công tại Ý Yên'
    },
    {
        name: 'Kinh Phật Bản Cao Cấp',
        price: 280000,
        category_id: 1,
        category_label: 'Tượng Phật',
        description: 'Kinh Phật bản in cao cấp, giấy dó',
        full_description: 'Kinh Phật được in trên giấy dó cao cấp, bìa gấm sang trọng. Bao gồm các bài kinh phổ biến: A Di Đà, Địa Tạng, Phổ Môn.',
        image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=500&fit=crop'],
        craft_note: 'In tại NXB Tôn Giáo'
    },
    {
        name: 'Tượng Quan Thế Âm Bồ Tát',
        price: 5500000,
        category_id: 1,
        category_label: 'Tượng Phật',
        description: 'Tượng Quan Âm đứng đài sen, đồng mạ vàng',
        full_description: 'Tượng Quan Thế Âm Bồ Tát đứng trên đài sen, được đúc bằng đồng nguyên chất và mạ vàng 24k. Cao 50cm, nặng 5kg.',
        image: 'https://images.unsplash.com/photo-1609619385002-f40f1df9b7eb?w=400&h=500&fit=crop',
        images: ['https://images.unsplash.com/photo-1609619385002-f40f1df9b7eb?w=400&h=500&fit=crop'],
        craft_note: 'Nghệ nhân Hà Nội chế tác'
    }
]

async function seed() {
    console.log('🌱 Bắt đầu thêm 10 sản phẩm demo...')

    for (const product of products) {
        try {
            await db.execute({
                sql: `INSERT INTO products (name, price, category_id, category_label, description, full_description, image, images, craft_note) 
                      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                args: [
                    product.name,
                    product.price,
                    product.category_id,
                    product.category_label,
                    product.description,
                    product.full_description,
                    product.image,
                    JSON.stringify(product.images),
                    product.craft_note
                ]
            })
            console.log(`✅ Đã thêm: ${product.name}`)
        } catch (error) {
            console.error(`❌ Lỗi khi thêm ${product.name}:`, error.message)
        }
    }

    console.log('\n🎉 Hoàn tất! Đã thêm 10 sản phẩm demo.')
}

seed()
