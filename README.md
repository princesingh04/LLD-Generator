# 🏗️ LLD Generator

Turn plain English problem statements into interview-ready class diagrams with beginner-friendly explanations.

![LLD Generator Preview](https://img.shields.io/badge/Status-Active-brightgreen)

## ✨ Features

- **📝 Natural Language Input** - Describe your system in plain English
- **📊 Auto-Generated Class Diagrams** - Powered by Gemini AI + Mermaid.js
- **💡 Beginner-Friendly Explanations** - Understand the design decisions
- **📦 Example Problems Gallery** - 6 pre-built LLD problems to practice
- **📖 Symbol Legend** - Learn diagram notation easily
- **📥 Export to PNG** - Save diagrams for later

## 🚀 Tech Stack

- **Frontend**: React + Vite + Tailwind CSS + Mermaid.js
- **Backend**: Django + Django REST Framework
- **AI**: Google Gemini API

## 📦 Installation

### Prerequisites
- Python 3.10+
- Node.js 18+
- Gemini API Key ([Get one here](https://makersuite.google.com/app/apikey))

### Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac

pip install -r requirements.txt

# Create .env file
echo GEMINI_API_KEY=your_api_key_here > .env

python manage.py migrate
python manage.py runserver
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## 🎯 Usage

1. Open `http://localhost:5173` in your browser
2. Click an example or type your own problem statement
3. Click "Generate Diagram"
4. Learn from the explanation and export your diagram!

## 📁 Project Structure

```
lld_generator/
├── backend/
│   ├── api/
│   │   ├── services/
│   │   │   ├── gemini_client.py   # AI integration
│   │   │   ├── lld_parser.py      # JSON parsing
│   │   │   └── mermaid_builder.py # Diagram generation
│   │   └── views.py               # API endpoints
│   └── lld_backend/               # Django settings
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ExampleProblems.jsx
│   │   │   ├── Legend.jsx
│   │   │   └── Mermaid.jsx
│   │   └── App.jsx
│   └── index.html
└── README.md
```

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## 📄 License

MIT License
