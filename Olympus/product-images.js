// Product Images Configuration - AUTO-LOADING SYSTEM
// Just upload images named image1.jpg, image2.jpg, etc. to each folder
// The system will automatically detect and load them!

// Helper function to generate image paths dynamically
function generateImagePaths(basePath, maxImages = 15) {
    const extensions = ['jpg', 'jpeg', 'png', 'webp'];
    const paths = [];
    
    for (let i = 1; i <= maxImages; i++) {
        for (const ext of extensions) {
            paths.push(`${basePath}/image${i}.${ext}`);
        }
    }
    
    return paths;
}

// Product folder structure - images will be auto-loaded from these folders
const productImageFolders = {
    'fluted-siding': {
        'black': 'images/fluted-siding/black',
        'teak': 'images/fluted-siding/teak',
        'ipe': 'images/fluted-siding/ipe',
        'charcoal': 'images/fluted-siding/charcoal'
    },
    'flat-siding': {
        'coffee': 'images/flat-siding/coffee',
        'gray': 'images/flat-siding/gray',
        'ipe': 'images/flat-siding/ipe',
        'teak': 'images/flat-siding/teak',
        'charcoal': 'images/flat-siding/charcoal'
    },
    'decking': {
        'charcoal': 'images/decking/charcoal',
        'gray': 'images/decking/gray',
        'coffee': 'images/decking/coffee',
        'ipe': 'images/decking/ipe'
    }
};

// Generate all possible image paths (will be filtered by actual existence)
const productImages = {};
for (const [productType, colors] of Object.entries(productImageFolders)) {
    productImages[productType] = {};
    for (const [color, folderPath] of Object.entries(colors)) {
        productImages[productType][color] = generateImagePaths(folderPath);
    }
}
