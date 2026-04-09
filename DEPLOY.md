# 🚀 Deploying Athrix to Vercel

This project is optimized for high-performance deployment on **Vercel**. It uses Next.js 14+ with the App Router and Tailwind CSS v4.

## 📦 Option 1: Deploy via GitHub (Recommended)

1.  **Push your code** to a GitHub repository:
    ```bash
    git init
    git add .
    git commit -m "Initialize Athrix Landing Page"
    git remote add origin https://github.com/your-username/athrix-landing-page.git
    git push -u origin main
    ```
2.  **Import to Vercel**:
    *   Log in to [vercel.com](https://vercel.com).
    *   Click **"Add New"** > **"Project"**.
    *   Select your GitHub repository.
    *   Vercel will automatically detect **Next.js**.
    *   Click **"Deploy"**.

## 🛠️ Option 2: Deploy via Vercel CLI

1.  **Install Vercel CLI**:
    ```bash
    npm i -g vercel
    ```
2.  **Deploy**:
    ```bash
    vercel
    ```
    *Follow the prompts to link your account and project.*
3.  **Production Deploy**:
    ```bash
    vercel --prod
    ```

## ⚙️ Project Configuration

*   **Framework Preset**: Next.js
*   **Build Command**: `npm run build`
*   **Install Command**: `npm install`
*   **Root Directory**: `./`

## 💎 Premium Features Included
- **Stitch MCP Optimization**: Custom "Neural Prism" design system applied.
- **Glassmorphism**: Hardware-accelerated backdrop filters.
- **Motion**: Framer Motion orchestrating high-end entry animations.
- **SEO**: Fully configured `layout.tsx` with metadata and Outfit/Space Grotesk typography.

---

**Built with Athrix Engineering.**
