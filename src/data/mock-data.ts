export interface PgListing {
  id: number;
  name: string;
  price: number;
  location: string;
  area: string;
  description: string;
  amenities: string[];
  images: string[];
  roomType: string;
  gender: "Male" | "Female" | "Unisex";
  rating: number;
  reviews: number;
  availableRooms: number;
  featured: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  text: string;
  location: string;
  avatar: string;
}

export interface Amenity {
  name: string;
  icon: string;
}

export const BUSINESS = {
  name: "Aryan Twin Towers PG Services",
  owner: "Checking",
  phone: "+91-8947006259",
  email: "saurabhchatline@gmail.com",
  whatsapp: "918947006259",
  address: "411057, Phase 1, Hinjawadi Rajiv Gandhi Infotech Park, Hinjawadi, Pune, Maharashtra 411057",
  city: "Pune",
  state: "Maharashtra",
  country: "India",
  mapsLink: "https://share.google/upGsHyZxjUmp2Ms7c",
  mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.536278396898!2d73.7075!3d18.5912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDM1JzI4LjMiTiA3M8KwNDInMjcuMCJF!5e0!3m2!1sen!2sin!4v1234567890",
};

export const pgListings: PgListing[] = [
  {
    id: 1,
    name: "Aryan Twin Towers - Premium Suite",
    price: 12000,
    location: "Hinjawadi, Pune",
    area: "Hinjawadi Phase 1",
    description: "Experience premium living at our flagship property in the heart of Hinjawadi IT Park. Fully furnished rooms with modern amenities, high-speed WiFi, and 24/7 security. Perfect for IT professionals seeking comfort and convenience.",
    amenities: ["WiFi", "AC", "Laundry", "Meals", "Parking", "Power Backup", "CCTV", "Housekeeping"],
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1586105251261-72a756497a11?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
    ],
    roomType: "Single",
    gender: "Unisex",
    rating: 4.8,
    reviews: 124,
    availableRooms: 3,
    featured: true,
  },
  {
    id: 2,
    name: "Aryan Twin Towers - Deluxe Double",
    price: 8500,
    location: "Hinjawadi, Pune",
    area: "Hinjawadi Phase 1",
    description: "Spacious double sharing rooms with attached bathrooms, study tables, and wardrobes. Located just 5 minutes from major IT companies. Includes home-style meals and all essential amenities.",
    amenities: ["WiFi", "AC", "Meals", "Laundry", "Power Backup", "Gym", "CCTV"],
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=800&h=600&fit=crop",
    ],
    roomType: "Double",
    gender: "Male",
    rating: 4.6,
    reviews: 98,
    availableRooms: 5,
    featured: true,
  },
  {
    id: 3,
    name: "Aryan Heights - Ladies Special",
    price: 9000,
    location: "Wakad, Pune",
    area: "Wakad",
    description: "A safe and comfortable PG exclusively for working women. Features include biometric entry, CCTV surveillance, and a dedicated warden. Well-connected to Hinjawadi IT Park via public transport.",
    amenities: ["WiFi", "AC", "Meals", "Laundry", "Power Backup", "CCTV", "Security Guard", "Housekeeping"],
    images: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&h=600&fit=crop",
    ],
    roomType: "Double",
    gender: "Female",
    rating: 4.7,
    reviews: 85,
    availableRooms: 4,
    featured: true,
  },
  {
    id: 4,
    name: "Aryan Studio - Budget Friendly",
    price: 5500,
    location: "Baner, Pune",
    area: "Baner",
    description: "Affordable triple sharing rooms ideal for students and freshers. Clean, well-maintained spaces with basic amenities. Close to Baner's food joints and entertainment hubs.",
    amenities: ["WiFi", "Meals", "Laundry", "Power Backup", "CCTV"],
    images: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1598928506311-c55ez633a2a1?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=600&fit=crop",
    ],
    roomType: "Triple",
    gender: "Male",
    rating: 4.3,
    reviews: 67,
    availableRooms: 8,
    featured: false,
  },
  {
    id: 5,
    name: "Aryan Executive Residency",
    price: 15000,
    location: "Aundh, Pune",
    area: "Aundh",
    description: "Our most premium offering with private rooms, en-suite bathrooms, mini fridge, and work desks. Designed for senior professionals who value privacy and luxury in their accommodation.",
    amenities: ["WiFi", "AC", "Meals", "Laundry", "Parking", "Power Backup", "Gym", "CCTV", "Housekeeping", "Mini Fridge"],
    images: [
      "https://images.unsplash.com/photo-1522771739025-28c632e87305?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1630699144867-37acec97df5a?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=800&h=600&fit=crop",
    ],
    roomType: "Single",
    gender: "Unisex",
    rating: 4.9,
    reviews: 42,
    availableRooms: 2,
    featured: true,
  },
  {
    id: 6,
    name: "Aryan Comfort Zone - Sharing",
    price: 4500,
    location: "Hinjawadi, Pune",
    area: "Hinjawadi Phase 2",
    description: "Value-for-money sharing accommodation near Hinjawadi Phase 2. Four-sharing rooms with all basic amenities, home-cooked meals, and a friendly community atmosphere.",
    amenities: ["WiFi", "Meals", "Laundry", "Power Backup", "CCTV"],
    images: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560185127-bdf0e5d0d01c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop",
    ],
    roomType: "Sharing",
    gender: "Male",
    rating: 4.2,
    reviews: 112,
    availableRooms: 10,
    featured: false,
  },
  {
    id: 7,
    name: "Aryan Garden View - Premium",
    price: 10500,
    location: "Wakad, Pune",
    area: "Wakad",
    description: "Beautiful garden-facing rooms in a tranquil setting. Single occupancy rooms with premium furnishings, daily housekeeping, and a recreation room. Perfect for those who appreciate a peaceful living environment.",
    amenities: ["WiFi", "AC", "Meals", "Laundry", "Parking", "Power Backup", "CCTV", "Recreation Room"],
    images: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?w=800&h=600&fit=crop",
    ],
    roomType: "Single",
    gender: "Unisex",
    rating: 4.5,
    reviews: 73,
    availableRooms: 3,
    featured: false,
  },
  {
    id: 8,
    name: "Aryan Ladies Nest - Double",
    price: 7500,
    location: "Baner, Pune",
    area: "Baner",
    description: "Comfortable and secure PG exclusively for women. Double occupancy rooms with modern interiors, attached bathrooms, and a fully equipped common kitchen. Located in the vibrant Baner neighbourhood.",
    amenities: ["WiFi", "AC", "Meals", "Laundry", "Power Backup", "CCTV", "Security Guard", "Kitchen"],
    images: [
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1598928506311-c55ez633a2a1?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1594563703937-fdc4d3fc572e?w=800&h=600&fit=crop",
    ],
    roomType: "Double",
    gender: "Female",
    rating: 4.6,
    reviews: 56,
    availableRooms: 6,
    featured: false,
  },
  {
    id: 9,
    name: "Aryan Elite - Furnished Studio",
    price: 13500,
    location: "Aundh, Pune",
    area: "Aundh",
    description: "Fully furnished studio-style rooms with kitchenette, private bathroom, and balcony. Ideal for professionals who want independence with the convenience of PG services.",
    amenities: ["WiFi", "AC", "Parking", "Power Backup", "CCTV", "Housekeeping", "Kitchenette", "Balcony"],
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1586105251261-72a756497a11?w=800&h=600&fit=crop",
    ],
    roomType: "Single",
    gender: "Unisex",
    rating: 4.7,
    reviews: 38,
    availableRooms: 2,
    featured: true,
  },
  {
    id: 10,
    name: "Aryan Budget Stay - Triple",
    price: 4000,
    location: "Hinjawadi, Pune",
    area: "Hinjawadi Phase 3",
    description: "Our most affordable option for budget-conscious tenants. Triple sharing rooms with clean beds, shared bathrooms, and nutritious meals. Walking distance from Hinjawadi Phase 3 IT companies.",
    amenities: ["WiFi", "Meals", "Laundry", "Power Backup"],
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&h=600&fit=crop",
    ],
    roomType: "Triple",
    gender: "Male",
    rating: 4.0,
    reviews: 145,
    availableRooms: 12,
    featured: false,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    rating: 5,
    text: "Best PG in Hinjawadi! The rooms are clean, food is amazing, and the staff is super helpful. I've been living here for over a year and wouldn't change a thing.",
    location: "Software Engineer, Infosys",
    avatar: "RS",
  },
  {
    id: 2,
    name: "Priya Patel",
    rating: 5,
    text: "As a woman working in IT, safety was my top priority. Aryan Twin Towers provides excellent security with CCTV and biometric access. The home-cooked meals remind me of my mom's cooking!",
    location: "Data Analyst, TCS",
    avatar: "PP",
  },
  {
    id: 3,
    name: "Amit Kumar",
    rating: 4,
    text: "Great value for money. The WiFi is fast, rooms are well-maintained, and the location is perfect for anyone working in Hinjawadi. Highly recommended!",
    location: "DevOps Engineer, Wipro",
    avatar: "AK",
  },
  {
    id: 4,
    name: "Sneha Reddy",
    rating: 5,
    text: "I moved here from Hyderabad and Aryan PG made the transition so smooth. The community here is wonderful, and I've made lifelong friends. The management is responsive and caring.",
    location: "UX Designer, Cognizant",
    avatar: "SR",
  },
  {
    id: 5,
    name: "Vikram Singh",
    rating: 4,
    text: "Shifted here 6 months ago. The room quality and cleanliness is top-notch. The gym facility is a great bonus. Only wish the parking space was a bit bigger.",
    location: "Product Manager, Persistent",
    avatar: "VS",
  },
];

export const amenitiesList: Amenity[] = [
  { name: "High-Speed WiFi", icon: "wifi" },
  { name: "Air Conditioning", icon: "snowflake" },
  { name: "Home-Style Meals", icon: "utensils" },
  { name: "Laundry Service", icon: "shirt" },
  { name: "Parking Space", icon: "car" },
  { name: "Power Backup", icon: "zap" },
  { name: "CCTV Security", icon: "shield-check" },
  { name: "Housekeeping", icon: "sparkles" },
  { name: "Gym Access", icon: "dumbbell" },
  { name: "Recreation Room", icon: "gamepad-2" },
  { name: "24/7 Water Supply", icon: "droplets" },
  { name: "Kitchen Access", icon: "cooking-pot" },
];
