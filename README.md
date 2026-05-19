# 🧘 Mindful Minute

A full-stack mindfulness platform that helps users practice meditation, breathing exercises, journaling, and emotional awareness with AI-powered personalization and gamification.

![React](https://img.shields.io/badge/React-18-blue)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![MongoDB](https://img.shields.io/badge/MongoDB-6+-brightgreen)
![License](https://img.shields.io/badge/License-ISC-yellow)

## ✨ Features

### Core Features
- 🧘 **Guided Meditation** - Curated meditation sessions with categories
- 🌬️ **Breathing Exercises** - Box breathing, 4-7-8 technique, and more
- 📔 **Journaling** - Daily reflections with prompts
- 😊 **Mood Tracking** - Emoji-based mood logging with history visualization
- 🤖 **AI Assistant** - Personalized suggestions based on mood

### Gamification
- 🔥 Streak tracking
- 🏆 Achievement badges
- 📈 Level & XP system
- 🏅 Leaderboard

### Technical Features
- 🔐 JWT Authentication
- 👤 Role-based access (User/Admin)
- 🌙 Dark/Light mode
- 📱 Mobile-first responsive design
- ♿ Accessibility (ARIA, reduced motion)

## 🛠️ Tech Stack

### Frontend
- React 18 (Functional Components)
- Tailwind CSS
- Framer Motion
- React Router v6
- Recharts
- Context API

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Express Validator

## 📁 Project Structure

```
Mindful_Minute/
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── modals/      # Modal components
│       │   ├── ui/          # Reusable UI components
│       │   └── layout/      # Layout components
│       ├── pages/           # Page components
│       ├── context/         # React Context providers
│       ├── hooks/           # Custom hooks
│       ├── services/        # API services
│       └── utils/           # Utility functions
│
└── backend/
    ├── config/              # Database config
    ├── controllers/         # Route controllers
    ├── middleware/          # Auth, validation, error handling
    ├── models/              # Mongoose models
    ├── routes/              # API routes
    └── services/            # Business logic
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/mindful-minute.git
cd mindful-minute
```

2. **Setup Backend**
```bash
cd backend
npm install
# Create .env file (copy from .env.example)
npm run dev
```

3. **Setup Frontend**
```bash
cd frontend
npm install
npm start
```

### Environment Variables

**Backend (.env)**
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mindful_minute
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
OPENAI_API_KEY=your_api_key
```

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Get profile |
| PUT | `/api/auth/profile` | Update profile |

### Moods
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/moods` | Get mood history |
| POST | `/api/moods` | Log mood |
| PUT | `/api/moods/:id` | Update mood |
| DELETE | `/api/moods/:id` | Delete mood |

### Journals
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/journals` | Get entries |
| POST | `/api/journals` | Create entry |
| PUT | `/api/journals/:id` | Update entry |
| DELETE | `/api/journals/:id` | Delete entry |

### Sessions
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/sessions` | Get sessions |
| POST | `/api/sessions` | Save session |
| GET | `/api/sessions/stats` | Get stats |

### AI
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai/meditation-suggestion` | Get meditation suggestion |
| POST | `/api/ai/affirmation` | Get affirmation |
| POST | `/api/ai/stress-relief` | Get stress relief tips |

## 🎨 Modal Architecture

The app uses a centralized Modal Manager with Context API:

```jsx
// Opening a modal
const { openModal } = useModal();
openModal(MODAL_TYPES.MOOD_SELECTION, { data });

// Available modals
- AuthModal (login/signup/forgot)
- MoodSelectionModal
- BreathingPatternModal
- JournalEntryModal
- AISuggestionModal
- AchievementModal
- ProfileSettingsModal
```

## 🎯 Interview Talking Points

1. **State Management** - Used Context API for global state (Auth, Theme, Modal, Mindfulness)
2. **Modal Architecture** - Centralized modal system with stack support
3. **Authentication** - JWT with protected routes and role-based access
4. **Performance** - Lazy loading, code splitting, memoization
5. **Accessibility** - ARIA labels, keyboard navigation, reduced motion
6. **API Design** - RESTful with validation, error handling, rate limiting

## 📝 License

ISC License

## 👤 Author

Built as a portfolio project demonstrating full-stack development skills.
