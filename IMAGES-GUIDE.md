# Image Assets Guide

This guide helps you add images to the website properly.

## 📁 Image Directory Structure

```
src/assets/images/
├── home/
│   ├── testimonial-1.jpg
│   ├── testimonial-2.jpg
│   └── testimonial-3.jpg
├── members/
│   ├── member-1.jpg
│   ├── member-2.jpg
│   ├── member-3.jpg
│   ├── member-4.jpg
│   ├── member-5.jpg
│   └── member-6.jpg
└── activities/
    ├── sports-2025-cover.jpg
    ├── sports-2025-1.jpg
    ├── sports-2025-2.jpg
    ├── sports-2025-3.jpg
    ├── sports-2025-4.jpg
    ├── cultural-2024-cover.jpg
    ├── cultural-2024-1.jpg
    ├── cultural-2024-2.jpg
    ├── cultural-2024-3.jpg
    ├── cultural-2024-performance-1.jpg
    ├── cultural-2024-performance-2.jpg
    ├── blood-donation-cover.jpg
    ├── blood-donation-1.jpg
    ├── blood-donation-2.jpg
    ├── education-cover.jpg
    ├── education-1.jpg
    ├── education-2.jpg
    └── education-3.jpg
```

## 📐 Recommended Image Sizes

### Member Photos
- **Size**: 400x400 pixels (square)
- **Format**: JPG or PNG
- **File size**: < 200KB
- **Aspect ratio**: 1:1

### Testimonial Photos (Optional)
- **Size**: 300x300 pixels (square)
- **Format**: JPG or PNG
- **File size**: < 150KB
- **Aspect ratio**: 1:1

### Activity Cover Photos
- **Size**: 1200x675 pixels (landscape)
- **Format**: JPG
- **File size**: < 500KB
- **Aspect ratio**: 16:9

### Activity Gallery Photos
- **Size**: 800x800 pixels (square) or 800x600 pixels (landscape)
- **Format**: JPG
- **File size**: < 400KB each
- **Aspect ratio**: 1:1 or 4:3

## 🖼️ Adding Images

### Step 1: Prepare Your Images
1. Resize images to recommended dimensions
2. Optimize images using tools like:
   - [TinyPNG](https://tinypng.com/)
   - [ImageOptim](https://imageoptim.com/)
   - [Squoosh](https://squoosh.app/)
3. Use descriptive filenames (e.g., `member-john-doe.jpg`)

### Step 2: Place Images in Correct Folder
- Member photos → `src/assets/images/members/`
- Testimonial photos → `src/assets/images/home/`
- Activity photos → `src/assets/images/activities/`

### Step 3: Update JSON Files

#### For Members (`src/assets/data/members.json`):
```json
{
  "id": "7",
  "name": "John Doe",
  "photo": "/assets/images/members/member-john-doe.jpg",
  "position": "Member",
  ...
}
```

#### For Testimonials (`src/assets/data/testimonials.json`):
```json
{
  "id": "4",
  "name": "John Doe",
  "photo": "/assets/images/home/testimonial-john-doe.jpg",
  ...
}
```

#### For Activities (`src/assets/data/activities.json`):
```json
{
  "id": "5",
  "title": "New Event",
  "coverPhoto": "/assets/images/activities/new-event-cover.jpg",
  "photos": [
    "/assets/images/activities/new-event-1.jpg",
    "/assets/images/activities/new-event-2.jpg",
    "/assets/images/activities/new-event-3.jpg"
  ],
  ...
}
```

## 🎨 Image Optimization Tips

1. **Use appropriate format**:
   - JPG for photos
   - PNG for graphics with transparency
   - WebP for modern browsers (optional)

2. **Compress images**:
   - Balance quality vs file size
   - Target < 200KB for thumbnails
   - Target < 500KB for full-size images

3. **Use consistent naming**:
   - Lowercase letters
   - Hyphens instead of spaces
   - Descriptive names

4. **Responsive images** (Future Enhancement):
   - Consider creating multiple sizes
   - Use srcset for better performance

## 🔄 Updating Existing Images

1. Replace the image file in the appropriate folder
2. Keep the same filename, or
3. Update the path in the corresponding JSON file

## ⚠️ Important Notes

- Always use forward slashes (/) in image paths
- Paths are relative to the `src/assets/` directory
- Image paths in JSON should start with `/assets/`
- Test images display correctly after adding/updating
- Keep backups of original high-resolution images

## 📷 Where to Get Stock Photos (If Needed)

For placeholder or stock photos, you can use:
- [Unsplash](https://unsplash.com/) - Free high-quality images
- [Pexels](https://pexels.com/) - Free stock photos
- [Pixabay](https://pixabay.com/) - Free images and videos

## 🚀 Quick Start Example

To add a new member with photo:

1. Save member photo as `src/assets/images/members/new-member.jpg`
2. Open `src/assets/data/members.json`
3. Add new member object:
```json
{
  "id": "7",
  "name": "New Member",
  "photo": "/assets/images/members/new-member.jpg",
  "position": "Member",
  "currentOccupation": "Engineer",
  "joinedYear": 2024
}
```
4. Save and refresh the website

That's it! The new member will appear on the Members page.

