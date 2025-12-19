# Domain Analyzer & Valuator

A comprehensive web application for domain traders to analyze and evaluate domain names using AI-powered insights.

## Features

- **Single Domain Analysis**: Get detailed evaluation including:
  - Investment score (1-100)
  - Estimated monetary value
  - Linguistic analysis (memorability, pronunciation, spelling)
  - Brand strength assessment
  - Target market identification
  
- **Batch Domain Comparison**: Compare multiple domains side-by-side
- **AI-Powered**: Leverages Gemini 2.5 Flash for intelligent analysis
- **Modern UI**: Built with Next.js 16, React 19, and Tailwind CSS

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **AI**: Google Gemini 2.5 Flash API
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 20+ installed
- Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

### Local Development

1. Clone the repository:
```bash
git clone <your-repo-url>
cd domain-analyze
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Add your Gemini API key to `.env.local`:
```
GEMINI_API_KEY=your_actual_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment on Vercel

### Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/domain-analyze)

### Manual Deployment

1. **Push to GitHub**:
   - Create a new repository on GitHub
   - Push your code:
   ```bash
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**:
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Configure Environment Variables**:
   - In Vercel project settings, go to "Environment Variables"
   - Add the following variable:
     - **Name**: `GEMINI_API_KEY`
     - **Value**: Your Gemini API key
     - **Environment**: Production, Preview, Development

4. **Deploy**:
   - Click "Deploy"
   - Wait for the build to complete
   - Your app will be live at `https://your-project.vercel.app`

### Post-Deployment Verification

After deployment, verify:
- [ ] Application loads successfully
- [ ] Domain analysis works (test with a domain like "google.com")
- [ ] No console errors in browser DevTools
- [ ] API responses are correct
- [ ] UI renders properly on mobile and desktop

## Project Structure

```
domain-analyze/
├── src/
│   ├── app/              # Next.js app router pages
│   │   ├── api/          # API routes
│   │   └── analyze/      # Analysis page
│   ├── components/       # React components
│   └── lib/              # Utilities and configurations
├── public/               # Static assets
└── .env.example          # Environment variables template
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Google Gemini API key for AI analysis | Yes |

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## License

MIT
