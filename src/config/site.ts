export interface SocialLinks {
  youtube?: string;
  facebook?: string;
  instagram?: string;
}

export interface ContactInfo {
  email: string;
  location: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const siteConfig = {
  // Company Info
  name: "Kili.ai",
  tagline: "Stop Missing Calls. Start Saving Time and Money.",
  description: "Your customers are calling - even when you're busy. Let our Al voice agent handle bookings, questions, and follow-ups 24/7, so you never miss a client again.",
  
  // Contact Information
  contact: {
    email: "info@kili-ai.com",
    location: "Ostrava, Czech Republic"
  } as ContactInfo,
  
  // Social Media Links
  social: {
    youtube: "https://www.youtube.com/@TomasFoltyn-Kili-Ai",
    facebook: "https://www.facebook.com/people/Kili-AI/61576354730359/",
    instagram: "https://www.instagram.com/kili_ai/"
  } as SocialLinks,
  
  // Services Section
  services: [
    {
      title: "Restaurants & Cafés",
      description: "Take table bookings, answer menu questions, and handle delivery info - even when your staff is busy serving guests",
      icon: "UtensilsCrossed"
    },
    {
      title: "Clinics & Dentists",
      description: "Patients can schedule visits, get reminders, and ask basic questions without waiting on hold.",
      icon: "Stethoscope"
    },
    {
      title: "Real Estate Agencies",
      description: "Qualify leads, answer property questions, and book viewings automatically.",
      icon: "Building2"
    },
    {
      title: "Salons & Spas",
      description: "Let customers book appointments, reschedule, or ask about services - while you focus on your clients.",
      icon: "CalendarClock"
    },
    {
      title: "Inbound Calls",
      description: "Never miss a call again. We handle all incoming questions with a friendly, human-like voice.",
      icon: "Phone"
    },
    {
      title: "Outbound Campaigns",
      description: "Proactive communication for appointments, follow-ups, and promotional campaigns.",
      icon: "MessageSquare"
    }
  ],

  // Process Steps
  processSteps: [
    {
      number: "01",
      title: "Intro Call",
      description: "Quick chat to understand your needs and demonstrate our AI voice agents in action."
    },
    {
      number: "02",
      title: "Strategy",
      description: "We present a tailored solution with clear pricing and implementation timeline."
    },
    {
      number: "03",
      title: "Launch",
      description: "Swift setup of your AI voice agent, with ongoing support and optimization."
    }
  ]
};

export default siteConfig;