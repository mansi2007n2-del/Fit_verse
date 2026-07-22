// FitVerse AI Coaching Service

export interface AICoachContext {
  fullName?: string;
  age?: number;
  weight?: number;
  height?: number;
  goal?: string; // e.g. "Build Muscle", "Fat Loss", "General Health"
  experience?: string; // "Beginner", "Intermediate", "Advanced"
  dietPreference?: string; // "Vegan", "Keto", "High Protein", etc.
  medicalConditions?: string;
}

const FALLBACK_ANSWERS = {
  workout: [
    "To maximize your gains, focus on progressive overload: gradually increase the weight or repetitions each week. Keep compound lifts (Squats, Deadlifts, Bench Press) as the foundation of your routine.",
    "For effective fat loss while maintaining muscle, combine resistance training (3-4 days/week) with high-intensity interval training (HIIT) or steady-state cardio (LISS) twice a week.",
    "Ensure you warm up for 5-10 minutes with dynamic stretches (e.g., arm swings, leg kicks) to lubricate joints, and cool down with static stretches to promote elasticity and recovery."
  ],
  diet: [
    "Your diet is 70% of the equation. If your goal is muscle gain, aim for a minor caloric surplus (200-400 kcal) and consume 1.6g to 2.2g of protein per kg of bodyweight daily.",
    "For sustainable weight loss, establish a moderate caloric deficit of 300-500 calories below your TDEE. Focus on high-volume, low-calorie foods like green vegetables and lean proteins to stay full.",
    "Hydration is key. Drink at least 3 to 4 liters of water daily. It improves nutrient absorption, muscle lubrication, and prevents fatigue during workouts."
  ],
  recovery: [
    "Muscles grow when you rest, not when you lift. Aim for 7 to 9 hours of quality sleep. During deep sleep, your body releases Growth Hormone (HGH), which repairs micro-tears in muscle fibers.",
    "If you experience muscle soreness (DOMS), try light activity like walking or dynamic stretching. Foam rolling and warm baths can also increase blood flow to speed up nutrient delivery.",
    "Take at least 1-2 rest days per week. Overtraining raises cortisol levels, which leads to muscle breakdown, sleep disruption, and increased risk of joint injuries."
  ],
  injury: [
    "If you feel sharp, stabbing pain during an exercise, stop immediately. Do not push through pain. This is different from muscle fatigue or burning.",
    "Use the R.I.C.E. method for minor sprains: Rest, Ice (15-20 mins), Compression (wrap the area), and Elevation (keep it above heart level). If pain persists, consult a physical therapist.",
    "To prevent injury, focus 100% on form rather than weight. Keep your core braced, wrists stacked under elbows, and knees tracked in line with your toes."
  ],
  general: [
    "Consistency beats intensity every single time. It is better to do a moderate 30-minute workout 4 days a week than an extreme 2-hour workout once a week.",
    "Start by setting small, measurable goals. Celebrate minor milestones, such as drinking your target water or completing a weekly routine, to keep motivation high.",
    "FitVerse is designed to guide you step-by-step. Let me know if you want me to recommend a custom workout routine or check your calorie target!"
  ]
};

export async function askAICoach(
  prompt: string, 
  userContext?: AICoachContext
): Promise<string> {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  const text = prompt.toLowerCase();
  
  // Custom greeting using user context if available
  const greeting = userContext?.fullName 
    ? `Hey ${userContext.fullName}! As your FitVerse AI Coach, `
    : `Hello! As your FitVerse AI Coach, `;

  const profileRef = userContext?.goal && userContext?.weight
    ? `Since your goal is **${userContext.goal}** (current weight: **${userContext.weight}kg**), `
    : "";

  // 1. Analyze for injury/pain
  if (text.includes('pain') || text.includes('hurt') || text.includes('injury') || text.includes('sore') || text.includes('ache')) {
    const list = FALLBACK_ANSWERS.injury;
    const answer = list[Math.floor(Math.random() * list.length)];
    return `${greeting}I want to address your recovery first. ${profileRef}safety is our absolute priority. ${answer} If this is a joint pain, please rest and avoid loading that area.`;
  }
  
  // 2. Analyze for diet/nutrition
  if (text.includes('diet') || text.includes('eat') || text.includes('nutrition') || text.includes('calorie') || text.includes('macro') || text.includes('protein') || text.includes('carb') || text.includes('fat') || text.includes('water') || text.includes('supplement') || text.includes('creatine')) {
    const list = FALLBACK_ANSWERS.diet;
    const answer = list[Math.floor(Math.random() * list.length)];
    
    let specificRec = "";
    if (userContext?.goal?.toLowerCase().includes('muscle') || userContext?.goal?.toLowerCase().includes('gain')) {
      specificRec = `\n\n**Recommendation for Bulking:** Aim for roughly **${(userContext?.weight || 70) * 2}g of Protein** daily. Focus on complex carbohydrates (oats, brown rice) and healthy fats (avocados, nuts) to hit your caloric surplus safely.`;
    } else if (userContext?.goal?.toLowerCase().includes('loss') || userContext?.goal?.toLowerCase().includes('cut')) {
      specificRec = `\n\n**Recommendation for Cutting:** Keep protein high at **${(userContext?.weight || 70) * 2.2}g** to spare lean muscle tissue, and reduce carbohydrates slightly. Eat high-volume vegetables to stay full while in a deficit.`;
    }

    return `${greeting}let's talk nutrition. ${profileRef}${answer}${specificRec}`;
  }

  // 3. Analyze for workout/exercise
  if (text.includes('workout') || text.includes('exercise') || text.includes('routine') || text.includes('squat') || text.includes('bench') || text.includes('lift') || text.includes('program') || text.includes('cardio') || text.includes('hiit') || text.includes('plan')) {
    const list = FALLBACK_ANSWERS.workout;
    const answer = list[Math.floor(Math.random() * list.length)];
    
    let routineRec = "";
    if (userContext?.experience === 'Beginner') {
      routineRec = `\n\n**Workout Recommendation:** Since you are starting out, I suggest a **3-day Full Body Routine** with 48 hours of rest between sessions. Focus on mastering movements like the Goblet Squat and Standard Push-Ups.`;
    } else {
      routineRec = `\n\n**Workout Recommendation:** Try a **Push-Pull-Legs Split (4-5 days/week)**. This structure allows optimal training volume per muscle group while maintaining adequate recovery windows.`;
    }

    return `${greeting}here is my advice for your training. ${profileRef}${answer}${routineRec}`;
  }

  // 4. Analyze for recovery/sleep
  if (text.includes('sleep') || text.includes('rest') || text.includes('recover') || text.includes('tired') || text.includes('fatigue')) {
    const list = FALLBACK_ANSWERS.recovery;
    const answer = list[Math.floor(Math.random() * list.length)];
    return `${greeting}never underestimate recovery. ${answer} Rest days are where the muscles are actually rebuilt!`;
  }

  // 5. General fallback response
  const list = FALLBACK_ANSWERS.general;
  const answer = list[Math.floor(Math.random() * list.length)];
  return `${greeting}${profileRef}${answer}\n\nYou can ask me specific questions about:
- **Workouts** (e.g., "Give me a routine to grow my shoulders")
- **Nutrition** (e.g., "How much protein should I eat to lose weight?")
- **Recovery & Sleep** (e.g., "Why am I feeling so tired after squats?")
- **Injuries** (e.g., "My lower back hurts when deadlifting, what do I do?")`;
}
