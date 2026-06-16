export const NAV_ITEMS = [
  { icon: "🗺",  label: "Smart Plan",         path: "/",           badge: null   },
  { icon: "📍",  label: "Live Journey",        path: "/live",       badge: null   },
  { icon: "🎫",  label: "Bookings",            path: "/bookings",   badge: null   },
  { icon: "📊",  label: "Travel Insights",     path: "/insights",   badge: null   },
  { icon: "🤖",  label: "AI Commute Copilot",  path: "/copilot",    badge: null   },
  { icon: "❤️",  label: "Favourites",          path: "/favourites", badge: null   },
  { icon: "💳",  label: "Wallet & Passes",     path: "/wallet",     badge: null   },
  { icon: "🏅",  label: "Rewards",             path: "/rewards",    badge: "NEW"  },
  { icon: "🌿",  label: "Carbon Dashboard",    path: "/carbon",     badge: null   },
  { icon: "🆘",  label: "Safety & SOS",        path: "/safety",     badge: null   },
  { icon: "🅿️",  label: "Parking",             path: "/parking",    badge: "NEW"  },
  { icon: "👤",  label: "Profile",             path: "/profile",    badge: null   },
  { icon: "⚙️",  label: "Settings",            path: "/settings",   badge: null   },
  { icon: "❓",  label: "Help & Support",      path: "/help",       badge: null   },
];

export const ROUTES = [
  {
    id: 1,
    badge: "Recommended",
    badgeColor: "#4f46e5",
    steps: [
      { icon: "🚕", label: "Auto",  sub: null,                               time: "25 min"  },
      { icon: "🚂", label: "Train", sub: "Coimbatore Jn → Chennai Central",  time: "5h 10m"  },
      { icon: "🚇", label: "Metro", sub: "Chennai Central → Airport",        time: "20 min"  },
      { icon: "🚶", label: "Walk",  sub: null,                               time: "5 min"   },
    ],
    totalTime: "7h 25m",
    totalCost: "₹620",
    onTime: "92%",
    delay: "Low Delay Risk",
    delayColor: "#22c55e",
    crowd: "Low Crowd",
    crowdColor: "#22c55e",
    seat: "Seat Avail: 78%",
    tags: ["Carbon Friendly", "Women Safe"],
  },
  {
    id: 2,
    badge: "Cheapest",
    badgeColor: "#f59e0b",
    steps: [
      { icon: "🚌", label: "Bus",   sub: null,                               time: "1h 30m"  },
      { icon: "🚂", label: "Train", sub: "Coimbatore Jn → Chennai Egmore",   time: "5h 30m"  },
      { icon: "🚌", label: "Bus",   sub: "Egmore → Airport",                 time: "40 min"  },
      { icon: "🚶", label: "Walk",  sub: null,                               time: "7 min"   },
    ],
    totalTime: "8h 15m",
    totalCost: "₹430",
    onTime: "78%",
    delay: "Medium Delay Risk",
    delayColor: "#f59e0b",
    crowd: "Medium Crowd",
    crowdColor: "#f59e0b",
    seat: "Seat Avail: 62%",
    tags: ["Carbon Friendly", "Women Safe"],
  },
  {
    id: 3,
    badge: "Balanced",
    badgeColor: "#8b5cf6",
    steps: [
      { icon: "🚕", label: "Auto",  sub: null,                               time: "20 min"  },
      { icon: "🚂", label: "Train", sub: "Coimbatore Jn → Chennai Central",  time: "5h 10m"  },
      { icon: "🚇", label: "Metro", sub: "Chennai Central → Airport",        time: "20 min"  },
      { icon: "🚶", label: "Walk",  sub: null,                               time: "5 min"   },
    ],
    totalTime: "7h 50m",
    totalCost: "₹550",
    onTime: "85%",
    delay: "Low Delay Risk",
    delayColor: "#22c55e",
    crowd: "Medium Crowd",
    crowdColor: "#f59e0b",
    seat: "Seat Avail: 71%",
    tags: ["Carbon Friendly", "Women Safe"],
  },
];

export const LIVE_UPDATES = [
  { id: "Bus 12648",       icon: "🚌", status: "Delayed",     msg: "Delayed by 20 mins",                  color: "#ef4444" },
  { id: "Metro Blue Line", icon: "🚇", status: "Crowded",     msg: "Crowded between 5 PM – 7 PM",         color: "#f59e0b" },
  { id: "Train 12601",     icon: "🚂", status: "Rescheduled", msg: "Rescheduled. Check new timings",      color: "#8b5cf6" },
  { id: "Traffic on NH 544", icon: "🚗", status: "Heavy",    msg: "Heavy traffic near Singanallur",       color: "#ef4444" },
];

export const INSIGHTS = [
  { icon: "🚗", title: "Traffic Prediction",  desc: "Heavy traffic near Chennai Central. Delay expected 25–30 mins." },
  { icon: "🌧", title: "Weather Impact",       desc: "Light rain in Chennai. Carry umbrella ☂" },
  { icon: "👥", title: "Crowd Prediction",     desc: "High crowd in Metro Blue Line (5 PM – 7 PM)" },
  { icon: "💺", title: "Seat Availability",    desc: "Seats available in Train 12601 (AC). Check before boarding." },
  { icon: "🏷", title: "Platform Change",      desc: "Platform 2→4 at Coimbatore Jn. Check before boarding." },
  { icon: "🌱", title: "Carbon Tracker",       desc: "You will save 12.4 kg CO₂ by this route." },
];

export const JOURNEY_STATS = [
  { icon: "⏱", label: "ETA",          value: "7h 25m",      sub: "On-time",    color: "#f59e0b" },
  { icon: "💰", label: "Total Fare",   value: "₹620",        sub: "Est. Cost",  color: "#22c55e" },
  { icon: "🌱", label: "Carbon Saved", value: "12.4 kg CO₂", sub: "This Route", color: "#22c55e" },
  { icon: "🛡", label: "Safety Score", value: "92%",         sub: "High",       color: "#6366f1" },
];

export const BOOKING_OPTIONS = [
  { icon: "🚂", label: "Train Ticket",      sub: "Book Now",      color: "#ef4444" },
  { icon: "🚇", label: "Metro Ticket",      sub: "Book Now",      color: "#3b82f6" },
  { icon: "🚌", label: "Bus Ticket",        sub: "Book Now",      color: "#22c55e" },
  { icon: "🚕", label: "Auto / Cab",        sub: "Book Now",      color: "#f59e0b" },
  { icon: "🚲", label: "Bike Rental",       sub: "Book Now",      color: "#8b5cf6" },
  { icon: "⚡", label: "EV Charging",       sub: "Stations",      color: "#06b6d4" },
  { icon: "🅿️", label: "Smart Parking",     sub: "Reserve Now",   color: "#6366f1" },
  { icon: "📱", label: "Unified QR Ticket", sub: "One QR Journey", color: "#ec4899" },
];

export const SAFETY_ACTIONS = [
  { icon: "🆘", label: "SOS Emergency",       color: "#ef4444" },
  { icon: "📍", label: "Share Live Location", color: "#3b82f6" },
  { icon: "👩", label: "Women Safety Mode",   color: "#ec4899" },
  { icon: "🏥", label: "Nearby Help Centers", color: "#22c55e" },
  { icon: "📞", label: "Emergency Contacts",  color: "#f59e0b" },
];

export const MORE_FEATURES = [
  "🔄 Dynamic Re-routing",
  "🔗 Last Mile Connectivity",
  "🎫 Smart Ticketing",
  "🅿️ Smart Parking",
  "🌐 Multi-Language Voice",
  "📊 Travel History",
  "⭐ Personalized Recs",
];

export const WHY_TRIPMATE = [
  { icon: "⏱", title: "Save Time",        sub: "with AI Planning"        },
  { icon: "💰", title: "Save Money",       sub: "Best Fare Options"       },
  { icon: "🌱", title: "Save Planet",      sub: "Lower Carbon Footprint"  },
  { icon: "🛡", title: "Safe & Secure",    sub: "AI + Safety First"       },
  { icon: "📡", title: "Real-time",        sub: "Live Updates"            },
  { icon: "📱", title: "All-in-One",       sub: "One App for Everything"  },
];

export const COPILOT_SUGGESTIONS = [
  "Fastest route to airport",
  "Cheapest route under ₹100",
  "Least crowded route",
  "Safe route for women",
  "Is the metro delayed?",
];