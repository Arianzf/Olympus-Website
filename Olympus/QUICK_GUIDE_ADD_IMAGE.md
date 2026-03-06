# Quick Guide: Adding image1.jpg

## Option 1: Add to a Product Color

**Example: Add to Fluted Siding - Black**

1. Copy `image1.jpg` to: `images/fluted-siding/black/image1.jpg`

2. Open `product-images.js` and find the 'black' section under 'fluted-siding':

```javascript
'black': [
    'images/fluted-siding/black/image1.svg',  // Replace this line
    'images/fluted-siding/black/image2.svg',
    'images/fluted-siding/black/image3.svg',
],
```

3. Change the first line to:
```javascript
'black': [
    'images/fluted-siding/black/image1.jpg',  // Changed from .svg to .jpg
    'images/fluted-siding/black/image2.svg',
    'images/fluted-siding/black/image3.svg',
],
```

## Option 2: Add to Projects

**Example: Add to Fluted Siding Projects**

1. Copy `image1.jpg` to: `images/projects/fluted-siding/image1.jpg`

2. Open `projects-images.js` and find 'fluted-siding':

```javascript
'fluted-siding': [
    'images/projects/fluted-siding/project1.svg',
    'images/projects/fluted-siding/project2.svg',
    'images/projects/fluted-siding/project3.svg',
],
```

3. Add your image:
```javascript
'fluted-siding': [
    'images/projects/fluted-siding/image1.jpg',  // Add this line
    'images/projects/fluted-siding/project1.svg',
    'images/projects/fluted-siding/project2.svg',
    'images/projects/fluted-siding/project3.svg',
],
```

## All Available Folders:

**Product Colors:**
- `images/fluted-siding/black/`
- `images/fluted-siding/teak/`
- `images/fluted-siding/ipe/`
- `images/fluted-siding/charcoal/`
- `images/flat-siding/coffee/`
- `images/flat-siding/gray/`
- `images/flat-siding/ipe/`
- `images/flat-siding/teak/`
- `images/flat-siding/charcoal/`
- `images/decking/charcoal/`
- `images/decking/gray/`
- `images/decking/coffee/`
- `images/decking/ipe/`
- `images/decking/teak/`

**Projects:**
- `images/projects/fluted-siding/`
- `images/projects/flat-siding/`
- `images/projects/decking/`
