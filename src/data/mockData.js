export const workoutsData = [
    {
        id: 1,
        title: "High Intensity Cardio",
        category: "Cardio",
        duration: "20 min",
        difficulty: "High",
        image: "https://placehold.co/600x400/0d6efd/ffffff?text=Cardio+Blast",
        description: "Burn calories fast with this HIIT session designed to get your heart rate up.",
        steps: [
            "Warmup: Jumping Jacks - 2 mins",
            "High Knees - 45 seconds",
            "Rest - 15 seconds",
            "Burpees - 45 seconds",
            "Rest - 15 seconds",
            "Mountain Climbers - 45 seconds",
            "Rest - 15 seconds",
            "Repeat circuit 3 times",
            "Cooldown: Stretching - 3 mins"
        ],
        benefits: ["Improves cardiovascular health", "Burns high calories", "Boosts metabolism"]
    },
    {
        id: 2,
        title: "Full Body Strength",
        category: "Strength",
        duration: "45 min",
        difficulty: "Medium",
        image: "https://placehold.co/600x400/198754/ffffff?text=Strength+Power",
        description: "Build muscle and tone your body with compound movements.",
        steps: [
            "Warmup: Arm Circles & Leg Swings - 5 mins",
            "Squats - 3 sets of 12",
            "Push-ups - 3 sets of 10",
            "Lunges - 3 sets of 12 each leg",
            "Dumbbell Rows (or water bottles) - 3 sets of 12",
            "Plank - 3 rounds of 1 min",
            "Cooldown - 5 mins"
        ],
        benefits: ["Increases muscle mass", "Improves bone density", "Enhances functional strength"]
    },
    {
        id: 3,
        title: "Morning Yoga Flow",
        category: "Yoga",
        duration: "30 min",
        difficulty: "Low",
        image: "https://placehold.co/600x400/ffc107/ffffff?text=Yoga+Flow",
        description: "Start your day with mindfulness and flexibility exercises.",
        steps: [
            "Child's Pose - 2 mins",
            "Cat-Cow Stretch - 2 mins",
            "Downward Facing Dog - 2 mins",
            "Warrior I & II - 5 mins",
            "Triangle Pose - 3 mins",
            "Tree Pose - 2 mins",
            "Savasana - 5 mins"
        ],
        benefits: ["Improves flexibility", "Reduces stress", "Enhances posture"]
    },
    {
        id: 4,
        title: "Core Crusher",
        category: "Strength",
        duration: "15 min",
        difficulty: "High",
        image: "https://placehold.co/600x400/dc3545/ffffff?text=Core+Crusher",
        description: "Intense ab workout to strengthen your core and stability.",
        steps: [
            "Crunches - 20 reps",
            "Leg Raises - 15 reps",
            "Russian Twists - 30 reps",
            "Plank - 1 min",
            "Bicycle Crunches - 20 reps",
            "Repeat 2 times"
        ],
        benefits: ["Strengthens abs", "Improves stability", "Reduces back pain risk"]
    },
    {
        id: 5,
        title: "Runner's Warmup",
        category: "Cardio",
        duration: "10 min",
        difficulty: "Low",
        image: "https://placehold.co/600x400/0dcaf0/ffffff?text=Run+Warmup",
        description: "Essential dynamic stretches to prepare for your run.",
        steps: [
            "High Knees - 1 min",
            "Butt Kicks - 1 min",
            "Walking Lunges - 2 mins",
            "Leg Swings - 2 mins",
            "Ankle Rotations - 1 min"
        ],
        benefits: ["Prevents injury", "Warms up muscles", "Improves running efficiency"]
    },
    {
        id: 6,
        title: "Power Pilates",
        category: "Yoga",
        duration: "40 min",
        difficulty: "Medium",
        image: "https://placehold.co/600x400/6610f2/ffffff?text=Pilates",
        description: "Low impact exercises to improve endurance and muscle control.",
        steps: [
            "The Hundred - 10 sets",
            "Roll Up - 5 reps",
            "Single Leg Circles - 5 each leg",
            "Rolling Like a Ball - 8 reps",
            "Single Leg Stretch - 10 reps",
            "Double Leg Stretch - 10 reps"
        ],
        benefits: ["Core strength", "Muscle tone", "Better alignment"]
    }
];

export const dietsData = [
    {
        id: 1,
        title: "High Protein Breakfast",
        category: "Muscle Gain",
        calories: "450 kcal",
        time: "15 min",
        image: "https://placehold.co/600x400/FF6B6B/ffffff?text=Protein+Oats",
        description: "Start your day with efficiency. Scrambled tofu or eggs with spinach and whole grain toast.",
        tags: ["High Protein", "Vegetarian Option"],
        ingredients: [
            "2 Eggs or 100g Tofu",
            "1 cup Spinach",
            "2 slices Whole Grain Toast",
            "1 tsp Olive Oil",
            "Salt & Pepper"
        ],
        instructions: [
            "Heat oil in a pan.",
            "Sauté spinach until wilted.",
            "Add beaten eggs or crumbled tofu, scramble until cooked.",
            "Season with salt and pepper.",
            "Serve with toasted bread."
        ]
    },
    {
        id: 2,
        title: "Keto Salad Bowl",
        category: "Weight Loss",
        calories: "320 kcal",
        time: "10 min",
        image: "https://placehold.co/600x400/4ECDC4/ffffff?text=Keto+Salad",
        description: "Avocado, grilled chicken/paneer, greens, and olive oil dressing for sustained energy.",
        tags: ["Low Carb", "Keto Friendly"],
        ingredients: [
            "1 Avocado",
            "100g Grilled Chicken or Paneer",
            "2 cups Mixed Greens",
            "1 tbsp Olive Oil",
            "Lemon Juice"
        ],
        instructions: [
            "Chop avocado and protein source.",
            "Toss fresh greens in a bowl.",
            "Top with avocado and protein.",
            "Drizzle olive oil and lemon juice.",
            "Mix well and serve."
        ]
    },
    {
        id: 3,
        title: "Pre-Workout Smoothie",
        category: "Energy",
        calories: "200 kcal",
        time: "5 min",
        image: "https://placehold.co/600x400/FFE66D/ffffff?text=Energy+Smoothie",
        description: "Banana, berries, and protein powder blend to fuel your intense workout session.",
        tags: ["Vegan", "Quick"],
        ingredients: [
            "1 Banana",
            "1/2 cup Mixed Berries",
            "1 scoop Protein Powder",
            "1 cup Almond Milk",
            "Ice cubes"
        ],
        instructions: [
            "Add all ingredients to blender.",
            "Blend until smooth.",
            "Pour into a glass and enjoy immediately."
        ]
    },
    {
        id: 4,
        title: "Balanced Thali",
        category: "General Health",
        calories: "550 kcal",
        time: "30 min",
        image: "https://placehold.co/600x400/FF9F1C/ffffff?text=Indian+Thali",
        description: "A perfect mix of dal, brown rice, seasonal veggies, and curd for complete nutrition.",
        tags: ["Balanced", "Indian"],
        ingredients: [
            "1 bowl Dal Tadka",
            "1/2 cup Brown Rice",
            "1 bowl Sabzi (Seasonal)",
            "1 small bowl Curd",
            "Salad side"
        ],
        instructions: [
            "Prepare Dal with minimal oil.",
            "Serve cooked brown rice.",
            "Add a portion of vegetable sabzi.",
            "Serve with fresh curd and salad."
        ]
    },
    {
        id: 5,
        title: "Post-Workout Recovery",
        category: "Muscle Gain",
        calories: "400 kcal",
        time: "20 min",
        image: "https://placehold.co/600x400/95A5A6/ffffff?text=Recovery+Bowl",
        description: "Grilled fish or soya chunks with roasted sweet potatoes and broccoli.",
        tags: ["High Protein", "Recovery"],
        ingredients: [
            "150g Fish or Soya Chunks",
            "1 Sweet Potato (roasted)",
            "1 cup Broccoli (steamed)",
            "Lemon wedge"
        ],
        instructions: [
            "Grill the protein source with spices.",
            "Roast sweet potato cubes.",
            "Steam broccoli until tender.",
            "Assemble in a bowl and squeeze lemon."
        ]
    },
    {
        id: 6,
        title: "Detox Green Juice",
        category: "Weight Loss",
        calories: "120 kcal",
        time: "5 min",
        image: "https://placehold.co/600x400/2ECC71/ffffff?text=Detox+Juice",
        description: "Cucumber, celery, green apple, and ginger juice to cleanse your system.",
        tags: ["Detox", "Vegan"],
        ingredients: [
            "1 Cucumber",
            "2 stalks Celery",
            "1 Green Apple",
            "1 inch Ginger piece",
            "Water as needed"
        ],
        instructions: [
            "Wash and chop all ingredients.",
            "Process in a juicer or blender.",
            "Strain if using a blender.",
            "Drink fresh."
        ]
    }
];
