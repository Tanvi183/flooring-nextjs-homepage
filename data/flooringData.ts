import { Material, Product, RealHome } from "@/types";

export const materials: Material[] = [
  {
    id: "spc",
    number: "01",
    name: "SPC Flooring",
    subtitle: "Strength meets everyday style.",
    description: "A rigid, stable core with beautiful wood-inspired finishes for busy modern spaces.",
    tag: "Best for busy homes",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
    texture: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "wood",
    number: "02",
    name: "Wooden Flooring",
    subtitle: "Natural character. Lasting warmth.",
    description: "Bring timeless grain, rich tones and an inviting natural feel into your space.",
    tag: "Natural elegance",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    texture: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "pvc",
    number: "03",
    name: "PVC Flooring",
    subtitle: "Practical design, made simple.",
    description: "Versatile, easy-care flooring styles for residential and commercial projects.",
    tag: "Smart everyday value",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
    texture: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=85",
  },
];

export const products: Product[] = [
  {
    name: "Nordic Oak",
    material: "SPC",
    tone: "Light oak",
    room: "Living room",
    price: "৳ — / sq.ft.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
    label: "Bestseller",
  },
  {
    name: "Natural Walnut",
    material: "Wooden",
    tone: "Warm brown",
    room: "Bedroom",
    price: "৳ — / sq.ft.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
    label: "Natural finish",
  },
  {
    name: "Stone Beige",
    material: "PVC",
    tone: "Neutral",
    room: "Commercial",
    price: "৳ — / sq.ft.",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=85",
    label: "Easy care",
  },
  {
    name: "Smoked Ash",
    material: "SPC",
    tone: "Deep tone",
    room: "Living room",
    price: "৳ — / sq.ft.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
    label: "Modern classic",
  },
];

export const realHomes: RealHome[] = [
  {
    id: "dulcie",
    name: "Dulcie",
    handle: "@dulciebuttons",
    rating: "5.0/5",
    room: "Living & Hallway",
    review:
      "We purchased the Nordic Oak Herringbone and loved it so much we laid it throughout the ground floor for consistency. It's warm underfoot, hard-wearing, and effortless to clean — ideal with a dog! Family and friends have paid so many compliments.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    product: {
      name: "Nordic Oak SPC Herringbone",
      category: "SPC Flooring",
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=300&q=85",
      link: "#products",
    },
  },
  {
    id: "abi",
    name: "Abi & Dan",
    handle: "@knocking.on.yellows.door",
    rating: "5.0/5",
    room: "Victorian Townhouse",
    review:
      "We came across this after searching everywhere for an authentic herringbone with subtle grain. Stories flooring inspiration convinced us. It brought timeless warmth and character to our home. The quality is exceptional.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    product: {
      name: "Natural Walnut Engineered Oak",
      category: "Wooden Flooring",
      image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=300&q=85",
      link: "#products",
    },
  },
  {
    id: "sophie",
    name: "Sophie M.",
    handle: "@thecotswoldhome",
    rating: "5.0/5",
    room: "Open-Plan Kitchen",
    review:
      "Spill-resistant, durable, and visually indistinguishable from natural stone and wood. With two busy kids and daily cooking, it has held up remarkably without a single scuff. Ordering samples first made deciding effortless.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    product: {
      name: "Stone Beige Rigid Luxury Planks",
      category: "PVC Flooring",
      image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=300&q=85",
      link: "#products",
    },
  },
  {
    id: "liam",
    name: "Liam & Tara",
    handle: "@loftlife_ldn",
    rating: "5.0/5",
    room: "Urban Loft Bedroom",
    review:
      "The deep smoked tone gives our master bedroom a quiet luxury feel like a boutique hotel. The click-lock installation was quick and clean. Easily the best renovation decision we made.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",
    product: {
      name: "Smoked Ash SPC Ultra-Plank",
      category: "SPC Flooring",
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=300&q=85",
      link: "#products",
    },
  },
];

export const rooms = ["All spaces", "Living room", "Bedroom", "Kitchen", "Commercial"];

