export const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || "";
export const emailAddress = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
export const whatsappUrl = process.env.NEXT_PUBLIC_WHATSAPP_URL || "";

export const pricing = {
  single: {
    title: "Single Class",
    description: "45 minutes · personalized coaching",
    price: "(add price)"
  },
  bundles: [
    { title: "Starter Bundle", description: "Great for building momentum", price: "(add price)" },
    { title: "Consistency Bundle", description: "Best value for weekly progress", price: "(add price)" },
    { title: "Intensive Bundle", description: "For interviews, travel, or fast goals", price: "(add price)" }
  ]
};
