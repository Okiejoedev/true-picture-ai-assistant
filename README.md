# HealthAI Assistant 🏥

A beautiful, AI-powered health assistant website with user authentication and real AI assistant images. Users can sign up, log in, and have personalized health consultations with our AI assistant.

## ✨ Features

- 🔐 **User Authentication**: Secure signup and login system with JWT tokens
- 🤖 **Real AI Assistant**: Professional medical AI assistants with real images
- 💬 **Smart Chat Interface**: Beautiful, responsive chat with typing indicators
- 📱 **Mobile Responsive**: Works perfectly on all devices
- 🗃️ **Conversation History**: View and continue previous health consultations
- 🎨 **Professional Design**: Health-themed UI with modern aesthetics
- 🔒 **Secure Sessions**: Token-based authentication with session management

## 🛠️ Technology Stack

- **Frontend**: Next.js 15 with TypeScript & Tailwind CSS
- **UI Components**: shadcn/ui component library
- **Database**: Prisma ORM with SQLite
- **Authentication**: JWT tokens with bcrypt password hashing
- **AI Integration**: z-ai-web-dev-sdk for health consultations
- **Animations**: Framer Motion for smooth interactions
- **Icons**: Lucide React

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ or Bun
- A Z-AI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/healthai-assistant.git
   cd healthai-assistant
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Z-AI API key:
   ```env
   DATABASE_URL="file:../db/custom.db"
   JWT_SECRET="your-super-secret-jwt-key"
   ZAI_API_KEY="your-actual-z-ai-api-key"
   ```

4. **Set up the database**
   ```bash
   bun run db:push
   ```

5. **Run the development server**
   ```bash
   bun run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts      # Login API
│   │   │   └── signup/route.ts     # Signup API
│   │   ├── chat/route.ts           # Chat API with AI
│   │   └── conversations/route.ts  # Conversation history API
│   ├── auth/
│   │   ├── login/page.tsx          # Login page
│   │   └── signup/page.tsx         # Signup page
│   ├── conversations/page.tsx      # Conversation history
│   ├── page.tsx                    # Main chat interface
│   ├── layout.tsx                  # Root layout
│   └── globals.css                 # Global styles
├── components/ui/                   # shadcn/ui components
├── lib/
│   ├── auth.ts                     # Authentication utilities
│   ├── db.ts                       # Prisma client
│   └── utils.ts                    # Utility functions
└── hooks/                          # Custom React hooks

prisma/
└── schema.prisma                   # Database schema

public/
├── ai-assistant-female.png         # Female AI assistant image
├── ai-assistant-male.png           # Male AI assistant image
├── health-logo.png                 # Health logo
└── favicon.ico                     # Site favicon
```

## 🗄️ Database Schema

The application uses the following main models:

- **User**: User accounts with authentication
- **Session**: Active user sessions
- **Conversation**: Chat sessions between users and AI
- **Message**: Individual chat messages
- **HealthProfile**: User health information (for future features)
- **HealthTopic**: Health-related categories and information

## 🔐 Authentication

The application uses JWT-based authentication:

- **Signup**: Users create accounts with email, name, and password
- **Login**: JWT tokens are issued upon successful authentication
- **Session Management**: Tokens are stored in localStorage and verified on API calls
- **Security**: Passwords are hashed using bcrypt

## 🤖 AI Integration

The health assistant uses the z-ai-web-dev-sdk with a specialized health-focused prompt:

- Emphasizes safety and professional medical advice
- Provides general wellness and preventive care information
- Always recommends professional consultation for serious concerns
- Covers nutrition, exercise, sleep, stress management, and more

## 📱 Features in Detail

### Authentication Pages
- Beautiful signup and login forms with validation
- Password visibility toggle
- Error handling and user feedback
- Responsive design for all devices

### Chat Interface
- Real-time messaging with typing indicators
- Random AI assistant image selection (male/female)
- Message history and timestamps
- Professional medical disclaimer

### Conversation History
- View all previous health consultations
- Message counts and timestamps
- Continue previous conversations
- Clean, organized layout

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Import your GitHub repository in Vercel
   - Add environment variables in Vercel dashboard
   - Deploy!

### Environment Variables for Production

Make sure to set these in your deployment platform:

```env
DATABASE_URL="your-production-database-url"
JWT_SECRET="your-secure-jwt-secret"
ZAI_API_KEY="your-production-z-ai-api-key"
NEXTAUTH_URL="https://your-domain.com"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Important Disclaimer

This AI assistant provides general health information and is **not a substitute for professional medical advice, diagnosis, or treatment**. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.

## 🙏 Acknowledgments

- [Z-AI](https://z.ai/) for providing the AI API
- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Next.js](https://nextjs.org/) for the amazing framework
- [Prisma](https://www.prisma.io/) for the excellent ORM
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

---

Made with ❤️ by [Your Name]