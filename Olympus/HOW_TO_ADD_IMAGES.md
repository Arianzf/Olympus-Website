# How to Add Images to Your Website

## Step 1: Create Folder Structure

Create an `images` folder in your project root, then organize your images like this:

```
Olympus/
├── index.html
├── styles.css
├── script.js
├── product-images.js
└── images/
    ├── fluted-siding/
    │   ├── black/
    │   │   ├── image1.jpg
    │   │   ├── image2.jpg
    │   │   ├── image3.jpg
    │   │   └── ... (add as many as you want)
    │   ├── teak/
    │   │   ├── image1.jpg
    │   │   └── ...
    │   ├── ipe/
    │   │   └── ...
    │   └── charcoal/
    │       └── ...
    ├── flat-siding/
    │   ├── coffee/
    │   ├── gray/
    │   ├── ipe/
    │   ├── teak/
    │   └── charcoal/
    └── decking/
        ├── charcoal/
        ├── gray/
        ├── coffee/
        ├── ipe/
        └── teak/
```

## Step 2: Add Your Images

1. Place your image files in the appropriate folders
2. Name them anything you want (image1.jpg, photo1.png, etc.)
3. Supported formats: .jpg, .jpeg, .png, .webp, .gif

## Step 3: Update product-images.js

Open `product-images.js` and add the image paths. Here's an example:

```javascript
'fluted-siding': {
    'black': [
        'images/fluted-siding/black/image1.jpg',
        'images/fluted-siding/black/image2.jpg',
        'images/fluted-siding/black/image3.jpg',
        'images/fluted-siding/black/image4.jpg',
        // Add as many as you want!
    ],
    'teak': [
        'images/fluted-siding/teak/image1.jpg',
        'images/fluted-siding/teak/image2.jpg',
        // ... more images
    ],
    // ... etc
}
```

## Example: Adding 10 Images for Fluted Siding - Black

```javascript
'fluted-siding': {
    'black': [
        'images/fluted-siding/black/black-1.jpg',
        'images/fluted-siding/black/black-2.jpg',
        'images/fluted-siding/black/black-3.jpg',
        'images/fluted-siding/black/black-4.jpg',
        'images/fluted-siding/black/black-5.jpg',
        'images/fluted-siding/black/black-6.jpg',
        'images/fluted-siding/black/black-7.jpg',
        'images/fluted-siding/black/black-8.jpg',
        'images/fluted-siding/black/black-9.jpg',
        'images/fluted-siding/black/black-10.jpg',
    ],
    // ... other colors
}
```

## Tips:

- **Path format**: Always use forward slashes `/` in paths, even on Windows
- **Case sensitive**: Make sure folder and file names match exactly (case-sensitive)
- **Relative paths**: Paths are relative to your `index.html` file
- **No limit**: You can add as many images as you want to each color
- **Any order**: Images will display in the order you list them

## Quick Test:

After adding images, open `index.html` in your browser:
1. Click on a color option
2. The images for that color should appear in the gallery
3. Click any image to view it full-size
