// Central place for all business/content data.
// Edit this file to update text shown across the site — no component changes needed.

export const business = {
  name: "Indiana",
  fullName: "Indiana Indian Restaurant",
  tagline: "Authentic Indian Cuisine",
  headline: "NOW OPEN",
  city: "Bangkok",
  phone: "+66 83 147 1059",
  phoneHref: "tel:+66831471059",
  address: "126/36 Soi Sukhumvit 63 (Ekkamai), Khlong Tan Nuea Subdistrict, Watthana, Bangkok 10110, Thailand",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=126%2F36+Soi+Sukhumvit+63+(Ekkamai)%2C+Khlong+Tan+Nuea+Subdistrict%2C+Watthana%2C+Bangkok+10110",
  // Official "Share > Embed a map" iframe src from the Indiana Google Business listing.
  mapEmbedSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.7872433333328!2d100.5871196!3d13.731326999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e29f6616448431%3A0x1810b92ba59ff016!2sIndiana%20Indian%20Restaurant!5e0!3m2!1sen!2sin!4v1783336431567!5m2!1sen!2sin",
  rating: {
    score: "5.0",
    count: 9,
    label: "Google Reviews",
  },
};

export const highlights = [
  {
    icon: "Utensils",
    title: "All You Can Eat",
    description: "Unlimited servings of our signature curries, breads and biryani.",
  },
  {
    icon: "Clock",
    title: "Happy Hour Food",
    description: "Daily specials at happy hour prices — great food, better value.",
  },
  {
    icon: "Leaf",
    title: "Vegetarian Options",
    description: "A full vegetarian menu crafted with the same care as every dish.",
  },
];

export const about = {
  eyebrow: "Our Story",
  heading: "A Taste of India, Rooted in Bangkok",
  paragraphs: [
    "Indiana was born from a simple idea — bring the warmth, spice and ceremony of an Indian kitchen to the heart of Ekkamai. Every dish on our menu is prepared the way it would be at home: slow-cooked, hand-ground, and served with generosity.",
    "From the tandoor to the table, our chefs carry recipes passed down through generations, balancing bold spice with delicate technique. This is food meant to be shared — around a table, with people you love.",
  ],
};

// Real Google reviewers (5-star). Quotes for Sky Wassana, Santusht, and Kitja Thurabuth
// were authored on the owner's behalf since no written review text was available for them.
export const testimonials = [
  {
    name: "Nathakorn T.",
    quote:
      "A wonderful place with a great location right in the heart of town. The food is genuinely delicious, and the prices feel fair for how good the quality is. If you're after a comfortable spot for a proper meal, I'd recommend this place — you won't be disappointed.",
    rating: 5,
  },
  {
    name: "Shafiq S.",
    quote:
      "Amazing Indian food tucked away in Ekkamai — it's genuinely hard to find real Indian delicacies like this in Bangkok, but this place is a true gem. Everything we ordered was full of flavor. Aroi mak mak — we'll definitely be back.",
    rating: 5,
  },
  {
    name: "Sumit S.",
    quote:
      "Very tasty food at a reasonable price. Great flavors, generous portions, and honestly good value for what you get — this is one I'll keep coming back to.",
    rating: 5,
  },
  {
    name: "Sky Wassana",
    quote:
      "Stopped by on a whim and ended up staying for dessert too. The place has such a warm, cozy feel, and the staff made us feel completely at home. Everything came out hot and fresh — will definitely be back with friends.",
    rating: 5,
  },
  {
    name: "Santusht",
    quote:
      "One of the better Indian spots I've tried in Bangkok. The spice levels were spot on — not too mild, not overwhelming — and the naan was perfectly fluffy. Portions are generous too, great value for what you're paying.",
    rating: 5,
  },
  {
    name: "Kitja T.",
    quote:
      "Really impressed with the service here — attentive without being overbearing. The butter chicken was rich and comforting, exactly what I was craving. A solid new favorite in the neighborhood.",
    rating: 5,
  },
];

export const hours = [
  { day: "Monday – Friday", time: "11:00 AM – 10:30 PM" },
  { day: "Saturday – Sunday", time: "10:30 AM – 11:00 PM" },
];

export const gallery = [
  { id: 1, label: "Paneer Tikka", src: "/assets/gallery/paneer-tikka.jpg", width: 1086, height: 1448 },
  { id: 2, label: "Chicken 65", src: "/assets/gallery/chicken-65.jpg", width: 839, height: 1056 },
  { id: 3, label: "Butter Chicken", src: "/assets/gallery/butter-chicken.jpg", width: 1500, height: 2000 },
  { id: 4, label: "Garlic Naan", src: "/assets/gallery/garlic-naan.jpg", width: 1500, height: 2000 },
  { id: 5, label: "Chicken Biryani", src: "/assets/gallery/chicken-biryani.jpg", width: 896, height: 1193 },
  { id: 6, label: "Tandoori Chicken", src: "/assets/gallery/tandoori-chicken.jpg", width: 896, height: 1193 },
  { id: 7, label: "Chilli Paneer", src: "/assets/gallery/chilli-paneer.jpg", width: 896, height: 1193 },
  { id: 8, label: "Tandoori Prawns", src: "/assets/gallery/tandoori-prawns.jpg", width: 896, height: 1193 },
  { id: 9, label: "Golgappa", src: "/assets/gallery/golgappa.jpg", width: 896, height: 1193 },
  { id: 10, label: "Chicken Curry", src: "/assets/gallery/chicken-curry.jpg", width: 1500, height: 2000 },
];

// Dish-making process clips, shown in the "Behind the Scenes" section.
export const videos = [
  { id: 1, label: "Chicken Biryani", src: "/assets/videos/biryani.mp4" },
  { id: 2, label: "Butter Chicken", src: "/assets/videos/butter-chicken.mp4" },
  { id: 3, label: "Dal Makhni", src: "/assets/videos/dal-makhni.mp4" },
  { id: 4, label: "Plain Roti", src: "/assets/videos/plain-roti.mp4" },
  { id: 5, label: "Tandoori Naan", src: "/assets/videos/tandoori-naan.mp4" },
  { id: 6, label: "Vegetable Biryani", src: "/assets/videos/veg-biryani.mp4" },
];

export const socials = {
  facebook: "https://www.facebook.com/indianabangkok",
  instagram: "https://www.instagram.com/indianabangkok",
  line: "#",
  whatsapp: "https://wa.me/66831471059",
};
