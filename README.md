# 🌱 Vegan Food Delivery - Authentication Module

A modern, responsive authentication system built with **Next.js 14**, featuring a beautiful UI with multi-language support.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react)

---

## ✨ Features

### 🔐 Authentication Pages
- **Login** - Clean, modern login form with email/password validation
- **Register** - Full registration flow with password strength meter
- **Forgot Password** - Multi-step password recovery (Email → OTP → Reset)

### 🌍 Multi-Language Support
- English 🇺🇸
- Arabic 🇸🇦 (RTL supported)
- French 🇫🇷
- German 🇩🇪
- Spanish 🇪🇸

### 🎨 UI/UX Highlights
- Responsive design (mobile-first)
- Beautiful image sliders on auth pages
- Smooth animations and transitions
- Accessible (ARIA labels, keyboard navigation)
- Dark/Light mode ready

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/ammaryasserothman/Vegan-Food-Delivery.git

# Navigate to directory
cd Vegan-Food-Delivery

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/          # Login page
│   │   ├── register/       # Registration page
│   │   └── forgot-password/ # Password recovery
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Redirect to login
│   └── globals.css         # Global styles
├── components/
│   ├── Button.tsx          # Reusable button
│   ├── Input.tsx           # Form input component
│   ├── Logo.tsx            # App logo
│   ├── Icons.tsx           # SVG icons
│   ├── LanguageSwitcher.tsx # Language dropdown
│   ├── HelpButton.tsx      # Help/support button
│   └── PasswordStrengthMeter.tsx
└── context/
    └── LanguageContext.tsx # i18n translations
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 14 | React framework with App Router |
| TypeScript | Type safety |
| CSS Modules | Scoped styling |
| Google Fonts | Inter & Poppins typography |

---

## 📸 Screenshots

### Login Page
Beautiful split-screen design with animated image carousel.

### Register Page  
Complete registration with real-time password strength feedback.

### Forgot Password
Multi-step recovery flow with smart email app detection.

---

## 📝 License

This project is for educational/portfolio purposes.

---

## 👤 Author

**Ammar Yasser Othman**
- GitHub: [@ammaryasserothman](https://github.com/ammaryasserothman)
