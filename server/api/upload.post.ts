export default eventHandler(async (event) => {
    // Check if user is ensuring auth (optional, for now open or basic check)
    // In a real app, you should check for admin session

    const form = await readFormData(event)
    const file = form.get('file') as File

    if (!file || !file.size) {
        throw createError({ statusCode: 400, message: 'No file provided' })
    }

    // Ensure content type is image
    ensureBlob(file, {
        maxSize: '4MB',
        types: ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
    })

    // Upload to R2 via NuxtHub Blob
    // We use a random suffix to avoid name collisions, or keep original name if trusted
    const suffix = Math.random().toString(36).slice(2, 8)
    const filename = `${Date.now()}-${suffix}-${file.name}`

    const blob = await hubBlob().put(filename, file, {
        addRandomSuffix: false, // we handled uniqueness manually or use default true
        prefix: 'products/'
    })

    return blob // Returns { pathname, contentType, size, uploadedAt }
})
