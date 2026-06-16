import {
  FaBrush,
  FaGem,
  FaHandSparkles,
  FaHeart,
  FaLeaf,
  FaMagic,
  FaPalette,
  FaRegSmileBeam,
  FaSpa,
  FaStar,
  FaUserTie,
  FaWhatsapp,
  FaInstagram,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";
import { GiComb, GiLipstick, GiLotus, GiSparkles } from "react-icons/gi";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Packages", href: "#packages" },
  { label: "Team", href: "#team" },
  { label: "Reviews", href: "#reviews" },
  { label: "Book Now", href: "#booking" },
];

export const trustBadges = [
  "Premium Salon Experience",
  "Expert Stylists",
  "Personalized Care",
  "Bridal & Party Ready",
];

export const heroImage =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=86";

export const services = [
  {
    title: "Hair Styling",
    icon: GiComb,
    image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=84",
    price: "From Rs. 1,499",
    duration: "50 min",
    description: "Precision cuts, premium styling, and modern looks crafted for your personal vibe.",
    details: "Includes consultation, finish styling, and tailored maintenance guidance for your signature look.",
  },
  {
    title: "Hair Spa",
    icon: FaSpa,
    image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=84",
    price: "From Rs. 2,199",
    duration: "75 min",
    description: "A calming hair ritual with nourishing care, warm textures, and a polished finish.",
    details: "Focused on scalp comfort, soft shine, and a relaxed salon moment from start to finish.",
  },
  {
    title: "Bridal Makeup",
    icon: GiLipstick,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=84",
    price: "From Rs. 18,999",
    duration: "4+ hrs",
    description: "Elegant bridal artistry designed to feel timeless, graceful, and camera-ready.",
    details: "Includes skin prep, hair coordination, draping support, and touch-up guidance for the day.",
  },
  {
    title: "Party Makeup",
    icon: FaMagic,
    image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=900&q=84",
    price: "From Rs. 4,499",
    duration: "90 min",
    description: "Soft-glam, modern, or bold party looks shaped around your event and outfit.",
    details: "Designed for comfort, longevity, and a confident finish without feeling overdone.",
  },
  {
    title: "Luxury Facials",
    icon: FaLeaf,
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=84",
    price: "From Rs. 3,299",
    duration: "60 min",
    description: "A soothing facial experience focused on freshness, comfort, and luminous care.",
    details: "Layered cleansing, massage, mask, and finishing care selected after a personal skin chat.",
  },
  {
    title: "Nail Art Studio",
    icon: FaPalette,
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=84",
    price: "From Rs. 1,899",
    duration: "70 min",
    description: "Detailed nail designs, premium finishes, and artistic patterns for every mood.",
    details: "Choose refined classics, delicate accents, metallic detail, or custom art concepts.",
  },
  {
    title: "Skin Care Rituals",
    icon: GiLotus,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=84",
    price: "From Rs. 2,799",
    duration: "55 min",
    description: "Personalized skin rituals built around calm, glow, and a premium self-care rhythm.",
    details: "A comfort-first approach with product selection that supports your skin preferences.",
  },
  {
    title: "Spa & Relaxation",
    icon: FaHandSparkles,
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=84",
    price: "From Rs. 3,999",
    duration: "90 min",
    description: "Warm, quiet, restorative salon-spa sessions made for slowing down beautifully.",
    details: "Soft aromatics, gentle pressure, and a private rhythm designed around relaxation.",
  },
  {
    title: "Grooming Packages",
    icon: FaUserTie,
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=84",
    price: "From Rs. 2,499",
    duration: "80 min",
    description: "Polished grooming combinations for events, meetings, travel, and everyday care.",
    details: "Hair, beard, skin refresh, and finishing details combined into one calm appointment.",
  },
  {
    title: "Personalized Beauty Consultation",
    icon: FaRegSmileBeam,
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=84",
    price: "From Rs. 999",
    duration: "30 min",
    description: "A one-on-one beauty planning session for style, care, and special occasion clarity.",
    details: "Perfect before bridal bookings, makeovers, or building a personal beauty routine.",
  },
];

export const experienceSteps = [
  {
    title: "Personal Consultation",
    icon: FaHeart,
    description: "We begin with your preferences, comfort, occasion, and the mood you want to carry.",
  },
  {
    title: "Premium Service Selection",
    icon: FaGem,
    description: "Your artist curates the right ritual, products, finish, and timing for your appointment.",
  },
  {
    title: "Relaxing Beauty Ritual",
    icon: GiSparkles,
    description: "Soft lighting, careful pacing, and focused artistry make the service feel calm and personal.",
  },
  {
    title: "Final Styling Moment",
    icon: FaStar,
    description: "The finishing details are refined until your look feels polished, comfortable, and complete.",
  },
];

export const packages = [
  {
    name: "Glow Starter",
    price: "Rs. 4,999",
    duration: "60 min",
    bestFor: "First-time glow rituals",
    features: ["Luxury facial", "Basic hair styling", "Quick skin refresh"],
  },
  {
    name: "Hair Luxe",
    price: "Rs. 6,999",
    duration: "2 hrs",
    bestFor: "Fresh cuts and finish",
    features: ["Style consultation", "Premium hair spa", "Signature blow finish"],
  },
  {
    name: "Bridal Royal",
    price: "Rs. 29,999",
    duration: "4+ hrs",
    bestFor: "Wedding day artistry",
    features: ["Bridal makeup", "Hair styling", "Skin prep", "Draping assistance", "Touch-up guidance"],
    loved: true,
  },
  {
    name: "Party Ready",
    price: "Rs. 8,499",
    duration: "2 hrs",
    bestFor: "Events and evenings",
    features: ["Party makeup", "Hair styling", "Lash finish", "Glow setting"],
  },
  {
    name: "Nail Studio",
    price: "Rs. 3,999",
    duration: "90 min",
    bestFor: "Statement nails",
    features: ["Nail shaping", "Gel finish", "Custom accent art"],
  },
  {
    name: "Complete Makeover",
    price: "Rs. 15,999",
    duration: "3.5 hrs",
    bestFor: "A full beauty reset",
    features: ["Skin ritual", "Hair styling", "Makeup finish", "Nail polish refresh"],
  },
];

export const galleryItems = [
  {
    title: "Champagne Hair Sculpt",
    category: "Hair",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=84",
  },
  {
    title: "Pearl Bridal Finish",
    category: "Bridal",
    image: "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=900&q=84",
  },
  {
    title: "Velvet Evening Glam",
    category: "Makeup",
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=84",
  },
  {
    title: "Rose Detail Nails",
    category: "Nails",
    image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=84",
  },
  {
    title: "Calm Skin Ritual",
    category: "Skin Care",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=84",
  },
  {
    title: "Quiet Spa Glow",
    category: "Spa",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=84",
  },
  {
    title: "Modern Wave Finish",
    category: "Hair",
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=84",
  },
  {
    title: "Soft Gold Eyes",
    category: "Makeup",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=84",
  },
  {
    title: "Minimal Nail Lines",
    category: "Nails",
    image: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=900&q=84",
  },
  {
    title: "Silk Bridal Mood",
    category: "Bridal",
    image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=900&q=84",
  },
  {
    title: "Hydrated Skin Care",
    category: "Skin Care",
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=84",
  },
  {
    title: "Aromatic Spa Rest",
    category: "Spa",
    image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=84",
  },
];

export const transformations = [
  {
    title: "Hair Refresh",
    copy: "From everyday elegance to a glossy event-ready finish.",
    before: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=700&q=84",
    after: "https://images.unsplash.com/photo-1536303158031-c868b371399f?auto=format&fit=crop&w=700&q=84",
  },
  {
    title: "Bridal Look",
    copy: "Soft, composed, and carefully shaped for a meaningful day.",
    before: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=84",
    after: "https://images.unsplash.com/photo-1603217039863-aa0c865404f7?auto=format&fit=crop&w=700&q=84",
  },
  {
    title: "Nail Art",
    copy: "A refined detail that makes the whole look feel considered.",
    before: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=700&q=84",
    after: "https://images.unsplash.com/photo-1610992015793-44b970a67012?auto=format&fit=crop&w=700&q=84",
  },
  {
    title: "Skin Care Glow",
    copy: "A calm skin ritual with a fresh, comfortable finish.",
    before: "https://images.unsplash.com/photo-1589710751893-f9a6770ad71b?auto=format&fit=crop&w=700&q=84",
    after: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=700&q=84",
  },
];

export const team = [
  {
    name: "Aarohi Mehra",
    role: "Senior Hair Artist",
    image: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=700&q=84",
    description: "Known for polished layers, soft movement, and client-first styling plans.",
    tags: ["Cuts", "Color Mood", "Styling"],
  },
  {
    name: "Naina Kapoor",
    role: "Bridal Makeup Expert",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=84",
    description: "Creates graceful bridal looks with a calm, detail-focused appointment flow.",
    tags: ["Bridal", "Draping", "Soft Glam"],
  },
  {
    name: "Ira Sen",
    role: "Skin Care Specialist",
    image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=700&q=84",
    description: "Builds refreshing rituals that prioritize comfort, glow, and consistency.",
    tags: ["Facials", "Rituals", "Care Plans"],
  },
  {
    name: "Kiara Rao",
    role: "Nail Art Designer",
    image: "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=700&q=84",
    description: "Designs delicate metallic lines, modern minimal sets, and art-led nail moments.",
    tags: ["Gel", "Nail Art", "Detailing"],
  },
  {
    name: "Mira Anand",
    role: "Salon Experience Manager",
    image: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=700&q=84",
    description: "Keeps appointments beautifully coordinated, thoughtful, and smooth from arrival.",
    tags: ["Guest Care", "Planning", "Packages"],
  },
];

export const testimonials = [
  {
    name: "Riya S.",
    service: "Bridal Royal",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=84",
    text: "demo 4 made my bridal appointment feel calm, premium, and beautifully organized. The final look was exactly what I wanted.",
  },
  {
    name: "Anika M.",
    service: "Hair Luxe",
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=200&q=84",
    text: "The consultation was thoughtful and the styling felt very personal. I left with a look that felt polished but still like me.",
  },
  {
    name: "Tara P.",
    service: "Luxury Facials",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=84",
    text: "The facial was quiet, comfortable, and beautifully paced. The space has a premium calmness that makes you slow down.",
  },
  {
    name: "Sana K.",
    service: "Nail Studio",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=84",
    text: "My nail art was detailed without feeling too loud. The finish looked elegant for both office days and evening plans.",
  },
  {
    name: "Meera D.",
    service: "Party Ready",
    avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=200&q=84",
    text: "The team understood the event vibe quickly and created a soft-glam look that stayed comfortable all night.",
  },
  {
    name: "Devika R.",
    service: "Spa & Relaxation",
    avatar: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=200&q=84",
    text: "I booked a relaxation session after a long week. It felt warm, organized, and quietly luxurious.",
  },
  {
    name: "Kavya N.",
    service: "Beauty Consultation",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=84",
    text: "The consultation helped me choose a package without pressure. It was clear, friendly, and very premium.",
  },
];

export const stats = [
  { value: 5000, suffix: "+", label: "Happy Clients" },
  { value: 25, suffix: "+", label: "Beauty Services" },
  { value: 12, suffix: "+", label: "Expert Artists" },
  { value: 4.9, suffix: "", label: "Average Rating", decimals: 1 },
  { value: 8, suffix: "+", label: "Years Experience" },
];

export const faqs = [
  {
    question: "Do I need to book an appointment?",
    answer: "Appointments are recommended so the demo 4 team can reserve the right artist, room, and timing for your service.",
  },
  {
    question: "Do you provide bridal packages?",
    answer: "Yes. demo 4 includes bridal makeup, hair styling, skin prep, draping assistance, and touch-up guidance in selected bridal packages.",
  },
  {
    question: "Can I choose my preferred stylist?",
    answer: "Yes. You can request a preferred stylist while booking, and the team will align availability where possible.",
  },
  {
    question: "Are services customizable?",
    answer: "Yes. Every appointment starts with a personal consultation so services can match your occasion, comfort, and desired finish.",
  },
  {
    question: "Is this a real salon website?",
    answer: "This is a demo website concept created for presentation purposes.",
  },
  {
    question: "Can I use this as a demo project?",
    answer: "Yes. The website is built as a polished demo concept for showcasing a premium salon and beauty parlour experience.",
  },
];

export const contactCards = [
  {
    icon: FaMapMarkerAlt,
    label: "Address",
    value: "Luxury Avenue, Beauty District, India",
  },
  {
    icon: FaPhoneAlt,
    label: "Phone",
    value: "+91 00000 00000",
  },
  {
    icon: FaEnvelope,
    label: "Email",
    value: "hello@demo4salon.com",
  },
  {
    icon: FaClock,
    label: "Timings",
    value: "Mon-Sat: 10 AM - 8 PM | Sunday: 11 AM - 6 PM",
  },
];

export const socialLinks = [
  { label: "WhatsApp", icon: FaWhatsapp, href: "https://wa.me/910000000000" },
  { label: "Instagram", icon: FaInstagram, href: "https://instagram.com/" },
];

export const footerServices = ["Hair Styling", "Bridal Makeup", "Luxury Facials", "Nail Art Studio", "Spa & Relaxation"];

export const categories = ["All", "Hair", "Makeup", "Nails", "Skin Care", "Bridal", "Spa"];

export const serviceOptions = services.map((service) => service.title);
