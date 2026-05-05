# Ashwini Chavan - Portfolio Website

A modern, professional portfolio website showcasing my expertise as a Full Stack Developer specializing in the MERN stack.

## 🚀 Live Demo

[View Live Portfolio](https://ashwinichavan.dev) *(Replace with actual domain)*

## ✨ Features

- **Modern Design**: Clean, professional design with dark theme and gradient accents
- **Responsive Layout**: Fully responsive design that works on all devices
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **Interactive Elements**: Hover effects, smooth scrolling, and dynamic interactions
- **SEO Optimized**: Meta tags, structured data, and performance optimized
- **Fast Loading**: Optimized build with Vite for lightning-fast performance

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Icons**: React Icons
- **Build Tool**: Vite
- **Deployment**: Ready for Vercel, Netlify, or any static hosting

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.tsx      # Navigation with scroll progress
│   └── Footer.tsx      # Footer with links and info
├── sections/           # Page sections
│   ├── Home.tsx        # Hero section with animations
│   ├── About.tsx       # About me with profile info
│   ├── Skills.tsx      # Skills showcase with progress bars
│   ├── Experience.tsx  # Work experience timeline
│   ├── Projects.tsx    # Projects grid with filtering
│   ├── Education.tsx   # Education and certifications
│   └── Contact.tsx     # Contact form and information
├── types/              # TypeScript type definitions
├── utils/              # Constants and utilities
├── assets/             # Static assets
└── App.tsx            # Main application component
```

## 🎨 Design Features

### Color Palette
- **Primary**: Blue (#0ea5e9) - Professional and trustworthy
- **Secondary**: Purple (#a855f7) - Creative and modern
- **Accent**: Green (#10b981) - Success and growth
- **Background**: Dark gray (#111827) - Modern and easy on eyes

### Typography
- **Primary Font**: Inter - Clean and readable
- **Secondary Font**: Poppins - Modern and friendly
- **Accent Font**: Sora - Elegant and professional

### Animations
- Smooth page transitions
- Hover effects on interactive elements
- Scroll-triggered animations
- Loading animations
- Floating elements in hero section

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ashwini-chavan/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## 📝 Customization

### Personal Information
Update your personal information in `src/utils/constants.ts`:

```typescript
export const personalInfo = {
  name: 'Your Name',
  role: 'Your Role',
  location: 'Your Location',
  email: 'your.email@example.com',
  // ... other info
}
```

### Projects
Add your projects in `src/utils/constants.ts`:

```typescript
export const projects: Project[] = [
  {
    id: '1',
    title: 'Your Project',
    description: 'Project description',
    image: '/projects/project.jpg',
    technologies: ['React', 'Node.js'],
    liveUrl: 'https://yourproject.com',
    githubUrl: 'https://github.com/yourusername/project',
    category: 'fullstack'
  }
]
```

### Skills
Update your skills in `src/utils/constants.ts`:

```typescript
export const skills: Skill[] = [
  {
    name: 'React.js',
    icon: 'FaReact',
    category: 'frontend',
    proficiency: 90
  }
]
```

### Colors and Styling
Modify the color scheme in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    500: '#0ea5e9', // Your primary color
  },
  secondary: {
    500: '#a855f7', // Your secondary color
  }
}
```

## 📧 Contact Form Setup

The contact form is currently set up with a placeholder. To enable actual email sending:

1. **EmailJS Setup** (Recommended)
   ```bash
   npm install @emailjs/browser
   ```
   
   Update the contact form in `src/sections/Contact.tsx` with your EmailJS credentials.

2. **Backend API** (Alternative)
   Create a backend endpoint to handle form submissions and update the form handler.

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify
3. Or connect your GitHub repository

### Other Platforms
The built files in the `dist` directory can be deployed to any static hosting service.

## 📱 Performance

- **Lighthouse Score**: 95+ across all metrics
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Contact

**Ashwini Chavan**
- Email: ashwini.chavan@example.com
- LinkedIn: [ashwini-chavan](https://linkedin.com/in/ashwini-chavan)
- GitHub: [ashwini-chavan](https://github.com/ashwini-chavan)

---

⭐ If you found this portfolio helpful, please give it a star on GitHub!

