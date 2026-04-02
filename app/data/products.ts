export interface Product {
    id: number
    name: string
    price: number
    category: string
    categoryLabel: string
    description: string
    fullDescription: string
    image: string
    images: string[]
    craftNote?: string
}

export const categories = [
    { id: 'all', name: 'Tất cả' },
    { id: 'tuong-phat', name: 'Tượng Phật' },
    { id: 'trang-hat', name: 'Tràng Hạt' },
    { id: 'do-tho', name: 'Đồ Thờ' },
    { id: 'kinh-sach', name: 'Kinh Sách' },
    { id: 'phu-kien', name: 'Phụ Kiện' }
]

export const products: Product[] = [
    {
        id: 13,
        name: 'Hướng Dẫn Thiền Tóm Lược',
        price: 50000,
        category: 'kinh-sach',
        categoryLabel: 'Kinh Sách',
        description: 'Phiên bản mới thay đổi bìa, có chỉnh sửa và bổ sung nội dung.',
        fullDescription: `Ấn phẩm "HƯỚNG Dẫn THIỀN TÓM LƯỢC" đã chính thức tái bản. Phiên bản mới thay đổi bìa, có chỉnh sửa và bổ sung nội dung.

"Con nguyện sẽ ngồi rất lặng yên
Tinh tấn dụng công một cõi thiền
Theo Phật trên con đường Vô ngã
Kiên trì tinh tấn đến vô biên

Thiền định như là vạn câu kinh
Không lời nhưng chẳng phải vô tình
Đầy đủ hương thơm từ trí tuệ
Đưa người về đến chốn tâm linh

Nếu chẳng siêng năng để tọa thiền
Rõ ràng con đã phụ nhân duyên
Được gặp Phật ân nghìn ánh sáng
Như người lạc lõng ở ngoài hiên

Nguyện ước trần gian ai cũng yêu
Con đường thiền định rất cao siêu
Mà Phật đã từng răn dạy mãi
Để lòng hạnh phúc biết bao nhiêu

Sương lạnh đêm khuya giữa núi rừng
Nhưng nhớ ngày xưa Phật đã từng
Bốn chín ngày đêm ngồi nhập định
Mà lòng con trẻ thấy rưng rưng

Son sắt xin dâng một lời thề
Con đường Phật Pháp xin hướng về
Khai mở cội nguồn tâm linh ấy
Nghìn đời thoát khỏi bến bờ mê

Xin cả Địa cầu biết thương nhau
Cùng nương chánh pháp thoát khổ đau
Nội tâm an trú trong thiền định
Thế giới thành nơi rất nhiệm mầu.

Nam Mô Bổn Sư Thích Ca Mâu Ni Phật"
(Trích cảm niệm Thành Đạo năm 2019)`,
        image: 'https://placehold.co/600x800?text=Huong+Dan+Thien',
        images: [
            'https://placehold.co/600x800?text=Huong+Dan+Thien'
        ],
        craftNote: 'Sách hướng dẫn thiền định cơ bản, giúp người đọc dễ dàng tiếp cận và thực hành.'
    },
    {
        id: 14,
        name: 'Trở Lại Thiên Đường',
        price: 120000,
        category: 'kinh-sach',
        categoryLabel: 'Sách',
        description: 'Tiểu thuyết về câu chuyện cuộc đời Thái Vũ - thông minh, tử tế, tốt bụng.',
        fullDescription: `Trời hôm nay lạnh quá, ngoài kia gió bấc rì rào...
Hôm nay là chủ nhật nên Mai được nghỉ làm, cô quyết định dành trọn buổi sáng để đọc cuốn sách yêu thích — cuốn sách mà cô được người bạn thân dành tặng từ rất lâu mà đến nay Mai mới có thời gian mở ra đọc.
Một ly trà ấm bên cạnh.
Một bình hoa nhỏ xinh đang khoe sắc.

Mai nhẹ nhàng cầm cuốn tiểu thuyết nhỏ trên tay "Trở lại thiên đường", cuốn tiểu thuyết kể về câu chuyện cuộc đời của một chàng trai tên Thái Vũ - thông minh, tử tế, tốt bụng — câu chuyện đời thường xoay quanh cuộc đời của Thái Vũ thật giản dị mà cũng thật đặc biệt...

Có một đoạn trong sách khiến Mai chợt ngạc nhiên, bởi đó chẳng phải chính là đề thi năm cấp ba của mình hay sao. Thật lạ, đến bây giờ Mai mới có duyên đọc được tác phẩm đặc biệt này. Và rồi, Mai đọc say sưa không dứt.
Khi gấp cuốn sách lại, lòng Mai bỗng nhẹ nhàng, thư thái. Cô ngắm bức tranh người bạn thân tặng kèm theo cuốn sách… và mỉm cười.

"Cuộc sống này chỉ thật sự có ý nghĩa khi được tưới mát bằng tình yêu thương..."
Mai thầm nhủ với lòng mình rằng, từ nay cô sẽ tập sống như thế — sống để yêu thương mọi người ❤️`,
        image: 'https://scontent.fvii2-4.fna.fbcdn.net/v/t39.30808-6/599478318_1570793400625260_843908041662263342_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=833d8c&_nc_ohc=iCFwPEV1bicQ7kNvwEw9dcw&_nc_oc=AdnqoqJStR_R8qLOiDZLNJ_vde4hCky9PIePyTfZ0cmDK0VavPAaIa9DlC3P9AxcKf26BfJiJjtI9b9O7Oujcto4&_nc_zt=23&_nc_ht=scontent.fvii2-4.fna&_nc_gid=ShhWU9Oxa-un6yYXqMRQnA&oh=00_AfrEg1jlnUGlB_F6nOM23Kj6f4FpwucgPCJ3FWr2wDqhxA&oe=6973904E',
        images: [
            'https://scontent.fvii2-4.fna.fbcdn.net/v/t39.30808-6/599478318_1570793400625260_843908041662263342_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=833d8c&_nc_ohc=iCFwPEV1bicQ7kNvwEw9dcw&_nc_oc=AdnqoqJStR_R8qLOiDZLNJ_vde4hCky9PIePyTfZ0cmDK0VavPAaIa9DlC3P9AxcKf26BfJiJjtI9b9O7Oujcto4&_nc_zt=23&_nc_ht=scontent.fvii2-4.fna&_nc_gid=ShhWU9Oxa-un6yYXqMRQnA&oh=00_AfrEg1jlnUGlB_F6nOM23Kj6f4FpwucgPCJ3FWr2wDqhxA&oe=6973904E',
            'https://scontent.fvii2-1.fna.fbcdn.net/v/t39.30808-6/589285786_1558115001893100_4682521140584848972_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_ohc=qP9Od4RdLvMQ7kNvwFy6DYo&_nc_oc=Adlr-OtfuljuOSfoDpSyGJVo8jBdlReX39DkweqlUxEOkBSIURcwRfFI0f3MiX7DlvyVTZfYYIxDlCyMNqGRt61S&_nc_zt=23&_nc_ht=scontent.fvii2-1.fna&_nc_gid=L1yuTRsNlI97OpflQwb-9w&oh=00_AfqPJErr6W2JDFGndOozbW157BanIqcIADTuRQjS98pz9A&oe=69736521'
        ],
        craftNote: 'Cuốn sách mang thông điệp yêu thương và hòa bình.'
    },
    {
        id: 15,
        name: 'Khăn Quàng Cổ Mùa Đông',
        price: 99000,
        category: 'phu-kien',
        categoryLabel: 'Phụ Kiện',
        description: 'Khăn quàng cổ mềm, ấm, nhẹ - Giải pháp giữ ấm và bảo vệ sức khỏe.',
        fullDescription: `MÙA NÀY ĐỪNG XEM NHẸ MỘT CHIẾC KHĂN QUÀNG CỔ!
Trời lạnh là lúc cơ thể dễ “ăn gió” nhất, đặc biệt là vùng cổ – nơi tập trung rất nhiều huyệt đạo quan trọng. Chỉ cần lạnh cổ một chút là bạn có thể bị: cảm cúm, đau họng, đau vai gáy, thậm chí mệt mỏi suốt cả ngày.

💡 Giải pháp đơn giản nhất?
→ Một chiếc khăn quàng cổ mềm – ấm – nhẹ!

🧣 5 Lợi Ích Khi Bạn Đeo Khăn Quàng Cổ
✔ Giữ ấm cổ, ngăn ngừa cảm lạnh hiệu quả
✔ Bảo vệ các huyệt đạo quan trọng khỏi gió lạnh
✔ Giảm đau mỏi vai gáy, đặc biệt cho dân văn phòng
✔ Thúc đẩy tuần hoàn máu, giúp cơ thể ấm và khỏe hơn
✔ Tăng sự thoải mái khi đi ngoài trời hoặc ngồi phòng lạnh

👉🏻 MÙA NÀY KHÔNG CÓ KHĂN QUÀNG LÀ THIỆT!
Đừng để gió lạnh đánh lén bạn. Hãy để chiếc khăn nhỏ giúp bạn ấm thêm – đẹp hơn – khỏe hơn mỗi ngày.`,
        image: 'https://scontent.fvii2-1.fna.fbcdn.net/v/t39.30808-6/588471282_1556489778722289_4933461966640523703_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_ohc=p7-RRWfwq3QQ7kNvwHetVpM&_nc_oc=Adnrhdzqd6t2gkxPH3BxvHljKJQ4qgMUrfEJ4GIFkk31KdHuTj1605ohUFAprlJHcC_KOxPzIfZVhTaWLw0ttTAC&_nc_zt=23&_nc_ht=scontent.fvii2-1.fna&_nc_gid=sXZ3Fz8_5WempZ1MlKkk8A&oh=00_Afp9OWcPxYuLfHrAhmNXA5Mu5sJy7VtOlOZ21Ea9CXZldw&oe=69738832',
        images: [
            'https://scontent.fvii2-1.fna.fbcdn.net/v/t39.30808-6/588471282_1556489778722289_4933461966640523703_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_ohc=p7-RRWfwq3QQ7kNvwHetVpM&_nc_oc=Adnrhdzqd6t2gkxPH3BxvHljKJQ4qgMUrfEJ4GIFkk31KdHuTj1605ohUFAprlJHcC_KOxPzIfZVhTaWLw0ttTAC&_nc_zt=23&_nc_ht=scontent.fvii2-1.fna&_nc_gid=sXZ3Fz8_5WempZ1MlKkk8A&oh=00_Afp9OWcPxYuLfHrAhmNXA5Mu5sJy7VtOlOZ21Ea9CXZldw&oe=69738832',
            'https://scontent.fvii2-1.fna.fbcdn.net/v/t39.30808-6/588565112_1556489275389006_713013708025092928_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=833d8c&_nc_ohc=C7fIOF5uTL0Q7kNvwHqXR69&_nc_oc=AdnOIgXn9lsgQIQ1fkJm2dxAcDOk6jIYNUdILwyE_k-r30tYkRo9R0ZrordpAPv4IvtDPVDAJjFNUsTiDiiTSbSA&_nc_zt=23&_nc_ht=scontent.fvii2-1.fna&_nc_gid=tQogiEQXYrrPaMQ0X6DSrw&oh=00_Afo84hrj5B2QizLkBBJPyUw_sHqKyhUvh1ar0FskqfhPnA&oe=69736336',
            'https://scontent.fvii2-1.fna.fbcdn.net/v/t39.30808-6/591249479_1556489945388939_5362343511559906116_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=833d8c&_nc_ohc=gIUKlCCl_ogQ7kNvwFzJQiS&_nc_oc=Adl3ZntozXDo9DkrJqBOGN34RiXmJwcQnZf4wODkkyeMFj7oFGcVMLM2xKML1DpxKbY2MVbCt6VNM6RngeV3wb4i&_nc_zt=23&_nc_ht=scontent.fvii2-1.fna&_nc_gid=fPaZExKL0EVocyyIJDF_cQ&oh=00_AfpU331_gPZXSokKXE2dkvUyJqVyNCNYcKulT8_QKzTCOA&oe=69737406'
        ],
        craftNote: 'Nhiều màu sắc và hoa văn để lựa chọn. Vui lòng liên hệ để chọn mẫu.'
    },
    {
        id: 2,
        name: 'Tràng Hạt Gỗ Đàn Hương',
        price: 450000,
        category: 'trang-hat',
        categoryLabel: 'Tràng Hạt',
        description: '108 hạt gỗ đàn hương tự nhiên',
        fullDescription: `Tràng hạt được chế tác từ gỗ đàn hương (sandalwood) tự nhiên nhập khẩu từ Ấn Độ - vùng đất linh thiêng của Phật giáo. Mỗi hạt toát hương thơm đặc trưng, giúp an định tâm trí khi tụng kinh niệm Phật.

Chuỗi gồm 108 hạt theo đúng truyền thống, xâu bằng dây tơ tằm bền chắc, có gút giữa mỗi hạt giúp dễ dàng đếm khi niệm chú. Hạt lớn (Guru bead) được đính cùng chùm tua bằng tơ, tượng trưng cho gốc rễ của đạo.

Kích thước hạt 8mm, phù hợp đeo cổ hoặc quấn cổ tay. Mùi hương càng đậm đà khi đeo lâu ngày nhờ nhiệt độ cơ thể.`,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQ1vS7K-NrbBeWD7-xPl14oq31YZ7aw-ioyXCc7lWnTlADV5Kktv4jKw75lVm1jvygL_sdosI_k7YDuYwPWTVt5_TJFxScnVI0ADksHR4o0DpKGSwC7vFD7xRdQF_BXcBFFLvqC4V3EVplsTd90xI-9N_wKesP6Kxh1YPZmgT9hHrE3KZ7O0GtUiFLU32hyV1EzrUdjrqUH-_JEj-f0ZXloixZje7gU6M23UQRlFrs76i4grn63n804ZXs2WEpNoChoTNy5Z2LcHyo',
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuBQPJQIt9C4zGH-t_1bCEgC3kWrF4vQH37gLgXGrX7_9zU9D_GQqbPxAShUctzUm4BZ4mExrHO8yHDxSON5xs3V4jgb0YERRfTZRhBPbdSSwN7q8iHqXlg0EzJd4gfNJSlemYoOz00kV9MYiTfBZIRnjXUKsy7af9WJaS0XFFjpqg3k1cna0vX6iqMiPts2Fs3F9IIcCo0SVY-ggIkRsUlTIsJKyZfYwapBj24HXYMgMV30jMvY12KXnYARsYxMI7CWFqA3Rz8IiXnx',
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAb2VAWUe_W-0p1wC3uvwQztAppC_FPc1Ed1bRG4eSkDCJ5EFLbWXr7ft2EKYBgXdKRz4iOwRAblX-IaEwiK9Sbkxt9IrS9AvfXN9FiaEUEQzi6fnhYW7Kdxz1euhRpKITT9WmC0S22GHalhPy_YlDzH8xO9i7V8gG3EaFr1G-N3wv6PUkPISqHWTHx4dsLg80-YHMiGeSrKGFfxS2ErNNmY4sBQj1hhyJ0C0wsDLzQ_lgnxs0M62eU44WWhgv6gLQZtjPyr-HPkzqS',
            'https://lh3.googleusercontent.com/aida-public/AB6AXuA-wFplZCUGqFj-0-m4R_lO1Yka0d2qie5Tzy7t6x1cKhegl8LjmWdiJic1-EuORM_McOmO5K66ASgSflNyrpBAV6IgenfxPVE8pyz9E_8A4DeLdW9Kk6xxWtV2F7alXl5cvLmuRLSRpRzaeBWuxNpBjhXCLpEitbxtzpQismOj5ZHK8UEb1fWNpFK9cIlBVifqQZI4IemV0AKimaNty0ISm3GM7RQM6JFilTPvr6cQ_oph1IhhMcQueUcAJu3PXW2oW12ay1IKWlTl',
            'https://lh3.googleusercontent.com/aida-public/AB6AXuA3IIX-SzpuBr7-ktqV9uqKxCI1MZ3KwiLaDqdv4dSvBfdGFLO8HYKGnTQYkD2KEFQkATC1QG77QrdfYO0VGl7A0U53gFG3B5pYN_wh51MQnPDUoV47PxsAKT5gpg-vuPn2JyGq9k3rT6Bdl7zvAkUTj_3MY4XNwWj3uYwDpp3W-DSczRK9t43ZHg8jZX3beg3zIO7xu5ZOYf39z9bQUitg_fLYTnTaIwgc14aJxh63CK2EeKupFI9Pl7mDcwegl7-7U6VOJQy3Nwau'
        ],
        craftNote: 'Mỗi chuỗi hạt là duy nhất do vân gỗ tự nhiên. Sự khác biệt nhỏ về màu sắc và vân gỗ là đặc trưng được trân trọng.'
    },
    {
        id: 3,
        name: 'Chuông Singing Bowl Nepal',
        price: 1850000,
        category: 'do-tho',
        categoryLabel: 'Chuông',
        description: 'Chuông đồng thất kim đánh tay Nepal',
        fullDescription: `Chuông Singing Bowl được các nghệ nhân Nepal chế tác thủ công từ hợp kim 7 kim loại (thất kim) theo bí quyết gia truyền hàng trăm năm. Âm thanh ngân vang sâu lắng, giúp thanh lọc không gian và an định tâm trí.

Đường kính 15cm, phù hợp sử dụng trong thiền định, yoga, hoặc đặt trên bàn thờ. Kèm theo dùi gỗ bọc da và đệm lót hoa sen.

Mỗi chuông có âm sắc riêng biệt - đây là đặc trưng của sản phẩm thủ công. Âm thanh càng trong và ngân dài hơn khi sử dụng thường xuyên.`,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyGGkCG8__oHgOY-8vY-2lnckdlMJYleBhojVBo1OAKJhrY1uGFm3USeXPt3vPI4hMnnYJ75_QK2ci3wp2tz3ttsSSmFMS1rCJ5jmRboSiaZGIV1K1VEQhonrUs8HtvvnKtTAbWs8kz2XTH5gfauL0eAUka0MQzjsz3o1GH66dnArmgG3SxjV-6wTeOqS6hWHOSL4FTYT25D2UiNdd1JKvPoQa9Jh3f4ZKV1eDsNutyqt4aAo3ZT8Sk6qsNgSqrDhDB-xa6VtpvId1',
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCyGGkCG8__oHgOY-8vY-2lnckdlMJYleBhojVBo1OAKJhrY1uGFm3USeXPt3vPI4hMnnYJ75_QK2ci3wp2tz3ttsSSmFMS1rCJ5jmRboSiaZGIV1K1VEQhonrUs8HtvvnKtTAbWs8kz2XTH5gfauL0eAUka0MQzjsz3o1GH66dnArmgG3SxjV-6wTeOqS6hWHOSL4FTYT25D2UiNdd1JKvPoQa9Jh3f4ZKV1eDsNutyqt4aAo3ZT8Sk6qsNgSqrDhDB-xa6VtpvId1',
            'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop'
        ],
        craftNote: 'Chuông được đánh thủ công, mỗi chiếc có âm sắc riêng biệt và độc đáo.'
    },
    {
        id: 4,
        name: 'Lư Xông Trầm Gốm Sen',
        price: 320000,
        category: 'do-tho',
        categoryLabel: 'Hương',
        description: 'Lư xông trầm gốm sứ hình hoa sen',
        fullDescription: `Lư xông trầm được tạo hình hoa sen thanh thoát, làm từ gốm sứ Bát Tràng cao cấp. Thiết kế có lỗ thoát khói tinh tế, giúp lan tỏa hương trầm đều khắp không gian.

Kích thước nhỏ gọn (cao 8cm, đường kính 10cm) phù hợp đặt trên bàn thờ, bàn làm việc hoặc phòng thiền. Có thể sử dụng với nhang vòng, nhang nén hoặc trầm miếng.

Màu men xanh ngọc hoặc trắng sứ tùy chọn. Đế chống trượt an toàn.`,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-1PruI7Ae7Yw9m05mgfGfR2PzhIzvV6ztSAbT27uY2-PMjM3DHeiXhdif3qxJgcFUVPsZmttXWcFZCq5YtXhHqu3-Bkkn0OYQ-JXjYo7Pr2MXr3vNenMljHZCa6sy80OY9t9TUckgevwI_3Qn0RQnYJishPgp6oub2xxiZCOPLJsMFhP5Dxhyc-qW0bO5SwSQG1p2aEBqwTvRfZShkXp_luBgGgVVlUeFWv7ny2uJ2RtJ0Neha87SAl5wpZCQB--mr7HqcVr-aqlK',
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuC-1PruI7Ae7Yw9m05mgfGfR2PzhIzvV6ztSAbT27uY2-PMjM3DHeiXhdif3qxJgcFUVPsZmttXWcFZCq5YtXhHqu3-Bkkn0OYQ-JXjYo7Pr2MXr3vNenMljHZCa6sy80OY9t9TUckgevwI_3Qn0RQnYJishPgp6oub2xxiZCOPLJsMFhP5Dxhyc-qW0bO5SwSQG1p2aEBqwTvRfZShkXp_luBgGgVVlUeFWv7ny2uJ2RtJ0Neha87SAl5wpZCQB--mr7HqcVr-aqlK',
            'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=800&h=600&fit=crop'
        ]
    },
    {
        id: 5,
        name: 'Bộ Vườn Thiền Mini',
        price: 680000,
        category: 'do-tho',
        categoryLabel: 'Thiền',
        description: 'Vườn cát Nhật Bản thu nhỏ để bàn',
        fullDescription: `Bộ vườn thiền (Zen Garden) thu nhỏ theo phong cách Karesansui của Nhật Bản. Bao gồm khay gỗ sồi, cát trắng mịn, đá cuội tự nhiên và cào gỗ tạo hình.

Kích thước khay 25x18cm, phù hợp đặt trên bàn làm việc hoặc góc thiền định. Việc tạo các đường vân trên cát giúp thư giãn tâm trí, giảm stress hiệu quả.

Bộ sản phẩm gồm: 1 khay gỗ, 500g cát trắng, 5 viên đá cuội đen, 2 cào gỗ tạo hình, 1 túi vải đựng.`,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmYM5axrIt7aIX0ZODSmkWXY67BLddYGKCZPQwbE9X-oHaYCZvL2G_UXow1bwcuJqzI0XGhXpSjfRhOxwZpEjzfAQArxH7NMEVxmDSFTwpr4C-cTX9h0okgA39r92gn-2iNFpiHgS6BhRNKdD7q9uLsEvIm9Yyek7JRCovKAk9DoGq8uMNkgRtaiDFx2hXVXZDX3LODwEv3eNsC70ZLtiR9Hk5__FwuIuwbEdPcKjvps2uyFarxVQAZuDaaT6-BR9DeyvsDsIwexPY',
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCmYM5axrIt7aIX0ZODSmkWXY67BLddYGKCZPQwbE9X-oHaYCZvL2G_UXow1bwcuJqzI0XGhXpSjfRhOxwZpEjzfAQArxH7NMEVxmDSFTwpr4C-cTX9h0okgA39r92gn-2iNFpiHgS6BhRNKdD7q9uLsEvIm9Yyek7JRCovKAk9DoGq8uMNkgRtaiDFx2hXVXZDX3LODwEv3eNsC70ZLtiR9Hk5__FwuIuwbEdPcKjvps2uyFarxVQAZuDaaT6-BR9DeyvsDsIwexPY',
            'https://images.unsplash.com/photo-1518756131217-31eb79b20e8f?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop'
        ]
    },
    {
        id: 6,
        name: 'Bộ Trà Đạo Gốm Nhật',
        price: 1250000,
        category: 'do-tho',
        categoryLabel: 'Trà Đạo',
        description: 'Bộ ấm chén trà đạo phong cách Wabi-sabi',
        fullDescription: `Bộ trà đạo được làm thủ công từ gốm thô theo phong cách Wabi-sabi của Nhật Bản - tôn vinh vẻ đẹp của sự không hoàn hảo và tự nhiên.

Bộ gồm 1 ấm trà 300ml và 4 chén uống trà. Mỗi sản phẩm có vân men chảy tự nhiên, không giống chiếc nào - thể hiện triết lý mỗi khoảnh khắc là duy nhất.

Phù hợp cho nghi thức trà đạo hoặc thưởng trà hàng ngày. Giữ nhiệt tốt, an toàn khi sử dụng với thực phẩm.`,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2ogMs9Zy6hXJRCFQo73r8tHTLzxRN9VIwFPZLgQwjLUiw_GzV6-midZyxeQ3GmAk4dpXsh0Zn_a8l79vDDjT9w9R5cV3czeKXkePUtD4mOQmj0rXxVA0DNbLHuYzWJWMOHMaKeJ7UCxuTnQJrnZ1vgedKcTpWvef85wZ-bNfYXWJ_46lE4VB7h_Tfg0c9QDh6UY9SK9C3kg_1zyA3yBu68XAkt0DvDdD9qVWEDsibfmq_6-IZ1VanQWz4UMPgN1iyT5S7zcV-yw-6',
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuD2ogMs9Zy6hXJRCFQo73r8tHTLzxRN9VIwFPZLgQwjLUiw_GzV6-midZyxeQ3GmAk4dpXsh0Zn_a8l79vDDjT9w9R5cV3czeKXkePUtD4mOQmj0rXxVA0DNbLHuYzWJWMOHMaKeJ7UCxuTnQJrnZ1vgedKcTpWvef85wZ-bNfYXWJ_46lE4VB7h_Tfg0c9QDh6UY9SK9C3kg_1zyA3yBu68XAkt0DvDdD9qVWEDsibfmq_6-IZ1VanQWz4UMPgN1iyT5S7zcV-yw-6',
            'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1530991472021-ce0e43475f6e?w=800&h=600&fit=crop'
        ],
        craftNote: 'Mỗi bộ trà có vân men chảy tự nhiên khác nhau, đây là đặc trưng được yêu thích của gốm Wabi-sabi.'
    },
    {
        id: 7,
        name: 'Đèn Hoa Sen Điện',
        price: 380000,
        category: 'do-tho',
        categoryLabel: 'Đèn',
        description: 'Đèn sen LED cúng Phật ánh sáng ấm',
        fullDescription: `Đèn hoa sen LED với thiết kế tinh xảo, cánh sen mở rộng từ từ khi bật nguồn. Ánh sáng LED ấm áp (3000K) tạo không khí trang nghiêm cho bàn thờ.

Sử dụng nguồn điện USB 5V an toàn, có thể cắm adapter hoặc sạc dự phòng. Công suất 3W tiết kiệm điện, tuổi thọ LED lên đến 30.000 giờ.

Đường kính đèn 12cm khi mở hoàn toàn. Chất liệu nhựa ABS cao cấp, không nóng khi sử dụng lâu.`,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCR7kdAGxLxdTzFIqspFHPPfKq-_tDiEICirjh8edPKq0rW-NIh29O0ypvJQB81vSavJAhVZuGhCxurC44QgYGHQFpyN5pteXRn_V8-LAnqZ5tTD-CdutayP90_q_cW3LT1RUYTaWET1JTJ9Ol_l4pmWhiCPgcbmPmlQtNy2R8B3qM2ffCuJJWFXraOAZiWvuw7fqwTpdI7eSELk8n9_TWnwyRCYwFJBCEdJZzXRCgfout1tvwu2uOy05YNHTwXPyyyEOVYsK-5eMdz',
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCR7kdAGxLxdTzFIqspFHPPfKq-_tDiEICirjh8edPKq0rW-NIh29O0ypvJQB81vSavJAhVZuGhCxurC44QgYGHQFpyN5pteXRn_V8-LAnqZ5tTD-CdutayP90_q_cW3LT1RUYTaWET1JTJ9Ol_l4pmWhiCPgcbmPmlQtNy2R8B3qM2ffCuJJWFXraOAZiWvuw7fqwTpdI7eSELk8n9_TWnwyRCYwFJBCEdJZzXRCgfout1tvwu2uOy05YNHTwXPyyyEOVYsK-5eMdz',
            'https://images.unsplash.com/photo-1597696929736-6d13bed8e6a8?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1528740096961-3798add19cb9?w=800&h=600&fit=crop'
        ]
    },
    {
        id: 8,
        name: 'Tọa Cụ Thiền Định',
        price: 750000,
        category: 'do-tho',
        categoryLabel: 'Tọa Cụ',
        description: 'Gối thiền zafu cotton organic hữu cơ',
        fullDescription: `Tọa cụ (Zafu) thiền định được may từ vải cotton organic, nhồi vỏ kiều mạch tự nhiên. Thiết kế ergonomic nâng cao hông, giúp giữ tư thế ngồi thiền đúng cách trong thời gian dài.

Đường kính 35cm, cao 15cm - kích thước tiêu chuẩn phù hợp đa số người. Vỏ ngoài có khóa kéo, có thể tháo giặt. Lõi vỏ kiều mạch có thể điều chỉnh lượng để thay đổi độ cứng.

Màu sắc: xanh ngọc lam, nâu đất, đen. Kèm túi vải đựng tiện mang theo.`,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHXma5aJ_a46wZ7NChlbF_Vz1ANg0yaV2kakHTef_Q1B-mXmTXtXa0SS-KKAdf5DY9nsK_dtiC3schPitGrRdY_fCjxbi28BVtFQxiGC2XJXe9agyfJWjIwDg85EUcEo_IQBR44QoAHIlFakM3X3-lMY468fwV8bKpjtOo9OysWrcs8Sxl3ZEyIRWi1kddg_itGQYIm6EqeOvS87qeIIK-Jn07Ok0ISh7w_WIfsMMIo3PRKHzkmbaDcuPR15trkD-YHmaogBZ_uu38',
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuBHXma5aJ_a46wZ7NChlbF_Vz1ANg0yaV2kakHTef_Q1B-mXmTXtXa0SS-KKAdf5DY9nsK_dtiC3schPitGrRdY_fCjxbi28BVtFQxiGC2XJXe9agyfJWjIwDg85EUcEo_IQBR44QoAHIlFakM3X3-lMY468fwV8bKpjtOo9OysWrcs8Sxl3ZEyIRWi1kddg_itGQYIm6EqeOvS87qeIIK-Jn07Ok0ISh7w_WIfsMMIo3PRKHzkmbaDcuPR15trkD-YHmaogBZ_uu38',
            'https://images.unsplash.com/photo-1591228127791-8e2eaef098d3?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1545389336-cf090694435e?w=800&h=600&fit=crop'
        ]
    },
    {
        id: 9,
        name: 'Kinh Pháp Cú Song Ngữ',
        price: 180000,
        category: 'kinh-sach',
        categoryLabel: 'Kinh Sách',
        description: 'Dhammapada Việt-Pali bìa cứng',
        fullDescription: `Kinh Pháp Cú (Dhammapada) - một trong những bộ kinh quan trọng nhất của Phật giáo Nguyên thủy, gồm 423 câu kệ do Đức Phật thuyết giảng trong nhiều trường hợp khác nhau.

Bản song ngữ Việt-Pali giúp người đọc vừa hiểu ý nghĩa, vừa có thể tụng đọc bằng ngôn ngữ gốc. Bìa cứng da PU cao cấp, gáy may chỉ chắc chắn, giấy in offset không lóa mắt.

Kích thước 14.5 x 20.5 cm, 360 trang. Kèm ribbon đánh dấu trang.`,
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=500&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop'
        ]
    },
    {
        id: 10,
        name: 'Tượng Quan Thế Âm Gỗ',
        price: 3200000,
        category: 'tuong-phat',
        categoryLabel: 'Tượng Phật',
        description: 'Tượng gỗ hương chạm thủ công 40cm',
        fullDescription: `Tượng Quan Thế Âm Bồ Tát được chạm khắc thủ công từ gỗ hương nguyên khối, thể hiện hình ảnh Ngài trong tư thế tọa thiền, tay cầm bình cam lồ.

Chiều cao 40cm, phù hợp đặt trên bàn thờ chính hoặc góc thiền định. Gỗ hương tự nhiên có màu nâu đỏ đẹp, thoang thoảng hương thơm, càng lâu năm càng bóng đẹp.

Nghệ nhân làng nghề Sơn Đồng với hơn 20 năm kinh nghiệm chạm khắc. Mỗi tượng mất khoảng 2-3 tháng để hoàn thành.`,
        image: 'https://images.unsplash.com/photo-1609873814058-a8928924184a?w=400&h=500&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1609873814058-a8928924184a?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1601039641847-7857b994d704?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1549187774-b4e9b0445b41?w=800&h=600&fit=crop'
        ],
        craftNote: 'Mỗi tượng là tác phẩm độc bản, vân gỗ và chi tiết chạm khắc có thể khác nhau đôi chút so với hình mẫu.'
    },

    {
        id: 12,
        name: 'Sách Thiền Sư Thích Nhất Hạnh',
        price: 150000,
        category: 'kinh-sach',
        categoryLabel: 'Kinh Sách',
        description: 'Phép Lạ Của Sự Tỉnh Thức - bìa mềm',
        fullDescription: `"Phép Lạ Của Sự Tỉnh Thức" (The Miracle of Mindfulness) - tác phẩm kinh điển của Thiền sư Thích Nhất Hạnh, hướng dẫn thực hành chánh niệm trong cuộc sống hàng ngày.

Cuốn sách nhỏ gọn nhưng chứa đựng những bài học sâu sắc về cách sống trọn vẹn trong từng khoảnh khắc. Phù hợp cho người mới bắt đầu tìm hiểu về thiền định.

Bìa mềm, 140 trang, kích thước 13 x 19 cm. Bản dịch tiếng Việt chuẩn xác, dễ hiểu.`,
        image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=500&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=800&h=600&fit=crop'
        ]
    }
]
