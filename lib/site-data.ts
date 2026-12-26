export const site = {
  name: "Laptop Guru",
  owner: "Ramsunder Kumar",
  phones: [
    {
      label: "Main number",
      display: "70044 78225",
      international: "+91 70044 78225",
      href: "tel:+917004478225",
      whatsappAvailable: false,
    },
    {
      label: "Alternate number",
      display: "78570 13336",
      international: "+91 78570 13336",
      href: "tel:+917857013336",
      whatsappAvailable: true,
    },
  ],
  whatsapp: {
    display: "+91 78570 13336",
    href: "https://wa.me/917857013336?text=Hello%20Laptop%20Guru%2C%20I%20need%20help%20with%20a%20laptop%20repair.",
  },
  email: {
    address: "laptopguru700@gmail.com",
    href: "mailto:laptopguru700@gmail.com",
  },
  address: [
    "Shop No. 13A, Saket Plaza",
    "Opp. Federal Bank, Jamal Road",
    "Patna – 1, Bihar",
  ],
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Laptop+Guru+Shop+No+13A+Saket+Plaza+Jamal+Road+Patna",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Laptop+Guru+Shop+No+13A+Saket+Plaza+Federal+Bank+Jamal+Road+Patna&output=embed",
} as const;

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how-it-works" },
  { label: "About", href: "#about" },
  { label: "FAQs", href: "#faqs" },
  { label: "Feedback", href: "#feedback" },
  { label: "Contact us", href: "#contact" },
] as const;

export const brands = ["HP", "Dell", "ASUS", "Lenovo", "Apple"] as const;

export const services = [
  {
    number: "01",
    title: "Chip-level repair",
    description:
      "Motherboard diagnostics and component-level repair for supported laptops.",
    icon: "chip",
    image: "/service-chip-level-unsplash.jpg",
  },
  {
    number: "02",
    title: "Motherboard repair",
    description:
      "Repair support for motherboard faults and related laptop issues.",
    icon: "board",
    image: "/service-motherboard-unsplash.jpg",
  },
  {
    number: "03",
    title: "Display repair",
    description:
      "Help with laptop display problems and screen repair requirements.",
    icon: "display",
    image: "/service-display-unsplash.jpg",
  },
  {
    number: "04",
    title: "Keyboard service",
    description:
      "Get help with unresponsive, damaged or troublesome laptop keyboards.",
    icon: "keyboard",
    image: "/service-keyboard-unsplash.jpg",
  },
  {
    number: "05",
    title: "Laptop batteries",
    description:
      "Battery checks and help with replacement options for your device.",
    icon: "battery",
    image: "/service-battery-unsplash.jpg",
  },
  {
    number: "06",
    title: "Adapters & chargers",
    description:
      "Help finding a suitable power adapter for your laptop model.",
    icon: "adapter",
    image: "/service-adapter-laptop-charger-unsplash.jpg",
  },
  {
    number: "07",
    title: "MacBook repair",
    description:
      "Repair support for Apple MacBooks, including display and keyboard issues.",
    icon: "laptop",
    image: "/service-macbook-unsplash.jpg",
  },
  {
    number: "08",
    title: "Laptop upgrades",
    description:
      "Ask about upgrade options to make more of your existing laptop.",
    icon: "upgrade",
    image: "/service-upgrade-unsplash.jpg",
  },
] as const;

export type ServiceIconName = (typeof services)[number]["icon"];

export const repairSteps = [
  {
    number: "01",
    title: "Tell us what’s wrong",
    description:
      "Call or WhatsApp with the laptop model and the issue you’re seeing.",
  },
  {
    number: "02",
    title: "Visit the repair centre",
    description:
      "Bring your laptop to Shop No. 13A, Saket Plaza, on Jamal Road.",
  },
  {
    number: "03",
    title: "Discuss the next step",
    description:
      "Talk through the repair options with the shop before you decide how to proceed.",
  },
] as const;

export const faqs = [
  {
    question: "Which laptop brands do you work with?",
    answer:
      "Laptop Guru lists HP, Dell, ASUS, Lenovo and Apple. Share your laptop model when you call or WhatsApp so the shop can guide you.",
  },
  {
    question: "What kind of repairs can I ask about?",
    answer:
      "Services include chip-level and motherboard repairs, displays, keyboards, batteries, adapters, MacBook repairs and laptop upgrades.",
  },
  {
    question: "Where is the repair centre?",
    answer:
      "Visit Shop No. 13A, Saket Plaza, opposite Federal Bank on Jamal Road, Patna – 1. Use the directions link below to open the map.",
  },
  {
    question: "Can I check price or availability before visiting?",
    answer:
      "Repair requirements vary by laptop model and issue. Call or WhatsApp the shop with the details to discuss your enquiry before travelling.",
  },
  {
    question: "Do you repair MacBooks?",
    answer:
      "Yes. MacBook repair is listed among Laptop Guru’s services. Contact the shop with your model and issue for guidance.",
  },
  {
    question: "What are the shop opening hours?",
    answer:
      "Opening hours aren’t listed on this website. Please call or WhatsApp the shop before visiting to confirm.",
  },
] as const;
