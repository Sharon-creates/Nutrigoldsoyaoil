export const NUTRIGOLD_RECIPES = [
  {
    id: 'jollof-rice',
    isNutrigoldRecipe: true,
    title: 'Party Jollof Rice',
    category: 'nigerian',
    mealType: 'dinner',
    imageUrl: 'https://images.unsplash.com/photo-1665332195309-9d75071138f0?w=600&h=400&fit=crop&auto=format',
    prepTime: '60 min',
    difficulty: 'Medium',
    description: 'The legendary smoky Nigerian party jollof rice cooked in rich tomato stew.',
    ingredients: [
      { ingredient: 'Parboiled long grain rice', measure: '3 cups' },
      { ingredient: 'Large tomatoes (blended)', measure: '4 large' },
      { ingredient: 'Red bell peppers (tatashe)', measure: '2 blended' },
      { ingredient: 'Nutrigold Cooking Oil', measure: '3 tbsp' },
      { ingredient: 'Maggi seasoning cubes', measure: '2 cubes' },
      { ingredient: 'Chopped onions', measure: '1 large' },
      { ingredient: 'Dry bay leaves', measure: '3 leaves' },
      { ingredient: 'Chicken stock & spices', measure: '2 cups' }
    ],
    steps: [
      'Blend tomatoes, red bell peppers, and half the onion into a smooth puree.',
      'Heat Nutrigold Cooking Oil in a heavy-bottomed pot and fry the remaining onions until golden.',
      'Add the blended tomato mix and fry on medium-high heat for 20 minutes until oil separates.',
      'Season with Maggi cubes, salt, thyme, curry powder, and bay leaves.',
      'Add thoroughly washed rice and chicken stock, cover tightly with foil and pot lid, and cook on low heat for 30 minutes.',
      'Finish uncovered on high heat for 3-5 minutes to capture the signature smoky party bottom layer.'
    ],
    recommendedProductId: '3l'
  },
  {
    id: 'nigerian-stew',
    isNutrigoldRecipe: true,
    title: 'Classic Nigerian Stew',
    category: 'nigerian',
    mealType: 'dinner',
    imageUrl: '/assets/recipes/stew.jpg',
    prepTime: '45 min',
    difficulty: 'Medium',
    description: 'Rich, vibrant fried pepper and tomato stew infused with boiled chicken and beef, fried to perfection in pure Nutrigold Cooking Oil.',
    ingredients: [
      { ingredient: 'Fresh tomatoes & red tatashe peppers', measure: '6 blended' },
      { ingredient: 'Scotch bonnet peppers (ata rodo)', measure: '3 blended' },
      { ingredient: 'Nutrigold Cooking Oil', measure: '1 cup' },
      { ingredient: 'Assorted chicken, goat meat & beef', measure: '600g' },
      { ingredient: 'Sliced onions', measure: '2 large' },
      { ingredient: 'Seasoning cubes, curry & thyme', measure: 'To taste' },
      { ingredient: 'Garlic & ginger paste', measure: '1 tsp' }
    ],
    steps: [
      'Season meat with onions, garlic, ginger, seasoning cubes, and salt. Boil until tender, then strain and reserve stock.',
      'Heat Nutrigold Cooking Oil in a deep pan and shallow fry the boiled meat until golden and crisp; remove meat.',
      'In the same fragrant oil, sauté sliced onions until translucent.',
      'Pour in boiled-down tomato and pepper puree; fry on medium heat for 25-30 minutes until oil rises to the top.',
      'Add reserved meat stock, fried meats, and spices. Simmer for 10 minutes until thick, aromatic, and rich.'
    ],
    recommendedProductId: '3l'
  },
  {
    id: 'egusi-soup',
    isNutrigoldRecipe: true,
    title: 'Rich Egusi Soup',
    category: 'nigerian',
    mealType: 'lunch',
    imageUrl: '/assets/recipes/egusi.jpg',
    prepTime: '45 min',
    difficulty: 'Medium',
    description: 'Rich, hearty melon seed soup cooked with ponmo, beef, and tripe; a classic royal Nigerian dish.',
    ingredients: [
      { ingredient: 'Ground egusi (melon seeds)', measure: '2 cups' },
      { ingredient: 'Assorted beef, ponmo & tripe', measure: '500g' },
      { ingredient: 'Nutrigold Cooking Oil', measure: '3 tbsp' },
      { ingredient: 'Fresh spinach or bitterleaf', measure: '2 cups' },
      { ingredient: 'Ground crayfish', measure: '3 tbsp' },
      { ingredient: 'Scotch bonnet peppers (ata rodo)', measure: '2 blended' },
      { ingredient: 'Seasoning cubes & salt', measure: 'To taste' }
    ],
    steps: [
      'Boil assorted meats with onions, seasoning, and salt until tender; reserve the rich stock.',
      'Mix ground egusi seeds with warm water into a thick paste.',
      'Heat Nutrigold Cooking Oil in a pot and fry egusi paste, stirring constantly for 10 minutes.',
      'Pour in reserved meat stock and blended scotch bonnet peppers.',
      'Simmer for 20 minutes, then add meats, ponmo, tripe, and crayfish.',
      'Stir in fresh spinach or bitterleaf and simmer for 5 more minutes.'
    ],
    recommendedProductId: '3l'
  },
  {
    id: 'fried-rice',
    isNutrigoldRecipe: true,
    title: 'Nigerian Fried Rice',
    category: 'nigerian',
    mealType: 'lunch',
    imageUrl: '/assets/recipes/fried-rice.jpg',
    prepTime: '45 min',
    difficulty: 'Medium',
    description: 'Savory green Nigerian fried rice loaded with diced liver, sweet corn, crisp veggies, and fried turkey.',
    ingredients: [
      { ingredient: 'Parboiled long grain rice', measure: '3 cups' },
      { ingredient: 'Rich chicken stock', measure: '3 cups' },
      { ingredient: 'Nutrigold Cooking Oil', measure: '4 tbsp' },
      { ingredient: 'Mixed veggies (carrots, peas, corn)', measure: '2 cups' },
      { ingredient: 'Diced cooked liver / turkey', measure: '1 cup' },
      { ingredient: 'Curry powder & thyme', measure: '1 tbsp each' },
      { ingredient: 'Garlic & ginger paste', measure: '1 tsp' }
    ],
    steps: [
      'Cook parboiled rice in rich seasoned chicken stock infused with curry and thyme until firm and dry.',
      'Heat Nutrigold Cooking Oil in a large wok or skillet on high heat.',
      'Add garlic, ginger, and diced liver; stir-fry for 2 minutes.',
      'Add mixed vegetables and stir-fry briskly for 3 minutes until vibrant.',
      'Toss in cooked rice in batches, stir-frying on high heat for 5 minutes until fluffy and fragrant.'
    ],
    recommendedProductId: '3l'
  },
  {
    id: 'fried-plantain',
    isNutrigoldRecipe: true,
    title: 'Crispy Fried Plantain (Dodo)',
    category: 'nigerian',
    mealType: 'snacks',
    imageUrl: '/assets/recipes/plantain.jpg',
    prepTime: '15 min',
    difficulty: 'Easy',
    description: 'Golden, sweet, crispy dodo fried to perfection in light Nutrigold Cooking Oil.',
    ingredients: [
      { ingredient: 'Ripe yellow plantains', measure: '3 large' },
      { ingredient: 'Nutrigold Cooking Oil', measure: 'For shallow frying' },
      { ingredient: 'Fine sea salt', measure: 'Pinch' }
    ],
    steps: [
      'Peel plantains and slice diagonally into 1cm thick pieces.',
      'Heat Nutrigold Cooking Oil in a skillet over medium-high heat.',
      'Fry plantain slices for 2-3 minutes per side until rich golden brown.',
      'Drain on paper towels, sprinkle light sea salt, and serve hot.'
    ],
    recommendedProductId: '1l'
  },
  {
    id: 'moi-moi',
    isNutrigoldRecipe: true,
    title: 'Steamed Bean Cake (Moi Moi)',
    category: 'nigerian',
    mealType: 'breakfast',
    imageUrl: '/assets/recipes/moi-moi.jpg',
    prepTime: '50 min',
    difficulty: 'Medium',
    description: 'Smooth, savory steamed bean pudding enriched with boiled eggs, mackerel fish, and Nutrigold Cooking Oil.',
    ingredients: [
      { ingredient: 'Peeled black-eyed beans', measure: '2 cups' },
      { ingredient: 'Red bell peppers & onions', measure: '2 blended' },
      { ingredient: 'Nutrigold Cooking Oil', measure: '4 tbsp' },
      { ingredient: 'Warm chicken stock', measure: '1 cup' },
      { ingredient: 'Hard boiled eggs & mackerel fish', measure: 'Sliced' },
      { ingredient: 'Seasoning cubes & salt', measure: 'To taste' }
    ],
    steps: [
      'Blend peeled beans with bell peppers and onions into a silky smooth batter.',
      'Whisk in Nutrigold Cooking Oil, warm stock, seasoning, and salt until light and fluffy.',
      'Pour batter into round moulds or leaf wraps; top with egg slices and mackerel fish.',
      'Seal tightly and steam in a covered pot of boiling water for 45 minutes until firm and set.'
    ],
    recommendedProductId: '1l'
  },
  {
    id: 'akara',
    isNutrigoldRecipe: true,
    title: 'Golden Akara (Bean Fritters)',
    category: 'nigerian',
    mealType: 'breakfast',
    imageUrl: '/assets/recipes/akara.jpg',
    prepTime: '30 min',
    difficulty: 'Easy',
    description: 'Crispy street-style Nigerian bean fritters, fluffy inside and golden outside.',
    ingredients: [
      { ingredient: 'Peeled black-eyed beans', measure: '2 cups' },
      { ingredient: 'Diced onions', measure: '1 large' },
      { ingredient: 'Scotch bonnet pepper', measure: '1 blended' },
      { ingredient: 'Nutrigold Cooking Oil', measure: 'For deep frying' },
      { ingredient: 'Salt', measure: 'To taste' }
    ],
    steps: [
      'Blend peeled beans with minimal water into a smooth, thick paste.',
      'Whip the bean paste vigorously with a wooden spoon for 5 minutes to aerate.',
      'Fold in diced onions, pepper, and salt right before frying.',
      'Heat Nutrigold Cooking Oil in a deep pan.',
      'Drop spoonfuls of batter into hot oil; fry until puffed and golden brown on all sides.'
    ],
    recommendedProductId: '1l'
  },
  {
    id: 'yam-and-egg',
    isNutrigoldRecipe: true,
    title: 'Boiled Yam & Fried Egg Sauce',
    category: 'nigerian',
    mealType: 'breakfast',
    imageUrl: '/assets/recipes/yam-egg.jpg',
    prepTime: '25 min',
    difficulty: 'Easy',
    description: 'Tender white yam slices served with a rich, savory tomato and fried egg sauce.',
    ingredients: [
      { ingredient: 'White yam slices', measure: '4 thick slices' },
      { ingredient: 'Fresh eggs', measure: '3 large' },
      { ingredient: 'Diced tomatoes & onions', measure: '1 cup' },
      { ingredient: 'Nutrigold Cooking Oil', measure: '2 tbsp' },
      { ingredient: 'Chopped scotch bonnet', measure: '1 tsp' },
      { ingredient: 'Salt and pepper', measure: 'To taste' }
    ],
    steps: [
      'Boil yam slices in salted water for 15-20 minutes until fork tender.',
      'Heat Nutrigold Cooking Oil in a skillet; sauté onions and tomatoes for 5 minutes until soft.',
      'Beat eggs with salt and pepper, then pour into the tomato sauce.',
      'Allow eggs to set slightly, then gently scramble until golden and fluffy.',
      'Serve hot beside tender boiled yam.'
    ],
    recommendedProductId: '1l'
  }
];

export const RECIPES = NUTRIGOLD_RECIPES;
