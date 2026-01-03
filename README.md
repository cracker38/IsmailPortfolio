# Portfolio Website - Niri

A modern, fully responsive personal portfolio website built with React.js, featuring dark/light mode, smooth animations, and a professional design.

## 🚀 Features

- **Modern UI/UX**: Clean, professional design with smooth animations
- **Dark/Light Mode**: Toggle between themes with persistent storage
- **Fully Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: Powered by Framer Motion for engaging interactions
- **Component-Based Architecture**: Reusable, maintainable React components
- **Performance Optimized**: Lazy loading, code splitting, and optimized rendering
- **SEO Friendly**: React Helmet for meta tags and SEO optimization
- **Accessibility**: ARIA labels, keyboard navigation, and semantic HTML

## 📋 Sections

1. **Home/Hero**: Animated hero section with typing effect
2. **About**: Professional bio with profile image and tech stack
3. **Skills**: Categorized skills with animated progress bars
4. **Projects**: Project showcase with filtering and modal details
5. **Experience**: Timeline of work experience and education
6. **Services**: Service offerings with feature lists
7. **Testimonials**: Client testimonials carousel
8. **Contact**: Contact form with EmailJS integration and social links

## 🛠️ Tech Stack

- **React 18** - UI library
- **React Router DOM** - Routing
- **Framer Motion** - Animations
- **Tailwind CSS** - Styling
- **React Icons** - Icon library
- **EmailJS** - Email service integration
- **React Helmet Async** - SEO management
- **Vite** - Build tool

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portifolioniri
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

5. Preview production build:
```bash
npm run preview
```

## ⚙️ Configuration

### EmailJS Setup

To enable the contact form, you need to configure EmailJS:

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create a service and template
3. Update the Contact component (`src/components/Contact.jsx`) with your credentials:
   - Replace `YOUR_SERVICE_ID`
   - Replace `YOUR_TEMPLATE_ID`
   - Replace `YOUR_PUBLIC_KEY`

### Customization

- **Personal Information**: Update data files in `src/data/`
- **Colors**: Modify `tailwind.config.js` for theme colors
- **Content**: Edit component files to update text and images
- **Social Links**: Update URLs in Contact and Footer components

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Navbar.jsx
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Experience.jsx
│   ├── Services.jsx
│   ├── Testimonials.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── contexts/            # React contexts
│   └── ThemeContext.jsx
├── hooks/               # Custom hooks
│   ├── useScroll.js
│   └── useTypingEffect.js
├── data/                # Data files
│   ├── skills.js
│   ├── projects.js
│   ├── experience.js
│   ├── testimonials.js
│   └── services.js
├── App.jsx              # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## 🎨 Customization Guide

### Changing Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: {
    // Your custom colors
  }
}
```

### Adding Projects

Edit `src/data/projects.js` to add or modify projects:

```javascript
{
  id: 7,
  title: 'Your Project',
  description: 'Project description',
  image: 'path/to/image',
  technologies: ['React', 'Node.js'],
  category: 'fullstack',
  github: 'https://github.com/...',
  demo: 'https://demo.com',
  featured: true,
}
```

### Updating Skills

Edit `src/data/skills.js` to modify skill categories and levels.

### Modifying Experience

Edit `src/data/experience.js` to update work experience, education, and certifications.

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Niri**
- Portfolio: [Your Portfolio URL]
- GitHub: [Your GitHub]
- LinkedIn: [Your LinkedIn]

## 🙏 Acknowledgments

- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [React Icons](https://react-icons.github.io/react-icons/)

---

Built with ❤️ using React.js




