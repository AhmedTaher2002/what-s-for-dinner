(function () {
    "use strict";

    const FALLBACK_FOOD_SVG =
        "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
                <defs>
                    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#fff7ed"/>
                        <stop offset="100%" stop-color="#fed7aa"/>
                    </linearGradient>
                </defs>
                <rect width="800" height="600" fill="url(#bg)"/>
                <circle cx="400" cy="285" r="145" fill="#ffffff" stroke="#fdba74" stroke-width="10"/>
                <circle cx="400" cy="285" r="110" fill="#ffedd5"/>
                <text x="400" y="298" text-anchor="middle" font-family="Poppins, sans-serif" font-size="28" font-weight="700" fill="#ea580c">What's For Dinner</text>
            </svg>`
        );

    const FALLBACK_AVATAR_SVG =
        "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
                <rect width="100" height="100" rx="50" fill="#ffedd5"/>
                <circle cx="50" cy="38" r="18" fill="#f97316"/>
                <path d="M20 88c4-18 18-26 30-26s26 8 30 26" fill="#f97316"/>
            </svg>`
        );

    const recipes = [
        {
            id: "mediterranean-quinoa-bowl",
            name: "Mediterranean Quinoa Bowl",
            description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
            rating: 4.5,
            reviews: 156,
            prepTime: 20,
            cookTime: 35,
            servings: "2 people",
            difficulty: "Easy",
            category: "Mediterranean",
            ingredients: [
                "1 cup quinoa",
                "Cherry tomatoes, halved",
                "Cucumber, diced",
                "Red onion, sliced",
                "Kalamata olives",
                "Feta cheese, crumbled",
                "Fresh parsley",
                "Tahini dressing"
            ],
            instructions: [
                "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
                "While quinoa cooks, prepare all vegetables and set aside.",
                "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
                "Fluff cooked quinoa with a fork and let cool slightly.",
                "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
                "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing."
            ],
            nutrition: {
                calories: "480 kcal",
                protein: "18g",
                carbs: "58g",
                fat: "20g",
                fiber: "10g",
                sodium: "540mg"
            },
            tips: [
                "Rinse quinoa well to remove bitter coating",
                "Let quinoa cool before adding fresh ingredients",
                "Make extra tahini dressing - it keeps well in the fridge",
                "Add grilled chicken or chickpeas for extra protein"
            ]
        },
        {
            id: "creamy-tuscan-garlic-salmon",
            name: "Creamy Tuscan Garlic Salmon",
            description: "Pan-seared salmon fillets simmered in a rich sun-dried tomato and spinach cream sauce",
            image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
            rating: 4.9,
            reviews: 312,
            prepTime: 10,
            cookTime: 20,
            servings: "4 people",
            difficulty: "Easy",
            category: "Italian",
            ingredients: [
                "4 salmon fillets, skinless or skin-on",
                "2 tbsp olive oil",
                "4 cloves garlic, minced",
                "1/2 cup sun-dried tomatoes, chopped",
                "2 cups fresh baby spinach",
                "1 cup heavy cream",
                "1/3 cup grated Parmesan cheese",
                "1 tsp Italian seasoning"
            ],
            instructions: [
                "Pat salmon fillets dry and season generously with salt, black pepper, and Italian seasoning.",
                "Heat olive oil in a large skillet over medium-high heat. Sear salmon for 4 minutes per side, then transfer to a plate.",
                "In the same skillet, sauté minced garlic and sun-dried tomatoes for 1 minute until fragrant.",
                "Pour in heavy cream and stir in Parmesan cheese until melted and smooth.",
                "Add baby spinach and simmer 2-3 minutes until wilted.",
                "Return salmon to the skillet, spoon sauce over the fillets, and serve warm."
            ],
            nutrition: {
                calories: "560 kcal",
                protein: "38g",
                carbs: "8g",
                fat: "42g",
                fiber: "2g",
                sodium: "490mg"
            },
            tips: [
                "Bring salmon to room temperature for 15 minutes before searing for even cooking",
                "Use oil-packed sun-dried tomatoes for deeper flavor",
                "Serve with crusty bread or steamed rice to soak up the extra sauce"
            ]
        },
        {
            id: "thai-green-chicken-curry",
            name: "Thai Green Chicken Curry",
            description: "Aromatic coconut curry simmered with tender chicken, crisp vegetables, and Thai basil",
            image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=900&q=80",
            rating: 4.8,
            reviews: 248,
            prepTime: 15,
            cookTime: 25,
            servings: "4 people",
            difficulty: "Medium",
            category: "Asian",
            ingredients: [
                "500g boneless chicken thighs, sliced",
                "3 tbsp Thai green curry paste",
                "1 can (400ml) full-fat coconut milk",
                "1 red bell pepper, sliced",
                "1 cup snap peas or green beans",
                "1 tbsp fish sauce",
                "1 tsp brown sugar",
                "Handful of fresh Thai basil leaves"
            ],
            instructions: [
                "Heat 2 tablespoons of thick coconut cream from the top of the can in a deep pan over medium heat.",
                "Stir in green curry paste and fry for 2 minutes until aromatic.",
                "Add sliced chicken thighs and toss until coated and lightly sealed.",
                "Pour in the remaining coconut milk, fish sauce, and brown sugar. Simmer gently for 12 minutes.",
                "Add bell pepper and snap peas; cook 4 minutes until tender-crisp.",
                "Remove from heat, fold in fresh basil leaves, and serve over steamed jasmine rice."
            ],
            nutrition: {
                calories: "490 kcal",
                protein: "31g",
                carbs: "14g",
                fat: "35g",
                fiber: "3g",
                sodium: "780mg"
            },
            tips: [
                "Use chicken thighs instead of breast so the meat stays juicy in the curry",
                "Adjust heat by starting with 2 tbsp curry paste and adding more to taste",
                "Finish with a squeeze of fresh lime juice right before serving"
            ]
        },
        {
            id: "beef-birria-tacos",
            name: "Slow-Braised Beef Birria Tacos",
            description: "Crispy pan-fried corn tortillas stuffed with tender spiced beef and melted cheese",
            image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=900&q=80",
            rating: 4.9,
            reviews: 419,
            prepTime: 25,
            cookTime: 90,
            servings: "4 people",
            difficulty: "Hard",
            category: "Mexican",
            ingredients: [
                "1 kg beef chuck roast, cubed",
                "4 dried guajillo chiles, deseeded",
                "3 Roma tomatoes, halved",
                "1 white onion & 4 garlic cloves",
                "2 cups beef broth",
                "1 tsp ground cumin & 1 tsp dried oregano",
                "12 corn tortillas",
                "1.5 cups Oaxaca or mozzarella cheese, shredded"
            ],
            instructions: [
                "Toast dried chiles in a dry skillet for 30 seconds, then soak in hot water for 15 minutes.",
                "Blend soaked chiles, tomatoes, half the onion, garlic, cumin, oregano, and 1 cup broth until smooth.",
                "Sear cubed beef in a Dutch oven until browned, pour in the chile sauce and remaining broth.",
                "Cover and simmer on low heat for 75-90 minutes until beef shreds easily with a fork.",
                "Dip corn tortillas in the spiced red broth on top of the pot, fill with shredded beef and cheese.",
                "Crisp tacos on a hot griddle for 2 minutes per side and serve with warm consommé for dipping."
            ],
            nutrition: {
                calories: "640 kcal",
                protein: "44g",
                carbs: "36g",
                fat: "34g",
                fiber: "5g",
                sodium: "720mg"
            },
            tips: [
                "Make the braised beef a day ahead—the flavor deepens overnight",
                "Top with finely diced white onion, fresh cilantro, and lime wedges",
                "Keep heat medium on the griddle so tortillas crisp without burning"
            ]
        },
        {
            id: "butter-chicken-masala",
            name: "Classic Butter Chicken",
            description: "Velvety spiced tomato gravy with tender marinated chicken and warm butter finish",
            image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80",
            rating: 4.8,
            reviews: 504,
            prepTime: 25,
            cookTime: 30,
            servings: "4 people",
            difficulty: "Medium",
            category: "Indian",
            ingredients: [
                "700g boneless chicken breast or thighs, cubed",
                "1/2 cup plain Greek yogurt",
                "1 tbsp garam masala & 1 tsp turmeric",
                "3 tbsp unsalted butter",
                "1 can (400g) crushed tomatoes",
                "1 tbsp ginger-garlic paste",
                "1/2 cup heavy cream",
                "Fresh cilantro & warm naan for serving"
            ],
            instructions: [
                "Marinate chicken in yogurt, half the garam masala, turmeric, and salt for at least 20 minutes.",
                "Sear chicken pieces in a hot skillet with 1 tbsp butter until lightly charred, then set aside.",
                "Melt remaining butter in the pan; sauté ginger-garlic paste for 1 minute.",
                "Add crushed tomatoes and remaining garam masala; simmer 12 minutes until thickened.",
                "Blend the tomato sauce until silky smooth, return to pan, and stir in heavy cream.",
                "Add cooked chicken back into the sauce, simmer 5 minutes, and garnish with cilantro."
            ],
            nutrition: {
                calories: "530 kcal",
                protein: "36g",
                carbs: "16g",
                fat: "36g",
                fiber: "3g",
                sodium: "610mg"
            },
            tips: [
                "Crush dried fenugreek leaves (kasuri methi) between your palms at the end for restaurant flavor",
                "A pinch of sugar balances the acidity of canned tomatoes",
                "Serve alongside garlic naan or basmati rice"
            ]
        },
        {
            id: "honey-garlic-glazed-tofu-bowl",
            name: "Crispy Honey Garlic Tofu Bowl",
            description: "Golden pan-fried tofu tossed in sticky soy-ginger glaze over steamed rice and greens",
            image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
            rating: 4.6,
            reviews: 189,
            prepTime: 15,
            cookTime: 15,
            servings: "2 people",
            difficulty: "Easy",
            category: "Asian",
            ingredients: [
                "400g extra-firm tofu, pressed and cubed",
                "2 tbsp cornstarch",
                "3 tbsp low-sodium soy sauce",
                "2 tbsp honey (or maple syrup)",
                "3 cloves garlic, minced",
                "1 tsp freshly grated ginger",
                "2 cups cooked jasmine rice",
                "Steamed broccoli, sesame seeds & green onions"
            ],
            instructions: [
                "Toss pressed tofu cubes gently with cornstarch and a pinch of salt until evenly coated.",
                "Pan-fry tofu in 2 tbsp sesame or neutral oil over medium-high heat until golden and crisp on all sides.",
                "Whisk together soy sauce, honey, minced garlic, ginger, and 2 tbsp water in a small bowl.",
                "Pour glaze into the skillet with the crispy tofu and toss for 1-2 minutes until glossy and thickened.",
                "Divide jasmine rice and steamed broccoli into bowls, top with glazed tofu.",
                "Garnish with toasted sesame seeds and sliced green onions."
            ],
            nutrition: {
                calories: "445 kcal",
                protein: "22g",
                carbs: "56g",
                fat: "15g",
                fiber: "6g",
                sodium: "680mg"
            },
            tips: [
                "Press tofu for at least 15 minutes wrapped in paper towels for maximum crispiness",
                "Do not crowd the skillet so the tofu browns instead of steaming",
                "Add sriracha or chili flakes to the glaze if you like heat"
            ]
        },
        {
            id: "lemon-herb-roast-chicken",
            name: "Garlic Herb Roasted Chicken & Potatoes",
            description: "Juicy sheet-pan roasted chicken thighs with crispy rosemary baby potatoes",
            image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=900&q=80",
            rating: 4.7,
            reviews: 274,
            prepTime: 15,
            cookTime: 40,
            servings: "4 people",
            difficulty: "Easy",
            category: "American",
            ingredients: [
                "6 bone-in, skin-on chicken thighs",
                "600g baby Yukon gold potatoes, halved",
                "3 tbsp olive oil",
                "5 cloves garlic, smashed",
                "1 tbsp fresh rosemary, chopped",
                "1 tbsp fresh thyme leaves",
                "1 lemon, sliced into rounds",
                "Salt and freshly cracked black pepper"
            ],
            instructions: [
                "Preheat oven to 210°C (410°F) and line a large rimmed baking sheet.",
                "Toss halved potatoes with 1.5 tbsp olive oil, garlic, half the herbs, salt, and pepper.",
                "Rub chicken thighs with remaining olive oil, rosemary, thyme, salt, and pepper.",
                "Arrange potatoes around the sheet pan and nestle chicken thighs skin-side up among them.",
                "Tuck lemon slices around the pan and roast for 38-40 minutes until chicken skin is crisp and internal temp hits 74°C.",
                "Let rest 5 minutes and spoon pan juices over before serving."
            ],
            nutrition: {
                calories: "590 kcal",
                protein: "34g",
                carbs: "30g",
                fat: "37g",
                fiber: "4g",
                sodium: "480mg"
            },
            tips: [
                "Place potatoes cut-side down on the baking sheet for golden caramelized edges",
                "Pat chicken skin completely dry before seasoning so it crisps up in the oven",
                "Broil for the final 2 minutes if you want extra-crispy skin"
            ]
        },
        {
            id: "shrimp-scampi-linguine",
            name: "Garlic Lemon Shrimp Scampi",
            description: "Succulent jumbo shrimp tossed with linguine in a bright garlic, butter, and lemon sauce",
            image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=900&q=80",
            rating: 4.8,
            reviews: 215,
            prepTime: 10,
            cookTime: 15,
            servings: "3 people",
            difficulty: "Easy",
            category: "Italian",
            ingredients: [
                "350g linguine pasta",
                "450g large shrimp, peeled and deveined",
                "3 tbsp butter & 2 tbsp olive oil",
                "5 cloves garlic, thinly sliced",
                "1/2 tsp red pepper flakes",
                "1/2 cup chicken or vegetable broth",
                "1 large lemon (juice and zest)",
                "1/4 cup fresh parsley, chopped"
            ],
            instructions: [
                "Cook linguine in salted boiling water until al dente; reserve 1/2 cup pasta water before draining.",
                "Heat olive oil and 1 tbsp butter in a large skillet; sear shrimp for 2 minutes per side until pink, then remove.",
                "Add sliced garlic and red pepper flakes to the skillet and sauté 45 seconds until fragrant.",
                "Pour in broth and lemon juice; simmer 2 minutes to reduce slightly.",
                "Stir in remaining 2 tbsp butter, cooked linguine, shrimp, lemon zest, and a splash of pasta water.",
                "Toss until glossy, fold in fresh parsley, and serve immediately."
            ],
            nutrition: {
                calories: "510 kcal",
                protein: "32g",
                carbs: "54g",
                fat: "18g",
                fiber: "3g",
                sodium: "620mg"
            },
            tips: [
                "Do not overcook the shrimp—pull them as soon as they curl into a C-shape",
                "Starchy pasta water helps emulsify the butter and lemon into a silky coating",
                "Add freshly grated Parmigiano-Reggiano if desired"
            ]
        },
        {
            id: "moroccan-chickpea-tagine",
            name: "Spiced Moroccan Chickpea Tagine",
            description: "Hearty plant-based stew with chickpeas, sweet potatoes, apricots, and warm spices",
            image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80",
            rating: 4.6,
            reviews: 142,
            prepTime: 15,
            cookTime: 35,
            servings: "4 people",
            difficulty: "Medium",
            category: "Mediterranean",
            ingredients: [
                "2 cans (400g each) chickpeas, drained",
                "1 large sweet potato, diced",
                "1 yellow onion & 3 cloves garlic",
                "1 can diced tomatoes",
                "1/3 cup dried apricots, chopped",
                "1 tsp each cumin, coriander, smoked paprika & cinnamon",
                "2 cups vegetable broth",
                "Fresh cilantro & toasted almonds for topping"
            ],
            instructions: [
                "Sauté diced onion in olive oil for 5 minutes until softened, then add garlic and spices for 1 minute.",
                "Add diced sweet potato, chickpeas, diced tomatoes, chopped apricots, and vegetable broth.",
                "Bring to a gentle boil, then cover and simmer on medium-low for 25-30 minutes until sweet potatoes are tender.",
                "Mash a few chickpeas against the side of the pot to naturally thicken the broth.",
                "Season with salt, black pepper, and a squeeze of lemon juice.",
                "Serve over fluffy couscous topped with fresh cilantro and toasted sliced almonds."
            ],
            nutrition: {
                calories: "410 kcal",
                protein: "14g",
                carbs: "72g",
                fat: "8g",
                fiber: "14g",
                sodium: "510mg"
            },
            tips: [
                "Blooming the spices in oil for 60 seconds unlocks maximum aroma",
                "Toasted almonds add a wonderful crunch against the tender stew",
                "Leftovers taste even better the next day for meal prep"
            ]
        },
        {
            id: "korean-beef-bulgogi-bowls",
            name: "Korean Beef Bulgogi Bowls",
            description: "Savory-sweet marinated beef strips seared fast with steamed rice and pickled veggies",
            image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=900&q=80",
            rating: 4.9,
            reviews: 338,
            prepTime: 15,
            cookTime: 10,
            servings: "3 people",
            difficulty: "Easy",
            category: "Asian",
            ingredients: [
                "500g flank or ribeye steak, thinly sliced",
                "4 tbsp soy sauce",
                "2 tbsp brown sugar",
                "1 tbsp toasted sesame oil",
                "3 cloves garlic & 1 tsp grated ginger",
                "1/2 ripe pear, grated (or 1 tbsp mirin)",
                "3 cups steamed white rice",
                "Sliced cucumber, shredded carrots & sesame seeds"
            ],
            instructions: [
                "Whisk soy sauce, brown sugar, sesame oil, garlic, ginger, and grated pear in a bowl.",
                "Toss thinly sliced beef into the marinade and let sit for 15 minutes.",
                "Heat a cast-iron skillet over high heat until smoking slightly.",
                "Sear marinated beef in a single layer for 2-3 minutes per side until caramelized on the edges.",
                "Assemble bowls with steamed rice, fresh cucumber, carrots, and hot bulgogi beef.",
                "Top with sesame seeds and sliced scallions."
            ],
            nutrition: {
                calories: "540 kcal",
                protein: "35g",
                carbs: "55g",
                fat: "19g",
                fiber: "3g",
                sodium: "840mg"
            },
            tips: [
                "Freeze the steak for 20 minutes before slicing to get paper-thin strips effortlessly",
                "Grated pear acts as a natural tenderizer and gives authentic sweetness",
                "Add a soft-fried egg on top for extra richness"
            ]
        },
        {
            id: "french-mushroom-risotto",
            name: "Creamy Wild Mushroom Risotto",
            description: "Slow-stirred Arborio rice infused with roasted mushrooms, shallots, and aged Parmesan",
            image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80",
            rating: 4.7,
            reviews: 194,
            prepTime: 15,
            cookTime: 35,
            servings: "4 people",
            difficulty: "Hard",
            category: "Italian",
            ingredients: [
                "1.5 cups Arborio rice",
                "400g mixed cremini and shiitake mushrooms, sliced",
                "5 cups warm vegetable or chicken stock",
                "2 shallots, finely diced",
                "2 tbsp butter & 2 tbsp olive oil",
                "1/2 cup grated Parmesan cheese",
                "1 tsp fresh thyme leaves",
                "Freshly cracked black pepper & parsley"
            ],
            instructions: [
                "Keep stock simmering gently in a separate saucepan.",
                "Sauté sliced mushrooms in olive oil and 1 tbsp butter until browned and crisp; set half aside for garnish.",
                "In the same pan, soften shallots for 3 minutes, then toast Arborio rice for 2 minutes.",
                "Add warm stock one ladle at a time, stirring frequently and waiting until each addition absorbs before adding the next (about 20 minutes).",
                "When rice is creamy and al dente, remove from heat and vigorously stir in remaining butter and Parmesan.",
                "Top with reserved roasted mushrooms, fresh thyme, and black pepper."
            ],
            nutrition: {
                calories: "470 kcal",
                protein: "14g",
                carbs: "64g",
                fat: "17g",
                fiber: "3g",
                sodium: "650mg"
            },
            tips: [
                "Never rinse Arborio rice—the surface starch creates the signature creamy texture",
                "Keep the stock hot so adding each ladle doesn't drop the pan temperature",
                "Serve immediately as risotto continues to thicken as it cools"
            ]
        },
        {
            id: "baked-feta-pasta",
            name: "Roasted Cherry Tomato & Feta Pasta",
            description: "Bursting sweet cherry tomatoes and creamy baked feta tossed with al dente rigatoni",
            image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80",
            rating: 4.5,
            reviews: 287,
            prepTime: 10,
            cookTime: 30,
            servings: "4 people",
            difficulty: "Easy",
            category: "Mediterranean",
            ingredients: [
                "400g rigatoni or penne pasta",
                "500g cherry tomatoes",
                "1 block (200g) Greek feta cheese",
                "1/3 cup extra-virgin olive oil",
                "4 cloves garlic, smashed",
                "1/2 tsp dried oregano & chili flakes",
                "1/2 cup fresh basil leaves, torn",
                "Salt and black pepper"
            ],
            instructions: [
                "Preheat oven to 200°C (400°F). Place cherry tomatoes and garlic in a baking dish and toss with olive oil, oregano, salt, and pepper.",
                "Nestle the whole block of feta cheese into the center of the dish and drizzle with a touch more oil.",
                "Bake for 30 minutes until tomatoes burst and feta is golden and soft.",
                "Meanwhile, boil rigatoni until al dente, reserving 1/2 cup pasta water.",
                "Mash the roasted tomatoes, garlic, and melted feta together in the dish into a creamy sauce.",
                "Toss pasta and fresh basil into the dish, adding pasta water as needed for a silky finish."
            ],
            nutrition: {
                calories: "550 kcal",
                protein: "19g",
                carbs: "62g",
                fat: "25g",
                fiber: "4g",
                sodium: "690mg"
            },
            tips: [
                "Use a block of feta in brine rather than pre-crumbled feta for the creamiest melt",
                "Toss in baby spinach right with the hot pasta for extra greens",
                "Finish with cracked black pepper and lemon zest"
            ]
        }
    ];

    const STORAGE_KEYS = {
        SAVED: "wfd_saved_recipes",
        RECENT: "wfd_recent_recipes"
    };

    const state = {
        currentRecipe: recipes[0],
        activeTab: "ingredients",
        savedIds: loadStoredArray(STORAGE_KEYS.SAVED),
        recentIds: loadStoredArray(STORAGE_KEYS.RECENT),
        filters: {
            category: "all",
            difficulty: "all",
            quickOnly: false
        }
    };

    // DOM Elements
    const el = {
        recipeImage: document.getElementById("recipe-image"),
        ratingAvg: document.getElementById("rating-average"),
        ratingQty: document.getElementById("rating-quantity"),
        prepTime: document.getElementById("prep-time-display"),
        cookTime: document.getElementById("cook-time-display"),
        servings: document.getElementById("servings-display"),
        difficultyBadge: document.getElementById("difficulty-badge"),
        categoryBadge: document.getElementById("category-badge"),
        recipeName: document.getElementById("recipe-name"),
        recipeDesc: document.getElementById("recipe-description"),
        timeWarning: document.getElementById("time-warning"),
        ingredientsList: document.getElementById("ingredients-list"),
        instructionsList: document.getElementById("instructions-list"),
        caloriesVal: document.getElementById("calories-value"),
        proteinVal: document.getElementById("protein-value"),
        carbsVal: document.getElementById("carbs-value"),
        fatVal: document.getElementById("fat-value"),
        fiberVal: document.getElementById("fiber-value"),
        sodiumVal: document.getElementById("sodium-value"),
        tipsList: document.getElementById("tips-list"),
        tabButtons: document.querySelectorAll(".tab-button"),
        tabContents: {
            ingredients: document.getElementById("ingredients-tab"),
            instructions: document.getElementById("instructions-tab"),
            nutrition: document.getElementById("nutrition-tab"),
            tips: document.getElementById("tips-tab")
        },
        tryAnotherBtn: document.getElementById("try-another-btn"),
        bookmarkBtn: document.getElementById("bookmark-recipe-btn"),
        shareBtn: document.getElementById("share-recipe-btn"),
        savedCountBadge: document.getElementById("saved-count-badge"),
        mobileMenuBtn: document.getElementById("mobile-menu-btn"),
        mobileMenu: document.getElementById("mobile-menu"),
        navSavedBtn: document.getElementById("nav-saved-btn"),
        navRecentBtn: document.getElementById("nav-recent-btn"),
        navSettingsBtn: document.getElementById("nav-settings-btn"),
        mobileSavedBtn: document.getElementById("mobile-saved-btn"),
        mobileRecentBtn: document.getElementById("mobile-recent-btn"),
        mobileSettingsBtn: document.getElementById("mobile-settings-btn"),
        headerAvatar: document.getElementById("header-avatar"),
        mobileAvatar: document.getElementById("mobile-avatar"),
        recipesListModalEl: document.getElementById("recipesListModal"),
        recipesListModalLabel: document.getElementById("recipesListModalLabel"),
        recipesListModalBody: document.getElementById("recipesListModalBody"),
        settingsModalEl: document.getElementById("settingsModal"),
        filterCategory: document.getElementById("filter-category"),
        filterDifficulty: document.getElementById("filter-difficulty"),
        filterQuickOnly: document.getElementById("filter-quick-only"),
        resetFiltersBtn: document.getElementById("reset-filters-btn"),
        applyFiltersBtn: document.getElementById("apply-filters-btn"),
        toastEl: document.getElementById("appToast"),
        toastMessage: document.getElementById("appToastMessage")
    };

    const listModal = window.bootstrap ? new window.bootstrap.Modal(el.recipesListModalEl) : null;
    const settingsModal = window.bootstrap ? new window.bootstrap.Modal(el.settingsModalEl) : null;
    const toast = window.bootstrap ? new window.bootstrap.Toast(el.toastEl, { delay: 2400 }) : null;

    function loadStoredArray(key) {
        try {
            const raw = localStorage.getItem(key);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }

    function saveStoredArray(key, arr) {
        try {
            localStorage.setItem(key, JSON.stringify(arr));
        } catch {
            // Ignore storage quota / privacy mode errors
        }
    }

    function showToast(message) {
        el.toastMessage.textContent = message;
        if (toast) {
            toast.show();
        }
    }

    function setupImageFallbacks() {
        el.recipeImage.addEventListener("error", function () {
            if (this.src !== FALLBACK_FOOD_SVG) {
                this.src = FALLBACK_FOOD_SVG;
            }
        });

        [el.headerAvatar, el.mobileAvatar].forEach((img) => {
            if (!img) return;
            img.addEventListener("error", function () {
                if (this.src !== FALLBACK_AVATAR_SVG) {
                    this.src = FALLBACK_AVATAR_SVG;
                }
            });
        });
    }

    function renderDifficultyBadge(difficulty) {
        el.difficultyBadge.textContent = difficulty;
        el.difficultyBadge.classList.remove("badge-easy", "badge-medium", "badge-hard");
        if (difficulty === "Easy") {
            el.difficultyBadge.classList.add("badge-easy");
        } else if (difficulty === "Medium") {
            el.difficultyBadge.classList.add("badge-medium");
        } else {
            el.difficultyBadge.classList.add("badge-hard");
        }
    }

    function renderIngredients(ingredients) {
        el.ingredientsList.innerHTML = "";
        ingredients.forEach((item, index) => {
            const li = document.createElement("li");
            li.className = "d-flex align-items-start";

            const badge = document.createElement("div");
            badge.className = "ingredient-badge";
            badge.textContent = String(index + 1);

            const text = document.createElement("span");
            text.className = "text-gray-700";
            text.textContent = item;

            li.appendChild(badge);
            li.appendChild(text);
            el.ingredientsList.appendChild(li);
        });
    }

    function renderInstructions(instructions) {
        el.instructionsList.innerHTML = "";
        instructions.forEach((step, index) => {
            const row = document.createElement("div");
            row.className = "d-flex align-items-start";

            const badge = document.createElement("div");
            badge.className = "instruction-step-badge";
            badge.textContent = String(index + 1);

            const content = document.createElement("div");
            content.className = "flex-grow-1 pt-2";

            const p = document.createElement("p");
            p.className = "text-gray-700 mb-0";
            p.textContent = step;

            content.appendChild(p);
            row.appendChild(badge);
            row.appendChild(content);
            el.instructionsList.appendChild(row);
        });
    }

    function renderTips(tips) {
        el.tipsList.innerHTML = "";
        tips.forEach((tip) => {
            const card = document.createElement("div");
            card.className = "tip-card";

            const icon = document.createElement("i");
            icon.className = "fa-solid fa-circle-check text-amber-600 fs-5 me-3 mt-1 flex-shrink-0";

            const p = document.createElement("p");
            p.className = "text-gray-700 mb-0";
            p.textContent = tip;

            card.appendChild(icon);
            card.appendChild(p);
            el.tipsList.appendChild(card);
        });
    }

    function updateBookmarkUI() {
        const isSaved = state.savedIds.includes(state.currentRecipe.id);
        el.bookmarkBtn.classList.toggle("saved", isSaved);
        el.bookmarkBtn.setAttribute("aria-pressed", String(isSaved));
        el.bookmarkBtn.title = isSaved ? "Remove from Saved" : "Save Recipe";

        const count = state.savedIds.length;
        el.savedCountBadge.textContent = String(count);
        el.savedCountBadge.classList.toggle("d-none", count === 0);
    }

    function recordRecent(recipeId) {
        state.recentIds = [recipeId, ...state.recentIds.filter((id) => id !== recipeId)].slice(0, 8);
        saveStoredArray(STORAGE_KEYS.RECENT, state.recentIds);
    }

    function renderRecipe(recipe, options = { trackRecent: true }) {
        state.currentRecipe = recipe;

        el.recipeImage.src = recipe.image;
        el.recipeImage.alt = recipe.name;
        el.ratingAvg.textContent = recipe.rating.toFixed(1);
        el.ratingQty.textContent = `(${recipe.reviews} reviews)`;
        el.prepTime.textContent = `${recipe.prepTime} min`;
        el.cookTime.textContent = `${recipe.cookTime} min`;
        el.servings.textContent = recipe.servings;

        renderDifficultyBadge(recipe.difficulty);
        el.categoryBadge.textContent = recipe.category;
        el.recipeName.textContent = recipe.name;
        el.recipeDesc.textContent = recipe.description;

        const totalTime = recipe.prepTime + recipe.cookTime;
        el.timeWarning.classList.toggle("d-none", totalTime <= 45);

        renderIngredients(recipe.ingredients);
        renderInstructions(recipe.instructions);
        renderTips(recipe.tips);

        el.caloriesVal.textContent = recipe.nutrition.calories;
        el.proteinVal.textContent = recipe.nutrition.protein;
        el.carbsVal.textContent = recipe.nutrition.carbs;
        el.fatVal.textContent = recipe.nutrition.fat;
        el.fiberVal.textContent = recipe.nutrition.fiber;
        el.sodiumVal.textContent = recipe.nutrition.sodium;

        if (options.trackRecent) {
            recordRecent(recipe.id);
        }
        updateBookmarkUI();
    }

    function switchTab(tabName) {
        state.activeTab = tabName;
        el.tabButtons.forEach((btn) => {
            const isActive = btn.dataset.tab === tabName;
            btn.classList.toggle("active", isActive);
        });

        Object.entries(el.tabContents).forEach(([name, panel]) => {
            if (!panel) return;
            panel.classList.toggle("d-none", name !== tabName);
            if (name === tabName) {
                panel.scrollTop = 0;
            }
        });
    }

    function getFilteredRecipes() {
        return recipes.filter((r) => {
            if (state.filters.category !== "all" && r.category !== state.filters.category) {
                return false;
            }
            if (state.filters.difficulty !== "all" && r.difficulty !== state.filters.difficulty) {
                return false;
            }
            if (state.filters.quickOnly && r.prepTime + r.cookTime > 45) {
                return false;
            }
            return true;
        });
    }

    function pickNextRecipe() {
        const pool = getFilteredRecipes();
        if (pool.length === 0) {
            showToast("No recipes match your current filters. Showing all recipes.");
            resetFilters();
            return recipes.find((r) => r.id !== state.currentRecipe.id) || recipes[0];
        }
        const candidates = pool.length > 1 ? pool.filter((r) => r.id !== state.currentRecipe.id) : pool;
        const randomIndex = Math.floor(Math.random() * candidates.length);
        return candidates[randomIndex];
    }

    function toggleBookmark() {
        const id = state.currentRecipe.id;
        const exists = state.savedIds.includes(id);
        if (exists) {
            state.savedIds = state.savedIds.filter((item) => item !== id);
            showToast(`Removed "${state.currentRecipe.name}" from saved recipes.`);
        } else {
            state.savedIds = [id, ...state.savedIds];
            showToast(`Saved "${state.currentRecipe.name}"!`);
        }
        saveStoredArray(STORAGE_KEYS.SAVED, state.savedIds);
        updateBookmarkUI();
    }

    async function shareCurrentRecipe() {
        const recipe = state.currentRecipe;
        const shareText = `${recipe.name} — ${recipe.description} (Prep: ${recipe.prepTime} min, Cook: ${recipe.cookTime} min)`;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: `What's For Dinner: ${recipe.name}`,
                    text: shareText,
                    url: window.location.href
                });
                return;
            } catch {
                // Fall back to clipboard if user cancels or share fails
            }
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
            try {
                await navigator.clipboard.writeText(shareText);
                showToast("Recipe details copied to clipboard!");
                return;
            } catch {
                // Ignore and show fallback message
            }
        }
        showToast(`Ready to share: ${recipe.name}`);
    }

    function openRecipesListModal(mode) {
        const isSavedMode = mode === "saved";
        const ids = isSavedMode ? state.savedIds : state.recentIds;
        const items = ids.map((id) => recipes.find((r) => r.id === id)).filter(Boolean);

        el.recipesListModalLabel.textContent = isSavedMode ? "Saved Recipes" : "Recently Viewed";
        el.recipesListModalBody.innerHTML = "";

        if (items.length === 0) {
            const empty = document.createElement("p");
            empty.className = "text-gray-500 text-center py-4 mb-0";
            empty.textContent = isSavedMode
                ? "No saved recipes yet. Click the bookmark button on any recipe to save it!"
                : "No recent recipes yet.";
            el.recipesListModalBody.appendChild(empty);
        } else {
            const list = document.createElement("div");
            list.className = "d-flex flex-column gap-2";

            items.forEach((recipe) => {
                const row = document.createElement("div");
                row.className = "modal-recipe-item d-flex align-items-center justify-content-between gap-3";

                const left = document.createElement("div");
                left.className = "d-flex align-items-center gap-3 overflow-hidden";

                const thumb = document.createElement("img");
                thumb.src = recipe.image;
                thumb.alt = recipe.name;
                thumb.className = "modal-recipe-thumb";
                thumb.addEventListener("error", function () {
                    if (this.src !== FALLBACK_FOOD_SVG) this.src = FALLBACK_FOOD_SVG;
                });

                const info = document.createElement("div");
                info.className = "overflow-hidden";

                const title = document.createElement("div");
                title.className = "fw-semibold text-gray-900 text-truncate";
                title.textContent = recipe.name;

                const meta = document.createElement("div");
                meta.className = "small text-gray-500";
                meta.textContent = `${recipe.category} • ${recipe.prepTime + recipe.cookTime} min • ${recipe.difficulty}`;

                info.appendChild(title);
                info.appendChild(meta);
                left.appendChild(thumb);
                left.appendChild(info);
                row.appendChild(left);

                row.addEventListener("click", () => {
                    renderRecipe(recipe);
                    if (listModal) listModal.hide();
                });

                list.appendChild(row);
            });

            el.recipesListModalBody.appendChild(list);
        }

        closeMobileMenu();
        if (listModal) listModal.show();
    }

    function populateCategoryFilter() {
        const categories = [...new Set(recipes.map((r) => r.category))].sort();
        categories.forEach((cat) => {
            const opt = document.createElement("option");
            opt.value = cat;
            opt.textContent = cat;
            el.filterCategory.appendChild(opt);
        });
    }

    function resetFilters() {
        state.filters = { category: "all", difficulty: "all", quickOnly: false };
        el.filterCategory.value = "all";
        el.filterDifficulty.value = "all";
        el.filterQuickOnly.checked = false;
    }

    function toggleMobileMenu() {
        const isHidden = el.mobileMenu.classList.toggle("d-none");
        el.mobileMenuBtn.setAttribute("aria-expanded", String(!isHidden));
        el.mobileMenuBtn.innerHTML = isHidden
            ? '<i id="mobile-menu-icon" class="fa-solid fa-bars fs-4"></i>'
            : '<i id="mobile-menu-icon" class="fa-solid fa-xmark fs-4"></i>';
    }

    function closeMobileMenu() {
        if (!el.mobileMenu.classList.contains("d-none")) {
            el.mobileMenu.classList.add("d-none");
            el.mobileMenuBtn.setAttribute("aria-expanded", "false");
            el.mobileMenuBtn.innerHTML = '<i id="mobile-menu-icon" class="fa-solid fa-bars fs-4"></i>';
        }
    }

    function bindEvents() {
        el.tabButtons.forEach((btn) => {
            btn.addEventListener("click", () => switchTab(btn.dataset.tab));
        });

        el.tryAnotherBtn.addEventListener("click", () => {
            const next = pickNextRecipe();
            renderRecipe(next);
        });

        el.bookmarkBtn.addEventListener("click", toggleBookmark);
        el.shareBtn.addEventListener("click", shareCurrentRecipe);

        el.mobileMenuBtn.addEventListener("click", toggleMobileMenu);

        el.navSavedBtn.addEventListener("click", () => openRecipesListModal("saved"));
        el.mobileSavedBtn.addEventListener("click", () => openRecipesListModal("saved"));

        el.navRecentBtn.addEventListener("click", () => openRecipesListModal("recent"));
        el.mobileRecentBtn.addEventListener("click", () => openRecipesListModal("recent"));

        const openSettings = () => {
            closeMobileMenu();
            if (settingsModal) settingsModal.show();
        };
        el.navSettingsBtn.addEventListener("click", openSettings);
        el.mobileSettingsBtn.addEventListener("click", openSettings);

        el.resetFiltersBtn.addEventListener("click", () => {
            resetFilters();
            showToast("Preferences reset.");
        });

        el.applyFiltersBtn.addEventListener("click", () => {
            state.filters.category = el.filterCategory.value;
            state.filters.difficulty = el.filterDifficulty.value;
            state.filters.quickOnly = el.filterQuickOnly.checked;

            const next = pickNextRecipe();
            renderRecipe(next);
        });
    }

    function init() {
        setupImageFallbacks();
        populateCategoryFilter();
        bindEvents();
        renderRecipe(recipes[0]);
        switchTab("ingredients");
    }

    init();
})();
