# Image Placement Guide for Nailed with Ivaa Website

## 📁 Folder Structure

Create the following folders in your project:

```
nailed-with-ivaa/
└── public/
    ├── logo.png (Your logo image)
    ├── hero/
    │   └── hero-image.jpg (Main hero section image)
    └── gallery/
        ├── nail-1.jpg
        ├── nail-2.jpg
        ├── nail-3.jpg
        ├── nail-4.jpg
        ├── nail-5.jpg
        ├── nail-6.jpg
        ├── nail-7.jpg
        └── nail-8.jpg
```

## 🖼️ Image Requirements

### Logo (logo.png)
- **Location**: `public/logo.png`
- **Recommended Size**: 200x200px
- **Format**: PNG with transparent background
- **Usage**: Navbar, favicon, loading screen

### Hero Image (hero-image.jpg)
- **Location**: `public/hero/hero-image.jpg`
- **Recommended Size**: 800x800px
- **Format**: JPG or PNG
- **Usage**: Main hero section showcase
- **Tip**: Use a high-quality image of your best nail art work

### Gallery Images (nail-1.jpg to nail-8.jpg)
- **Location**: `public/gallery/`
- **Recommended Size**: 600x600px (square)
- **Format**: JPG or PNG
- **Usage**: Gallery showcase section
- **Tip**: Choose 8 of your best nail art designs showing variety

## 🔧 How to Add Images

### Step 1: Create Folders
Run these commands in your terminal:

```bash
cd d:/application/nailed-with-ivaa
mkdir public\hero
mkdir public\gallery
```

### Step 2: Add Your Images
1. Copy your logo to `public/logo.png`
2. Copy your hero image to `public/hero/hero-image.jpg`
3. Copy 8 gallery images to `public/gallery/` (named nail-1.jpg through nail-8.jpg)

### Step 3: Update the Code

After adding images, you need to update two files:

#### Update Hero.jsx
Replace the placeholder in `src/components/Hero.jsx` around line 110:

**Find:**
```jsx
<div className="aspect-square bg-gradient-to-br from-secondary to-accent/50 rounded-2xl flex items-center justify-center">
  <div className="text-center text-white">
    <Sparkles size={64} className="mx-auto mb-4" />
    <p className="text-2xl font-serif">Your Nail Art</p>
    <p className="text-lg">Showcase Image</p>
  </div>
</div>
```

**Replace with:**
```jsx
<img
  src="/hero/hero-image.jpg"
  alt="Nailed with Ivaa - Beautiful Nail Art"
  className="w-full h-full object-cover rounded-2xl"
/>
```

#### Update Gallery.jsx
Replace the gallery items in `src/components/Gallery.jsx` around line 10:

**Find:**
```jsx
const galleryItems = [
  { id: 1, category: "Gel Polish", alt: "Beautiful gel polish design" },
  // ... rest of items
];
```

**Replace with:**
```jsx
const galleryItems = [
  { id: 1, category: "Gel Polish", alt: "Beautiful gel polish design", image: "/gallery/nail-1.jpg" },
  { id: 2, category: "Extensions", alt: "Elegant nail extensions", image: "/gallery/nail-2.jpg" },
  { id: 3, category: "Nail Art", alt: "Intricate nail art", image: "/gallery/nail-3.jpg" },
  { id: 4, category: "Russian Mani", alt: "Russian manicure", image: "/gallery/nail-4.jpg" },
  { id: 5, category: "Gel Polish", alt: "Colorful gel polish", image: "/gallery/nail-5.jpg" },
  { id: 6, category: "Extensions", alt: "Long nail extensions", image: "/gallery/nail-6.jpg" },
  { id: 7, category: "Nail Art", alt: "Creative nail art", image: "/gallery/nail-7.jpg" },
  { id: 8, category: "Russian Mani", alt: "Premium Russian mani", image: "/gallery/nail-8.jpg" },
];
```

And update the gallery item rendering around line 50:

**Find:**
```jsx
<div className="absolute inset-0 flex items-center justify-center">
  <ImageIcon className="text-white/50" size={48} />
</div>
```

**Replace with:**
```jsx
<img
  src={item.image}
  alt={item.alt}
  className="w-full h-full object-cover"
/>
```

## 📝 Quick Copy-Paste Updates

### For Hero.jsx (Line ~110)
```jsx
<div className="relative bg-white/50 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
  <div className="aspect-square rounded-2xl overflow-hidden">
    <img
      src="/hero/hero-image.jpg"
      alt="Nailed with Ivaa - Beautiful Nail Art"
      className="w-full h-full object-cover"
    />
  </div>
</div>
```

### For Gallery.jsx (Complete gallery items array)
```jsx
const galleryItems = [
  { id: 1, category: "Gel Polish", alt: "Beautiful gel polish design", image: "/gallery/nail-1.jpg" },
  { id: 2, category: "Extensions", alt: "Elegant nail extensions", image: "/gallery/nail-2.jpg" },
  { id: 3, category: "Nail Art", alt: "Intricate nail art", image: "/gallery/nail-3.jpg" },
  { id: 4, category: "Russian Mani", alt: "Russian manicure", image: "/gallery/nail-4.jpg" },
  { id: 5, category: "Gel Polish", alt: "Colorful gel polish", image: "/gallery/nail-5.jpg" },
  { id: 6, category: "Extensions", alt: "Long nail extensions", image: "/gallery/nail-6.jpg" },
  { id: 7, category: "Nail Art", alt: "Creative nail art", image: "/gallery/nail-7.jpg" },
  { id: 8, category: "Russian Mani", alt: "Premium Russian mani", image: "/gallery/nail-8.jpg" },
];
```

### For Gallery.jsx (Gallery item rendering - Line ~50)
```jsx
<motion.div
  key={item.id}
  initial={{ opacity: 0, scale: 0.8 }}
  animate={isInView ? { opacity: 1, scale: 1 } : {}}
  transition={{ delay: 0.5 + index * 0.1 }}
  whileHover={{ scale: 1.05, zIndex: 10 }}
  onClick={() => setSelectedImage(item)}
  className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group"
>
  <img
    src={item.image}
    alt={item.alt}
    className="w-full h-full object-cover"
  />
  <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
    <div className="absolute bottom-4 left-4 right-4">
      <p className="text-white font-medium">{item.category}</p>
      <p className="text-white/80 text-sm">{item.alt}</p>
    </div>
  </div>
</motion.div>
```

## 🎨 Image Optimization Tips

1. **Compress Images**: Use tools like TinyPNG or Squoosh to reduce file size
2. **Proper Dimensions**: Keep images at recommended sizes to ensure fast loading
3. **Consistent Style**: Use similar lighting and backgrounds for gallery images
4. **High Quality**: Use high-resolution images for professional appearance
5. **File Names**: Use descriptive names (e.g., gel-polish-pink.jpg)

## ✅ Checklist

- [ ] Create `public/hero` folder
- [ ] Create `public/gallery` folder
- [ ] Add logo.png to public folder
- [ ] Add hero-image.jpg to public/hero folder
- [ ] Add 8 gallery images (nail-1.jpg to nail-8.jpg) to public/gallery folder
- [ ] Update Hero.jsx with image code
- [ ] Update Gallery.jsx with image paths
- [ ] Test website to ensure all images load correctly

## 🚀 After Adding Images

1. Save all files
2. The website will automatically reload (hot reload)
3. Check that all images display correctly
4. Verify images look good on mobile devices

---

Need help? Contact the developer or refer to the main README.md file.
