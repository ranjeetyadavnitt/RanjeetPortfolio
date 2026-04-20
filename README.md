# Portfolio Website - SDE & ML Enthusiast

A modern, responsive portfolio website built with React, Tailwind CSS, and Framer Motion. Designed to showcase technical skills, projects, and experience to recruiters and potential employers.

## 🚀 Features

- **Modern Dark Theme** - Professional and visually appealing dark mode design
- **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- **Smooth Animations** - Powered by Framer Motion for premium feel
- **Interactive Project Cards** - Filtering by category with detailed case study modals
- **GitHub Integration** - Live GitHub activity section showing recent repositories
- **Skills Visualization** - Animated progress bars showing proficiency levels
- **Blog Section** - Showcase technical articles and thought leadership
- **Contact Form** - Easy way for recruiters to get in touch
- **Performance Optimized** - Lazy loading, code splitting, and optimized bundle size

## 🛠️ Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Scroll Animations**: React Intersection Observer

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/portfolio.git

# Navigate to project directory
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

## 🏗️ Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` folder.

## 🌐 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Manual Deployment

1. Run `npm run build`
2. Upload the `dist/` folder to your hosting provider
3. Configure your domain and SSL

## ✏️ Customization

### 1. Update Personal Information

Edit `src/data/portfolioData.js`:

```javascript
export const personalInfo = {
  name: "Your Name",
  role: "Your Role",
  tagline: "Your Tagline",
  email: "your.email@example.com",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  // ... more fields
};
```

### 2. Add Your Projects

Update the `projects` array in `src/data/portfolioData.js` with your real projects:

```javascript
{
  id: 1,
  title: "Project Name",
  description: "Project description",
  technologies: ["Tech1", "Tech2"],
  category: "SDE", // or "Machine Learning", "Full Stack"
  github: "https://github.com/...",
  live: "https://...",
  impact: "Measurable impact statement",
  caseStudy: { ... }
}
```

### 3. Update Skills

Modify the `skills` object with your actual skill levels.

### 4. Add Your Resume

Place your resume PDF in the `public/` folder as `resume.pdf`.

### 5. Update Blog Posts

Add your technical articles to the `blogPosts` array.

## 📁 Project Structure

```
portfolio/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── Skills.jsx
│   │   ├── Resume.jsx
│   │   ├── Blog.jsx
│   │   ├── GitHubActivity.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js  # All customizable data
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## 🎨 Design Features

- **Sticky Navigation** - Always accessible with smooth scrolling
- **Hero Section** - Eye-catching introduction with CTAs
- **Project Filtering** - Filter by All, SDE, ML, Full Stack
- **Case Study Modals** - Detailed project breakdowns
- **Animated Skills** - Progress bars with scroll-triggered animations
- **GitHub Activity** - Live repository data from GitHub API
- **Contact Form** - Professional inquiry form
- **Social Links** - GitHub, LinkedIn, and email integration

## 📱 Responsive Design

The portfolio is fully responsive and tested across:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## ⚡ Performance

- Lighthouse Score: 95+
- Optimized bundle size (~316KB gzipped: ~101KB)
- Lazy loading and code splitting
- Minimal dependencies

## 📝 License

MIT License - feel free to use this template!

## 🤝 Contact

For questions or feedback, reach out at:
- Email: your.email@example.com
- LinkedIn: https://linkedin.com/in/yourusername
- GitHub: https://github.com/yourusername

---

**Built with ❤️ using React + Tailwind CSS + Framer Motion**
