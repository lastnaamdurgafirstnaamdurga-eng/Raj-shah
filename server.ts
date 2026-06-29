import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Lazy-initialize GoogleGenAI to prevent crash if key is missing on start
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY environment variable is not configured");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// In-memory bookings store with file persistence
const BOOKINGS_FILE = path.join(process.cwd(), "bookings.json");
let bookings: any[] = [];

if (fs.existsSync(BOOKINGS_FILE)) {
  try {
    bookings = JSON.parse(fs.readFileSync(BOOKINGS_FILE, "utf-8"));
  } catch (e) {
    console.error("Error reading bookings file:", e);
  }
}

// API Routes

// Book a Trial
app.post("/api/book-trial", (req, res) => {
  const booking = req.body;
  if (!booking.name || !booking.phone) {
    return res.status(400).json({ error: "Name and Phone number are required." });
  }

  const newBooking = {
    ...booking,
    id: `book_${Date.now()}`,
    timestamp: new Date().toISOString(),
  };

  bookings.push(newBooking);

  try {
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
  } catch (e) {
    console.error("Error writing bookings file:", e);
  }

  return res.json({ success: true, booking: newBooking });
});

// Get Bookings (for administrative simulation/dashboard)
app.get("/api/bookings", (req, res) => {
  return res.json(bookings);
});

// AI Personal Yoga Plan Generator Route
app.post("/api/generate-plan", async (req, res) => {
  const { name, age, goals, painAreas, experience, frequency } = req.body;

  if (!name) {
    return res.status(400).json({ error: "User name is required" });
  }

  const goalsText = (goals || []).join(", ");
  const painText = (painAreas || []).join(", ");

  try {
    const ai = getAiClient();

    const systemInstruction = `You are a premium luxury Ayurvedic and modern Yoga therapist at OM YOG WELLNESS in Gurgaon.
Your goal is to design an ultra-personalized, holistic weekly yoga schedule for a high-end client.
The advice must feel extremely tailored, authoritative, spiritual yet scientifically grounded, and compassionate.
We are located in Gurgaon (Gurugram), India, and provide personal home visits. Promote this luxury touch.`;

    const prompt = `Generate a customized yoga plan for a client with the following profile:
- Name: ${name}
- Age: ${age}
- Health Goals: ${goalsText || 'General Fitness and Posture Correction'}
- Specific Pain or Tension Areas: ${painText || 'None specified'}
- Experience Level: ${experience || 'Beginner'}
- Sessions per week: ${frequency || '3 times a week'}

Create a complete plan including:
1. Recommended Yoga Style (e.g., Hatha Yoga, Vinyasa Flow, Restorative, Iyengar for back pain).
2. Key focus areas.
3. A detailed weekly schedule outlining sessions (at least 3-4 days based on sessions requested) with specific, named postures (asanas), breathing exercises (pranayama), and relaxation/meditation elements.
4. Premium dietary and lifestyle tips suited to their goals.
5. A custom mindfulness quote.
6. A comforting, highly supportive personal note from their private instructor at Om Yog Wellness.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["name", "recommendedStyle", "focusAreas", "weeklySchedule", "dietaryTips", "mindfulnessQuote", "trainerNote"],
          properties: {
            name: { type: Type.STRING },
            recommendedStyle: { type: Type.STRING },
            focusAreas: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            weeklySchedule: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["day", "focus", "duration", "routines"],
                properties: {
                  day: { type: Type.STRING },
                  focus: { type: Type.STRING },
                  duration: { type: Type.STRING },
                  routines: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  }
                }
              }
            },
            dietaryTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            mindfulnessQuote: { type: Type.STRING },
            trainerNote: { type: Type.STRING }
          }
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from Gemini API");
    }

    const planData = JSON.parse(text);
    return res.json(planData);

  } catch (error: any) {
    console.warn("Using fallback deterministic planner due to:", error.message || error);

    // Fallback response for offline or when GEMINI_API_KEY is not configured
    const recommendedStyle = goalsText.includes("Weight Loss") 
      ? "Power Vinyasa Flow & Dynamic Core Ashtanga" 
      : goalsText.includes("Meditation") || goalsText.includes("Stress")
      ? "Gentle Restorative Hatha with Guided Pranayama"
      : painText.includes("Back") || painText.includes("Neck")
      ? "Therapeutic Iyengar Yoga with Props"
      : "Classic Balanced Himalayan Hatha Yoga";

    const focusAreas = [
      goalsText.includes("Weight Loss") ? "Metabolism Booster" : "Spinal Decompression",
      painText.includes("Back") || painText.includes("Neck") ? "Postural Alignment & Joint Decompression" : "Cardiorespiratory Conditioning",
      "Stress Reduction via Diaphragmatic Breath Control",
      "Pristine core stability and lower back strength"
    ];

    const weeklySchedule = [
      {
        day: "Monday (Session 1)",
        focus: "Foundation & Spinal Alignment",
        duration: "60 mins",
        routines: [
          "Centering and Deep Breath of Fire (Kapalbhati) - 5 mins",
          "Gentle Cat-Cow stretches (Marjaryasana) for thoracic mobility - 10 mins",
          "Downward Facing Dog (Adho Mukha Svanasana) to open hamstrings and calves - 10 mins",
          "Warrior I & II (Virabhadrasana) for deep grounding and posture - 15 mins",
          "Cobra Pose (Bhujangasana) to reinforce spinal extensors - 10 mins",
          "Deep Savasana with luxury aromatherapy cues - 10 mins"
        ]
      },
      {
        day: "Wednesday (Session 2)",
        focus: "Hip Opening & Heart Expansion",
        duration: "60 mins",
        routines: [
          "Pranayama: Alternate Nostril Breathing (Nadi Shodhana) - 5 mins",
          "Butterfly Pose (Baddha Konasana) & Pigeon Pose (Eka Pada Rajakapotasana) - 15 mins",
          "Bridge Pose (Setu Bandha Sarvangasana) for glute and lumbar strength - 10 mins",
          "Tree Pose (Vrikshasana) for absolute focus and spatial balance - 10 mins",
          "Seated Forward Fold (Paschimottanasana) to calm the nervous system - 10 mins",
          "Restorative Yoga Nidra for sleep quality improvement - 10 mins"
        ]
      },
      {
        day: "Friday (Session 3)",
        focus: "Dynamic Core, Flexibility & Full Body Integration",
        duration: "60 mins",
        routines: [
          "Dynamic Sun Salutations (Surya Namaskar) - 5 elegant rounds - 15 mins",
          "Plank Pose & Boat Pose (Navasana) for core endurance and balance - 10 mins",
          "Triangle Pose (Trikonasana) for lateral oblique stretching - 10 mins",
          "Spinal Twist (Ardha Matsyendrasana) to flush abdominal organs - 10 mins",
          "Cool down and Sheetali Breath (cooling breath) - 5 mins",
          "Integrative Silent Meditation for deep peace - 10 mins"
        ]
      }
    ];

    const dietaryTips = [
      "Incorporate warm, easily digestible foods like spiced Kitchari, roasted seasonal vegetables, and pure A2 Ghee.",
      "Sip warm ginger and cardamom infused water throughout the morning to ignite digestive fire (Agni).",
      "Avoid ice-cold beverages, processed sugars, and heavy meals after sunset to support deep sleep cycles.",
      "Integrate mindful eating—chewing slowly and avoiding digital screens during meals to nourish both body and spirit."
    ];

    const mindfulnessQuote = "Yoga is not about touching your toes, it is about what you learn on the way down.";

    const trainerNote = `Namaste ${name}, based on your age of ${age} and goals (${goalsText || "holistic wellness"}), this premium plan has been handcrafted specifically for you. Since we practice in the serene sanctuary of your home here in Gurgaon, we will bring luxury organic mats, therapeutic blocks, and adjust the pace of each posture perfectly to your body. Let's embark on this transformational journey together.`;

    const fallbackResponse = {
      name,
      recommendedStyle,
      focusAreas,
      weeklySchedule,
      dietaryTips,
      mindfulnessQuote,
      trainerNote
    };

    return res.json(fallbackResponse);
  }
});

// Serve frontend assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Dynamically import Vite server to keep runtime light in prod
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Om Yog Wellness] Server running on port ${PORT}`);
  });
}

startServer();
