# Developer's Dictionary

The **Developer's Dictionary** is a blazing-fast, modern web application designed for software and web developers to easily search, explore, and understand technical terminology. Built with a stunning Neo-Brutalist design, it makes learning technical concepts both interactive and visually engaging.

## ✨ Features

- **Blazing Fast Search**: Utilizes MongoDB's advanced text indexing for instantaneous search results.
- **Neo-Brutalist Aesthetics**: A highly custom UI built with TailwindCSS v4 featuring bold borders, stark shadows, and high-contrast colors.
- **Interactive UI**: Includes a custom typewriter animation for search placeholders that intelligently jumps between conceptually distant topics.
- **Full-Stack Architecture**: Built entirely on Next.js App Router, eliminating the need for a separate backend server.
- **Server-Side Rendering (SSR)**: Dynamic term pages are rendered server-side for optimal performance and SEO.
- **Keyboard Navigation**: Full support for keyboard navigation within search results (Up/Down arrows + Enter).

## 🛠 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **UI Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [TailwindCSS v4](https://tailwindcss.com/)
- **Database**: [MongoDB](https://www.mongodb.com/)
- **ODM**: [Mongoose](https://mongoosejs.com/)
- **Fonts**: Space Grotesk & JetBrains Mono

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

- Node.js (v18.17 or higher)
- npm, yarn, or pnpm
- A MongoDB cluster (e.g., MongoDB Atlas) or a local instance

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/smakthe/developers-dictionary.git
   cd developers-dictionary
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Create a `.env` file in the root directory and add your MongoDB connection string. You must define the `MONGODB_URI` for the application to boot.

   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/your-db-name?retryWrites=true&w=majority
   ```

4. **Run the development server:**

   ```bash
   npm run dev
   ```

5. **Open the app:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📂 Project Structure

- `/app`: Next.js App Router containing pages, layouts, and API routes.
  - `/app/api`: Serverless API endpoints (e.g., search logic).
  - `/app/term/[term]`: Dynamic Server Components fetching directly from MongoDB for individual definitions.
- `/components`: Reusable React Client Components (e.g., `SearchBar`, `SearchTerms`).
- `/models`: Mongoose database schemas (e.g., `Term.ts`).
- `/lib`: Utility functions and database connection management.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.
