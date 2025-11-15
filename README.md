# 🍳 Snap-Recipe: AI-Powered Recipe Generator

Transform your ingredients into delicious meals with AI-powered recipe suggestions. Upload a photo of your ingredients or type them in, and get personalized recipes tailored to your dietary preferences.

## ✨ Features

### 🤖 AI-Powered Ingredient Recognition
- Upload photos of ingredients and let AI identify them automatically
- Manual text input for ingredients
- Ingredient detection using Google Gemini 2.5 Flash

### 🔍 Smart Recipe Matching
- Generates recipes based on available ingredients
- 20+ pre-loaded recipes covering multiple cuisines
- AI-powered recipe generation for custom ingredient combinations
- Instant recipe suggestions

### 🥗 Dietary Filters
- Vegetarian
- Vegan
- Gluten-Free
- Pescatarian
- Easily filter recipes by multiple dietary preferences

### 📋 Detailed Recipe Information
- Cooking time and prep time
- Difficulty levels (Easy, Medium, Hard)
- Servings information
- Complete ingredient lists with measurements
- Step-by-step instructions
- Nutritional information (calories, protein, carbs, fat)
- Cuisine type classification

### 🎨 Beautiful, Responsive Design
- Warm amber/orange tones for appetite appeal
- Fresh green accents for healthy vibes
- Mobile-first responsive design
- Smooth animations and elegant shadows
- Intuitive user interface

### ⭐ User Engagement
- Rate recipes (1-5 stars)
- Save favorite recipes
- Track user preferences

## 🛠 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **UI Components**: Radix UI
- **State Management**: React Query
- **Routing**: React Router
- **Backend**: Supabase (PostgreSQL + Edge Functions)
- **AI**: Google Gemini 2.5 Flash (via Supabase AI)
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **Notifications**: Sonner

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm (or use [nvm](https://github.com/nvm-sh/nvm#installing-and-updating))
- Git

### Installation

```bash
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to project directory
cd snap-recipe

# Step 3: Install dependencies
npm install

# Step 4: Set up environment variables
cp .env.example .env.local
# Fill in your Supabase credentials in .env.local
```

### Environment Variables

Create a `.env` file with the following:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_key
VITE_SUPABASE_PROJECT_ID=your_project_id
```

### Development

```bash
# Start development server
npm run dev

# The app will be available at http://localhost:8080
```

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
snap-recipe/
├── src/
│   ├── components/        # Reusable React components
│   │   ├── ui/           # shadcn/ui components
│   │   ├── DietaryFilters.tsx
│   │   ├── IngredientInput.tsx
│   │   ├── RecipeCard.tsx
│   │   └── RecipeGrid.tsx
│   ├── pages/            # Page components
│   │   ├── Index.tsx     # Main home page
│   │   └── NotFound.tsx  # 404 page
│   ├── hooks/            # Custom React hooks
│   ├── integrations/     # External service integrations
│   │   └── supabase/     # Supabase client setup
│   ├── lib/              # Utility functions
│   ├── App.tsx           # Main App component
│   ├── main.tsx          # React DOM entry
│   └── index.css         # Global styles & design tokens
├── supabase/             # Supabase configuration
│   ├── migrations/       # Database migrations
│   └── functions/        # Edge functions
├── public/               # Static assets
├── tailwind.config.ts    # Tailwind configuration
├── vite.config.ts        # Vite configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies
```

## 🤖 AI Capabilities

### Ingredient Recognition
The app uses **Google Gemini 2.5 Flash** for multimodal AI tasks:
- Analyzes uploaded ingredient photos
- Identifies ingredients automatically
- Extracts ingredient lists from images
- Fast and cost-effective processing

### Recipe Generation
- Generates recipes based on your ingredients
- Respects dietary preferences
- Creates customized meal suggestions
- Provides complete recipes with instructions

## 🎯 How to Use

### Finding Recipes

1. **Add Ingredients**
   - Upload a photo of your ingredients OR
   - Type ingredients manually in the input field
   - Click "Add" to include in your list

2. **Apply Filters**
   - Select dietary preferences (vegetarian, vegan, etc.)
   - Filter by cuisine type if desired

3. **Search for Recipes**
   - Click "Find Recipes" button
   - Browse suggested recipes
   - View detailed information for each recipe

### Managing Recipes

- **View Details**: Click any recipe card to see complete information
- **Rate Recipe**: Give recipes 1-5 stars
- **Save Favorite**: Star recipes to save them for later
- **Share**: Share recipes with others

## 🍜 Pre-loaded Recipes

The app comes with 20+ recipes including:
- Classic Margherita Pizza
- Chicken Stir-Fry
- Avocado Toast
- Spaghetti Carbonara
- Greek Salad
- Beef Tacos
- Vegetable Curry
- Pad Thai
- And many more!

Each recipe includes detailed nutritional information and step-by-step instructions.

## 📊 Database Schema

### Recipes Table
Stores recipe information with ingredients, instructions, nutritional data, and dietary tags.

### User Favorites Table
Tracks recipes saved by users for quick access.

### User Ratings Table
Stores recipe ratings (1-5 stars) submitted by users.

## 🔐 Security

- Row-level security (RLS) policies on all database tables
- User data protection with authentication
- Safe AI processing through Supabase edge functions
- No sensitive data exposure

## 🚢 Deployment

Deploy to your preferred platform:

### Vercel (Recommended)
```bash
npm run build
# Then connect your GitHub repo to Vercel
```

### Netlify
```bash
npm run build
# Deploy the dist/ folder to Netlify
```

### Traditional Hosting
```bash
npm run build
# Deploy dist/ folder to any static hosting service
```