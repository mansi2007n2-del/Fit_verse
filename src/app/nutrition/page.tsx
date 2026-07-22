'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaAppleAlt, 
  FaPlusCircle, 
  FaSearch, 
  FaTrashAlt, 
  FaRobot, 
  FaCheck, 
  FaShoppingCart, 
  FaBookOpen, 
  FaFire, 
  FaChartPie 
} from 'react-icons/fa';
import { useApp } from '@/context/AppContext';
import { FOOD_ITEMS, FoodItem } from '@/services/mockData';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';

export default function Nutrition() {
  const { 
    profile, 
    foodLogs, 
    logFood, 
    deleteFoodLog,
    addXP 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'tracker' | 'ai-planner'>('tracker');
  const [isLogModalOpen, setIsCreateModalOpen] = useState(false);

  // Search & custom food form
  const [searchQuery, setSearchQuery] = useState('');
  const [customName, setCustomName] = useState('');
  const [customCals, setCustomCals] = useState(300);
  const [customProtein, setCustomProtein] = useState(20);
  const [customCarbs, setCustomCarbs] = useState(35);
  const [customFat, setCustomFat] = useState(8);
  const [logCategory, setLogCategory] = useState<'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks'>('Breakfast');

  // AI planner states
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiMealPlan, setAiMealPlan] = useState<any | null>(null);

  // Compute daily totals
  const totalCals = foodLogs.reduce((sum, f) => sum + f.calories, 0);
  const totalProtein = foodLogs.reduce((sum, f) => sum + f.protein, 0);
  const totalCarbs = foodLogs.reduce((sum, f) => sum + f.carbs, 0);
  const totalFat = foodLogs.reduce((sum, f) => sum + f.fat, 0);

  const calGoal = profile?.dailyCalories || 2000;
  const pGoal = profile?.targetProtein || 120;
  const cGoal = profile?.targetCarbs || 200;
  const fGoal = profile?.targetFat || 65;

  // Filter food search list
  const searchedFoods = FOOD_ITEMS.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectPredefinedFood = (food: FoodItem) => {
    logFood(food.name, food.calories, food.protein, food.carbs, food.fat, logCategory, food.servingSize);
    setIsCreateModalOpen(false);
    setSearchQuery('');
  };

  const handleLogCustomFood = () => {
    if (!customName) return;
    logFood(customName, customCals, customProtein, customCarbs, customFat, logCategory, '1 serving');
    setCustomName('');
    setIsCreateModalOpen(false);
  };

  // Simulated AI Meal plan generator based on user goal
  const generateAIMealPlan = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const isBulking = profile?.goal === 'Build Muscle';
      const isCutting = profile?.goal === 'Fat Loss';
      
      const bulkPlan = {
        title: "High-Calorie Lean Bulking Protocol",
        macros: { calories: 2800, protein: 180, carbs: 360, fats: 70 },
        meals: [
          {
            type: "Breakfast",
            name: "Protein Oats with Peanut Butter & Banana",
            macros: "Cals: 650 | P: 35g | C: 85g | F: 18g",
            ingredients: ["80g Rolled Oats", "1 scoop Whey Protein", "1 Medium Banana", "2 tbsp Natural Peanut Butter"],
            recipe: "Cook oats in water. Stir in protein powder post-heating. Top with banana slices and peanut butter."
          },
          {
            type: "Lunch",
            name: "Double Chicken & Avocado Rice Bowl",
            macros: "Cals: 850 | P: 60g | C: 95g | F: 22g",
            ingredients: ["200g Grilled Chicken Breast", "150g Jasmin Rice (dry measure)", "Half Avocado", "Broccoli florets"],
            recipe: "Grill chicken. Steam rice and broccoli. Assemble bowl, top with avocado and light soy sauce."
          },
          {
            type: "Dinner",
            name: "Glazed Salmon with Sweet Potato wedges",
            macros: "Cals: 750 | P: 45g | C: 80g | F: 24g",
            ingredients: ["180g Baked Salmon Fillet", "300g Sweet Potatoes", "Asparagus spears", "1 tbsp Olive oil"],
            recipe: "Cut sweet potatoes into wedges, season with olive oil and salt. Bake for 30 mins. Grill salmon and asparagus."
          },
          {
            type: "Snacks",
            name: "Greek Yogurt with Mixed Berries & Almonds",
            macros: "Cals: 550 | P: 40g | C: 50g | F: 12g",
            ingredients: ["250g Nonfat Greek Yogurt", "100g Blueberries", "28g Raw Almonds", "1 tbsp Honey"],
            recipe: "Mix yogurt and berries. Top with crushed almonds and a honey drizzle."
          }
        ],
        shoppingList: ["Chicken Breast", "Salmon Fillet", "Greek Yogurt", "Rolled Oats", "Jasmin Rice", "Sweet Potatoes", "Bananas", "Blueberries", "Almonds", "Avocados", "Broccoli", "Honey", "Whey Protein"]
      };

      const cutPlan = {
        title: "High-Volume Caloric Deficit Protocol",
        macros: { calories: 1650, protein: 155, carbs: 140, fats: 45 },
        meals: [
          {
            type: "Breakfast",
            name: "Fluffy Egg White Scramble with Spinach & Mushrooms",
            macros: "Cals: 300 | P: 32g | C: 12g | F: 10g",
            ingredients: ["150g Egg Whites", "1 Whole Egg", "50g Spinach", "50g Sliced Mushrooms", "1 slice Whole Grain Toast"],
            recipe: "Whisk egg whites and whole egg. Scramble in non-stick pan with spinach and mushrooms. Serve with toasted bread."
          },
          {
            type: "Lunch",
            name: "Volume Chicken & Vegetable Stir-Fry",
            macros: "Cals: 450 | P: 45g | C: 35g | F: 8g",
            ingredients: ["150g Chicken Breast", "150g Cauliflower Rice", "Zucchini, Bell Peppers, Onions", "1 tbsp Sesame oil"],
            recipe: "Stir-fry chicken chunks in oil, add vegetables and cauliflower rice. Season with low-sodium soy sauce."
          },
          {
            type: "Dinner",
            name: "Baked Cod with Zucchini Noodles & Tomato Basil",
            macros: "Cals: 350 | P: 38g | C: 20g | F: 6g",
            ingredients: ["200g Cod/Halibut Fillet", "200g Spiralized Zucchini", "100g Cherry Tomatoes", "Garlic and Basil"],
            recipe: "Bake cod with garlic and lemon. Saute zucchini noodles with cherry tomatoes and fresh basil for 3 minutes."
          },
          {
            type: "Snacks",
            name: "Strawberry Protein Shake & Rice Cakes",
            macros: "Cals: 250 | P: 28g | C: 25g | F: 3g",
            ingredients: ["1 scoop Whey Protein", "150g Frozen Strawberries", "2 Plain Rice Cakes"],
            recipe: "Blend protein and strawberries with water and ice. Eat rice cakes on the side."
          }
        ],
        shoppingList: ["Egg Whites", "Whole Eggs", "Chicken Breast", "Cod Fillet", "Zucchini", "Spinach", "Bell Peppers", "Mushrooms", "Cherry Tomatoes", "Cauliflower Rice", "Frozen Strawberries", "Rice Cakes", "Whole Grain Bread"]
      };

      const defaultPlan = {
        title: "Clean Balanced Recomposition Plan",
        macros: { calories: 2000, protein: 140, carbs: 210, fats: 60 },
        meals: [
          {
            type: "Breakfast",
            name: "Greek Yogurt & Oat Parfait",
            macros: "Cals: 400 | P: 28g | C: 45g | F: 8g",
            ingredients: ["200g Greek Yogurt", "40g Rolled Oats", "Mixed Berries", "1 tsp Chia seeds"],
            recipe: "Layer yogurt, oats, and berries in a glass. Top with chia seeds."
          },
          {
            type: "Lunch",
            name: "Turkey & Quinoa Salad wrap",
            macros: "Cals: 600 | P: 42g | C: 65g | F: 14g",
            ingredients: ["150g Roast Turkey Breast", "100g Cooked Quinoa", "1 Whole Wheat Tortilla Wrap", "Mixed Greens"],
            recipe: "Assemble turkey, quinoa, and greens inside the tortilla. Roll tightly."
          },
          {
            type: "Dinner",
            name: "Lean Steak with Asparagus & Baked Potato",
            macros: "Cals: 700 | P: 48g | C: 70g | F: 22g",
            ingredients: ["150g Sirloin Steak", "150g Russet Potato", "Asparagus", "1 tsp Butter"],
            recipe: "Pan-sear steak to medium-rare. Bake potato and dress with a touch of butter. Grill asparagus."
          },
          {
            type: "Snacks",
            name: "Whey Shake & Almonds",
            macros: "Cals: 300 | P: 25g | C: 10g | F: 12g",
            ingredients: ["1 scoop Protein Powder", "28g Almonds"],
            recipe: "Shake protein powder with water. Serve with almonds."
          }
        ],
        shoppingList: ["Sirloin Steak", "Roast Turkey", "Greek Yogurt", "Tortillas", "Quinoa", "Oats", "Potatoes", "Asparagus", "Berries", "Almonds", "Protein Powder", "Chia Seeds"]
      };

      setAiMealPlan(isBulking ? bulkPlan : isCutting ? cutPlan : defaultPlan);
      setIsGenerating(false);
      addXP(100); // Award XP for generating a plan
    }, 1200);
  };

  return (
    <div className="flex flex-col gap-6 select-none pb-12">
      <div>
        <h1 className="text-3xl font-black text-white tracking-wide">Nutrition & Meal Center</h1>
        <p className="text-slate-455 text-xs mt-1.5 font-medium">Log your daily macro intake or generate customized AI meal recipes.</p>
      </div>

      {/* Tab Selectors */}
      <div className="flex border-b border-white/5">
        <button
          onClick={() => setActiveTab('tracker')}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'tracker' 
              ? "border-green-400 text-green-400" 
              : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <FaAppleAlt /> Nutrition Tracker
        </button>
        <button
          onClick={() => setActiveTab('ai-planner')}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'ai-planner' 
              ? "border-green-400 text-green-400" 
              : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <FaRobot /> AI Meal Planner
        </button>
      </div>

      <AnimatePresence mode="wait">
        {/* ================================================== */}
        {/* TAB 1: NUTRITION TRACKER */}
        {/* ================================================== */}
        {activeTab === 'tracker' && (
          <motion.div
            key="tracker-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid lg:grid-cols-3 gap-6"
          >
            {/* Daily stats column */}
            <div className="flex flex-col gap-6">
              <Card className="p-6 border-white/5 flex flex-col gap-5" glow>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Metabolic Status</h4>
                
                {/* Calories Progress bar */}
                <div>
                  <div className="flex justify-between text-sm font-semibold mb-2">
                    <span className="text-slate-350">Calories Consumed</span>
                    <span className="text-white font-extrabold">{totalCals} / {calGoal} kcal</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-white/5 p-[1.5px]">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-emerald-400 h-full rounded-full transition-all duration-500" 
                      style={{ width: `${Math.min((totalCals / calGoal) * 100, 100)}%` }} 
                    />
                  </div>
                </div>

                <hr className="border-white/5" />

                {/* Macro progress bars */}
                <div className="flex flex-col gap-4">
                  {/* Protein */}
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span className="text-slate-350">Protein</span>
                      <span className="text-white font-bold">{totalProtein}g / {pGoal}g</span>
                    </div>
                    <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                      <div 
                        className="bg-green-400 h-full rounded-full transition-all duration-500" 
                        style={{ width: `${Math.min((totalProtein / pGoal) * 100, 100)}%` }} 
                      />
                    </div>
                  </div>

                  {/* Carbs */}
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span className="text-slate-350">Carbohydrates</span>
                      <span className="text-white font-bold">{totalCarbs}g / {cGoal}g</span>
                    </div>
                    <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                      <div 
                        className="bg-teal-400 h-full rounded-full transition-all duration-500" 
                        style={{ width: `${Math.min((totalCarbs / cGoal) * 100, 100)}%` }} 
                      />
                    </div>
                  </div>

                  {/* Fats */}
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span className="text-slate-350">Fats</span>
                      <span className="text-white font-bold">{totalFat}g / {fGoal}g</span>
                    </div>
                    <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                      <div 
                        className="bg-yellow-400 h-full rounded-full transition-all duration-500" 
                        style={{ width: `${Math.min((totalFat / fGoal) * 100, 100)}%` }} 
                      />
                    </div>
                  </div>
                </div>

                <Button onClick={() => setIsCreateModalOpen(true)} className="w-full mt-4 flex items-center justify-center gap-1.5 py-3">
                  <FaPlusCircle /> Log Daily Food
                </Button>
              </Card>
            </div>

            {/* Logged items column */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <Card className="p-6 border-white/5 h-full">
                <h3 className="text-lg font-bold text-white mb-6">Today's Meal Log</h3>
                
                {/* Log Categories groups */}
                {['Breakfast', 'Lunch', 'Dinner', 'Snacks'].map((category) => {
                  const categoryLogs = foodLogs.filter(f => f.category === category);
                  return (
                    <div key={category} className="mb-6 last:mb-0">
                      <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-3">
                        <h4 className="text-xs font-black uppercase text-green-400 tracking-wider">{category}</h4>
                        <span className="text-[10px] text-slate-500 font-bold">
                          {categoryLogs.reduce((sum, item) => sum + item.calories, 0)} kcal
                        </span>
                      </div>

                      <div className="flex flex-col gap-2.5">
                        {categoryLogs.map((entry) => (
                          <div key={entry.id} className="bg-slate-950/60 rounded-xl p-3 border border-white/5 flex justify-between items-center text-xs">
                            <div>
                              <p className="font-bold text-white">{entry.name}</p>
                              <p className="text-[10px] text-slate-500 mt-0.5">Serving: {entry.servingSize} • P: {entry.protein}g C: {entry.carbs}g F: {entry.fat}g</p>
                            </div>
                            
                            <div className="flex items-center gap-4">
                              <span className="font-extrabold text-slate-350 font-mono">{entry.calories} kcal</span>
                              <button 
                                onClick={() => deleteFoodLog(entry.id)} 
                                className="text-slate-500 hover:text-red-400 transition cursor-pointer"
                                title="Remove Entry"
                              >
                                <FaTrashAlt />
                              </button>
                            </div>
                          </div>
                        ))}
                        {categoryLogs.length === 0 && (
                          <p className="text-[10px] text-slate-600 font-semibold italic pl-1">No items logged in this meal category.</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </Card>
            </div>
          </motion.div>
        )}

        {/* ================================================== */}
        {/* TAB 2: AI MEAL PLANNER */}
        {/* ================================================== */}
        {activeTab === 'ai-planner' && (
          <motion.div
            key="ai-planner-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-6"
          >
            {/* Intro CTA */}
            {!aiMealPlan ? (
              <Card className="p-8 border-white/5 text-center flex flex-col items-center justify-center max-w-2xl mx-auto" glow>
                <FaRobot className="text-green-450 text-5xl mb-4 animate-pulse" />
                <h3 className="text-xl font-bold text-white mb-2">Generate Specialized AI Meal Plans</h3>
                <p className="text-xs text-slate-450 leading-relaxed max-w-md mb-6">
                  Our system evaluates your active profile guidelines (**{profile?.goal}** objective) and allocates a custom recipe blueprint with grocery list indices.
                </p>
                <Button onClick={generateAIMealPlan} isLoading={isGenerating} className="w-full sm:w-auto px-10 py-3">
                  Compute AI Meal Plan
                </Button>
              </Card>
            ) : (
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Meal plan recipe listing */}
                <div className="lg:col-span-2 flex flex-col gap-4">
                  <Card className="p-6 border-white/5">
                    <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-6">
                      <div>
                        <span className="text-[10px] bg-green-500/20 text-green-400 font-extrabold px-2 py-0.5 rounded uppercase">AI Recommended Menu</span>
                        <h3 className="text-xl font-bold text-white mt-1.5">{aiMealPlan.title}</h3>
                      </div>
                      <Button variant="outline" onClick={generateAIMealPlan} isLoading={isGenerating} size="sm">
                        Regenerate
                      </Button>
                    </div>

                    <div className="flex flex-col gap-6">
                      {aiMealPlan.meals.map((meal: any, idx: number) => (
                        <div key={idx} className="bg-slate-950/60 p-4 border border-white/5 rounded-xl flex flex-col gap-3">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] text-green-400 font-black uppercase tracking-wider">{meal.type}</span>
                            <span className="text-[10px] text-slate-500 font-extrabold font-mono">{meal.macros}</span>
                          </div>
                          
                          <h4 className="text-sm font-bold text-white">{meal.name}</h4>
                          
                          <div className="text-[11px] leading-relaxed text-slate-400 mt-1">
                            <p className="font-bold text-slate-300 flex items-center gap-1.5 mb-1.5"><FaBookOpen size={10} className="text-green-400" /> Prep Instructions:</p>
                            <p className="pl-4">{meal.recipe}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>

                {/* Shopping List & Macro balance column */}
                <div className="flex flex-col gap-6">
                  {/* Target Macros card */}
                  <Card className="p-6 border-white/5 flex flex-col gap-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Planned Balance</h4>
                    
                    <div className="flex flex-col gap-2.5 text-xs">
                      <p className="flex justify-between font-medium">
                        <span className="text-slate-400">🔥 Calories:</span>
                        <span className="text-green-400 font-extrabold">{aiMealPlan.macros.calories} kcal</span>
                      </p>
                      <p className="flex justify-between font-medium">
                        <span className="text-slate-400">🥩 Protein:</span>
                        <span className="text-white font-extrabold">{aiMealPlan.macros.protein}g</span>
                      </p>
                      <p className="flex justify-between font-medium">
                        <span className="text-slate-400">🌾 Carbohydrates:</span>
                        <span className="text-white font-extrabold">{aiMealPlan.macros.carbs}g</span>
                      </p>
                      <p className="flex justify-between font-medium">
                        <span className="text-slate-400">🥑 Fats:</span>
                        <span className="text-white font-extrabold">{aiMealPlan.macros.fats}g</span>
                      </p>
                    </div>
                  </Card>

                  {/* Shopping list card */}
                  <Card className="p-6 border-white/5 flex flex-col gap-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <FaShoppingCart className="text-green-400" /> Grocery Shopping List
                    </h4>
                    
                    <div className="flex flex-col gap-2 text-xs">
                      {aiMealPlan.shoppingList.map((item: string, i: number) => (
                        <div key={i} className="flex items-center gap-2 bg-slate-950 p-2.5 border border-white/5 rounded-xl">
                          <div className="w-4 h-4 rounded border border-white/10 flex items-center justify-center text-[10px] text-green-400 hover:border-green-400 cursor-pointer">
                            {/* checkbox shape */}
                          </div>
                          <span className="text-slate-300 font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================================================== */}
      {/* ADD/LOG FOOD MODAL */}
      {/* ================================================== */}
      <Modal isOpen={isLogModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Log Nutrition Entry" size="md">
        <div className="flex flex-col gap-5 py-2">
          {/* Meal Category & Search */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-455 mb-1.5">Meal Category</label>
              <select
                value={logCategory}
                onChange={(e: any) => setLogCategory(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-green-400 cursor-pointer"
              >
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
                <option value="Snacks">Snacks</option>
              </select>
            </div>
            
            <div>
              <label className="block text-xs font-bold uppercase text-slate-455 mb-1.5">Food Lookup Search</label>
              <div className="relative">
                <FaSearch className="absolute top-1/2 -translate-y-1/2 left-3 text-slate-500 text-xs" />
                <input
                  type="text"
                  placeholder="e.g. Chicken, salmon..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl py-2 pl-8 pr-3 text-xs text-white focus:outline-none focus:border-green-400"
                />
              </div>
            </div>
          </div>

          {/* Searched item results dropdown */}
          {searchQuery && (
            <div className="flex flex-col gap-2 max-h-36 overflow-y-auto custom-scrollbar border border-white/5 p-2 bg-slate-950 rounded-xl">
              {searchedFoods.map(food => (
                <button
                  key={food.id}
                  onClick={() => handleSelectPredefinedFood(food)}
                  className="p-2 text-left hover:bg-white/5 rounded-lg text-xs text-slate-300 font-medium flex justify-between items-center cursor-pointer"
                >
                  <span>{food.name} ({food.servingSize})</span>
                  <span className="text-green-450 font-bold">{food.calories} kcal</span>
                </button>
              ))}
              {searchedFoods.length === 0 && (
                <p className="text-center py-2 text-[10px] text-slate-550">No predefined item matches.</p>
              )}
            </div>
          )}

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-white/5"></div>
            <span className="flex-shrink mx-4 text-[9px] text-slate-500 font-bold uppercase tracking-wider">Or Input Custom Item</span>
            <div className="flex-grow border-t border-white/5"></div>
          </div>

          {/* Custom form details */}
          <div className="flex flex-col gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-450 mb-1">Item Title</label>
              <input
                type="text"
                placeholder="e.g. Oatmeal & Honey Bowl"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-green-400"
              />
            </div>

            <div className="grid grid-cols-4 gap-2">
              <div>
                <label className="block text-[9px] text-slate-500 font-bold uppercase">Calories</label>
                <input
                  type="number"
                  value={customCals}
                  onChange={(e) => setCustomCals(parseInt(e.target.value) || 0)}
                  className="bg-slate-950 w-full text-center border border-white/10 rounded-xl py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[9px] text-slate-500 font-bold uppercase">Protein (g)</label>
                <input
                  type="number"
                  value={customProtein}
                  onChange={(e) => setCustomProtein(parseInt(e.target.value) || 0)}
                  className="bg-slate-950 w-full text-center border border-white/10 rounded-xl py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[9px] text-slate-500 font-bold uppercase">Carbs (g)</label>
                <input
                  type="number"
                  value={customCarbs}
                  onChange={(e) => setCustomCarbs(parseInt(e.target.value) || 0)}
                  className="bg-slate-950 w-full text-center border border-white/10 rounded-xl py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[9px] text-slate-500 font-bold uppercase">Fat (g)</label>
                <input
                  type="number"
                  value={customFat}
                  onChange={(e) => setCustomFat(parseInt(e.target.value) || 0)}
                  className="bg-slate-950 w-full text-center border border-white/10 rounded-xl py-2 text-xs text-white"
                />
              </div>
            </div>
          </div>

          <Button 
            onClick={handleLogCustomFood} 
            disabled={!customName}
            className="w-full mt-4"
          >
            Log Custom Food
          </Button>
        </div>
      </Modal>
    </div>
  );
}
