# G3sha AI - 2026

Welcome to **G3sha AI**! This is a modernized, free-to-use AI SaaS platform powered by Google Gemini and Hugging Face. Originally based on the Genius platform, it has been stripped of complex payment logic and bulky database dependencies to provide a lightweight, blazingly fast AI experience.

## ✨ Key Features

- **💬 Conversation AI (Google Gemini 2.5 Flash)**: Experience lightning-fast, intelligent conversational responses with the latest Gemini model.
- **💻 Code Generation AI (Google Gemini 2.5 Flash)**: Generate, refactor, and debug code snippets using advanced reasoning.
- **🎨 Image Generation AI (Hugging Face / FLUX.1)**: Create stunning, high-definition images using the state-of-the-art FLUX.1 models via Hugging Face.
- **🚀 Zero Friction**: Removed all Stripe subscription requirements and Prisma database dependencies. No waitlists, no credits—just pure AI.
- **🔐 Secure Auth (Clerk)**: Industry-standard authentication for all users.
- **⚡ Next.js 14**: Built with the latest Next.js App Router for optimal performance.

## 🛠️ Tech Stack

- **Framework**: [Next.js 14 (App Router)](https://nextjs.org/)
- **AI Models**: Google Gemini 2.5 Flash, Hugging Face (FLUX.1-schnell)
- **Styling**: Tailwind CSS, Shadcn UI
- **Auth**: Clerk
- **Icons**: Lucide React
- **Client State**: Zustand

## 🔑 Environment Variables

To run G3sha AI locally, you need a `.env` file with the following keys:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# Google Gemini API
GEMINI_API_KEY=your_gemini_api_key

# Hugging Face API
HUGGING_FACE_TOKEN=your_hugging_face_token
```

## 🚀 Getting Started

Follow these steps to get your own instance of G3sha AI running:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/vsanthoshraj/g3sha_ai.git
   cd g3sha_ai
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment**:
   Create a `.env` file in the root directory and add your API keys (see [Environment Variables](#-environment-variables)).

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000) to start generating!

## 🤝 Contribution

Contributions to the G3sha AI project are welcome! Feel free to open an issue or submit a pull request.

## 📜 License

Created for open-source exploration. © 2026 G3sha AI.
