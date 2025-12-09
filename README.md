# 🚀 Next.js + Tailwind + MongoDB Template

A production-ready GitHub template for Next.js 14 applications with Tailwind CSS, MongoDB, and complete CI/CD pipeline.

## ✨ Features

- ⚡ **Next.js 14** with App Router
- 🎨 **Tailwind CSS** with dark mode support
- 🗄️ **MongoDB** with Mongoose ODM
- ✅ **TypeScript** for type safety
- 🔧 **ESLint + Prettier** for code quality
- 🐳 **Docker** for containerization
- 🧪 **Jest + Testing Library** for testing
- 🔄 **GitHub Actions CI/CD** with Vercel previews
- 📱 **Responsive design** out of the box
- 🔐 **Authentication utilities** ready
- 🌙 **Dark mode** support

## 🚀 Quick Start

### 1. Create New Repository
Click "Use this template" button on GitHub.

### 2. Clone and Setup
```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
npm install
3. Environment Setup
bash
cp .env.example .env.local
# Edit .env.local with your values
4. Start Development
bash
# With npm
npm run dev

# Or with Docker
npm run docker:dev
📁 Project Structure
text
src/
├── app/              # Next.js app router pages
├── components/       # Reusable React components
├── lib/             # Utilities and configurations
├── models/          # MongoDB models
├── actions/         # Server actions
└── types/           # TypeScript definitions
🛠️ Available Scripts
npm run dev - Start development server

npm run build - Build for production

npm start - Start production server

npm run lint - Run ESLint

npm run test - Run Jest tests

npm run type-check - TypeScript type checking

npm run db:seed - Seed database with sample data

npm run docker:dev - Start Docker containers

npm run docker:stop - Stop Docker containers

🌐 Deployment
Vercel (Recommended)
Push to GitHub

Connect repository on Vercel

Add environment variables

Automatic deployments on push

Docker
bash
npm run docker:build
docker-compose up -d
🔧 CI/CD Pipeline
This template includes GitHub Actions workflows:

CI Pipeline: Runs on every push/PR

Type checking

Linting

Testing

Build verification

CD Pipeline:

Preview deployments for every PR

Production deployments on main branch push

Automatic Vercel preview URLs in PR comments

📦 Environment Variables
See .env.example for all required variables:

Variable	Description	Required
MONGODB_URI	MongoDB connection string	Yes
NEXTAUTH_SECRET	Secret for authentication	Yes
NEXTAUTH_URL	URL of your application	Yes
🧪 Testing
bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
📄 License
MIT License - see LICENSE file for details.

🤝 Contributing
Fork the repository

Create a feature branch

Make your changes

Submit a pull request

📞 Support
For issues and questions, please open an issue on GitHub.

Happy Coding! 🎉
