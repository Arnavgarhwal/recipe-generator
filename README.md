# Recipe Genie - AI-Powered Recipe Generator

A modern, responsive recipe generator website that uses Google Gemini API to create delicious recipes based on available ingredients. Built with React, Node.js, and Express.

## Features

- 🍳 **AI Recipe Generation**: Generate recipes using Google Gemini API based on available ingredients
- 🔍 **Smart Search**: Search recipes by name, ingredients, or dietary preferences
- 🏷️ **Filter System**: Filter recipes by dietary restrictions (vegetarian, vegan, gluten-free, etc.)
- 💾 **Save Recipes**: Save your favorite recipes to your profile
- 🛒 **Grocery Lists**: Create and manage grocery lists from recipe ingredients
- 🎲 **Surprise Me**: Get random recipe suggestions based on your preferences
- 🌙 **Dark Mode**: Toggle between light and dark themes
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- 🖨️ **Print Recipes**: Print recipe details for offline use

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Framer Motion (animations)
- Lucide React (icons)
- React Hot Toast (notifications)
- CSS3 with modern design system

### Backend
- Node.js
- Express.js
- Google Gemini AI API
- CORS enabled
- RESTful API design

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API key

## Setup Instructions

### 1. Clone the Repository
```bash
git clone <repository-url>
cd recipe-genie
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install

# Return to root
cd ..
```

### 3. Environment Configuration

Create a `.env` file in the `server` directory:

```bash
cd server
```

Create `.env` file with the following content:
```
PORT=5000
GEMINI_API_KEY=your_google_gemini_api_key_here
MONGODB_URI=mongodb://localhost:27017/recipe-genie
JWT_SECRET=your_jwt_secret_here
```

### 4. Get Google Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Create a new API key
4. Copy the API key and replace `your_google_gemini_api_key_here` in the `.env` file

### 5. Start the Application

#### Option 1: Run Both Servers (Recommended)
```bash
npm run dev
```

This will start both the backend server (port 5000) and frontend development server (port 3000) concurrently.

#### Option 2: Run Servers Separately

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

### 6. Access the Application

Open your browser and navigate to:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Recipes
- `GET /api/recipes` - Get all recipes with filtering and pagination
- `GET /api/recipes/:id` - Get specific recipe details
- `POST /api/generate-recipes` - Generate recipes using AI
- `GET /api/surprise-me` - Get random recipe

### User Features
- `GET /api/user/saved-recipes` - Get user's saved recipes
- `POST /api/user/save-recipe` - Save a recipe
- `GET /api/user/grocery-list` - Get user's grocery list
- `POST /api/user/add-to-grocery-list` - Add items to grocery list

## Project Structure

```
recipe-genie/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── index.js           # Main server file
│   ├── .env              # Environment variables
│   └── package.json
├── package.json           # Root package.json
└── README.md
```

## Usage

### Generating Recipes with AI

1. Click "Generate Recipe with AI" on the homepage
2. Enter your available ingredients
3. Select dietary preferences (optional)
4. Choose cuisine preference (optional)
5. Click "Generate Recipes"
6. View and save your AI-generated recipes

### Using the Surprise Me Feature

1. Navigate to "Surprise Me" page
2. Select your dietary preferences
3. Click "Another Surprise" to get new random recipes

### Managing Your Profile

1. Go to "Profile" page
2. View your saved recipes
3. Manage your grocery list
4. Add/remove items from grocery list

## Customization

### Adding New Dietary Tags
Edit the `dietaryTags` array in `client/src/pages/Home.js` and `client/src/components/RecipeGenerator.js`.

### Modifying AI Prompts
Update the prompt in `server/index.js` in the `/api/generate-recipes` endpoint.

### Styling
All styles are in CSS files with modern design tokens. Modify colors, spacing, and other design elements in the respective CSS files.

## Troubleshooting

### Common Issues

1. **API Key Error**: Make sure your Google Gemini API key is correctly set in the `.env` file
2. **Port Already in Use**: Change the PORT in `.env` file if port 5000 is occupied
3. **CORS Issues**: The backend is configured with CORS, but ensure the frontend is running on the correct port

### Getting Help

If you encounter any issues:
1. Check the browser console for frontend errors
2. Check the terminal for backend errors
3. Ensure all dependencies are installed
4. Verify your API key is valid

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Google Gemini AI for recipe generation capabilities
- Unsplash for food images
- The React and Node.js communities for excellent documentation 