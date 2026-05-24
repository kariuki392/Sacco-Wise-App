# 🏦 Sacco-Wise App

Sacco-Wise is a modern, transparent digital platform designed to bring Savings and Credit Co-operative (SACCO) concepts into the digital age. By translating traditional SACCO workflows—such as member savings, shared capital accumulation, and micro-loans—into a seamless web experience, Sacco-Wise aims to eliminate operational stress, automate bookkeeping, and guarantee absolute financial transparency for all members.

---

## 🚀 Key Features

* **💼 Digital Member Portals:** Onboard members seamlessly, manage profile verification, and track individual savings balances in real time.
* **📈 Transparent Group Ledger:** Digital tracking of pool deposits, dividends distributions, and asset logs to prevent financial irregularities.
* **💸 Micro-Credit & Loan Pipelines:** Simple loan application submission interfaces, interest calculator widgets, and repayment tracking dashboards.
* **🛡️ Full-Stack Reliability:** Rigid client-side data type safety combined with structured database schema policies to safely manage cooperative financial assets.

---

## 🛠️ Built With

* **Frontend Framework:** [React](https://react.dev) (Single Page Application)
* **Language Platform:** [TypeScript](https://typescriptlang.org) (95.2% of codebase ensuring compile-time type checking)
* **Build Engine:** [Vite](https://vitejs.dev) (Rapid local development HMR and optimized asset bundling)
* **UI Components:** [shadcn/ui](https://shadcn.com) (Accessible, unstyled component primitives built on Radix UI)
* **Styling Framework:** [Tailwind CSS](https://tailwindcss.com) with PostCSS (Utility-first configuration)
* **Backend Database & Storage:** [Supabase](https://supabase.com) (PostgreSQL backend with custom `PLpgSQL` functions and triggers)
* **AI Prototyping Platform:** Built and managed via the [Lovable.dev](https://lovable.dev) generation ecosystem

---

## 📂 Codebase Directory Layout

```text
├── supabase/               # SQL migrations, database schemas, and configuration
├── public/                 # Static asset delivery directory (Icons, Logos, Images)
├── src/
│   ├── components/         # Reusable structural elements powered by shadcn/ui
│   └── ...                 # View layouts, dashboards, and reactive state stores
├── .env                    # Environment setup tracking your Supabase API keys
├── components.json         # Component library structural metadata for shadcn/ui
├── eslint.config.js        # JavaScript and TypeScript code style linter rules
├── index.html              # Base client entry document mounting point
├── tailwind.config.ts      # Global theme extensions, color schemes, and animations
├── tsconfig.json           # Global compilation configuration settings
└── vite.config.ts          # Local development environment runtime configuration
```

---

## 💻 Getting Started Locally

Follow these steps to spin up the development ecosystem on your personal computer:

### 1. Prerequisites
Ensure you have Node.js and its package manager installed:
* [Download Node.js](https://nodejs.org) (Version `18.x` or higher recommended)

### 2. Clone the Repository
```bash
git clone https://github.com
cd Sacco-Wise-App
```

### 3. Install Project Dependencies
```bash
npm install
```

### 4. Boot Up the Vite Local Server
```bash
npm run dev
```
Open your web browser and navigate to the localhost network string displayed in your console terminal (typically `http://localhost:5173`).

---

## ☁️ Continuous AI Sync (Lovable.dev)

This project remains connected to Lovable. 
* Any edits or text-prompt updates executed through your [Lovable Project Dashboard](https://lovable.dev) automatically generate commits directly to this GitHub repository.
* Pushing manually to this repository automatically refreshes the deployment previews on the Lovable platform.
