# 🏥 MediGuide - Your AI Medication Companion


> **Transform complex medical prescriptions into clear, actionable guidance. Stay connected with your care team and never miss a dose.**

MediGuide is a comprehensive medication management platform that bridges the gap between complex medical instructions and patient understanding. Built for the SIES Hackathon, it leverages AI to decode prescriptions, create smart schedules, track adherence, and connect patients with their care circle.


### 👨‍💻 **Meet Team Bug Buster**

Our passionate team of developers dedicated to revolutionizing healthcare through technology:

- **🚀 Naeem Shaikh** - Full-Stack Developer & AI Integration Specialist
- **💻 Yugan Kamble** - Frontend Developer & UI/UX Designer  
- **🔧 Zahid Khan** - Backend Developer & Database Architect
- **⚡ Rehan Shaikh** - DevOps Engineer & System Integration Expert


## 🌟 Key Features

### 📋 **Prescription Decoder**
- **AI-Powered Translation**: Convert medical jargon into plain English instructions
- **Multiple Input Methods**: Upload images, PDFs, or paste text directly
- **OCR Integration**: Extract text from prescription images using Tesseract.js
- **Smart Parsing**: Understand dosage, frequency, and special instructions

### ⏰ **Smart Medication Scheduler**
- **Automatic Schedule Generation**: Parse medical frequencies (BID, TID, QID, etc.)
- **Google Calendar Integration**: Sync medication reminders with your calendar
- **Customizable Timing**: Adjust schedules to fit your daily routine
- **Meal Considerations**: Account for food requirements and timing

### 📊 **Adherence Tracker**
- **Real-time Monitoring**: Track medication intake and missed doses
- **Visual Progress**: Beautiful charts and progress indicators
- **Streak Tracking**: Gamify medication adherence
- **Historical Data**: View long-term adherence patterns

### 👥 **Care Circle Integration**
- **Family Dashboard**: Dedicated caretaker portal for monitoring
- **Real-time Alerts**: Notify caregivers of missed doses
- **HIPAA Compliant**: Secure, encrypted data sharing
- **Emergency Contacts**: Escalation system for critical situations

### 🔒 **Security & Privacy**
- **End-to-End Encryption**: All medical data is encrypted
- **HIPAA Compliance**: Meets healthcare privacy standards
- **Secure Authentication**: Protected access to sensitive information
- **Audit Logging**: Complete activity tracking

## 🚀 Tech Stack

### **Frontend Architecture**
- **React 18.3.1** - Modern UI library with hooks and concurrent features for optimal performance
- **TypeScript 5.8.3** - Type-safe development ensuring robust code quality and developer experience
- **Vite 5.4.19** - Lightning-fast build tool with HMR (Hot Module Replacement) for rapid development
- **Tailwind CSS 3.4.17** - Utility-first CSS framework for responsive and consistent styling
- **shadcn/ui** - Beautiful, accessible component library built on Radix UI primitives

### **AI & Machine Learning**
- **@google/generative-ai** - Google's Gemini AI for intelligent prescription analysis and natural language processing
- **tesseract.js** - Client-side OCR (Optical Character Recognition) for prescription image text extraction
- **pdfjs-dist** - PDF parsing and text extraction capabilities for digital prescriptions

### **Integration & APIs**
- **googleapis** - Google Calendar API integration for seamless medication scheduling
- **react-router-dom** - Client-side routing for smooth single-page application navigation
- **@tanstack/react-query** - Powerful data fetching and state management for API interactions

### **Data Visualization & UI**
- **recharts** - Responsive chart library for adherence tracking and progress visualization
- **lucide-react** - Beautiful, customizable icon library with 1000+ icons
- **sonner** - Modern toast notification system for user feedback
- **date-fns** - Comprehensive date utility library for medication scheduling

### **Development & Quality Assurance**
- **ESLint** - Code linting and formatting for consistent code quality
- **PostCSS & Autoprefixer** - CSS processing and vendor prefix automation
- **TypeScript ESLint** - TypeScript-specific linting rules and best practices

## 📦 Installation & Setup

### Prerequisites
- **Node.js** (v18 or higher) - [Install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- **npm** or **yarn** package manager
- **Git** for version control

### Quick Start

```bash
# Clone the repository
git clone <YOUR_GIT_URL>
cd main-old

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your API keys and configuration

# Start development server
npm run dev
```



## 🎯 Usage Guide

### 1. **Decode a Prescription**
1. Navigate to the "Decode" tab
2. Upload a prescription image or paste text
3. Let AI analyze and translate the medical instructions
4. Review the plain English translation
5. Optionally create a medication schedule

### 2. **Create Medication Schedule**
1. Go to the "Schedule" tab
2. Connect your Google Calendar (optional)
3. Set your preferred start time
4. Generate automatic reminders
5. Customize timing based on your routine

### 3. **Track Adherence**
1. Use the "Track" tab to log medication intake
2. Mark doses as taken, missed, or snoozed
3. View your adherence statistics
4. Monitor weekly and monthly trends

### 4. **Manage Care Circle**
1. Access the "Care Circle" tab
2. Invite family members or caregivers
3. Set up emergency contacts
4. Configure alert preferences
5. Share adherence reports

### Google Calendar Integration
1. Create a Google Cloud Project
2. Enable the Google Calendar API
3. Create OAuth 2.0 credentials
4. Add your domain to authorized origins
5. Update environment variables

### AI Configuration
1. Get a Gemini API key from Google AI Studio
2. Configure rate limits and usage quotas
3. Set up content filtering preferences
