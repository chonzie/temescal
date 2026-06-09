import type {
  Category,
  Festival,
  FoodEvent,
  Tag,
  Vendor,
  Venue,
} from "../types";

export const festival: Festival = {
  name: "Taste of Temescal",
  tagline: "Two days of flavor in Oakland's tastiest neighborhood.",
  location: "Temescal District, Oakland, CA",
  startDate: "2026-06-13",
  endDate: "2026-06-14",
  website: "https://tasteoftemescal.example",
};

export const categories: Category[] = [
  { id: 1, name: "Tastings", color: "#d2691e", description: "Sample signature dishes from local kitchens." },
  { id: 2, name: "Chef Demos", color: "#c0392b", description: "Watch chefs cook live and steal their secrets." },
  { id: 3, name: "Pop-ups", color: "#8e44ad", description: "Limited-run kitchens you won't find anywhere else." },
  { id: 4, name: "Market", color: "#27ae60", description: "Makers, farmers, and pantry goods to take home." },
  { id: 5, name: "Live Music", color: "#2980b9", description: "Local bands and DJs all weekend long." },
  { id: 6, name: "Workshops", color: "#e08a2e", description: "Hands-on classes for curious eaters." },
];

const cat = (id: number) => categories.find((c) => c.id === id)!;

export const tags: Tag[] = [
  { id: 1, name: "vegan", color: "#27ae60" },
  { id: 2, name: "spicy", color: "#c0392b" },
  { id: 3, name: "gluten-free", color: "#d2691e" },
  { id: 4, name: "kid-friendly", color: "#2980b9" },
  { id: 5, name: "dessert", color: "#d6336c" },
  { id: 6, name: "vegetarian", color: "#16a085" },
  { id: 7, name: "21+", color: "#8e44ad" },
  { id: 8, name: "local-favorite", color: "#e08a2e" },
  { id: 9, name: "savory", color: "#b9770e" },
  { id: 10, name: "sweet", color: "#d6336c" },
  { id: 11, name: "beverage", color: "#2980b9" },
  { id: 12, name: "music", color: "#8e44ad" },
  { id: 13, name: "alcohol", color: "#7b241c" },
];

const tg = (...ids: number[]) => tags.filter((t) => ids.includes(t.id));

export const vendors: Vendor[] = [
  { id: 1, name: "47Hundred", cuisine: "New American", blurb: "Seasonal small plates from the corner of 47th.", logoColor: "#c0392b" },
  { id: 2, name: "51 & Tel Cocktail Bar", cuisine: "Cocktails", blurb: "Craft cocktails at 51st & Telegraph.", logoColor: "#8e44ad" },
  { id: 3, name: "9 Julio Empanada Kitchen", cuisine: "Argentine Empanadas", blurb: "Hand-folded empanadas baked to order.", logoColor: "#e08a2e" },
  { id: 4, name: "Addis Restaurant", cuisine: "Ethiopian", blurb: "Injera and simmered wots for the table.", logoColor: "#b9770e" },
  { id: 5, name: "Asmara Restaurant", cuisine: "Eritrean", blurb: "East African classics since 1985.", logoColor: "#a0522d" },
  { id: 6, name: "Bird & Buffalo Thai Soul Food", cuisine: "Thai", blurb: "Fried chicken meets Thai soul food.", logoColor: "#d2691e" },
  { id: 7, name: "Burma Bites", cuisine: "Burmese", blurb: "Tea-leaf salad and curries to go.", logoColor: "#e08a2e" },
  { id: 8, name: "Cafe Eritrea D'Afrique", cuisine: "Eritrean", blurb: "Spiced coffee and zigni.", logoColor: "#6d4c41" },
  { id: 9, name: "Clove and Hoof", cuisine: "Butcher & BBQ", blurb: "Whole-animal butchery and smoked meats.", logoColor: "#7b241c" },
  { id: 10, name: "Couchdate", cuisine: "Coffee & Vintage", blurb: "Espresso among the vintage furniture.", logoColor: "#2980b9" },
  { id: 11, name: "Curbside Creamery", cuisine: "Ice Cream", blurb: "Small-batch scoops and ice-cream sandwiches.", logoColor: "#d6336c" },
  { id: 12, name: "Dax Lee's Part Deux", cuisine: "Korean", blurb: "Korean comfort bowls, take two.", logoColor: "#c0392b" },
  { id: 13, name: "Debonair Hair Studio", cuisine: "Pop-up Snacks", blurb: "Salon by day, snack pop-up by night.", logoColor: "#16a085" },
  { id: 14, name: "Down at Lulus", cuisine: "Salon & Treats", blurb: "Sweet treats from the salon stoop.", logoColor: "#d6336c" },
  { id: 15, name: "Fathers Brewing", cuisine: "Beer", blurb: "Small-batch ales brewed in the East Bay.", logoColor: "#16a085" },
  { id: 16, name: "FOB Kitchen", cuisine: "Filipino", blurb: "Lumpia, adobo, and ube everything.", logoColor: "#8e44ad" },
  { id: 17, name: "Go fresh", cuisine: "Produce Market", blurb: "East Bay farm produce by the crate.", logoColor: "#27ae60" },
  { id: 18, name: "Good Times", cuisine: "Bar Bites", blurb: "Neighborhood bar with a griddle.", logoColor: "#2c3e50" },
  { id: 19, name: "It's Your Move Games", cuisine: "Snacks & Games", blurb: "Board games and bottomless popcorn.", logoColor: "#2980b9" },
  { id: 20, name: "La Calaca Loca", cuisine: "Mexican", blurb: "Mole, tacos, and aguas frescas.", logoColor: "#c0392b" },
  { id: 21, name: "Longman's", cuisine: "Noodles", blurb: "Hand-pulled lo mein and dumplings.", logoColor: "#d2691e" },
  { id: 22, name: "Mariposa Baking Co", cuisine: "Gluten-Free Bakery", blurb: "Gluten-free breads and pastries.", logoColor: "#d2691e" },
  { id: 23, name: "Mesa Maguey", cuisine: "Mezcal & Oaxacan", blurb: "Agave spirits and Oaxacan plates.", logoColor: "#8e44ad" },
  { id: 24, name: "Monster Pho", cuisine: "Vietnamese", blurb: "Steaming bowls of pho and banh mi.", logoColor: "#c0392b" },
  { id: 25, name: "Mother Tongue Coffee", cuisine: "Coffee", blurb: "Single-origin pour-overs born in Temescal.", logoColor: "#6d4c41" },
  { id: 26, name: "Pickle Athletics", cuisine: "Pickles & Ferments", blurb: "Crunchy pickles and brine sodas.", logoColor: "#27ae60" },
  { id: 27, name: "Pizza Ponte", cuisine: "Pizza", blurb: "Roman-style pizza al taglio.", logoColor: "#e08a2e" },
  { id: 28, name: "Pizzaiolo", cuisine: "Cal-Italian", blurb: "Blistered sourdough pies from the corner oven.", logoColor: "#8e44ad" },
  { id: 29, name: "Pony Salon", cuisine: "Salon Pop-up", blurb: "Snacks and sips at the salon.", logoColor: "#d6336c" },
  { id: 30, name: "Root'd in the 510", cuisine: "Plant-Based", blurb: "Vegan soul food, Oakland grown.", logoColor: "#27ae60" },
  { id: 31, name: "Sapphire Hill Winery", cuisine: "Wine", blurb: "Sonoma pours at the tasting bar.", logoColor: "#7d3c98" },
  { id: 32, name: "Shoe Palace", cuisine: "Merch & Snacks", blurb: "Kicks, swag, and street snacks.", logoColor: "#2c3e50" },
  { id: 33, name: "Smokin' Woods BBQ", cuisine: "BBQ", blurb: "Wood-smoked brisket and ribs.", logoColor: "#7b241c" },
  { id: 34, name: "Tallboy", cuisine: "Beer & Bites", blurb: "Cans, comfort food, and TVs.", logoColor: "#16a085" },
  { id: 35, name: "Taqueria La Venganza", cuisine: "Tacos", blurb: "Street tacos and house masa tortillas.", logoColor: "#c0392b" },
  { id: 36, name: "Temescal Brewing", cuisine: "Beer", blurb: "Neighborhood taproom pouring hazy IPAs.", logoColor: "#16a085" },
  { id: 37, name: "Umami Mart", cuisine: "Japanese Bar Goods", blurb: "Sake, beer, and Japanese snacks.", logoColor: "#2980b9" },
  { id: 38, name: "Winky Dinky Dogs", cuisine: "Hot Dogs", blurb: "Loaded dogs and crinkle fries.", logoColor: "#e08a2e" },
  { id: 39, name: "Temescal Arts Community- TACO", cuisine: "Arts & Eats", blurb: "Community art space with food trucks.", logoColor: "#8e44ad" },
  { id: 40, name: "The Avenue", cuisine: "Bar & Music", blurb: "Live bands and stiff pours.", logoColor: "#2c3e50" },
  { id: 41, name: "The Sanctuary", cuisine: "Music Venue", blurb: "Intimate sets all weekend.", logoColor: "#6d4c41" },
];

const vd = (id: number) => vendors.find((v) => v.id === id)!;

export const venues: Venue[] = [
  { id: 1, name: "Main Stage Plaza", address: "49th & Telegraph Ave", x: 50, y: 22 },
  { id: 2, name: "Telegraph Tasting Tent", address: "4801 Telegraph Ave", x: 28, y: 40 },
  { id: 3, name: "Alley Pop-up Court", address: "Temescal Alley", x: 70, y: 38 },
  { id: 4, name: "49th Street Market", address: "49th St Plaza", x: 38, y: 65 },
  { id: 5, name: "Demo Kitchen Pavilion", address: "5008 Telegraph Ave", x: 64, y: 60 },
  { id: 6, name: "Brewers' Corner", address: "4115 Telegraph Ave", x: 20, y: 72 },
  { id: 7, name: "Sweet Stop", address: "482 49th St", x: 80, y: 70 },
  { id: 8, name: "Workshop Loft", address: "Temescal Works", x: 56, y: 85 },
];

export const venueById = (id: number) => venues.find((v) => v.id === id)!;

const D1 = "2026-06-13";
const D2 = "2026-06-14";

function ev(
  id: number,
  title: string,
  description: string,
  kind: FoodEvent["kind"],
  vendorId: number,
  categoryId: number,
  venueId: number,
  date: string,
  start: string,
  end: string,
  price: FoodEvent["price"],
  tagIds: number[],
  featured = false,
): FoodEvent {
  const startTime = `${date}T${start}:00`;
  const endTime = `${date}T${end}:00`;
  const durationMinutes = Math.round(
    (new Date(endTime).getTime() - new Date(startTime).getTime()) / 60000,
  );
  return {
    id,
    title,
    description,
    kind,
    vendor: vd(vendorId),
    category: cat(categoryId),
    tags: tg(...tagIds),
    venueId,
    startTime,
    endTime,
    durationMinutes,
    price,
    featured,
    links: [],
  };
}

export const events: FoodEvent[] = [
  // ---- Day 1 ----
  ev(1, "Pour-over Wake-up", "Start the day with a guided tasting of three single-origin coffees.", "tasting", 25, 1, 2, D1, "09:00", "09:45", "included", [6, 8, 11], true),
  ev(2, "Sourdough & Pickle Spread", "Fresh-milled sourdough paired with house pickles and spreads.", "tasting", 22, 1, 2, D1, "09:30", "10:15", "included", [6, 9]),
  ev(3, "Masa from Scratch", "Watch tortillas pressed and griddled to order on the demo line.", "demo", 35, 2, 5, D1, "10:00", "10:45", "free", [3, 8, 9], true),
  ev(4, "Tea-Leaf Salad Toss", "The Burma Bites classic, tossed and explained tableside.", "tasting", 7, 1, 2, D1, "10:30", "11:15", "included", [6, 8, 9]),
  ev(5, "Karaage Crunch Lab", "Side-by-side tasting of classic and vegan fried chicken.", "tasting", 6, 1, 2, D1, "11:00", "11:45", "included", [2, 9]),
  ev(6, "Farmers' Market Opens", "Browse stalls from East Bay farmers and makers.", "market", 17, 4, 4, D1, "11:00", "16:00", "free", [1, 4, 8]),
  ev(7, "Mac & Cheese Throwdown", "Five comfort-food recipes go head-to-head — you vote.", "tasting", 9, 1, 2, D1, "12:00", "12:45", "included", [6, 4, 9], true),
  ev(8, "Wood-Oven Paella", "Saffron rice and seafood cooked over open flame.", "demo", 1, 2, 5, D1, "12:30", "13:30", "included", [3, 2, 9]),
  ev(9, "Hazy IPA Flight", "Four pours straight from the neighborhood taproom.", "tasting", 36, 1, 6, D1, "13:00", "13:45", "included+", [7, 8, 11, 13]),
  ev(10, "Alley Dumpling Pop-up", "A one-weekend-only dumpling kitchen in Temescal Alley.", "popup", 21, 3, 3, D1, "13:00", "15:00", "included", [2, 8, 9]),
  ev(11, "Sourdough Pizza Live", "Blistered pies pulled from the corner oven every 10 minutes.", "demo", 28, 2, 5, D1, "14:00", "15:00", "included", [6, 9]),
  ev(12, "Knife Skills 101", "A hands-on basics class — bring your curiosity, knives provided.", "workshop", 9, 6, 8, D1, "14:00", "15:00", "included+", [8, 9]),
  ev(13, "Scoop Social", "Small-batch ice cream sandwiches built to order.", "tasting", 11, 1, 7, D1, "15:00", "15:45", "included", [5, 4, 6, 10], true),
  ev(14, "Mole Masterclass", "La Calaca Loca breaks down a 20-ingredient mole.", "demo", 20, 2, 5, D1, "15:30", "16:30", "included+", [2, 3, 9]),
  ev(15, "Afro-Funk on the Plaza", "Live brass and funk to close out the afternoon.", "music", 40, 5, 1, D1, "16:00", "18:00", "free", [4, 8, 12], true),
  ev(16, "Sunset Beer Garden", "Last call flights and snacks as the sun goes down.", "tasting", 15, 1, 6, D1, "17:00", "18:30", "included", [7, 11, 13]),

  // ---- Day 2 ----
  ev(17, "Cold Brew Clinic", "Dial in cold brew at home with the Mother Tongue team.", "workshop", 25, 6, 8, D2, "09:30", "10:30", "included+", [1, 6, 11], true),
  ev(18, "Pastry Pull-Apart", "Warm laminated pastries fresh from the oven.", "tasting", 22, 1, 2, D2, "10:00", "10:45", "included", [5, 6, 10]),
  ev(19, "Vegan Karaage Lab", "Bird & Buffalo's plant-based fried chicken, explained.", "demo", 6, 2, 5, D2, "10:30", "11:15", "free", [1, 2, 9], true),
  ev(20, "Burmese Curry Tasting", "Three regional curries with coconut rice.", "tasting", 7, 1, 2, D2, "11:00", "11:45", "included", [2, 3, 9]),
  ev(21, "Market Day Two", "Final-day deals from farmers and makers.", "market", 17, 4, 4, D2, "11:00", "16:00", "free", [1, 4, 8]),
  ev(22, "Kids' Pizza Party", "Little chefs top and bake their own mini pies.", "workshop", 27, 6, 8, D2, "11:30", "12:30", "included", [4, 6, 9]),
  ev(23, "Paella for a Crowd", "A giant communal pan, served by the plate.", "tasting", 1, 1, 2, D2, "12:00", "13:00", "included", [3, 2, 9], true),
  ev(24, "Taco Pop-up", "A secret-menu taco kitchen in the alley.", "popup", 35, 3, 3, D2, "12:00", "14:00", "included", [2, 8, 9]),
  ev(25, "Cheese-Pull Showdown", "The gooiest mac & cheese, judged live.", "demo", 9, 2, 5, D2, "12:30", "13:15", "included", [6, 4, 9]),
  ev(26, "Pickling Workshop", "Take home a jar of quick pickles you make yourself.", "workshop", 26, 6, 8, D2, "13:00", "14:00", "included+", [1, 6, 9]),
  ev(27, "Brewers' Q&A Flight", "Meet the brewers over a guided four-beer flight.", "tasting", 36, 1, 6, D2, "13:30", "14:30", "included+", [7, 8, 11, 13]),
  ev(28, "Ice Cream Sandwich Bar", "Mix-and-match cookies and scoops.", "tasting", 11, 1, 7, D2, "14:00", "14:45", "included", [5, 4, 6, 10], true),
  ev(29, "Indie Folk Session", "An acoustic set on the main stage.", "music", 41, 5, 1, D2, "14:30", "16:00", "free", [4, 8, 12]),
  ev(30, "Grand Finale Feast", "A roving tasting passport across all kitchens.", "tasting", 4, 1, 1, D2, "16:00", "18:00", "included+", [8, 9], true),
  ev(31, "Closing DJ Set", "Dance it out as Taste of Temescal wraps.", "music", 40, 5, 1, D2, "18:00", "20:00", "free", [7, 8, 12, 13]),
];

export const eventsByDay: { date: string; label: string; events: FoodEvent[] }[] = [
  { date: D1, label: "Sat, Jun 13", events: events.filter((e) => e.startTime.startsWith(D1)) },
  { date: D2, label: "Sun, Jun 14", events: events.filter((e) => e.startTime.startsWith(D2)) },
];
