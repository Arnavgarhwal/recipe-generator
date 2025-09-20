const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Google Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Sample recipe data for demonstration
const sampleRecipes = [
  {
    id: 1,
    name: "Spaghetti Carbonara",
    description: "Classic Italian pasta dish with eggs, cheese, and pancetta",
    prepTime: "10 minutes",
    cookTime: "15 minutes",
    difficulty: "Medium",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=D_2DBLAt57c",
    ingredients: ["spaghetti", "eggs", "pecorino cheese", "pancetta", "black pepper"],
    instructions: [
      "Cook spaghetti according to package directions",
      "In a bowl, whisk eggs and grated cheese",
      "Cook pancetta until crispy",
      "Combine hot pasta with egg mixture and pancetta",
      "Season with black pepper and serve immediately"
    ],
    nutrition: {
      calories: 450,
      protein: "18g",
      carbs: "65g",
      fat: "12g"
    },
    tags: ["Italian", "Pasta", "Quick"]
  },
  {
    id: 2,
    name: "Chicken Stir Fry",
    description: "Quick and healthy Asian-inspired dish",
    prepTime: "15 minutes",
    cookTime: "10 minutes",
    difficulty: "Easy",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=7V2ZvH9GQj8",
    ingredients: ["chicken breast", "broccoli", "soy sauce", "garlic", "ginger", "vegetable oil"],
    instructions: [
      "Cut chicken into bite-sized pieces",
      "Heat oil in a wok or large pan",
      "Stir-fry chicken until golden",
      "Add vegetables and stir-fry for 2-3 minutes",
      "Add soy sauce and seasonings",
      "Serve hot with rice"
    ],
    nutrition: {
      calories: 320,
      protein: "35g",
      carbs: "20g",
      fat: "15g"
    },
    tags: ["Asian", "Healthy", "Quick"]
  },
  {
    id: 3,
    name: "Chocolate Chip Cookies",
    description: "Classic homemade chocolate chip cookies that are soft and chewy",
    prepTime: "15 minutes",
    cookTime: "12 minutes",
    difficulty: "Easy",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=3vUtRRZG0xY",
    ingredients: ["all-purpose flour", "butter", "brown sugar", "white sugar", "eggs", "vanilla extract", "chocolate chips", "baking soda", "salt"],
    instructions: [
      "Preheat oven to 375°F (190°C)",
      "Mix butter and sugars until creamy",
      "Beat in eggs and vanilla",
      "Combine flour, baking soda, and salt in separate bowl",
      "Gradually mix dry ingredients into wet ingredients",
      "Fold in chocolate chips",
      "Drop rounded tablespoons onto ungreased baking sheets",
      "Bake for 9-11 minutes until golden brown"
    ],
    nutrition: {
      calories: 150,
      protein: "2g",
      carbs: "22g",
      fat: "7g"
    },
    tags: ["Dessert", "Baking", "Sweet"]
  },
  {
    id: 4,
    name: "Vegetarian Buddha Bowl",
    description: "Nutritious and colorful bowl packed with vegetables and quinoa",
    prepTime: "20 minutes",
    cookTime: "15 minutes",
    difficulty: "Easy",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=4N1iwQxiHrs",
    ingredients: ["quinoa", "sweet potato", "chickpeas", "avocado", "kale", "carrots", "tahini", "lemon", "olive oil", "garlic"],
    instructions: [
      "Cook quinoa according to package directions",
      "Roast sweet potato cubes at 400°F for 20 minutes",
      "Sauté chickpeas with olive oil and spices",
      "Massage kale with lemon juice and salt",
      "Shred carrots and slice avocado",
      "Make tahini dressing with lemon and garlic",
      "Arrange all ingredients in a bowl",
      "Drizzle with tahini dressing and serve"
    ],
    nutrition: {
      calories: 420,
      protein: "15g",
      carbs: "58g",
      fat: "18g"
    },
    tags: ["Vegetarian", "Healthy", "Gluten-Free"]
  },
  {
    id: 5,
    name: "Beef Tacos",
    description: "Classic Mexican beef tacos with fresh toppings and homemade seasoning",
    prepTime: "15 minutes",
    cookTime: "20 minutes",
    difficulty: "Easy",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=1VHs6lN6Z0s",
    ingredients: ["ground beef", "taco shells", "onion", "garlic", "cumin", "chili powder", "tomatoes", "lettuce", "cheese", "sour cream"],
    instructions: [
      "Heat oil in a large skillet over medium heat",
      "Add onion and garlic, cook until softened",
      "Add ground beef and cook until browned",
      "Season with cumin, chili powder, salt, and pepper",
      "Warm taco shells in oven",
      "Fill shells with beef mixture",
      "Top with tomatoes, lettuce, cheese, and sour cream",
      "Serve immediately"
    ],
    nutrition: {
      calories: 380,
      protein: "22g",
      carbs: "28g",
      fat: "20g"
    },
    tags: ["Mexican", "Quick", "Family"]
  },
  {
    id: 6,
    name: "Chocolate Lava Cake",
    description: "Decadent molten chocolate cake with a gooey center",
    prepTime: "20 minutes",
    cookTime: "12 minutes",
    difficulty: "Medium",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=2sR2p7pNqj4",
    ingredients: ["dark chocolate", "butter", "eggs", "sugar", "flour", "vanilla extract", "powdered sugar", "berries"],
    instructions: [
      "Preheat oven to 425°F (220°C)",
      "Grease ramekins with butter and dust with flour",
      "Melt chocolate and butter in double boiler",
      "Beat eggs and sugar until fluffy",
      "Fold in melted chocolate mixture",
      "Add flour and vanilla, mix gently",
      "Pour batter into ramekins",
      "Bake for 12 minutes until edges are set",
      "Let rest for 1 minute, then invert onto plates",
      "Dust with powdered sugar and serve with berries"
    ],
    nutrition: {
      calories: 520,
      protein: "8g",
      carbs: "45g",
      fat: "35g"
    },
    tags: ["Dessert", "Chocolate", "Romantic"]
  },
  {
    id: 7,
    name: "Mediterranean Quinoa Salad",
    description: "Fresh and healthy quinoa salad with Mediterranean flavors",
    prepTime: "10 minutes",
    cookTime: "15 minutes",
    difficulty: "Easy",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=4N1iwQxiHrs",
    ingredients: ["quinoa", "cucumber", "cherry tomatoes", "red onion", "kalamata olives", "feta cheese", "olive oil", "lemon juice", "oregano"],
    instructions: [
      "Cook quinoa according to package directions",
      "Let quinoa cool to room temperature",
      "Dice cucumber and quarter cherry tomatoes",
      "Thinly slice red onion",
      "Combine quinoa with vegetables",
      "Add olives and crumbled feta cheese",
      "Whisk together olive oil, lemon juice, and oregano",
      "Pour dressing over salad and toss gently",
      "Season with salt and pepper",
      "Serve chilled or at room temperature"
    ],
    nutrition: {
      calories: 280,
      protein: "12g",
      carbs: "35g",
      fat: "12g"
    },
    tags: ["Mediterranean", "Healthy", "Vegetarian"]
  },
  {
    id: 8,
    name: "Butter Chicken",
    description: "Creamy and flavorful Indian butter chicken with aromatic spices",
    prepTime: "30 minutes",
    cookTime: "25 minutes",
    difficulty: "Medium",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=a03U45jFxOI",
    ingredients: ["chicken thighs", "onion", "garlic", "ginger", "tomato paste", "heavy cream", "butter", "garam masala", "cumin", "turmeric", "basmati rice"],
    instructions: [
      "Cut chicken into bite-sized pieces",
      "Marinate chicken in yogurt and spices for 30 minutes",
      "Heat butter in a large pan",
      "Cook chicken until golden brown, set aside",
      "Sauté onions until caramelized",
      "Add garlic, ginger, and spices",
      "Stir in tomato paste and cook for 2 minutes",
      "Add cream and bring to a simmer",
      "Return chicken to pan and simmer for 10 minutes",
      "Serve over basmati rice with naan"
    ],
    nutrition: {
      calories: 450,
      protein: "28g",
      carbs: "25g",
      fat: "28g"
    },
    tags: ["Indian", "Curry", "Spicy"]
  },
  {
    id: 9,
    name: "Caesar Salad",
    description: "Classic Caesar salad with homemade dressing and croutons",
    prepTime: "20 minutes",
    cookTime: "10 minutes",
    difficulty: "Easy",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=6JwED4GIYdQ",
    ingredients: ["romaine lettuce", "parmesan cheese", "croutons", "anchovies", "garlic", "lemon", "olive oil", "dijon mustard", "worcestershire sauce"],
    instructions: [
      "Wash and dry romaine lettuce leaves",
      "Tear lettuce into bite-sized pieces",
      "Make croutons by toasting bread cubes with olive oil",
      "For dressing: mash anchovies with garlic",
      "Add lemon juice, mustard, and Worcestershire sauce",
      "Slowly whisk in olive oil until emulsified",
      "Add grated parmesan to dressing",
      "Toss lettuce with dressing",
      "Top with croutons and more parmesan",
      "Serve immediately"
    ],
    nutrition: {
      calories: 320,
      protein: "12g",
      carbs: "18g",
      fat: "24g"
    },
    tags: ["Salad", "Classic", "Vegetarian"]
  },
  {
    id: 10,
    name: "Beef Steak",
    description: "Perfectly grilled ribeye steak with herb butter",
    prepTime: "10 minutes",
    cookTime: "15 minutes",
    difficulty: "Medium",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=AmC9SmCBUj4",
    ingredients: ["ribeye steak", "butter", "garlic", "rosemary", "thyme", "salt", "black pepper", "olive oil"],
    instructions: [
      "Remove steak from refrigerator 30 minutes before cooking",
      "Season generously with salt and pepper",
      "Heat grill or cast iron pan to high heat",
      "Add olive oil to pan",
      "Cook steak for 4-5 minutes per side for medium-rare",
      "Make herb butter by mixing butter with garlic and herbs",
      "Let steak rest for 5 minutes",
      "Top with herb butter",
      "Slice against the grain",
      "Serve immediately"
    ],
    nutrition: {
      calories: 520,
      protein: "45g",
      carbs: "2g",
      fat: "36g"
    },
    tags: ["Grilled", "Steak", "High-Protein"]
  },
  {
    id: 11,
    name: "Shrimp Scampi",
    description: "Garlicky shrimp scampi with white wine and lemon",
    prepTime: "10 minutes",
    cookTime: "10 minutes",
    difficulty: "Easy",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=6xUfQ0Z5hV4",
    ingredients: ["large shrimp", "linguine", "garlic", "white wine", "lemon", "butter", "olive oil", "parsley", "red pepper flakes"],
    instructions: [
      "Cook linguine according to package directions",
      "Peel and devein shrimp",
      "Heat olive oil and butter in large pan",
      "Add garlic and red pepper flakes, cook until fragrant",
      "Add shrimp and cook until pink",
      "Pour in white wine and lemon juice",
      "Simmer until sauce reduces slightly",
      "Add cooked pasta and toss to combine",
      "Garnish with parsley and lemon zest",
      "Serve immediately"
    ],
    nutrition: {
      calories: 420,
      protein: "32g",
      carbs: "45g",
      fat: "12g"
    },
    tags: ["Seafood", "Italian", "Quick"]
  },
  {
    id: 12,
    name: "Chicken Parmesan",
    description: "Crispy breaded chicken topped with marinara and mozzarella",
    prepTime: "20 minutes",
    cookTime: "25 minutes",
    difficulty: "Medium",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1563379091339-03246963dcd2?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=1fVHs6lN6Z0s",
    ingredients: ["chicken breasts", "breadcrumbs", "parmesan cheese", "eggs", "marinara sauce", "mozzarella cheese", "spaghetti", "basil"],
    instructions: [
      "Pound chicken breasts to even thickness",
      "Season chicken with salt and pepper",
      "Set up breading station with flour, eggs, and breadcrumbs",
      "Dredge chicken in flour, then eggs, then breadcrumbs",
      "Heat oil in large pan over medium heat",
      "Cook chicken until golden and crispy",
      "Top with marinara sauce and mozzarella",
      "Bake until cheese is melted and bubbly",
      "Cook spaghetti according to package directions",
      "Serve chicken over pasta with fresh basil"
    ],
    nutrition: {
      calories: 580,
      protein: "42g",
      carbs: "48g",
      fat: "24g"
    },
    tags: ["Italian", "Comfort Food", "Family"]
  },
  {
    id: 13,
    name: "Vegetable Curry",
    description: "Aromatic vegetable curry with coconut milk and spices",
    prepTime: "15 minutes",
    cookTime: "25 minutes",
    difficulty: "Easy",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=a03U45jFxOI",
    ingredients: ["sweet potato", "cauliflower", "bell peppers", "onion", "coconut milk", "curry powder", "garlic", "ginger", "rice"],
    instructions: [
      "Cut vegetables into bite-sized pieces",
      "Heat oil in large pot",
      "Sauté onions until translucent",
      "Add garlic, ginger, and curry powder",
      "Stir in vegetables and cook for 5 minutes",
      "Pour in coconut milk and bring to boil",
      "Reduce heat and simmer for 15-20 minutes",
      "Season with salt and pepper",
      "Cook rice according to package directions",
      "Serve curry over rice"
    ],
    nutrition: {
      calories: 320,
      protein: "8g",
      carbs: "45g",
      fat: "14g"
    },
    tags: ["Vegetarian", "Curry", "Healthy"]
  },
  {
    id: 14,
    name: "Fish Tacos",
    description: "Crispy beer-battered fish tacos with cabbage slaw",
    prepTime: "20 minutes",
    cookTime: "15 minutes",
    difficulty: "Medium",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=1VHs6lN6Z0s",
    ingredients: ["white fish fillets", "beer", "flour", "cabbage", "lime", "mayonnaise", "corn tortillas", "cilantro", "avocado"],
    instructions: [
      "Cut fish into strips",
      "Make batter with flour and beer",
      "Season fish with salt and pepper",
      "Heat oil for frying",
      "Dip fish in batter and fry until golden",
      "Make slaw with shredded cabbage and lime",
      "Warm tortillas",
      "Assemble tacos with fish and slaw",
      "Top with avocado and cilantro",
      "Serve with lime wedges"
    ],
    nutrition: {
      calories: 380,
      protein: "28g",
      carbs: "32g",
      fat: "18g"
    },
    tags: ["Seafood", "Mexican", "Fried"]
  },
  {
    id: 15,
    name: "Banana Bread",
    description: "Moist and delicious homemade banana bread",
    prepTime: "15 minutes",
    cookTime: "60 minutes",
    difficulty: "Easy",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=3vUtRRZG0xY",
    ingredients: ["ripe bananas", "flour", "sugar", "eggs", "butter", "baking soda", "salt", "vanilla extract", "walnuts"],
    instructions: [
      "Preheat oven to 350°F (175°C)",
      "Mash ripe bananas in large bowl",
      "Cream butter and sugar together",
      "Beat in eggs and vanilla",
      "Combine dry ingredients in separate bowl",
      "Alternate adding dry ingredients and bananas to butter mixture",
      "Fold in chopped walnuts",
      "Pour batter into greased loaf pan",
      "Bake for 60 minutes until toothpick comes out clean",
      "Cool in pan for 10 minutes before removing"
    ],
    nutrition: {
      calories: 280,
      protein: "5g",
      carbs: "42g",
      fat: "11g"
    },
    tags: ["Baking", "Dessert", "Breakfast"]
  },
  {
    id: 16,
    name: "Beef Stir Fry",
    description: "Quick and flavorful beef stir fry with vegetables",
    prepTime: "15 minutes",
    cookTime: "10 minutes",
    difficulty: "Easy",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=7V2ZvH9GQj8",
    ingredients: ["beef strips", "bell peppers", "broccoli", "soy sauce", "garlic", "ginger", "sesame oil", "rice", "green onions"],
    instructions: [
      "Cut beef into thin strips",
      "Heat oil in wok or large pan",
      "Stir-fry beef until browned, remove from pan",
      "Add vegetables and stir-fry for 3-4 minutes",
      "Make sauce with soy sauce, garlic, and ginger",
      "Return beef to pan",
      "Pour sauce over everything",
      "Toss until well combined",
      "Cook rice according to package directions",
      "Serve stir fry over rice with green onions"
    ],
    nutrition: {
      calories: 380,
      protein: "32g",
      carbs: "28g",
      fat: "16g"
    },
    tags: ["Asian", "Quick", "Healthy"]
  },
  {
    id: 17,
    name: "Margherita Pizza",
    description: "Classic Italian margherita pizza with fresh basil",
    prepTime: "30 minutes",
    cookTime: "15 minutes",
    difficulty: "Medium",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=2sR2p7pNqj4",
    ingredients: ["pizza dough", "tomato sauce", "fresh mozzarella", "basil leaves", "olive oil", "garlic", "salt"],
    instructions: [
      "Preheat oven to highest temperature",
      "Roll out pizza dough on floured surface",
      "Transfer to pizza stone or baking sheet",
      "Spread thin layer of tomato sauce",
      "Tear mozzarella into pieces",
      "Distribute cheese evenly over sauce",
      "Drizzle with olive oil",
      "Bake for 12-15 minutes until crust is golden",
      "Remove from oven and top with fresh basil",
      "Slice and serve immediately"
    ],
    nutrition: {
      calories: 420,
      protein: "18g",
      carbs: "52g",
      fat: "16g"
    },
    tags: ["Italian", "Pizza", "Vegetarian"]
  },
  {
    id: 18,
    name: "Chicken Noodle Soup",
    description: "Comforting homemade chicken noodle soup",
    prepTime: "20 minutes",
    cookTime: "30 minutes",
    difficulty: "Easy",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=6JwED4GIYdQ",
    ingredients: ["chicken breast", "egg noodles", "carrots", "celery", "onion", "chicken broth", "thyme", "bay leaves", "parsley"],
    instructions: [
      "Cut chicken into bite-sized pieces",
      "Dice carrots, celery, and onion",
      "Heat oil in large pot",
      "Sauté vegetables until softened",
      "Add chicken and cook until browned",
      "Pour in chicken broth",
      "Add thyme and bay leaves",
      "Simmer for 20 minutes",
      "Add noodles and cook until tender",
      "Season with salt, pepper, and parsley"
    ],
    nutrition: {
      calories: 280,
      protein: "22g",
      carbs: "28g",
      fat: "8g"
    },
    tags: ["Soup", "Comfort Food", "Healthy"]
  },
  {
    id: 19,
    name: "Chocolate Chip Pancakes",
    description: "Fluffy pancakes loaded with chocolate chips",
    prepTime: "10 minutes",
    cookTime: "15 minutes",
    difficulty: "Easy",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=3vUtRRZG0xY",
    ingredients: ["flour", "sugar", "baking powder", "milk", "eggs", "butter", "chocolate chips", "vanilla extract", "maple syrup"],
    instructions: [
      "Mix dry ingredients in large bowl",
      "Whisk wet ingredients in separate bowl",
      "Combine wet and dry ingredients",
      "Fold in chocolate chips",
      "Heat griddle or pan over medium heat",
      "Pour batter onto hot griddle",
      "Cook until bubbles form on surface",
      "Flip and cook until golden brown",
      "Keep warm in oven while cooking remaining pancakes",
      "Serve with butter and maple syrup"
    ],
    nutrition: {
      calories: 320,
      protein: "8g",
      carbs: "45g",
      fat: "12g"
    },
    tags: ["Breakfast", "Pancakes", "Sweet"]
  },
  {
    id: 20,
    name: "Lemon Bars",
    description: "Tangy lemon bars with buttery shortbread crust",
    prepTime: "20 minutes",
    cookTime: "35 minutes",
    difficulty: "Medium",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=2sR2p7pNqj4",
    ingredients: ["flour", "butter", "sugar", "eggs", "lemons", "powdered sugar", "salt", "vanilla extract"],
    instructions: [
      "Preheat oven to 350°F (175°C)",
      "Make crust with flour, butter, and sugar",
      "Press crust into greased baking pan",
      "Bake crust for 15 minutes",
      "Whisk eggs with lemon juice and zest",
      "Add sugar and flour to egg mixture",
      "Pour filling over hot crust",
      "Bake for 20 minutes until set",
      "Cool completely before cutting",
      "Dust with powdered sugar"
    ],
    nutrition: {
      calories: 280,
      protein: "4g",
      carbs: "38g",
      fat: "13g"
    },
    tags: ["Dessert", "Lemon", "Baking"]
  },
  {
    id: 21,
    name: "BBQ Ribs",
    description: "Fall-off-the-bone BBQ ribs with homemade sauce",
    prepTime: "30 minutes",
    cookTime: "3 hours",
    difficulty: "Hard",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=AmC9SmCBUj4",
    ingredients: ["pork ribs", "brown sugar", "paprika", "garlic powder", "ketchup", "vinegar", "worcestershire sauce", "honey", "liquid smoke"],
    instructions: [
      "Remove membrane from back of ribs",
      "Apply dry rub with brown sugar and spices",
      "Wrap ribs in foil and refrigerate overnight",
      "Preheat oven to 275°F (135°C)",
      "Bake ribs for 2.5 hours",
      "Make BBQ sauce with ketchup, vinegar, and spices",
      "Brush ribs with sauce",
      "Increase oven to 350°F and bake 30 minutes more",
      "Let rest for 10 minutes before serving",
      "Cut between bones and serve with extra sauce"
    ],
    nutrition: {
      calories: 520,
      protein: "28g",
      carbs: "18g",
      fat: "38g"
    },
    tags: ["BBQ", "Meat", "Slow-Cooked"]
  },
  {
    id: 22,
    name: "Caprese Salad",
    description: "Fresh Italian salad with tomatoes, mozzarella, and basil",
    prepTime: "15 minutes",
    cookTime: "0 minutes",
    difficulty: "Easy",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=6JwED4GIYdQ",
    ingredients: ["tomatoes", "fresh mozzarella", "basil leaves", "olive oil", "balsamic vinegar", "salt", "black pepper"],
    instructions: [
      "Slice tomatoes into thick rounds",
      "Slice mozzarella into same thickness",
      "Arrange tomatoes and mozzarella on platter",
      "Tuck basil leaves between slices",
      "Drizzle with olive oil",
      "Add balsamic vinegar",
      "Season with salt and black pepper",
      "Let marinate for 10 minutes",
      "Serve at room temperature"
    ],
    nutrition: {
      calories: 220,
      protein: "12g",
      carbs: "8g",
      fat: "16g"
    },
    tags: ["Italian", "Salad", "Fresh"]
  },
  {
    id: 23,
    name: "Beef Burgers",
    description: "Juicy homemade beef burgers with all the fixings",
    prepTime: "20 minutes",
    cookTime: "15 minutes",
    difficulty: "Easy",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=AmC9SmCBUj4",
    ingredients: ["ground beef", "burger buns", "cheese", "lettuce", "tomatoes", "onions", "ketchup", "mustard", "mayonnaise"],
    instructions: [
      "Mix ground beef with salt and pepper",
      "Form into patties slightly larger than buns",
      "Make thumbprint in center of each patty",
      "Heat grill or pan to medium-high heat",
      "Cook burgers for 4-5 minutes per side",
      "Add cheese during last minute of cooking",
      "Toast burger buns",
      "Assemble burgers with desired toppings",
      "Add condiments to taste",
      "Serve immediately"
    ],
    nutrition: {
      calories: 580,
      protein: "32g",
      carbs: "35g",
      fat: "36g"
    },
    tags: ["American", "Grilled", "Comfort Food"]
  },
  {
    id: 24,
    name: "Chicken Wings",
    description: "Crispy buffalo chicken wings with blue cheese dip",
    prepTime: "30 minutes",
    cookTime: "45 minutes",
    difficulty: "Medium",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=1fVHs6lN6Z0s",
    ingredients: ["chicken wings", "flour", "baking powder", "hot sauce", "butter", "blue cheese", "sour cream", "celery", "carrots"],
    instructions: [
      "Pat wings dry with paper towels",
      "Mix flour and baking powder",
      "Coat wings in flour mixture",
      "Place wings on wire rack in refrigerator for 1 hour",
      "Preheat oven to 450°F (230°C)",
      "Bake wings for 45 minutes until crispy",
      "Make buffalo sauce with hot sauce and butter",
      "Toss wings in sauce",
      "Make blue cheese dip with cheese and sour cream",
      "Serve with celery and carrots"
    ],
    nutrition: {
      calories: 420,
      protein: "28g",
      carbs: "12g",
      fat: "32g"
    },
    tags: ["American", "Spicy", "Appetizer"]
  },
  {
    id: 25,
    name: "Vegetarian Lasagna",
    description: "Rich and creamy vegetarian lasagna with spinach and ricotta",
    prepTime: "30 minutes",
    cookTime: "45 minutes",
    difficulty: "Medium",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=2sR2p7pNqj4",
    ingredients: ["lasagna noodles", "ricotta cheese", "spinach", "mozzarella cheese", "parmesan cheese", "tomato sauce", "garlic", "onion", "basil", "oregano"],
    instructions: [
      "Preheat oven to 375°F (190°C)",
      "Cook lasagna noodles according to package directions",
      "Sauté onions and garlic until softened",
      "Mix ricotta with spinach, salt, and pepper",
      "Spread thin layer of tomato sauce in baking dish",
      "Layer noodles, ricotta mixture, and sauce",
      "Repeat layers, ending with sauce",
      "Top with mozzarella and parmesan",
      "Cover with foil and bake for 30 minutes",
      "Remove foil and bake 15 minutes more until bubbly"
    ],
    nutrition: {
      calories: 420,
      protein: "22g",
      carbs: "35g",
      fat: "22g"
    },
    tags: ["Vegetarian", "Italian", "Comfort Food"]
  },
  {
    id: 26,
    name: "Mushroom Risotto",
    description: "Creamy arborio rice with mixed mushrooms and herbs",
    prepTime: "15 minutes",
    cookTime: "30 minutes",
    difficulty: "Medium",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=4N1iwQxiHrs",
    ingredients: ["arborio rice", "mixed mushrooms", "vegetable broth", "white wine", "onion", "garlic", "parmesan cheese", "butter", "thyme", "parsley"],
    instructions: [
      "Heat vegetable broth and keep warm",
      "Sauté mushrooms until golden, set aside",
      "Sauté onions until translucent",
      "Add rice and stir for 2 minutes",
      "Pour in wine and stir until absorbed",
      "Add warm broth one ladle at a time",
      "Stir constantly until rice is creamy",
      "Fold in mushrooms and herbs",
      "Stir in butter and parmesan",
      "Season with salt and pepper"
    ],
    nutrition: {
      calories: 380,
      protein: "12g",
      carbs: "52g",
      fat: "14g"
    },
    tags: ["Vegetarian", "Italian", "Creamy"]
  },
  {
    id: 27,
    name: "Falafel",
    description: "Crispy chickpea fritters with tahini sauce",
    prepTime: "20 minutes",
    cookTime: "15 minutes",
    difficulty: "Medium",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=1VHs6lN6Z0s",
    ingredients: ["chickpeas", "onion", "garlic", "cilantro", "cumin", "coriander", "flour", "baking soda", "tahini", "lemon juice"],
    instructions: [
      "Soak chickpeas overnight and drain",
      "Process chickpeas in food processor",
      "Add onion, garlic, and herbs",
      "Season with spices and pulse",
      "Add flour and baking soda",
      "Form into small balls",
      "Heat oil for frying",
      "Fry falafel until golden brown",
      "Make tahini sauce with lemon juice",
      "Serve in pita with vegetables and sauce"
    ],
    nutrition: {
      calories: 320,
      protein: "14g",
      carbs: "38g",
      fat: "12g"
    },
    tags: ["Vegetarian", "Middle Eastern", "Fried"]
  },
  {
    id: 28,
    name: "Stuffed Bell Peppers",
    description: "Colorful bell peppers stuffed with quinoa and vegetables",
    prepTime: "20 minutes",
    cookTime: "35 minutes",
    difficulty: "Easy",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=4N1iwQxiHrs",
    ingredients: ["bell peppers", "quinoa", "black beans", "corn", "onion", "garlic", "tomato sauce", "cheese", "cilantro", "lime"],
    instructions: [
      "Preheat oven to 375°F (190°C)",
      "Cut tops off peppers and remove seeds",
      "Cook quinoa according to package directions",
      "Sauté onions and garlic until soft",
      "Mix quinoa with beans, corn, and vegetables",
      "Season with salt, pepper, and lime juice",
      "Stuff peppers with quinoa mixture",
      "Top with tomato sauce and cheese",
      "Bake for 30-35 minutes until tender",
      "Garnish with cilantro before serving"
    ],
    nutrition: {
      calories: 280,
      protein: "12g",
      carbs: "42g",
      fat: "8g"
    },
    tags: ["Vegetarian", "Healthy", "Gluten-Free"]
  },
  {
    id: 29,
    name: "Vegetable Paella",
    description: "Spanish rice dish with saffron and mixed vegetables",
    prepTime: "25 minutes",
    cookTime: "30 minutes",
    difficulty: "Medium",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=4N1iwQxiHrs",
    ingredients: ["paella rice", "vegetable broth", "saffron", "bell peppers", "artichokes", "green beans", "tomatoes", "onion", "garlic", "paprika"],
    instructions: [
      "Heat oil in large paella pan",
      "Sauté onions until translucent",
      "Add garlic and bell peppers",
      "Stir in rice and saffron",
      "Add tomatoes and paprika",
      "Pour in warm vegetable broth",
      "Arrange vegetables on top",
      "Cook without stirring for 20 minutes",
      "Let rest for 5 minutes",
      "Serve with lemon wedges"
    ],
    nutrition: {
      calories: 350,
      protein: "10g",
      carbs: "62g",
      fat: "8g"
    },
    tags: ["Vegetarian", "Spanish", "Healthy"]
  },
  {
    id: 30,
    name: "Eggplant Parmesan",
    description: "Breaded eggplant slices with marinara and mozzarella",
    prepTime: "25 minutes",
    cookTime: "30 minutes",
    difficulty: "Medium",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=2sR2p7pNqj4",
    ingredients: ["eggplant", "breadcrumbs", "parmesan cheese", "eggs", "marinara sauce", "mozzarella cheese", "basil", "flour", "salt"],
    instructions: [
      "Slice eggplant into rounds",
      "Salt slices and let drain for 30 minutes",
      "Set up breading station with flour, eggs, and breadcrumbs",
      "Dredge eggplant in flour, then eggs, then breadcrumbs",
      "Heat oil in large pan",
      "Fry eggplant until golden on both sides",
      "Preheat oven to 375°F (190°C)",
      "Layer eggplant with sauce and cheese",
      "Bake for 20 minutes until bubbly",
      "Garnish with fresh basil"
    ],
    nutrition: {
      calories: 380,
      protein: "16g",
      carbs: "28g",
      fat: "24g"
    },
    tags: ["Vegetarian", "Italian", "Baked"]
  },
  {
    id: 31,
    name: "Vegetable Stir Fry",
    description: "Quick and colorful vegetable stir fry with ginger sauce",
    prepTime: "15 minutes",
    cookTime: "10 minutes",
    difficulty: "Easy",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=7V2ZvH9GQj8",
    ingredients: ["broccoli", "bell peppers", "carrots", "snap peas", "mushrooms", "garlic", "ginger", "soy sauce", "sesame oil", "rice"],
    instructions: [
      "Cut vegetables into bite-sized pieces",
      "Heat oil in wok or large pan",
      "Stir-fry harder vegetables first",
      "Add softer vegetables",
      "Make sauce with soy sauce, ginger, and garlic",
      "Pour sauce over vegetables",
      "Toss until well coated",
      "Cook rice according to package directions",
      "Serve stir fry over rice",
      "Garnish with sesame seeds"
    ],
    nutrition: {
      calories: 180,
      protein: "8g",
      carbs: "28g",
      fat: "6g"
    },
    tags: ["Vegetarian", "Asian", "Quick"]
  },
  {
    id: 32,
    name: "Butternut Squash Soup",
    description: "Creamy roasted butternut squash soup with warm spices",
    prepTime: "20 minutes",
    cookTime: "40 minutes",
    difficulty: "Easy",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=6JwED4GIYdQ",
    ingredients: ["butternut squash", "onion", "garlic", "vegetable broth", "coconut milk", "nutmeg", "cinnamon", "ginger", "olive oil", "pumpkin seeds"],
    instructions: [
      "Preheat oven to 400°F (200°C)",
      "Cut squash in half and remove seeds",
      "Roast squash until tender",
      "Sauté onions and garlic until soft",
      "Scoop squash flesh from skin",
      "Combine squash with onions and garlic",
      "Add vegetable broth and spices",
      "Simmer for 15 minutes",
      "Blend until smooth",
      "Stir in coconut milk and serve with pumpkin seeds"
    ],
    nutrition: {
      calories: 220,
      protein: "6g",
      carbs: "32g",
      fat: "10g"
    },
    tags: ["Vegetarian", "Soup", "Healthy"]
  },
  {
    id: 33,
    name: "Vegetarian Tacos",
    description: "Spiced black bean and sweet potato tacos with avocado",
    prepTime: "20 minutes",
    cookTime: "25 minutes",
    difficulty: "Easy",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=1VHs6lN6Z0s",
    ingredients: ["sweet potatoes", "black beans", "taco shells", "avocado", "red cabbage", "lime", "cilantro", "cumin", "chili powder", "cheese"],
    instructions: [
      "Preheat oven to 425°F (220°C)",
      "Cut sweet potatoes into cubes",
      "Season with cumin, chili powder, and oil",
      "Roast for 20-25 minutes until tender",
      "Heat black beans with spices",
      "Warm taco shells in oven",
      "Mash avocado with lime and salt",
      "Fill shells with sweet potatoes and beans",
      "Top with cabbage, avocado, and cheese",
      "Garnish with cilantro and serve"
    ],
    nutrition: {
      calories: 320,
      protein: "12g",
      carbs: "48g",
      fat: "12g"
    },
    tags: ["Vegetarian", "Mexican", "Healthy"]
  },
  {
    id: 34,
    name: "Ratatouille",
    description: "Classic French vegetable stew with herbs and olive oil",
    prepTime: "30 minutes",
    cookTime: "45 minutes",
    difficulty: "Medium",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=4N1iwQxiHrs",
    ingredients: ["eggplant", "zucchini", "tomatoes", "bell peppers", "onion", "garlic", "herbs de provence", "olive oil", "basil", "thyme"],
    instructions: [
      "Cut all vegetables into uniform pieces",
      "Sauté onions and garlic until soft",
      "Add bell peppers and cook until tender",
      "Stir in eggplant and zucchini",
      "Add tomatoes and herbs",
      "Simmer for 30-40 minutes",
      "Season with salt and pepper",
      "Stir in fresh basil",
      "Drizzle with olive oil",
      "Serve warm or at room temperature"
    ],
    nutrition: {
      calories: 180,
      protein: "6g",
      carbs: "24g",
      fat: "8g"
    },
    tags: ["Vegetarian", "French", "Healthy"]
  },
  {
    id: 35,
    name: "Vegetarian Chili",
    description: "Hearty three-bean chili with vegetables and spices",
    prepTime: "20 minutes",
    cookTime: "35 minutes",
    difficulty: "Easy",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=6JwED4GIYdQ",
    ingredients: ["black beans", "kidney beans", "pinto beans", "tomatoes", "bell peppers", "onion", "garlic", "chili powder", "cumin", "vegetable broth"],
    instructions: [
      "Heat oil in large pot",
      "Sauté onions and bell peppers",
      "Add garlic and spices",
      "Stir in diced tomatoes",
      "Add all three types of beans",
      "Pour in vegetable broth",
      "Simmer for 30 minutes",
      "Season with salt and pepper",
      "Serve with cheese and sour cream",
      "Garnish with cilantro"
    ],
    nutrition: {
      calories: 280,
      protein: "16g",
      carbs: "48g",
      fat: "4g"
    },
    tags: ["Vegetarian", "American", "Healthy"]
  },
  {
    id: 36,
    name: "Spinach and Ricotta Ravioli",
    description: "Homemade pasta filled with spinach and ricotta cheese",
    prepTime: "45 minutes",
    cookTime: "15 minutes",
    difficulty: "Hard",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=2sR2p7pNqj4",
    ingredients: ["flour", "eggs", "spinach", "ricotta cheese", "parmesan cheese", "nutmeg", "butter", "sage", "salt", "olive oil"],
    instructions: [
      "Make pasta dough with flour and eggs",
      "Let dough rest for 30 minutes",
      "Blanch spinach and squeeze dry",
      "Mix spinach with ricotta and parmesan",
      "Season filling with nutmeg and salt",
      "Roll pasta into thin sheets",
      "Place filling on pasta sheets",
      "Cut and seal ravioli",
      "Cook in boiling salted water",
      "Serve with butter and sage sauce"
    ],
    nutrition: {
      calories: 420,
      protein: "18g",
      carbs: "45g",
      fat: "18g"
    },
    tags: ["Vegetarian", "Italian", "Homemade"]
  },
  {
    id: 37,
    name: "Vegetable Biryani",
    description: "Fragrant basmati rice with mixed vegetables and spices",
    prepTime: "30 minutes",
    cookTime: "25 minutes",
    difficulty: "Medium",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=a03U45jFxOI",
    ingredients: ["basmati rice", "mixed vegetables", "onion", "ginger", "garlic", "yogurt", "biriyani masala", "saffron", "mint", "cilantro"],
    instructions: [
      "Soak rice for 30 minutes",
      "Sauté onions until golden brown",
      "Add ginger, garlic, and vegetables",
      "Stir in biryani masala",
      "Mix yogurt with vegetables",
      "Parboil rice until half cooked",
      "Layer rice and vegetables",
      "Add saffron and herbs",
      "Cover and cook on low heat",
      "Let rest for 10 minutes before serving"
    ],
    nutrition: {
      calories: 380,
      protein: "10g",
      carbs: "68g",
      fat: "8g"
    },
    tags: ["Vegetarian", "Indian", "Spicy"]
  },
  {
    id: 38,
    name: "Stuffed Portobello Mushrooms",
    description: "Large mushrooms stuffed with breadcrumbs and herbs",
    prepTime: "15 minutes",
    cookTime: "20 minutes",
    difficulty: "Easy",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=4N1iwQxiHrs",
    ingredients: ["portobello mushrooms", "breadcrumbs", "parmesan cheese", "garlic", "thyme", "olive oil", "spinach", "tomatoes", "basil"],
    instructions: [
      "Preheat oven to 400°F (200°C)",
      "Remove mushroom stems and gills",
      "Brush caps with olive oil",
      "Sauté spinach with garlic",
      "Mix breadcrumbs with parmesan and herbs",
      "Combine spinach with breadcrumb mixture",
      "Stuff mushrooms with filling",
      "Top with diced tomatoes",
      "Bake for 15-20 minutes",
      "Garnish with fresh basil"
    ],
    nutrition: {
      calories: 180,
      protein: "8g",
      carbs: "18g",
      fat: "10g"
    },
    tags: ["Vegetarian", "Healthy", "Low-Carb"]
  },
  {
    id: 39,
    name: "Vegetable Tempura",
    description: "Light and crispy Japanese vegetable tempura",
    prepTime: "20 minutes",
    cookTime: "15 minutes",
    difficulty: "Medium",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=7V2ZvH9GQj8",
    ingredients: ["mixed vegetables", "flour", "cornstarch", "ice water", "egg yolk", "vegetable oil", "soy sauce", "ginger", "radish", "rice vinegar"],
    instructions: [
      "Cut vegetables into uniform pieces",
      "Make tempura batter with ice water",
      "Keep batter very cold",
      "Heat oil to 350°F (175°C)",
      "Dip vegetables in batter",
      "Fry until golden and crispy",
      "Drain on paper towels",
      "Make dipping sauce with soy sauce",
      "Serve immediately with sauce",
      "Garnish with grated radish"
    ],
    nutrition: {
      calories: 220,
      protein: "6g",
      carbs: "28g",
      fat: "10g"
    },
    tags: ["Vegetarian", "Japanese", "Fried"]
  },
  {
    id: 40,
    name: "Cauliflower Steak",
    description: "Roasted cauliflower steaks with tahini and herbs",
    prepTime: "10 minutes",
    cookTime: "30 minutes",
    difficulty: "Easy",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=4N1iwQxiHrs",
    ingredients: ["cauliflower", "olive oil", "garlic", "thyme", "rosemary", "tahini", "lemon juice", "parsley", "pumpkin seeds", "salt"],
    instructions: [
      "Preheat oven to 425°F (220°C)",
      "Cut cauliflower into thick steaks",
      "Brush with olive oil and garlic",
      "Season with herbs and salt",
      "Roast for 25-30 minutes until golden",
      "Make tahini sauce with lemon juice",
      "Drizzle sauce over cauliflower",
      "Garnish with parsley and seeds",
      "Serve as main course",
      "Pair with roasted vegetables"
    ],
    nutrition: {
      calories: 160,
      protein: "6g",
      carbs: "16g",
      fat: "10g"
    },
    tags: ["Vegetarian", "Healthy", "Low-Carb"]
  },
  {
    id: 41,
    name: "Vegetarian Pad Thai",
    description: "Thai rice noodles with tofu and vegetables",
    prepTime: "20 minutes",
    cookTime: "15 minutes",
    difficulty: "Medium",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=7V2ZvH9GQj8",
    ingredients: ["rice noodles", "tofu", "bean sprouts", "green onions", "garlic", "tamarind paste", "fish sauce substitute", "brown sugar", "lime", "peanuts"],
    instructions: [
      "Soak rice noodles until pliable",
      "Press and cube tofu",
      "Make sauce with tamarind and sugar",
      "Heat oil in wok",
      "Cook tofu until golden",
      "Add garlic and noodles",
      "Pour in sauce and toss",
      "Add bean sprouts and green onions",
      "Toss until well combined",
      "Serve with lime wedges and peanuts"
    ],
    nutrition: {
      calories: 380,
      protein: "16g",
      carbs: "58g",
      fat: "12g"
    },
    tags: ["Vegetarian", "Thai", "Noodles"]
  },
  {
    id: 42,
    name: "Vegetable Curry Soup",
    description: "Creamy coconut curry soup with mixed vegetables",
    prepTime: "15 minutes",
    cookTime: "25 minutes",
    difficulty: "Easy",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=6JwED4GIYdQ",
    ingredients: ["coconut milk", "mixed vegetables", "curry paste", "garlic", "ginger", "vegetable broth", "lime", "cilantro", "basil", "chili oil"],
    instructions: [
      "Sauté garlic and ginger",
      "Add curry paste and cook",
      "Pour in coconut milk",
      "Add vegetable broth",
      "Stir in mixed vegetables",
      "Simmer for 20 minutes",
      "Season with lime juice",
      "Garnish with herbs",
      "Drizzle with chili oil",
      "Serve with crusty bread"
    ],
    nutrition: {
      calories: 240,
      protein: "8g",
      carbs: "22g",
      fat: "16g"
    },
    tags: ["Vegetarian", "Thai", "Soup"]
  },
  {
    id: 43,
    name: "Vegetarian Shepherd's Pie",
    description: "Comforting shepherd's pie with lentils and vegetables",
    prepTime: "25 minutes",
    cookTime: "35 minutes",
    difficulty: "Medium",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=4N1iwQxiHrs",
    ingredients: ["lentils", "mixed vegetables", "onion", "garlic", "tomato paste", "vegetable broth", "potatoes", "butter", "milk", "cheese"],
    instructions: [
      "Preheat oven to 400°F (200°C)",
      "Cook lentils until tender",
      "Sauté onions and vegetables",
      "Add tomato paste and broth",
      "Mix with cooked lentils",
      "Boil and mash potatoes",
      "Add butter and milk to potatoes",
      "Layer lentil mixture in baking dish",
      "Top with mashed potatoes",
      "Bake for 25 minutes until golden"
    ],
    nutrition: {
      calories: 380,
      protein: "18g",
      carbs: "52g",
      fat: "12g"
    },
    tags: ["Vegetarian", "Comfort Food", "Healthy"]
  },
  {
    id: 44,
    name: "Vegetarian Sushi Rolls",
    description: "Fresh vegetable sushi rolls with avocado and cucumber",
    prepTime: "40 minutes",
    cookTime: "20 minutes",
    difficulty: "Hard",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=7V2ZvH9GQj8",
    ingredients: ["sushi rice", "nori sheets", "avocado", "cucumber", "carrots", "bell peppers", "rice vinegar", "sugar", "salt", "wasabi"],
    instructions: [
      "Cook sushi rice with vinegar mixture",
      "Let rice cool to room temperature",
      "Cut vegetables into thin strips",
      "Lay nori sheet on bamboo mat",
      "Spread rice evenly on nori",
      "Place vegetables in center",
      "Roll tightly using bamboo mat",
      "Cut into pieces with sharp knife",
      "Serve with soy sauce and wasabi",
      "Garnish with pickled ginger"
    ],
    nutrition: {
      calories: 280,
      protein: "8g",
      carbs: "52g",
      fat: "6g"
    },
    tags: ["Vegetarian", "Japanese", "Healthy"]
  }
];

// Routes
app.get('/api/recipes', (req, res) => {
  const { search, tags, page = 1, limit = 10 } = req.query;
  
  let filteredRecipes = [...sampleRecipes];
  
  // Search by name or ingredients
  if (search) {
    filteredRecipes = filteredRecipes.filter(recipe => 
      recipe.name.toLowerCase().includes(search.toLowerCase()) ||
      recipe.ingredients.some(ingredient => 
        ingredient.toLowerCase().includes(search.toLowerCase())
      )
    );
  }
  
  // Filter by tags
  if (tags) {
    const tagArray = tags.split(',');
    filteredRecipes = filteredRecipes.filter(recipe =>
      tagArray.some(tag => recipe.tags.includes(tag))
    );
  }
  
  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  const paginatedRecipes = filteredRecipes.slice(startIndex, endIndex);
  
  res.json({
    recipes: paginatedRecipes,
    total: filteredRecipes.length,
    page: parseInt(page),
    totalPages: Math.ceil(filteredRecipes.length / limit)
  });
});

app.get('/api/recipes/:id', (req, res) => {
  const recipe = sampleRecipes.find(r => r.id === parseInt(req.params.id));
  if (!recipe) {
    return res.status(404).json({ message: 'Recipe not found' });
  }
  res.json(recipe);
});

// Google Gemini API integration for recipe generation
app.post('/api/generate-recipes', async (req, res) => {
  try {
    const { ingredients, dietaryPreferences = [], cuisine = '' } = req.body;
    
    if (!ingredients || ingredients.length === 0) {
      return res.status(400).json({ message: 'Please provide ingredients' });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `Generate 3 creative recipes using these ingredients: ${ingredients.join(', ')}. 
    ${dietaryPreferences.length > 0 ? `Dietary preferences: ${dietaryPreferences.join(', ')}.` : ''}
    ${cuisine ? `Preferred cuisine: ${cuisine}.` : ''}
    
    For each recipe, provide:
    1. Recipe name
    2. Brief description
    3. Prep time and cook time
    4. Difficulty level (Easy/Medium/Hard)
    5. Complete ingredient list with measurements
    6. Step-by-step cooking instructions
    7. Estimated nutrition facts (calories, protein, carbs, fat)
    8. Cooking tips
    9. Tags for categorization
    10. YouTube video URL (if available, use a relevant cooking video URL)
    
    Format the response as a JSON array with the following structure:
    [
      {
        "name": "Recipe Name",
        "description": "Brief description",
        "prepTime": "X minutes",
        "cookTime": "X minutes", 
        "difficulty": "Easy/Medium/Hard",
        "ingredients": ["ingredient with measurement"],
        "instructions": ["step 1", "step 2", ...],
        "nutrition": {
          "calories": X,
          "protein": "Xg",
          "carbs": "Xg", 
          "fat": "Xg"
        },
        "tips": "Cooking tips",
        "tags": ["tag1", "tag2"],
        "youtubeUrl": "https://www.youtube.com/watch?v=VIDEO_ID"
      }
    ]
    
    Make sure the recipes are practical, delicious, and use the provided ingredients creatively.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from the response
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error('Invalid response format from Gemini API');
    }
    
    const recipes = JSON.parse(jsonMatch[0]);
    
    // Add placeholder images and ratings
    const recipesWithMetadata = recipes.map((recipe, index) => ({
      ...recipe,
      id: Date.now() + index,
      rating: (4.0 + Math.random() * 1.0).toFixed(1),
      image: `https://images.unsplash.com/photo-${1500000000 + index}?w=400&h=300&fit=crop&auto=format`
    }));

    res.json({ recipes: recipesWithMetadata });
  } catch (error) {
    console.error('Error generating recipes:', error);
    res.status(500).json({ 
      message: 'Error generating recipes',
      error: error.message 
    });
  }
});

// Surprise me endpoint
app.get('/api/surprise-me', (req, res) => {
  const { dietaryPreferences = [] } = req.query;
  
  let availableRecipes = [...sampleRecipes];
  
  if (dietaryPreferences.length > 0) {
    availableRecipes = availableRecipes.filter(recipe =>
      dietaryPreferences.some(pref => recipe.tags.includes(pref))
    );
  }
  
  if (availableRecipes.length === 0) {
    return res.status(404).json({ message: 'No recipes found for your preferences' });
  }
  
  const randomRecipe = availableRecipes[Math.floor(Math.random() * availableRecipes.length)];
  res.json(randomRecipe);
});

// User profile endpoints (simplified for demo)
app.get('/api/user/saved-recipes', (req, res) => {
  // In a real app, this would fetch from database based on user ID
  res.json({ savedRecipes: [] });
});

app.post('/api/user/save-recipe', (req, res) => {
  const { recipeId } = req.body;
  // In a real app, this would save to database
  res.json({ message: 'Recipe saved successfully' });
});

app.get('/api/user/grocery-list', (req, res) => {
  // In a real app, this would fetch from database
  res.json({ groceryList: [] });
});

app.post('/api/user/add-to-grocery-list', (req, res) => {
  const { ingredients } = req.body;
  // In a real app, this would save to database
  res.json({ message: 'Added to grocery list' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 