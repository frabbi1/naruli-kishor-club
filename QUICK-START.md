# Quick Start Guide

Get your Naruli Kishore Club website up and running in minutes!

## ⚡ Fast Setup (3 Steps)

### 1️⃣ Install Dependencies
```bash
cd club-website
npm install
```

### 2️⃣ Start Development Server
```bash
npm start
```

### 3️⃣ Open in Browser
Navigate to: `http://localhost:4200`

That's it! 🎉

## 📝 First Steps After Setup

### Update Club Information
1. Open `src/assets/data/club-info.json`
2. Update the club details:
   - Name (English and Bengali)
   - Description
   - Contact information
   - Social media links
3. Save the file and refresh your browser

### Add Your First Member
1. Open `src/assets/data/members.json`
2. Modify the first member's details
3. Add a photo to `src/assets/images/members/`
4. Update the `photo` path in JSON
5. Save and refresh

### Customize Colors (Optional)
1. Open `tailwind.config.js`
2. Modify colors under `theme.extend.colors`
3. Save and the changes will auto-reload

## 🎯 Common Tasks

### Adding a New Activity
```bash
# 1. Add photos to folder
src/assets/images/activities/

# 2. Edit activities.json
src/assets/data/activities.json

# 3. Add new activity object with photos array
```

### Testing the Join Form
1. Navigate to `/join` page
2. Fill out the form
3. Submit
4. Check browser's localStorage to see stored requests

### Changing Theme Colors
The main colors are in `tailwind.config.js`:
- **Primary**: Club's main color (#800020)
- **Secondary**: Supporting color (#2C5F7C)
- **Accent**: Highlight color (#D4AF37)

## 🔍 Project Structure Overview

```
club-website/
├── src/
│   ├── app/              # Application code
│   │   ├── models/       # Data types
│   │   ├── services/     # Business logic
│   │   ├── ui-core/      # Reusable components
│   │   └── pages/        # Page components
│   └── assets/
│       ├── data/         # 📄 EDIT THESE JSON FILES
│       └── images/       # 🖼️ ADD IMAGES HERE
├── tailwind.config.js    # 🎨 Colors & styling
└── README.md             # Full documentation
```

## 💡 Tips

- **Live Reload**: Changes auto-reload in the browser
- **JSON Format**: Be careful with commas in JSON files
- **Image Paths**: Always use `/assets/images/...` format
- **Bengali Text**: Use the `.bengali` class for Bengali content

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Use a different port
ng serve --port 4201
```

### Changes Not Showing
1. Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
2. Clear browser cache
3. Restart dev server

### Build Errors
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

## 📚 Next Steps

1. ✅ Customize club information
2. ✅ Add all members
3. ✅ Add activities with photos
4. ✅ Test the join form
5. ✅ Customize colors (optional)
6. ✅ Build for production: `npm run build`
7. ✅ Deploy to hosting service

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy Options
- **Vercel**: Connect GitHub repo (easiest)
- **Netlify**: Drag & drop `dist/club-website/browser` folder
- **Firebase**: `firebase deploy`

## 📞 Need Help?

Check these files:
- `README.md` - Complete documentation
- `IMAGES-GUIDE.md` - How to add images
- `src/assets/data/*.json` - Example data structure

## 🎉 You're Ready!

Your club website is ready to be customized. Start by updating the JSON files in `src/assets/data/` with your club's actual information.

Happy building! 🚀

