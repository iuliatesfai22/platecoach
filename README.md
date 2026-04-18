# PlateCoach

**Meal photo nutrition reasoning — coaching for your actual goals.**

PlateCoach lets users take a photo of a meal, select a health focus, and get practical, coach-like nutrition guidance based on what's on their plate. It is not a calorie tracker. It is not a medical tool. It is a smart, goal-aligned meal coaching app.

---

## What it does

1. User selects a health focus (iron support, gut health, low carb, plant protein, etc.)
2. User takes or uploads a photo of their meal
3. App detects the foods on the plate
4. App runs a goal-specific rule engine against those foods
5. User sees: detected foods, what supports their goal, what doesn't, scores, top suggestions, and next-time coaching

---

## Quickstart

```bash
# 1. Clone and install
git clone <your-repo>
cd platecoach
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

No `.env` file required for MVP. The mock analyzer runs locally with no API keys.

To test without uploading photos, use the **"Demo data"** button on the home screen. It loads pre-seeded meal analyses across all 5 focus areas instantly.

---

## Project structure

```
platecoach/
├── app/
│   ├── page.tsx                  # Home dashboard
│   ├── onboarding/page.tsx       # Multi-step onboarding
│   ├── analyze/page.tsx          # Photo upload + analysis trigger
│   ├── results/[id]/page.tsx     # Full results view
│   ├── history/page.tsx          # Meal history list
│   ├── settings/page.tsx         # Profile management
│   ├── layout.tsx                # Root layout + fonts
│   └── globals.css               # Base styles + animations
│
├── components/
│   ├── Header.tsx                # Top nav bar
│   ├── FooterNav.tsx             # Bottom tab bar
│   ├── GoalCard.tsx              # Goal selection card (compact + full)
│   ├── UploadMealCard.tsx        # Photo upload zone with drag+drop
│   ├── FoodChip.tsx              # Food tag chips + confidence badge
│   ├── ScoreCard.tsx             # Circular score card with SVG arc
│   ├── SuggestionList.tsx        # Color-coded suggestion list
│   ├── AnalysisSummary.tsx       # Summary + strengths + blockers
│   ├── EmptyState.tsx            # Reusable empty state
│   ├── Disclaimer.tsx            # Wellness disclaimer
│   └── DemoPanel.tsx             # Dev testing panel with sample meals
│
├── lib/
│   ├── types.ts                  # All shared TypeScript interfaces
│   ├── utils.ts                  # cn(), formatDate(), etc.
│   ├── analyzers/
│   │   ├── types.ts              # MealAnalyzer interface + normalizer
│   │   ├── mockAnalyzer.ts       # MVP mock analyzer (no API)
│   │   └── index.ts             # Active analyzer export
│   ├── nutrition/
│   │   └── index.ts             # Rule engine: strengths, blockers, suggestions
│   ├── scoring/
│   │   └── index.ts             # Score engine: goalAlignment, protein, fiber, etc.
│   └── storage/
│       └── index.ts             # localStorage: profile + meal history
│
├── data/
│   ├── goals.ts                  # 11 predefined health goals + metadata
│   ├── foodRules.ts              # ~40 food rules with tags and goal logic
│   └── mockMeals.ts              # 5 pre-seeded sample meal analyses
│
└── store/
    ├── useProfileStore.ts        # Zustand store: user profile + preferences
    └── useMealStore.ts           # Zustand store: meal history
```

---

## Where things live

### Nutrition rules
`/data/foodRules.ts`

Each `FoodRule` has:
- `tags` — semantic food properties (heme_iron, vitamin_c, fermented, etc.)
- `supportsGoals` — which goals this food helps
- `conflictsByGoal` — goal-specific conflict messages
- `suggestedPairs` / `suggestedSwaps` — for future suggestion enhancement

To add a new food: add an entry to the `FOOD_RULES` array. The matching engine handles alias lookup and partial matching automatically.

### Health goals
`/data/goals.ts`

Each `GoalDefinition` has an `id`, `label`, `description`, `priorityRules`, `emoji`, and `color`. The rule engine in `/lib/nutrition/index.ts` branches on `goalId` to generate goal-specific strengths and suggestions.

### Scoring
`/lib/scoring/index.ts`

Seven scoring functions:
- `scoreGoalAlignment()` — main score, penalizes blockers, rewards combinations
- `scoreProtein()` — counts protein-tagged foods
- `scoreFiberSupport()` — fiber + prebiotic + legume tags
- `scoreVitaminCSupport()` — vitamin_c tags
- `scoreIronSupport()` — heme_iron + non_heme_iron + vitamin_c combination bonus
- `scoreBlockers()` — 10 minus number of blocking foods for the goal
- `scoreCarbLoad()` — starchy_carb + refined_carb tag count

All scores are 1–10 integers.

---

## Swapping in a real vision model

The analyzer interface is in `/lib/analyzers/types.ts`:

```typescript
interface MealAnalyzer {
  analyzeMealImage(imageFile: File): Promise<DetectedFood[]>;
}
```

**To plug in OpenAI Vision:**

1. Create `/lib/analyzers/openaiAnalyzer.ts`
2. Implement `MealAnalyzer`
3. Send the image as base64 in the `messages` array
4. Prompt: `"List all visible foods in this meal as a JSON array with 'name' (string) and 'confidence' (number 0–1) fields. Return only JSON, no markdown."`
5. Parse response → `DetectedFood[]`
6. In `/lib/analyzers/index.ts`, swap `MockAnalyzer` for your new class

**To plug in Google Vision:**
- Use `LABEL_DETECTION` or `OBJECT_LOCALIZATION`
- Filter to food-relevant labels using a food keyword list
- Map `localizedObjectAnnotations[].name` → `DetectedFood.name`
- Map `localizedObjectAnnotations[].score` → `DetectedFood.confidence`

**Expected `DetectedFood` shape:**
```typescript
interface DetectedFood {
  id: string;       // any unique string
  name: string;     // "Chicken Liver", "Bell Pepper", etc.
  confidence: number; // 0–1
}
```

---

## Extending food rules and goals

### Add a new food
```typescript
// data/foodRules.ts
{
  name: "kimchi",
  aliases: [],
  tags: ["fermented", "fiber", "prebiotic", "anti_inflammatory"],
  nutrients: ["probiotics", "vitamins A and C", "fiber"],
  supportsGoals: ["gut_health", "anti_inflammatory", "lower_toxic_load", "balanced"],
  notes: ["Rich in probiotics and microbiome-supporting compounds"],
},
```

### Add a new goal
```typescript
// data/goals.ts
{
  id: "hormonal_balance" as GoalId,
  label: "Hormonal Balance",
  description: "Focuses on blood sugar stability, fiber, and key micronutrients.",
  emoji: "⚖️",
  color: "bg-pink-50 border-pink-200 text-pink-800",
  priorityRules: ["..."],
},
```

Then add the goal to `GoalId` union in `/lib/types.ts` and add branching logic in `/lib/nutrition/index.ts`.

---

## Safety language

PlateCoach uses careful, non-medical wording throughout:
- ✅ "supports", "may help", "aligns with", "consider separating"
- ✅ "whole-food pattern", "lower-exposure support"
- ❌ Never: "cures", "reverses", "detoxes", "removes toxins", "treats"

The wellness disclaimer appears on the home screen, analyze screen, and results screen.

---

## Tech stack

| Layer | Tool |
|-------|------|
| Framework | Next.js 14+ App Router |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| State | Zustand |
| Persistence | localStorage |
| Fonts | Playfair Display + DM Sans (Google Fonts) |

---

## Future roadmap

- Swap mock analyzer for real vision API (OpenAI Vision, Google Vision)
- Add Supabase backend for cross-device history sync
- Meal streak tracking and patterns
- Weekly nutrition summary
- Shareable results cards
- Camera-first UX for iOS/Android via Capacitor or React Native
