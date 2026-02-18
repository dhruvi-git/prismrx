# PrismRX - AI-Powered Polypharmacy Safety Analysis

PrismRX is an AI-driven clinical decision support tool designed to predict potential drug interactions and side effects. It leverages advanced AI algorithms to analyze drug combinations and provide actionable insights for healthcare professionals.  

> ⚠️ **Disclaimer:** This tool is for educational and research purposes only. Always consult a qualified healthcare professional before making any clinical decisions.

---

## Features

- **Drug Interaction Analysis:** Predicts potential side effects when multiple drugs are taken together.
- **Search History:** Save and retrieve previous drug analyses.
- **Real-time AI Analysis:** Instant predictions using AI.
- **Visual Results:** Clear and interactive display of risks, insights, and timelines.
- **Export Functionality:** Download your analysis as a JSON file.
- **Responsive Design:** Works seamlessly across devices.

---

## Tech Stack

- **Frontend:** React, TypeScript, Tailwind CSS
- **Icons & UI:** lucide-react, custom UI components
- **Backend:** Supabase Functions (serverless AI endpoint)
- **Data Storage:** LocalStorage for search history
- **Hosting:** GitHub Pages / Vercel / Netlify (optional)

---

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/PrismRX.git
   ```
2. Navigate to the project folder:
   cd PrismRX

3. Install Dependencies:
   npm install

4. Start the development server:
   npm run dev

---

## Usage
1. Select at least 2 drugs using the Drug Selector.
2. Click Analyze Interactions to generate AI predictions.
3. View results, key insights, and interaction timelines.
4. Export the analysis for further reference.
5. Use the Search History to revisit previous analyses.

## Folder Structure

PrismRX/

├─ src/

│  ├─ assets/           # Images and icons

│  ├─ components/       # React components (Hero, DrugSelector, PredictionResults, etc.)

│  ├─ hooks/            # Custom hooks

│  ├─ integrations/     # Supabase client setup

│  └─ pages/            # Main app pages

├─ public/              # Static assets

├─ tailwind.config.js

├─ package.json

└─ README.md


## Contributing
1. Contributions are welcome!
2. Fork the repository
3. Create a new branch (git checkout -b feature/YourFeature)
4. Make your changes and commit (git commit -m "Add feature")
5. Push to the branch (git push origin feature/YourFeature)
6. Open a Pull Request

## Authors
Harsh Bavaskar & Dhruvi Jain



