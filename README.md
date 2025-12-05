# Naruli Kishore Club Website

A modern, responsive club portfolio website built with Angular 20 and Tailwind CSS. This website showcases club information, members, activities, and provides a membership application form.

## 🎨 Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Dynamic Content**: All content loaded from JSON files for easy updates
- **Bilingual Support**: English and Bengali language support throughout
- **Modern UI**: Beautiful, trendy design with smooth animations
- **Image Viewer**: Full-screen image viewing with navigation
- **Reusable Components**: Custom UI component library for consistency
- **Activity Management**: Categorized activities (Current, Past, Future)
- **Membership Form**: Easy-to-use application form with validation

## 🎨 Color Scheme

- **Primary**: #800020 (Burgundy/Maroon)
- **Secondary**: #2C5F7C (Deep Teal Blue)
- **Accent**: #D4AF37 (Gold)
- **Background**: #F5F5F5 (Off-White)
- **Text**: #333333 (Charcoal)
- **Highlight**: #E8B4B8 (Dusty Rose)

## 📁 Project Structure

```
club-website/
├── src/
│   ├── app/
│   │   ├── models/              # TypeScript interfaces
│   │   ├── services/            # Data services
│   │   ├── ui-core/             # Reusable UI components
│   │   │   ├── button.component.ts
│   │   │   ├── input.component.ts
│   │   │   ├── textarea.component.ts
│   │   │   ├── select.component.ts
│   │   │   ├── modal.component.ts
│   │   │   ├── card.component.ts
│   │   │   └── image-viewer.component.ts
│   │   └── pages/               # Page components
│   │       ├── header/
│   │       ├── footer/
│   │       ├── home/
│   │       ├── members/
│   │       ├── activities/
│   │       ├── activity-detail/
│   │       └── join/
│   ├── assets/
│   │   ├── data/                # JSON data files
│   │   │   ├── club-info.json
│   │   │   ├── members.json
│   │   │   ├── activities.json
│   │   │   └── testimonials.json
│   │   └── images/              # Image assets
│   │       ├── home/
│   │       ├── members/
│   │       └── activities/
│   └── styles.css               # Global styles with Tailwind
└── tailwind.config.js           # Tailwind configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

1. Navigate to the project directory:
```bash
cd club-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:4200
```

## 📝 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run watch` - Build and watch for changes
- `npm test` - Run unit tests

## 🗂️ Data Management

All website content is managed through JSON files in `src/assets/data/`:

### Club Information
Edit `club-info.json` to update:
- Club name and tagline
- Description
- Contact information
- Social media links

### Members
Edit `members.json` to add/update members:
- Name (English and Bengali)
- Position
- Current occupation
- Contact details
- Bio

### Activities
Edit `activities.json` to manage activities:
- Title and description
- Cover photo and gallery
- Date and location
- Activity type (current/past/future)
- Detailed sections

### Testimonials
Edit `testimonials.json` to add/update testimonials:
- Name and designation
- Message (English and Bengali)
- Photo

## 🖼️ Adding Images

1. Place images in the appropriate folder:
   - Home page images: `src/assets/images/home/`
   - Member photos: `src/assets/images/members/`
   - Activity photos: `src/assets/images/activities/`

2. Update the JSON files with the image paths:
```json
{
  "photo": "/assets/images/members/member-1.jpg"
}
```

## 🎨 UI Components

The project includes a set of reusable UI components in `src/app/ui-core/`:

- **Button**: Customizable button with variants (primary, secondary, accent, outline)
- **Input**: Text input with validation and error handling
- **Textarea**: Multi-line text input with Bengali support
- **Select**: Dropdown select component
- **Modal**: Popup modal for dialogs
- **Card**: Container component with hover effects
- **Image Viewer**: Full-screen image viewer with navigation

### Example Usage

```typescript
import { ButtonComponent, CardComponent } from './ui-core';

// In template
<app-button variant="primary" size="lg">Click Me</app-button>
<app-card hoverable="true" shadow="lg">Content here</app-card>
```

## 🌐 Pages

1. **Home** (`/`)
   - Hero section with club information
   - About section
   - Testimonials
   - Recent activities preview

2. **Members** (`/members`)
   - Grid layout of all club members
   - Detailed member cards with contact info

3. **Activities** (`/activities`)
   - Filterable activities (All, Current, Past, Future)
   - Activity cards with quick info

4. **Activity Detail** (`/activities/:id`)
   - Detailed activity information
   - Photo gallery with full-screen viewer
   - Sectioned content

5. **Join Our Club** (`/join`)
   - Membership application form
   - Bilingual input fields
   - Form validation
   - Success confirmation

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Customization

### Changing Colors

Edit `tailwind.config.js` to modify the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        DEFAULT: '#800020',
        dark: '#600018',
        light: '#A0002A',
      },
      // ... more colors
    }
  }
}
```

### Adding New Pages

1. Create a new component in `src/app/pages/`
2. Add a route in `src/app/app.routes.ts`
3. Update the navigation in `header.component.ts`

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Deployment Options

- **Vercel**: Deploy directly from GitHub
- **Netlify**: Drag and drop the `dist/` folder
- **Firebase Hosting**: Use Firebase CLI
- **GitHub Pages**: Use `angular-cli-ghpages`

## 📄 License

This project is licensed under the ISC License.

## 👥 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Support

For issues or questions, please contact:
- Email: info@narulikishoreclub.org
- Phone: +880 1234-567890

## 🙏 Acknowledgments

- Angular Team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Google Fonts for Inter and Noto Sans Bengali fonts

---

Built with ❤️ for Naruli Kishore Club
