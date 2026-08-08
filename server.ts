import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { SALON_INFO, SERVICES, BRIDAL_PACKAGES, PRICING_PLANS, TEAM_MEMBERS, FAQS } from "./src/data/salonData.js";

interface BookingRecord {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  serviceName: string;
  stylistName: string;
  preferredDate: string;
  preferredTime: string;
  specialRequest?: string;
  createdAt: string;
  status: 'Confirmed' | 'Pending';
  whatsAppUrl: string;
}

const bookingsMemory: BookingRecord[] = [
  {
    id: "SOC-9281",
    fullName: "Pooja Trivedi",
    phone: "+91 98123 45678",
    email: "pooja.t@example.com",
    serviceName: "Royal Couture Bridal Makeup",
    stylistName: "Karan Mehta",
    preferredDate: "2026-08-15",
    preferredTime: "11:00 AM",
    specialRequest: "Needs dupatta draping assistance",
    createdAt: new Date().toISOString(),
    status: "Confirmed",
    whatsAppUrl: "https://wa.me/919876543210"
  }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", salon: SALON_INFO.name });
  });

  // Services API
  app.get("/api/services", (req, res) => {
    res.json({ success: true, services: SERVICES });
  });

  // Team API
  app.get("/api/team", (req, res) => {
    res.json({ success: true, team: TEAM_MEMBERS });
  });

  // Bookings GET
  app.get("/api/bookings", (req, res) => {
    res.json({ success: true, bookings: bookingsMemory });
  });

  // Booking POST Endpoint
  app.post("/api/bookings", (req, res) => {
    try {
      const { fullName, phone, email, serviceName, stylistName, preferredDate, preferredTime, specialRequest } = req.body;

      if (!fullName || !phone || !serviceName || !preferredDate || !preferredTime) {
        return res.status(400).json({
          success: false,
          error: "Please fill in all required fields: Name, Phone, Service, Date, and Time."
        });
      }

      const bookingId = "SOC-" + Math.floor(1000 + Math.random() * 9000);
      
      const textMessage = `Hello Salon Of Creation! I've placed an appointment request on your website.%0A%0A*Booking ID:* ${bookingId}%0A*Name:* ${encodeURIComponent(fullName)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Service:* ${encodeURIComponent(serviceName)}%0A*Stylist:* ${encodeURIComponent(stylistName || 'Any Master Stylist')}%0A*Date:* ${encodeURIComponent(preferredDate)}%0A*Time:* ${encodeURIComponent(preferredTime)}%0A*Special Notes:* ${encodeURIComponent(specialRequest || 'None')}`;

      const whatsAppUrl = `https://wa.me/919876543210?text=${textMessage}`;

      const newBooking: BookingRecord = {
        id: bookingId,
        fullName,
        phone,
        email: email || "N/A",
        serviceName,
        stylistName: stylistName || "Any Available Master Stylist",
        preferredDate,
        preferredTime,
        specialRequest: specialRequest || "",
        createdAt: new Date().toISOString(),
        status: "Confirmed",
        whatsAppUrl
      };

      bookingsMemory.unshift(newBooking);

      console.log(`[BOOKING CREATED] ID: ${bookingId} for ${fullName} (${serviceName})`);

      return res.json({
        success: true,
        message: "Appointment request received successfully! Confirmation email & WhatsApp link created.",
        booking: newBooking,
        whatsAppUrl
      });
    } catch (err) {
      console.error("Booking error:", err);
      return res.status(500).json({ success: false, error: "Failed to process booking submission." });
    }
  });

  // AI Chatbot Assistant Endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, conversationHistory } = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({ success: false, error: "Message string is required." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Fallback response if API key is not present in dev
        return res.json({
          success: true,
          reply: `Welcome to Salon Of Creation! I am your AI Luxury Concierge. How may I assist you with our Hair, Beauty, or Bridal services today? You can also reach our front desk directly at +91 98765 43210 or via WhatsApp.`,
          whatsAppPrompt: false
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });

      const systemPrompt = `You are 'Creation AI', the premier luxury concierge and beauty advisor for '${SALON_INFO.name}' (${SALON_INFO.tagline}).
Your tone is warm, polite, refined, sophisticated, and attentive — matching an award-winning international salon.

BUSINESS DATA:
- Address: ${SALON_INFO.address}
- Phone: ${SALON_INFO.phone}
- WhatsApp: ${SALON_INFO.whatsapp}
- Email: ${SALON_INFO.email}
- Business Hours: ${SALON_INFO.hours}
- Rating: ${SALON_INFO.googleRating} Stars (${SALON_INFO.happyClientsCount} Happy Clients, ${SALON_INFO.experienceYears})

SERVICES OFFERED:
${SERVICES.map(s => `- ${s.name} (${s.category}): ${s.price}, duration: ${s.duration}. Description: ${s.description}`).join("\n")}

BRIDAL PACKAGES:
${BRIDAL_PACKAGES.map(b => `- ${b.title} (${b.price}): ${b.description}. Includes: ${b.includes.join(", ")}`).join("\n")}

PRICING & MEMBERSHIP:
${PRICING_PLANS.map(p => `- ${p.name} (${p.price}${p.billingPeriod}): ${p.tagline}. Features: ${p.features.join(", ")}`).join("\n")}

OUR MASTER STYLISTS:
${TEAM_MEMBERS.map(t => `- ${t.name} (${t.role}, ${t.experience}): Specialty in ${t.specialization}`).join("\n")}

FAQS & KNOWLEDGE:
${FAQS.map(f => `Q: ${f.q}\nA: ${f.a}`).join("\n\n")}

YOUR GOALS:
1. Provide concise, ultra-luxurious answers about hair care tips, skin glow advice, service prices, timings, location, and bridal packages.
2. Direct guests to book an appointment using the website's booking section or offer them a WhatsApp direct booking option.
3. If asked something completely outside salon services, or if the user requests human manager interaction, politely state that you are transferring them to our human desk and provide a warm WhatsApp connection note.
4. Keep answers elegant, nicely structured with bullet points or brief paragraphs when helpful. Avoid robotic sales jargon.`;

      // Construct messages for Gemini
      const promptText = `User query: "${message}"`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: promptText,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "Thank you for contacting Salon Of Creation. How may I assist your beauty journey today?";

      const needsWhatsApp = message.toLowerCase().includes("human") || 
                            message.toLowerCase().includes("whatsapp") || 
                            message.toLowerCase().includes("speak to someone") || 
                            message.toLowerCase().includes("complaint");

      return res.json({
        success: true,
        reply: replyText,
        whatsAppPrompt: needsWhatsApp,
        whatsAppUrl: `https://wa.me/919876543210?text=${encodeURIComponent("Hello! I am chatting with the AI Concierge on your website and would like to speak directly with the Salon Of Creation reception desk.")}`
      });

    } catch (error) {
      console.error("Gemini Chat API Error:", error);
      return res.status(500).json({
        success: false,
        reply: "I apologize for the brief interruption. You can speak directly with our luxury concierge on WhatsApp at +91 98765 43210 for instant assistance.",
        whatsAppPrompt: true,
        whatsAppUrl: "https://wa.me/919876543210?text=Hello,%20I'd%20like%20to%20book%20an%20appointment%20at%20Salon%20Of%20Creation."
      });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[SALON OF CREATION] Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
