// FitVerse Mock Database and Assets

export interface Exercise {
  id: string;
  name: string;
  category: string; // Muscle group: Chest, Back, Legs, etc.
  equipment: string; // Barbell, Dumbbell, Bodyweight, etc.
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  caloriesBurnedMin: number; // per minute
  instructions: string[];
  mistakes: string[];
  tips: string[];
  musclesWorked: string[];
  beginnerVersion?: string;
  advancedVersion?: string;
  imagePlaceholder: string; // dynamic gradient description or SVG code
}

export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  protein: number; // grams
  carbs: number; // grams
  fat: number; // grams
  fiber?: number;
  sugar?: number;
  sodium?: number; // mg
  potassium?: number; // mg
  servingSize: string;
  category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks' | 'Common';
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'Workout' | 'Nutrition' | 'Lifestyle' | 'Recovery';
  summary: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'Squat' | 'Plank' | 'Steps' | 'Cardio' | 'Weight Loss' | 'Water' | 'Habit';
  durationDays: number;
  targetValue: number;
  unit: string;
  xpReward: number;
  badgeReward: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  xpReward: number;
  unlockedAt?: string;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  avatar: string;
  xp: number;
  level: number;
  isCurrentUser?: boolean;
}

export interface CommunityComment {
  id: string;
  userName: string;
  userAvatar: string;
  text: string;
  timestamp: string;
}

export interface CommunityPost {
  id: string;
  userName: string;
  userAvatar: string;
  userTitle?: string; // e.g. "Trainer", "Elite Athlete"
  content: string;
  image?: string;
  likes: number;
  likedByMe?: boolean;
  comments: CommunityComment[];
  timestamp: string;
}

export interface WorkoutRoutine {
  id: string;
  name: string;
  description: string;
  exercises: {
    exerciseId: string;
    sets: number;
    reps: number;
    restSeconds: number;
    weightKg: number;
  }[];
  durationMinutes: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}

// Pre-populated data collections
export const EXERCISES: Exercise[] = [
  {
    id: 'bench-press',
    name: 'Barbell Bench Press',
    category: 'Chest',
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    caloriesBurnedMin: 8,
    musclesWorked: ['Pectoralis Major', 'Triceps Brachii', 'Anterior Deltoid'],
    instructions: [
      'Lie flat on the bench, feet flat on the floor, grip the barbell slightly wider than shoulder-width.',
      'Unrack the bar and hold it straight over your chest with locked elbows.',
      'Lower the bar slowly to your mid-chest, keeping your elbows at roughly a 45-degree angle to your body.',
      'Push the bar back up powerfully by driving your feet into the floor and locking your elbows at the top.'
    ],
    mistakes: [
      'Flaring elbows out to 90 degrees (increases shoulder strain).',
      'Bouncing the bar off the chest.',
      'Lifting hips off the bench.'
    ],
    tips: [
      'Retract your scapula (pull shoulder blades together) before starting.',
      'Keep your wrists stacked directly over your elbows.'
    ],
    beginnerVersion: 'Dumbbell Floor Press (removes the bottom range of motion to protect shoulders)',
    advancedVersion: 'Barbell Bench Press with a Pause (pause for 2 seconds at the chest)',
    imagePlaceholder: 'linear-gradient(135deg, #121212 0%, #00E676 100%)'
  },
  {
    id: 'push-up',
    name: 'Standard Push-Up',
    category: 'Chest',
    equipment: 'Bodyweight',
    difficulty: 'Beginner',
    caloriesBurnedMin: 6,
    musclesWorked: ['Pectoralis Major', 'Anterior Deltoids', 'Triceps', 'Core'],
    instructions: [
      'Place hands slightly wider than shoulder-width, fingers pointing forward.',
      'Form a straight line from heels to head, squeezing your glutes and core.',
      'Lower yourself until your chest almost touches the floor, keeping elbows tucked to a 45-degree angle.',
      'Push back up to the starting position without sagged hips or an arched lower back.'
    ],
    mistakes: [
      'Saggy hips or high butt.',
      'Elbows flaring directly sideways.',
      'Incomplete range of motion.'
    ],
    tips: [
      'Screw your hands into the floor to activate external shoulder rotators.',
      'Look slightly forward rather than directly down.'
    ],
    beginnerVersion: 'Incline Push-Up (hands elevated on a box or bench)',
    advancedVersion: 'Decline Push-Up (feet elevated on a bench)',
    imagePlaceholder: 'linear-gradient(135deg, #121212 0%, #00C853 100%)'
  },
  {
    id: 'barbell-squat',
    name: 'Barbell Back Squat',
    category: 'Legs',
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    caloriesBurnedMin: 10,
    musclesWorked: ['Quadriceps', 'Gluteus Maximus', 'Hamstrings', 'Erector Spinae'],
    instructions: [
      'Rest the barbell across your upper traps. Stand with feet slightly wider than shoulder-width, toes turned slightly out.',
      'Brace your core, inhale, and initiate the movement by sitting back at your hips and bending your knees.',
      'Lower down until thighs are parallel to the floor (or deeper if mobility allows), keeping chest upright.',
      'Drive through your heels to return to the starting position, exhaling at the top.'
    ],
    mistakes: [
      'Valgus collapse (knees caving inward).',
      'Heels lifting off the floor.',
      'Butt wink (excessive rounding of the lumbar spine at the bottom).'
    ],
    tips: [
      'Think about spreading the floor apart with your feet to keep knees tracked outwards.',
      'Maintain a neutral neck alignment by looking at the floor 6 feet in front of you.'
    ],
    beginnerVersion: 'Goblet Squat (holding a dumbbell or kettlebell at the chest)',
    advancedVersion: 'Barbell Front Squat (barbell positioned on front rack/shoulders)',
    imagePlaceholder: 'linear-gradient(135deg, #121212 0%, #00BFA5 100%)'
  },
  {
    id: 'deadlift',
    name: 'Barbell Conventional Deadlift',
    category: 'Back',
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    caloriesBurnedMin: 11,
    musclesWorked: ['Hamstrings', 'Gluteus Maximus', 'Erector Spinae', 'Latissimus Dorsi', 'Trapezius'],
    instructions: [
      'Stand with feet hip-width apart, barbell over your mid-foot. Hinge at the hips to grip the bar.',
      'Flatten your spine, engage your lats by pulling the bar close, and lower your hips slightly.',
      'Drive through your legs to lift the bar, keeping it in contact with your shins and thighs throughout.',
      'Stand tall, locking out hips and knees. Reverse the motion by hinging back at the hips to lower the bar.'
    ],
    mistakes: [
      'Rounding the lower back (cat back), which creates dangerous spinal load.',
      'Bar drifting away from the shins.',
      'Hyperextending the lower back at the top lockout.'
    ],
    tips: [
      'Tuck your shoulder blades into your back pockets to keep lats engaged.',
      'Push the floor away rather than pulling the bar up.'
    ],
    beginnerVersion: 'Kettlebell Deadlift (lifting a kettlebell between feet to master hinge)',
    advancedVersion: 'Deficit Deadlift (standing on a 1-2 inch block/plate to increase range)',
    imagePlaceholder: 'linear-gradient(135deg, #00BFA5 0%, #00C853 100%)'
  },
  {
    id: 'pull-up',
    name: 'Overhand Pull-Up',
    category: 'Back',
    equipment: 'Bodyweight',
    difficulty: 'Intermediate',
    caloriesBurnedMin: 8,
    musclesWorked: ['Latissimus Dorsi', 'Teres Major', 'Rhomboids', 'Biceps Brachii'],
    instructions: [
      'Grip the pull-up bar with an overhand grip (palms facing away), hands slightly wider than shoulder-width.',
      'Hang with arms fully extended. Pull your shoulder blades down and back.',
      'Pull your chest up toward the bar, driving your elbows down towards your ribs.',
      'Clear the bar with your chin, hold for a split second, then lower yourself slowly to a dead hang.'
    ],
    mistakes: [
      'Kipping or using excessive lower body momentum to swing up.',
      'Failing to reach full extension at the bottom.',
      'Shoulders rolling forward at the top.'
    ],
    tips: [
      'Lead with your chest and lean slightly back to engage lats fully.',
      'If you cannot do a pull-up, practice negative-only repetitions.'
    ],
    beginnerVersion: 'Assisted Band Pull-Up or Lat Pulldown Machine',
    advancedVersion: 'Weighted Pull-Up (using a dip belt or holding a dumbbell between feet)',
    imagePlaceholder: 'linear-gradient(135deg, #00E676 0%, #121212 100%)'
  },
  {
    id: 'dumbbell-shoulder-press',
    name: 'Seated Dumbbell Shoulder Press',
    category: 'Shoulders',
    equipment: 'Dumbbells',
    difficulty: 'Intermediate',
    caloriesBurnedMin: 7,
    musclesWorked: ['Anterior Deltoid', 'Lateral Deltoid', 'Triceps Brachii', 'Upper Pectorals'],
    instructions: [
      'Sit on an upright bench, holding dumbbells at shoulder level with an overhand grip.',
      'Keep elbows slightly tucked forward (about 30 degrees in the scapular plane).',
      'Press the dumbbells straight up overhead until arms are extended but not locked.',
      'Lower the dumbbells slowly back to shoulder height.'
    ],
    mistakes: [
      'Arching the lower back excessively (ribs flaring up).',
      'Pressing dumbbells in a wide arc outward rather than straight up.',
      'Banging dumbbells together at the top.'
    ],
    tips: [
      'Keep your core braced and feet pressed firmly into the floor.',
      'Control the eccentric (lowering) phase for at least 2 seconds.'
    ],
    beginnerVersion: 'Dumbbell Seated Press (lower weights, partial range)',
    advancedVersion: 'Standing Barbell Overhead Press (OHP, requires massive core stability)',
    imagePlaceholder: 'linear-gradient(135deg, #FF5252 0%, #121212 100%)'
  },
  {
    id: 'dumbbell-bicep-curl',
    name: 'Incline Dumbbell Bicep Curl',
    category: 'Biceps',
    equipment: 'Dumbbells',
    difficulty: 'Beginner',
    caloriesBurnedMin: 4,
    musclesWorked: ['Biceps Brachii (Long Head focus)', 'Brachialis', 'Brachioradialis'],
    instructions: [
      'Set an incline bench to 45 degrees. Sit back with arms hanging straight down, dumbbells in hand.',
      'Keep elbows pinned in place. Curl the weight up while rotating palms upward (supination).',
      'Squeeze the biceps at the peak, then lower the dumbbells slowly to full extension.'
    ],
    mistakes: [
      'Swinging elbows forward (uses front deltoid instead of biceps).',
      'Rushing the lowering phase.',
      'Not extending arms fully at the bottom.'
    ],
    tips: [
      'Keep your head and upper back flat against the bench throughout.',
      'Squeeze your triceps at the bottom of the movement to ensure full biceps stretch.'
    ],
    beginnerVersion: 'Seated Dumbbell Curl (flat bench)',
    advancedVersion: 'Dumbbell Bicep Curl to Arnold Press (hybrid movement)',
    imagePlaceholder: 'linear-gradient(135deg, #00C853 0%, #FFD600 100%)'
  },
  {
    id: 'tricep-pushdown',
    name: 'Cable Triceps Pushdown',
    category: 'Triceps',
    equipment: 'Cable',
    difficulty: 'Beginner',
    caloriesBurnedMin: 5,
    musclesWorked: ['Triceps Brachii (Lateral and Medial Heads)'],
    instructions: [
      'Stand facing a cable machine with a rope attachment. Grip the rope near the ends.',
      'Lean slightly forward and pin your elbows to your sides, forearms parallel to the floor.',
      'Push the rope down by extending your elbows, spreading the rope ends apart at the bottom.',
      'Return to starting position slowly, maintaining elbow position.'
    ],
    mistakes: [
      'Allowing elbows to flare outward or drift forward.',
      'Using bodyweight to press down instead of pure elbow extension.',
      'Shrugging shoulders upward.'
    ],
    tips: [
      'Keep shoulders depressed and shoulder blades retracted.',
      'Focus on a hard squeeze of the triceps at the bottom lockout.'
    ],
    beginnerVersion: 'Bench Triceps Dips (feet on floor)',
    advancedVersion: 'Close-Grip Barbell Bench Press',
    imagePlaceholder: 'linear-gradient(135deg, #00E676 0%, #00BFA5 100%)'
  },
  {
    id: 'plank',
    name: 'Forearm Plank',
    category: 'Core',
    equipment: 'Bodyweight',
    difficulty: 'Beginner',
    caloriesBurnedMin: 4,
    musclesWorked: ['Rectus Abdominis', 'Transverse Abdominis', 'Obliques', 'Gluteals'],
    instructions: [
      'Place forearms on the floor, elbows aligned directly under shoulders.',
      'Extend legs straight behind you, feet hip-width apart. Rest weight on toes.',
      'Create a straight line from head to heels. Tilt pelvis slightly back (posterior tilt).',
      'Hold position while breathing deeply. Keep core, glutes, and thighs squeezed.'
    ],
    mistakes: [
      'Saggy lower back (arched lumbar spine) which strains spine.',
      'Looking up (strains neck).',
      'Hips hiking up into a pyramid shape.'
    ],
    tips: [
      'Imagine pulling your elbows toward your toes to generate maximal core tension.',
      'Don\'t hold your breath; take deep, controlled breaths.'
    ],
    beginnerVersion: 'Knee Plank (planking on knees and forearms)',
    advancedVersion: 'Plank with Shoulder Taps or Weighted Plank (plate on back)',
    imagePlaceholder: 'linear-gradient(135deg, #121212 0%, #FF5252 100%)'
  },
  {
    id: 'hiit-burpees',
    name: 'Standard Burpee',
    category: 'HIIT',
    equipment: 'Bodyweight',
    difficulty: 'Intermediate',
    caloriesBurnedMin: 12,
    musclesWorked: ['Full Body', 'Quads', 'Chest', 'Core', 'Cardiovascular System'],
    instructions: [
      'Stand with feet shoulder-width apart. Jump down into a squat position.',
      'Shoot your feet back to land in a plank, and immediately lower your chest to the floor.',
      'Push your chest up and jump your feet back forward, landing in a deep squat.',
      'Explode upwards into a vertical jump, reaching arms overhead, and land softly.'
    ],
    mistakes: [
      'Landing with stiff knees.',
      'Sagging hips during the plank/push-up phase.',
      'Skipping the jump at the top.'
    ],
    tips: [
      'Pace yourself; burpees are highly taxing metabolically.',
      'Land on mid-foot and immediately roll back onto heels when returning from the jump.'
    ],
    beginnerVersion: 'Half-Burpee (no push-up, no final jump; walk feet back instead of jumping)',
    advancedVersion: 'Tuck Jump Burpee (perform a high tuck jump at the top)',
    imagePlaceholder: 'linear-gradient(135deg, #FF5252 0%, #00C853 100%)'
  }
];

export const FOOD_ITEMS: FoodItem[] = [
  { id: 'f1', name: 'Chicken Breast (Grilled)', calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0, sugar: 0, sodium: 74, servingSize: '100g', category: 'Common' },
  { id: 'f2', name: 'Whole Egg (Large)', calories: 70, protein: 6, carbs: 0.6, fat: 5, fiber: 0, sugar: 0.2, sodium: 70, servingSize: '1 egg (50g)', category: 'Common' },
  { id: 'f3', name: 'Oatmeal (Rolled Oats)', calories: 150, protein: 5, carbs: 27, fat: 2.5, fiber: 4, sugar: 1, sodium: 2, servingSize: '40g dry', category: 'Breakfast' },
  { id: 'f4', name: 'Whey Protein Powder', calories: 120, protein: 24, carbs: 3, fat: 1.5, fiber: 0, sugar: 1, sodium: 110, servingSize: '1 scoop (30g)', category: 'Snacks' },
  { id: 'f5', name: 'White Rice (Cooked)', calories: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4, sugar: 0, sodium: 1, servingSize: '100g', category: 'Common' },
  { id: 'f6', name: 'Brown Rice (Cooked)', calories: 112, protein: 2.6, carbs: 23.5, fat: 0.8, fiber: 1.8, sugar: 0.4, sodium: 1, servingSize: '100g', category: 'Common' },
  { id: 'f7', name: 'Greek Yogurt (0% Fat Plain)', calories: 59, protein: 10, carbs: 3.6, fat: 0.4, fiber: 0, sugar: 3.2, sodium: 36, servingSize: '100g', category: 'Breakfast' },
  { id: 'f8', name: 'Almonds', calories: 164, protein: 6, carbs: 6, fat: 14, fiber: 3.5, sugar: 1.2, sodium: 1, servingSize: '28g (1 oz)', category: 'Snacks' },
  { id: 'f9', name: 'Salmon Fillet (Baked)', calories: 206, protein: 22, carbs: 0, fat: 12, fiber: 0, sugar: 0, sodium: 60, servingSize: '100g', category: 'Dinner' },
  { id: 'f10', name: 'Sweet Potato (Baked)', calories: 90, protein: 2, carbs: 21, fat: 0.2, fiber: 3.3, sugar: 6, sodium: 36, servingSize: '100g', category: 'Lunch' },
  { id: 'f11', name: 'Banana (Medium)', calories: 105, protein: 1.3, carbs: 27, fat: 0.3, fiber: 3, sugar: 14, sodium: 1, servingSize: '1 fruit (118g)', category: 'Snacks' },
  { id: 'f12', name: 'Avocado', calories: 160, protein: 2, carbs: 8.5, fat: 14.7, fiber: 6.7, sugar: 0.7, sodium: 7, servingSize: '100g', category: 'Common' },
  { id: 'f13', name: 'Spinach (Raw)', calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, fiber: 2.2, sugar: 0.4, sodium: 79, servingSize: '100g', category: 'Lunch' },
  { id: 'f14', name: 'Peanut Butter (Natural)', calories: 188, protein: 8, carbs: 6, fat: 16, fiber: 2, sugar: 1, sodium: 150, servingSize: '2 tbsp (32g)', category: 'Snacks' },
  { id: 'f15', name: 'Lean Ground Beef (93/7)', calories: 172, protein: 22.5, carbs: 0, fat: 9, fiber: 0, sugar: 0, sodium: 68, servingSize: '100g', category: 'Dinner' }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: 'The Science of Hypertrophy: How Muscles Actually Grow',
    category: 'Workout',
    summary: 'Delve into mechanical tension, muscle damage, and metabolic stress—the three primary pillars that drive muscular growth.',
    content: `To build serious muscle, you must understand muscle hypertrophy. Hypertrophy is the increase in the size of skeletal muscle cells, leading to muscle growth. Science points to three primary mechanisms:

1. **Mechanical Tension**: This occurs when a muscle contract against a heavy load through a full range of motion. Lifting near-maximal weights forces your motor units to recruit more muscle fibers, triggering chemical pathways for protein synthesis.
2. **Muscle Damage**: The soreness you feel 24 to 48 hours after a tough workout (DOMS) is caused by micro-tears in the muscle fibers. When these fibers repair, they adapt by growing thicker and stronger.
3. **Metabolic Stress**: That "pump" you feel at the end of high-rep sets is caused by metabolic accumulation (like lactate and hydrogen ions) and cellular swelling. This triggers anabolic signaling pathways.

To optimize hypertrophy: Focus on progressive overload, eat at a small caloric surplus, prioritize 1.6-2.2g of protein per kg of bodyweight, and sleep 7-9 hours nightly.`,
    author: 'Coach Marcus Vance',
    date: 'July 15, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=60'
  },
  {
    id: 'post-2',
    title: 'Macro Counting 101: A Beginner’s Guide to Flexible Dieting',
    category: 'Nutrition',
    summary: 'Counting macros is the ultimate way to achieve body recomposition. Learn how to calculate and allocate protein, carbs, and fats.',
    content: `Flexible dieting, or "If It Fits Your Macros" (IIFYM), is an approach to nutrition that prioritizes total calories and macronutrient ratios over rigid clean-eating rules.

What are Macros?
- **Protein (4 calories/gram)**: Crucial for muscle repair and retention. Target 0.8 to 1.0 grams per pound of lean mass.
- **Fat (9 calories/gram)**: Essential for hormone health, joint lubrication, and cognitive function. Target 20% to 30% of total calories.
- **Carbohydrates (4 calories/gram)**: The body’s primary energy source. Fills the remaining calories of your daily budget.

How to get started:
1. Find your TDEE (Total Daily Energy Expenditure) using a calculator.
2. Subtract 300-500 calories for fat loss, or add 200-400 for muscle gain.
3. Set your protein goal first, then fat, and fill the rest with carbs.
4. Log meals using an app like FitVerse to stay consistent!`,
    author: 'Dr. Sarah Sterling, RD',
    date: 'July 10, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&auto=format&fit=crop&q=60'
  },
  {
    id: 'post-3',
    title: 'The Hidden Power of Sleep in Athletic Performance',
    category: 'Recovery',
    summary: 'Discover how growth hormone release, glycogen recovery, and nervous system replenishment occur while you sleep.',
    content: `Many lifters and runners spend thousands on supplements but neglect the free, natural performance enhancer: sleep.

During deep sleep stages, several critical biological processes occur:
- **Growth Hormone Release**: Over 70% of daily Human Growth Hormone (HGH) secretion occurs during slow-wave sleep. HGH is essential for tissue regeneration, muscle building, and bone density.
- **Glycogen Resynthesis**: Your body replenishes intramuscular glycogen stores, preparing you for high-intensity efforts the following day.
- **CNS Recovery**: The central nervous system recovers, restoring focus, reaction times, and force generation capacity.

A lack of sleep raises cortisol (stress hormone), which breaks down muscle tissue, increases fat storage, and impairs coordination. Aim for 7 to 9 hours of quality sleep per night in a cool, dark room.`,
    author: 'Elena Rostova, CSCS',
    date: 'June 28, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=600&auto=format&fit=crop&q=60'
  }
];

export const CHALLENGES: Challenge[] = [
  { id: 'ch-1', title: '30-Day Squat Challenge', description: 'Perform 100 squats daily for 30 days to build leg strength and endurance.', type: 'Squat', durationDays: 30, targetValue: 3000, unit: 'Squats', xpReward: 500, badgeReward: 'Steel Quads', difficulty: 'Medium' },
  { id: 'ch-2', title: 'Iron Plank Challenge', description: 'Hold a 3-minute forearm plank every day for 2 weeks to forge a solid core.', type: 'Plank', durationDays: 14, targetValue: 42, unit: 'Minutes total', xpReward: 300, badgeReward: 'Core of Steel', difficulty: 'Medium' },
  { id: 'ch-3', title: '10K Steps Daily March', description: 'Hit 10,000 steps every single day for 7 days to maintain fat-burning activity.', type: 'Steps', durationDays: 7, targetValue: 70000, unit: 'Steps', xpReward: 200, badgeReward: 'Road Warrior', difficulty: 'Easy' },
  { id: 'ch-4', title: 'Hydration Specialist', description: 'Drink 3.5 Liters of water daily for 10 consecutive days.', type: 'Water', durationDays: 10, targetValue: 35, unit: 'Liters', xpReward: 150, badgeReward: 'Hydro Champ', difficulty: 'Easy' },
  { id: 'ch-5', title: 'HIIT Devastator', description: 'Complete 5 HIIT workouts in a single week to boost cardiovascular capacity.', type: 'Cardio', durationDays: 7, targetValue: 5, unit: 'Workouts', xpReward: 400, badgeReward: 'Cardiac Monster', difficulty: 'Hard' }
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'ach-1', title: 'First Steps', description: 'Complete the FitVerse Onboarding Wizard', iconName: 'FaUserCheck', xpReward: 100 },
  { id: 'ach-2', title: 'Hydration Hero', description: 'Log your water intake for 3 consecutive days', iconName: 'FaTint', xpReward: 50 },
  { id: 'ach-3', title: 'Iron Will', description: 'Complete and log 5 workouts', iconName: 'FaDumbbell', xpReward: 250 },
  { id: 'ach-4', title: 'Plateau Smasher', description: 'Hit a new estimated 1-Rep Max (1RM) on any compound lift', iconName: 'FaTrophy', xpReward: 150 },
  { id: 'ach-5', title: 'AI Enthusiast', description: 'Ask the FitVerse AI Coach 3 fitness or nutrition questions', iconName: 'FaRobot', xpReward: 75 },
  { id: 'ach-6', title: 'Social Beast', description: 'Create your first community post sharing a routine or progress', iconName: 'FaShareAlt', xpReward: 100 }
];

export const LEADERBOARD: LeaderboardUser[] = [
  { rank: 1, name: 'David Goggins Clone', avatar: '🔥', xp: 8450, level: 25 },
  { rank: 2, name: 'Jessica FitPro', avatar: '⚡', xp: 7200, level: 21 },
  { rank: 3, name: 'Bulking Hulk', avatar: '💪', xp: 5900, level: 17 },
  { rank: 4, name: 'You (Athlete)', avatar: '🏆', xp: 1250, level: 4, isCurrentUser: true },
  { rank: 5, name: 'Keto Queen', avatar: '🥑', xp: 1100, level: 3 },
  { rank: 6, name: 'Running Rebel', avatar: '🏃', xp: 950, level: 3 }
];

export const COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-a',
    userName: 'Jessica FitPro',
    userAvatar: '⚡',
    userTitle: 'Trainer',
    content: 'Just finished filming my new HIIT program for FitVerse. Remember: it is not about having time, it is about making time. Let\'s crush this week team! 🚀🔥',
    likes: 42,
    likedByMe: false,
    timestamp: '2 hours ago',
    comments: [
      { id: 'c1', userName: 'Running Rebel', userAvatar: '🏃', text: 'Can\'t wait for this program! Need some new cardio routines.', timestamp: '1 hour ago' },
      { id: 'c2', userName: 'Keto Queen', userAvatar: '🥑', text: 'Love the energy Jessica! Keep inspiring us.', timestamp: '30 mins ago' }
    ]
  },
  {
    id: 'post-b',
    userName: 'David Goggins Clone',
    userAvatar: '🔥',
    userTitle: 'Elite Athlete',
    content: '15 miles trail run completed at 5:00 AM. Rain, wind, freezing cold. Doesn\'t matter. Who is going to carry the boats? Get after it today. No excuses.',
    likes: 128,
    likedByMe: true,
    timestamp: '5 hours ago',
    comments: [
      { id: 'c3', userName: 'Bulking Hulk', userAvatar: '💪', text: 'Absolute animal! I did 5 reps of squats and almost passed out, you run 15 miles in the rain!', timestamp: '4 hours ago' }
    ]
  },
  {
    id: 'post-c',
    userName: 'Keto Queen',
    userAvatar: '🥑',
    content: 'My transformation journey! Down 12 lbs in 6 weeks following a clean keto macro split and lifting 4 days a week on the FitVerse Upper/Lower program. The AI meal recommendations made shopping so much simpler.',
    likes: 89,
    likedByMe: false,
    timestamp: '1 day ago',
    comments: []
  }
];

export const DEFAULT_ROUTINES: WorkoutRoutine[] = [
  {
    id: 'r-1',
    name: 'Push-Pull-Legs: Push Day',
    description: 'Focuses on chest, shoulders, and triceps compound pushing movements.',
    durationMinutes: 45,
    level: 'Intermediate',
    exercises: [
      { exerciseId: 'bench-press', sets: 4, reps: 8, restSeconds: 90, weightKg: 60 },
      { exerciseId: 'dumbbell-shoulder-press', sets: 3, reps: 10, restSeconds: 75, weightKg: 18 },
      { exerciseId: 'push-up', sets: 3, reps: 15, restSeconds: 60, weightKg: 0 },
      { exerciseId: 'tricep-pushdown', sets: 3, reps: 12, restSeconds: 60, weightKg: 20 }
    ]
  },
  {
    id: 'r-2',
    name: 'Push-Pull-Legs: Pull Day',
    description: 'Targeting vertical and horizontal pull movements for back and biceps.',
    durationMinutes: 50,
    level: 'Intermediate',
    exercises: [
      { exerciseId: 'deadlift', sets: 3, reps: 5, restSeconds: 120, weightKg: 100 },
      { exerciseId: 'pull-up', sets: 4, reps: 8, restSeconds: 90, weightKg: 0 },
      { exerciseId: 'dumbbell-bicep-curl', sets: 3, reps: 12, restSeconds: 60, weightKg: 12 }
    ]
  },
  {
    id: 'r-3',
    name: 'FitVerse Core & HIIT Burnout',
    description: 'High-intensity fat burning routine combining planks and bodyweight cardiorespiratory exercises.',
    durationMinutes: 25,
    level: 'Beginner',
    exercises: [
      { exerciseId: 'hiit-burpees', sets: 4, reps: 12, restSeconds: 45, weightKg: 0 },
      { exerciseId: 'plank', sets: 3, reps: 1, restSeconds: 45, weightKg: 0 },
      { exerciseId: 'push-up', sets: 3, reps: 12, restSeconds: 60, weightKg: 0 }
    ]
  }
];

export const MOTIVATIONAL_QUOTES = [
  "No pain, no gain. Shut up and train.",
  "Your body can stand almost anything. It's your mind that you have to convince.",
  "The only bad workout is the one that didn't happen.",
  "Success isn't always about greatness. It's about consistency.",
  "Action is the foundational key to all success. Get moving!",
  "Make sweat your best accessory. Run harder. Lift heavier.",
  "What hurts today makes you stronger tomorrow.",
  "You don't have to be extreme, just consistent."
];
