# Ovrizon Technologies - Business Website

A modern, responsive business website built with the MERN stack for **Ovrizon Technologies Pvt. Ltd.** - an IT solutions company specializing in web development, cloud solutions, AI & automation, and training programs.

## 🚀 Features

- **Modern UI/UX** with Material-UI v5 and Framer Motion animations
- **Responsive Design** for mobile, tablet, and desktop
- **Interactive Animations** and smooth transitions
- **Contact Form** with MongoDB integration
- **Careers Page** with job listings
- **Blog/Insights** section with CRUD operations
- **Portfolio Showcase** with project details
- **Client Testimonials** with carousel
- **Professional Branding** with custom logo integration

## 🛠️ Tech Stack

### Frontend
- **React** with Vite
- **Material-UI v5** for UI components
- **Framer Motion** for animations
- **React Router v6** for navigation
- **Axios** for API calls
- **Swiper** for carousels

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **Joi** for validation
- **Helmet** for security
- **CORS** for cross-origin requests

## 📁 Project Structure

```
ovrizon/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── data/           # Static assets (logo, etc.)
│   │   └── App.jsx         # Main app component
│   └── package.json
├── server/                 # Express backend
│   ├── src/
│   │   ├── models/         # MongoDB models
│   │   ├── routes/         # API routes
│   │   └── index.js        # Server entry point
│   └── package.json
├── package.json            # Root package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/ovrizon-technologies-website.git
   cd ovrizon-technologies-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create `server/.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ovrizon
   CLIENT_ORIGIN=http://localhost:5173
   ```

4. **Start the development servers**
   ```bash
   npm start
   ```

This will start both the frontend (http://localhost:5173) and backend (http://localhost:5000) concurrently.

### Individual Commands

- **Frontend only**: `npm --prefix client run dev`
- **Backend only**: `npm --prefix server run dev`
- **Production build**: `npm run start:prod`

## 📱 Pages & Features

### 🏠 **Homepage**
- Animated hero section with gradient backgrounds
- Floating elements and smooth animations
- Call-to-action buttons

### 📋 **Services**
- 5 service cards with icons and descriptions
- Animated hover effects
- Feature lists for each service

### 🏢 **Industries**
- 8 industry sectors with detailed information
- Performance statistics
- Color-coded themes

### 💼 **Careers**
- Job listings with requirements
- Salary information and experience levels
- Company benefits showcase

### 💬 **Testimonials**
- Client testimonials with ratings
- Swiper carousel with navigation
- Professional avatars and company info

### 🎯 **Portfolio**
- Project showcase with images
- Technology stacks and results
- Interactive hover effects

### 📝 **Blog/Insights**
- CRUD operations for blog posts
- Rich content management
- Responsive design

### 📞 **Contact**
- Contact form with validation
- MongoDB integration
- Success/error notifications

## 🎨 Design Features

- **Gradient Backgrounds** with brand colors
- **Glass-morphism** effects
- **Smooth Animations** with Framer Motion
- **Responsive Grid** layouts
- **Interactive Hover** effects
- **Professional Typography**
- **Brand-consistent** color scheme

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Build the frontend: `npm --prefix client run build`
2. Deploy the `client/dist` folder
3. Set environment variable: `VITE_API_URL=your-backend-url`

### Backend (Railway/Heroku)
1. Set environment variables in your hosting platform
2. Deploy the server folder
3. Update frontend API URL

## 📄 API Endpoints

- `GET/POST /api/leads` - Contact form submissions
- `GET/POST/PUT/DELETE /api/jobs` - Job listings
- `GET/POST/PUT/DELETE /api/posts` - Blog posts
- `GET /api/health` - Health check

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -m 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📞 Contact

**Ovrizon Technologies Pvt. Ltd.**
- Email: hello@ovrizon.com
- Phone: +91 99999 99999
- Location: Pune, Maharashtra, India

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ by Ovrizon Technologies

