// Accessories Images Configuration - AUTO-LOADING SYSTEM
// Just upload images named image1.jpg, image2.jpg, etc. to each accessory folder
// The system will automatically detect and load them!

// Helper function to generate image paths dynamically
function generateAccessoryImagePaths(basePath, maxImages = 50) {
    const extensions = ['jpg', 'jpeg', 'png', 'webp'];
    const paths = [];
    
    for (let i = 1; i <= maxImages; i++) {
        for (const ext of extensions) {
            paths.push(`${basePath}/image${i}.${ext}`);
        }
    }
    
    return paths;
}

// Accessory folder structure - images will be auto-loaded from these folders
const accessoryImageFolders = {
    'screws': 'images/accessories/screws',
    'trim': 'images/accessories/trim',
    'l-shape-corner': 'images/accessories/l-shape-corner',
    'outside-corner': 'images/accessories/outside-corner',
    'clips': 'images/accessories/clips'
};

// Generate all possible image paths (will be filtered by actual existence)
const accessoriesImages = {};
for (const [accessoryType, folderPath] of Object.entries(accessoryImageFolders)) {
    accessoriesImages[accessoryType] = generateAccessoryImagePaths(folderPath);
}
