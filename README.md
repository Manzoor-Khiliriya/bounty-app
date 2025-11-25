# 🌟 Multi-Step Bounty Form — Assignment README
## ■ Project Overview
This project is a multi-step form flow with live validation, reusable components, and a clean React
architecture.
Features:
- Step based form (1 → 2 → 3 → Confirmation → Result Page)
- Live validation while typing
- Reusable UI components (Button, Input, Card, etc.)
- Organized folder structure with hooks, utils, context
- Fully responsive UI
## ■ Technology Stack
- **React + Vite**
- **Tailwind CSS**
- **React Router**
- **Context API**
## ■ Folder Structure
```
/src
│── App.jsx                # Main router configuration
│── main.jsx               # React entry file
│
├── components/
│   ├── Forms/
│   │     ├── Input.jsx
│   │     ├── Textarea.jsx
│   │     ├── Dropdown.jsx
│   │     ├── RadioGroup.jsx
│   │     ├── Toggle.jsx
│   │     └── Button.jsx
│   └── Sidebar.jsx         # Step indicator sidebar
│
├── context/
│   └── BountyContext.jsx   # Stores all multi-step state data
│
├── pages/
│   ├── Step1Basic.jsx
│   ├── Step2Rewards.jsx
│   ├── Step3Backer.jsx
│   ├── Confirmation.jsx
│   ├── Result.jsx
│   └── NotFound.jsx        # 404 fallback
│
├── utils/
│   └── validators.js       # Step-wise validation functions
│
└── index.css           # Tailwind base styles
```
## ■ Setup & Run
```
npm install
npm run dev
```
## ■ Production Build
```
npm run build
npm run preview
```
## ■ Live Deployment
👉 Live Demo: (https://bounty-app-six.vercel.app/)
## ■ Assumptions / Notes
- Form validates on typing + submit
- User must complete all steps
- State resets after result page
