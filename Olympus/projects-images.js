// Projects Images Configuration - AUTO-LOADING SYSTEM
// Just upload images named image1.jpg, image2.jpg, etc. to each project folder
// The system will automatically detect and load them!

// Helper function to generate image paths dynamically
function generateProjectImagePaths(basePath, maxImages = 15) {
    const extensions = ['jpg', 'jpeg', 'png', 'webp'];
    const paths = [];
    
    for (let i = 1; i <= maxImages; i++) {
        for (const ext of extensions) {
            paths.push(`${basePath}/image${i}.${ext}`);
        }
    }
    
    return paths;
}

// Project folder structure - images will be auto-loaded from these folders
const projectImageFolders = {
    'fluted-siding': 'images/projects/fluted-siding',
    'flat-siding': 'images/projects/flat-siding',
    'decking': 'images/projects/decking'
};

// Generate all possible image paths (will be filtered by actual existence)
const projectsImages = {};
for (const [productType, folderPath] of Object.entries(projectImageFolders)) {
    projectsImages[productType] = generateProjectImagePaths(folderPath);
}
