// ============================================
// visitDang — Tourism Website for Dang, Nepal
// ============================================

const CATEGORIES = [
  { id: 'all', name: 'All Places', icon: '✦', count: 45 },
  { id: 'religious', name: 'Religious & Temples', icon: '🛕', count: 8 },
  { id: 'nature', name: 'Nature & Scenic', icon: '🏔️', count: 7 },
  { id: 'adventure', name: 'Adventure', icon: '🧗', count: 6 },
  { id: 'historical', name: 'Historical & Cultural', icon: '🏛️', count: 6 },
  { id: 'water', name: 'Lakes & Waterfalls', icon: '💧', count: 6 },
  { id: 'viewpoint', name: 'Viewpoints & Parks', icon: '👁️', count: 7 },
  { id: 'village', name: 'Villages & Homestays', icon: '🏘️', count: 5 },
];

const PLACES = [
  // ---- RELIGIOUS & TEMPLES ----
  { id: 1, name: "Ambikeshwori Temple", cat: "religious", loc: "Ghorahi, Dang", lat: 28.0356, lng: 82.4873, desc: "One of the most revered Shakti Pitha temples in western Nepal, Ambikeshwori is known as 'Maiko Than' (Mother's Place). Located on the banks of Katuwa Khola, it draws thousands of pilgrims during Dashain.", tags: ["Pilgrimage", "Sacred"], img1: "./img/amb1.png", img2: "./img/amb2.jpg" },
  { id: 2, name: "Dharapani Temple", cat: "religious", loc: "Dharapani, Dang", lat: 28.1000, lng: 82.4800, desc: "Home to the world's tallest and heaviest Trishul (trident) weighing over 8,000 kg, Pandaveshwor Mahadev Temple at Dharapani is a major Hindu pilgrimage site at the base of the Chure range.", tags: ["Heritage", "Pilgrimage"], img1: "./img/dharapani.jpg", img2: "https://images.unsplash.com/photo-1621451537084-482c73073a0f?w=600&h=400&fit=crop" },
  { id: 3, name: "Goraksha Ratna Nath Temple", cat: "religious", loc: "Chaughera, Ghorahi", lat: 28.0400, lng: 82.4850, desc: "An ancient and spiritually significant monastery-temple complex with deep historical roots in the Nath tradition. The serene compound is surrounded by lush greenery and attracts meditation seekers.", tags: ["Monastery", "Spiritual"], img1: "./img/gorakha.jpg", img2: "./img/gorksha2.jpg" },
  { id: 4, name: "Kalika Temple", cat: "religious", loc: "Chillikot, Tulsipur", lat: 28.1100, lng: 82.2900, desc: "Perched atop Chillikot hill, Kalika Temple offers breathtaking views alongside spiritual solace. The temple is especially vibrant during Navaratri festival when devotees trek up the hill.", tags: ["Hilltop", "Festival"], img1: "./img/kalika1.jpg", img2: "./img/kalika2.jpg" },
  { id: 5, name: "Malika Devi Temple", cat: "religious", loc: "Near Chillikot, Dang", lat: 28.1150, lng: 82.2850, desc: "A sacred Hindu temple dedicated to Goddess Malika, situated in a peaceful setting near Chillikot. The annual fair held here is a major cultural event for the surrounding communities.", tags: ["Sacred", "Festival"], img1: "./img/malika0.jpg", img2: "./img/malika.jpg" },
  { id: 8, name: "Bageshwori Temple", cat: "religious", loc: "Tulsipur, Dang", lat: 28.1300, lng: 82.2950, desc: "An important religious site in Tulsipur known for its ancient Shiva lingam and peaceful surroundings. The temple sits amidst old trees and is a center for local religious gatherings.", tags: ["Ancient", "Shiva"], img1: "./img/bageswor1.jpg", img2: "./img/bageswor1.jpg" },

  // ---- NATURE & SCENIC ----
  { id: 9, name: "Dang Valley Panorama", cat: "nature", loc: "Dang Valley", lat: 28.0400, lng: 82.4500, desc: "One of the largest inner valleys in Asia, Dang Valley stretches between the Shivalik and Mahabharat mountain ranges. The vast green expanse of rice paddies, forests, and rivers creates a spectacular panorama.", tags: ["Valley", "Panoramic"], img1: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop", img2: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&h=400&fit=crop" },
  { id: 10, name: "Babai River Corridor", cat: "nature", loc: "Northern Dang", lat: 28.2000, lng: 82.4000, desc: "The pristine Babai River flows through dense forest creating a wildlife-rich corridor. This area is known for its biodiversity including rare birds, deer, and occasional leopard sightings.", tags: ["River", "Wildlife"], img1: "./img/babai.PNG", img2: "./img/babai2.jpg" },
  { id: 11, name: "Rapti River Banks", cat: "nature", loc: "Southern Dang", lat: 27.9500, lng: 82.3500, desc: "The scenic Rapti River meanders through the southern plains of Dang offering beautiful sunset views, perfect swimming spots, and vibrant birdlife along its sandy banks.", tags: ["River", "Sunset"], img1: "./img/rapti.jpg", img2: "./img/rapti2.jpg" },
  { id: 12, name: "Churia Range Forest", cat: "nature", loc: "Churia Hills, Dang", lat: 28.1200, lng: 82.4600, desc: "The Churia (Siwalik) range forms the southern boundary of the valley, covered in sal and mixed deciduous forest. Excellent for nature walks and birdwatching.", tags: ["Forest", "Trekking"], img1: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&h=400&fit=crop", img2: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=600&h=400&fit=crop" },
  { id: 13, name: "Tarigaun Green Valley", cat: "nature", loc: "Tarigaun, Tulsipur", lat: 28.1350, lng: 82.2850, desc: "A lush green valley near Tarigaun Airport featuring rolling hills, terraced farmland, and scattered traditional homes. The area is especially beautiful during the monsoon and spring seasons.", tags: ["Scenic", "Farmland"], img1: "./img/tari.jpg", img2: "https://images.unsplash.com/photo-1500534314263-a834e29e0aa0?w=600&h=400&fit=crop" },
  { id: 15, name: "Sisne Himal View", cat: "nature", loc: "Northern Dang", lat: 28.3000, lng: 82.5000, desc: "From elevated points in Dang, the snow-capped Sisne Himal is visible on clear days, creating a stunning backdrop against the green valley. Best viewed in autumn and winter mornings.", tags: ["Mountain", "View"], img1: "./img/sisne2.jpg", img2: "./img/sisne.jpg" },

  // ---- ADVENTURE ----
  { id: 16, name: "Chameri Cave", cat: "adventure", loc: "Near Ghorahi, Dang", lat: 28.0800, lng: 82.4750, desc: "A large natural limestone cave system with complex chambers and narrow passages. Popular with adventure seekers, the cave features impressive stalactites and bat colonies deep inside.", tags: ["Caving", "Explore"], img1: "./img/chamri.jpg", img2: "./img/unnamed(4).jpg" },
  { id: 17, name: "Ambekeswori Green Park", cat: "adventure", loc: "Ambakhori, Dang", lat: 28.1500, lng: 82.4500, desc: "A thrilling jungle trekking route through dense forest where you might spot wild boar, monkeys, and exotic birds. The trail offers varying difficulty levels and crosses multiple streams.", tags: ["Trek", "Jungle"], img1: "./img/jungle1.jpg", img2: "./img/jungle2.jpg" },

  { id: 19, name: "Sawarikot", cat: "adventure", loc: "Sawarikot, Dang", lat: 28.0600, lng: 82.5100, desc: "An emerging paragliding destination offering panoramic aerial views of the valley, rivers, and distant mountains. The favorable thermals make it suitable for both beginners and experienced flyers.", tags: ["Paragliding", "Aerial"], img1: "./img/swarikot.jpg", img2: "https://images.unsplash.com/photo-1534786676-8a0847a0fe46?w=600&h=400&fit=crop" },
  { id: 20, name: "Mountain Biking Trails", cat: "adventure", loc: "Ghorahi-Tulsipur", lat: 28.0500, lng: 82.4600, desc: "A network of trails through farmland, forest, and riverside paths perfect for mountain biking. Routes range from easy flat rides to challenging hill climbs with rewarding views.", tags: ["Biking", "Trails"], img1: "./img/mountain1.png", img2: "./img/mountain2.png" },

  // ---- HISTORICAL & CULTURAL ----
  { id: 22, name: "Tharu Cultural Museum", cat: "historical", loc: "Chakhaura, Dang", lat: 28.0200, lng: 82.4600, desc: "An essential museum for understanding indigenous Tharu culture, featuring traditional clothing, farming tools, historical artifacts, and displays about legendary King Dangisharan.", tags: ["Museum", "Tharu"], img1: "./img/Tharu2.jpg", img2: "./img/Tharu3.jpg" },


  { id: 25, name: "Ghorahi Bazaar", cat: "historical", loc: "Ghorahi, Dang", lat: 28.0370, lng: 82.4880, desc: "The historic market area of Ghorahi features traditional architecture, old trading houses, and a vibrant atmosphere. Walking through the bazaar offers insights into the commercial history of the valley.", tags: ["Market", "Heritage"], img1: "./img/ghorahi.jpg", img2: "./img/ghorahi2.png" },
  { id: 26, name: "Tulsipur Walk", cat: "historical", loc: "Tulsipur, Dang", lat: 28.1320, lng: 82.2960, desc: "A curated walking route through Tulsipur's historic quarters, passing old temples, traditional Tharu homes, and colonial-era buildings. The walk showcases the city's evolution over centuries.", tags: ["Walking", "Architecture"], img1: "./img/tulsipur.jpg", img2: "./img/tulsipur2.jpg" },
  { id: 27, name: "Traditional Tharu Village", cat: "historical", loc: "Southern Dang", lat: 28.0100, lng: 82.4300, desc: "Visit an authentic Tharu village to experience the unique longhouse architecture, traditional stick dance (Lathi Nach), Tharu cuisine, and centuries-old customs that are still practiced daily.", tags: ["Tharu", "Culture"], img1: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop", img2: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=600&h=400&fit=crop" },

  // ---- LAKES & WATERFALLS ----
  { id: 28, name: "Barhakune Daha", cat: "water", loc: "North of Ghorahi, Dang", lat: 28.0700, lng: 82.4850, desc: "A scenic lake with twelve corners (barhakune) sacred to Lord Vishnu. The tranquil environment surrounded by green hills makes it perfect for picnics, bird watching, and spiritual retreats.", tags: ["Lake", "Sacred"], img1: "./img/barakune.jpg", img2: "./img/barakune1.jpg" },
  { id: 29, name: "Jakhera Tal", cat: "water", loc: "Lamahi, Dang", lat: 27.9600, lng: 82.3400, desc: "A beautiful lake surrounded by forest near Lamahi. Popular for boating, picnicking, and sightseeing, it is home to various fish species and waterbirds.", tags: ["Lake", "Boating"], img1: "./img/jakhera1.png", img2: "./img/jakhera2.png" },
  { id: 30, name: "Purandhara Waterfall", cat: "water", loc: "Near Babai River, Dang", lat: 28.1800, lng: 82.4200, desc: "A stunning 45-meter high waterfall cascading through lush forest near the Babai River. The mist and the roar of the falls create a magical atmosphere for nature lovers.", tags: ["Waterfall", "45m"], img1: "./img/puran.jpg", img2: "./img/puran1.jpg" },

  { id: 32, name: "Babai River Falls", cat: "water", loc: "Babai Corridor, Dang", lat: 28.2200, lng: 82.3800, desc: "A series of cascading falls along the Babai River, set in pristine wilderness. Best visited during late monsoon when the water volume is at its peak creating a spectacular display.", tags: ["Waterfall", "River"], img1: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=600&h=400&fit=crop", img2: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600&h=400&fit=crop" },
  { id: 33, name: "Sisahaniya Town", cat: "water", loc: "Sisahaniya, Dang", lat: 27.9700, lng: 82.3200, desc: "A peaceful community pond surrounded by gardens and walking paths. Local birds frequent the area making it ideal for morning walks, relaxation, and photography.", tags: ["Pond", "Peaceful"], img1: "./img/sisan.jpg", img2: "https://images.unsplash.com/photo-1504567961542-e24d9439a724?w=600&h=400&fit=crop" },

  // ---- VIEWPOINTS & PARKS ----
  { id: 34, name: "Chillikot Hill", cat: "viewpoint", loc: "Tulsipur, Dang", lat: 28.1100, lng: 82.2900, desc: "At 1,239m elevation, Chillikot offers panoramic 360-degree views of the Dang valley, Tulsipur city, and distant mountains. An observation tower and temple sit at the summit.", tags: ["Hilltop", "360° View"], img1: "./img/chillikot.jpg", img2: "./img/chillikot1.jpg" },
  { id: 35, name: "Sawarikot Viewpoint", cat: "viewpoint", loc: "Sawarikot, Dang", lat: 28.0600, lng: 82.5100, desc: "A popular hilltop destination offering excellent views of Ghorahi city and the surrounding valley. Accessible by both vehicle and trekking trail, it's perfect for sunrise photography.", tags: ["Sunrise", "Photography"], img1: "./img/swarikot2.jpg", img2: "./img/swarikot1.jpg" },
  { id: 36, name: "Rapti Peace Park", cat: "viewpoint", loc: "Ganeshpur, Tulsipur", lat: 28.1300, lng: 82.2950, desc: "A beautifully landscaped park featuring children's play areas, gardens, a swimming pool, and walking paths. A favorite recreational hub for locals and visitors alike.", tags: ["Park", "Family"], img1: "./img/raptipark.jpg", img2: "./img/raptipark2.jpg" },

  { id: 38, name: "Ganeshpur Park", cat: "viewpoint", loc: "Ganeshpur, Tulsipur", lat: 28.1280, lng: 82.2940, desc: "A well-maintained public park with manicured gardens, fountains, and shaded seating areas. Ideal for morning jogs, evening strolls, and weekend picnics with family.", tags: ["Garden", "Leisure"], img1: "./img/ganesh.jpg", img2: "./img/ganes2.jpg" },
  { id: 39, name: "Lakhan Park Ghorahi", cat: "viewpoint", loc: "Ghorahi, Dang", lat: 28.0350, lng: 82.4850, desc: "A peaceful park centered around a beautiful statue surrounded by meditation gardens, lotus ponds, and prayer flags. A serene escape from the bustling city.", tags: ["Buddhist", "Meditation"], img1: "./img/lakhan.jpg", img2: "./img/lakhan1.jpg" },
  { id: 40, name: "Kohalpur Dang Highway View", cat: "viewpoint", loc: "Highway Corridor", lat: 28.0000, lng: 82.2000, desc: "The scenic highway from Kohalpur to Dang offers stunning mountain and valley views as it winds through the Churia range. Multiple pullover points provide photo opportunities.", tags: ["Scenic Drive", "Mountains"], img1: "./img/kohalpur.png", img2: "https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=600&h=400&fit=crop" },
  { id: 42, name: "Karjai Dam", cat: "viewpoint", loc: "karjai ghorahi 17, Dang", lat: 28.0900, lng: 82.4400, desc: "A charming place offering enjoyment experiences with stunning views of the lakes. Wake up to bird songs, enjoy organic meals, and walk through terraced fields.", tags: ["Park", "Organic"], img1: "./img/karjai.jpg", img2: "./img/karjai1.jpg" },

  // ---- VILLAGES & HOMESTAYS ----
  { id: 41, name: "Saudiyar Tharu Village", cat: "village", loc: "Saudiyar, Dang", lat: 28.0050, lng: 82.4200, desc: "Experience authentic Tharu culture through homestays in Saudiyar village. Learn to cook traditional Tharu meals, watch stick dance performances, and explore longhouse architecture.", tags: ["Homestay", "Tharu"], img1: "./img/saudiyar1.jpg", img2: "./img/saudiyarjpg.jpg" },


  { id: 44, name: "Lamahi Town", cat: "village", loc: "Lamahi, Dang", lat: 27.9600, lng: 82.3500, desc: "A bustling transit town at the junction of the East-West Highway, Lamahi serves as the gateway to Dang. Its markets, eateries, and riverside location make it a great stopover.", tags: ["Gateway", "Market"], img1: "./img/lamahi1.jpg", img2: "./img/lamahi.jpg" },
];

// ============================================
// HOTELS & RESTAURANTS DATA
// ============================================
const HOTELS_RESTAURANTS = [
  // ---- HOTELS ----
  {
    id: 1, name: "Hotel Pauwa", type: "hotel",
    loc: "Vingreli Chowk, Ghorahi-15, Dang",
    phone: "082-563885", mobile: "9857072597",
    email: "ghorahi@hotelpauwa.com",
    website: "hotelpauwa.com",
    desc: "One of Ghorahi's premier hotels offering multi-cuisine restaurant, comfortable rooms, and banquet facilities. Known for warm hospitality and modern amenities in the heart of the city.",
    tags: ["Premium", "Restaurant", "Banquet"],
    priceRange: "$$",
    lat: 28.0356, lng: 82.4873
  },
  {
    id: 2, name: "Hotel Mala Inn", type: "hotel",
    loc: "Main Road, Ghorahi, Dang",
    phone: "082-563678", mobile: "9857856666",
    email: "",
    website: "",
    desc: "A well-established hotel on Ghorahi's main road with clean, air-conditioned rooms and attentive staff. The in-house restaurant serves excellent Nepali and Indian cuisine.",
    tags: ["AC Rooms", "Restaurant", "Central"],
    priceRange: "$$",
    lat: 28.0370, lng: 82.4880
  },
  {
    id: 3, name: "Hotel Western Palace", type: "hotel",
    loc: "Tulsipur, Dang",
    phone: "082-522857", mobile: "",
    email: "",
    website: "hotelwesternpalace.com",
    desc: "Tulsipur's finest hotel featuring a swimming pool, fitness center, coffee shop, and multi-cuisine restaurant. Ideal for both business and leisure travelers with conference facilities.",
    tags: ["Pool", "Gym", "Conference"],
    priceRange: "$$$",
    lat: 28.1320, lng: 82.2960
  },
  {
    id: 4, name: "Ekanta Hotel & Restaurant", type: "hotel",
    loc: "BP Chowk, Tulsipur, Dang",
    phone: "", mobile: "",
    email: "",
    website: "",
    desc: "A modern hotel near BP Chowk offering air-conditioned rooms, a popular restaurant, event hall, and 24-hour security. A top choice for comfort in the Tulsipur area.",
    tags: ["AC Rooms", "Event Hall", "24/7"],
    priceRange: "$$",
    lat: 28.1310, lng: 82.2950
  },
  {
    id: 5, name: "Hotel City Crown", type: "hotel",
    loc: "Lamahi, Dang",
    phone: "082-590715", mobile: "9848962934",
    email: "",
    website: "hotelcitycrown.com.np",
    desc: "Strategically located at Lamahi junction — the gateway to Dang. Offers clean rooms, a restro-bar, and easy highway access. Perfect stopover for travelers entering the valley.",
    tags: ["Highway", "Restro-Bar", "Gateway"],
    priceRange: "$$",
    lat: 27.9600, lng: 82.3500
  },
  {
    id: 6, name: "Hotel Rapti Plaza", type: "hotel",
    loc: "Buspark, Ghorahi-14, Dang",
    phone: "082-560153", mobile: "",
    email: "",
    website: "",
    desc: "A convenient hotel near Ghorahi bus park offering budget-friendly rooms and a restaurant. Ideal for travelers arriving by bus who need quick, comfortable accommodation.",
    tags: ["Budget", "Near Buspark", "Restaurant"],
    priceRange: "$",
    lat: 28.0380, lng: 82.4890
  },
  {
    id: 7, name: "The Sunrise Hotel & Lodge", type: "hotel",
    loc: "Tulsipur, Dang",
    phone: "086-440065", mobile: "9867313759",
    email: "",
    website: "",
    desc: "A charming cottage-style lodge with rooms featuring private balconies and scenic views. Surrounded by peaceful greenery, it provides a tranquil retreat away from the city bustle.",
    tags: ["Cottage", "Balcony", "Scenic"],
    priceRange: "$$",
    lat: 28.1330, lng: 82.2970
  },
  {
    id: 8, name: "Capital Hospitality", type: "hotel",
    loc: "BP Chowk, Ghorahi-15, Dang",
    phone: "", mobile: "",
    email: "",
    website: "capitalhospitalitydang.com.np",
    desc: "A modern establishment in the heart of Ghorahi offering hospitality services, comfortable stays, and event hosting. Centrally located with easy access to all major attractions.",
    tags: ["Central", "Events", "Modern"],
    priceRange: "$$",
    lat: 28.0365, lng: 82.4875
  },

  // ---- RESTAURANTS ----
  {
    id: 9, name: "Bisauna Restaurant", type: "restaurant",
    loc: "Ghorahi-15, Dang",
    phone: "082-564203", mobile: "9868611102",
    email: "",
    website: "",
    desc: "One of Ghorahi's most established restaurants known for authentic Nepali thali, seasonal specialties, and generous portions. A local favorite for family celebrations and gatherings.",
    tags: ["Nepali", "Family", "Established"],
    priceRange: "$$",
    lat: 28.0360, lng: 82.4870
  },
  {
    id: 10, name: "Delight Corner - Tulsipur", type: "restaurant",
    loc: "Tulsipur, Dang",
    phone: "082-521901", mobile: "",
    email: "delightgroup2068@gmail.com",
    website: "delightcorner.com.np",
    desc: "A beloved family restaurant famous for its steamed momos, sizzling tandoori items, and cozy atmosphere. The Tulsipur branch is a go-to spot for friends and families alike.",
    tags: ["Momos", "Family", "Tandoori"],
    priceRange: "$$",
    lat: 28.1315, lng: 82.2955
  },
  {
    id: 11, name: "Delight Corner - Ghorahi", type: "restaurant",
    loc: "Ghorahi, Dang",
    phone: "082-561392", mobile: "",
    email: "delightgroup2068@gmail.com",
    website: "delightcorner.com.np",
    desc: "The Ghorahi branch of the popular Delight chain, serving the same excellent momos, biryanis, and snacks. A vibrant spot with a welcoming vibe and consistent quality.",
    tags: ["Momos", "Biryani", "Popular"],
    priceRange: "$$",
    lat: 28.0375, lng: 82.4885
  },
  {
    id: 12, name: "Crown Restro & Lodge", type: "restaurant",
    loc: "Lamahi, Dang",
    phone: "082-590715", mobile: "9848962934",
    email: "",
    website: "crownrestroandlounge.com.np",
    desc: "A premier dining destination in Lamahi blending local Nepali flavors with international cuisine. The elegant lounge setting and rooftop view make it perfect for special evenings.",
    tags: ["Multi-Cuisine", "Lounge", "Rooftop"],
    priceRange: "$$$",
    lat: 27.9610, lng: 82.3510
  },
  {
    id: 13, name: "Palau Restaurant", type: "restaurant",
    loc: "Tulsipur, Dang",
    phone: "", mobile: "",
    email: "",
    website: "",
    desc: "Popular for its flavorful combo platters and aromatic biryani. Palau Restaurant has a pleasant atmosphere with quick service, making it a top pick for lunch in Tulsipur.",
    tags: ["Biryani", "Combos", "Quick Service"],
    priceRange: "$",
    lat: 28.1325, lng: 82.2965
  },
  {
    id: 14, name: "Ipark Restaurant", type: "restaurant",
    loc: "Ghorahi, Dang",
    phone: "", mobile: "",
    email: "",
    website: "",
    desc: "A well-known local dining spot in Ghorahi offering a diverse menu of Nepali, Indian, and Chinese dishes. The spacious seating and lively atmosphere make every meal enjoyable.",
    tags: ["Multi-Cuisine", "Spacious", "Local Favorite"],
    priceRange: "$$",
    lat: 28.0368, lng: 82.4878
  },

  {
    id: 16, name: "Party Place Ghorahi", type: "restaurant",
    loc: "Ghorahi, Dang",
    phone: "", mobile: "",
    email: "",
    website: "",
    desc: "As the name suggests, this is Ghorahi's go-to venue for celebrations. With a large hall, catering services, and a dedicated party menu, it hosts everything from birthdays to corporate events.",
    tags: ["Events", "Catering", "Party Venue"],
    priceRange: "$$",
    lat: 28.0362, lng: 82.4868
  },

  // ---- CAFÉS ----
  {
    id: 17, name: "Badda's Eatup Cafe", type: "cafe",
    loc: "Salt Trading Road, Ghorahi, Dang",
    phone: "", mobile: "9844177844",
    email: "",
    website: "",
    desc: "Ghorahi's highest-rated café serving artisan coffee, fresh pastries, burgers, and light bites. The cozy interiors and free WiFi make it a favorite hangout for students and remote workers.",
    tags: ["Coffee", "WiFi", "Burgers"],
    priceRange: "$",
    lat: 28.0355, lng: 82.4872
  },
  {
    id: 18, name: "Purple Haze Lounge & Bar", type: "cafe",
    loc: "Ghorahi, Dang",
    phone: "", mobile: "",
    email: "",
    website: "",
    desc: "A stylish lounge bar offering craft cocktails, mocktails, and finger food in a trendy atmosphere. Live music nights and a rooftop seating area make it Ghorahi's nightlife hotspot.",
    tags: ["Lounge", "Cocktails", "Live Music"],
    priceRange: "$$",
    lat: 28.0358, lng: 82.4876
  },
  {
    id: 19, name: "The Chilli Nights", type: "cafe",
    loc: "Ghorahi, Dang",
    phone: "", mobile: "",
    email: "",
    website: "",
    desc: "A vibrant eatery specializing in spicy fusion dishes, sizzlers, and chilli-loaded snacks. The bold flavors and energetic vibe attract a young crowd looking for something different.",
    tags: ["Spicy", "Sizzlers", "Fusion"],
    priceRange: "$",
    lat: 28.0364, lng: 82.4874
  },
  {
    id: 20, name: "Ko Ko Vue Family Restaurant", type: "cafe",
    loc: "Tulsipur, Dang",
    phone: "", mobile: "",
    email: "",
    website: "",
    desc: "A family-friendly café in Tulsipur known for its warm ambiance, fresh juices, sandwiches, and kid-friendly menu. The outdoor garden seating is especially popular on weekends.",
    tags: ["Family", "Garden", "Kid-Friendly"],
    priceRange: "$",
    lat: 28.1318, lng: 82.2958
  }
];

// ============================================
// APP STATE
// ============================================
let currentCategory = 'all';
let searchQuery = '';
let modalImageIndex = 0;
let currentPlace = null;
let currentHotelType = 'all';
let hotelSearchQuery = '';

// ============================================
// DOM READY
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  renderFilters();
  renderPlaces();
  renderHotels();
  initHotelFilters();
  initHotelSearch();
  initScrollAnimations();
  initScrollBackground();
  initPlaces3DBackground();
  initNavbar();
  initSearch();
  initBackToTop();
  initParticles();
  initCountUp();
  initWeather();
});

// ============================================
// RENDER FILTERS
// ============================================
function renderFilters() {
  const wrap = document.getElementById('filters-wrap');
  if (!wrap) return;
  wrap.innerHTML = CATEGORIES.map(c => `
    <button class="filter-btn ${c.id === currentCategory ? 'active' : ''}" data-cat="${c.id}" id="filter-${c.id}">
      <span class="filter-btn__icon">${c.icon}</span>
      ${c.name}
      <span class="filter-btn__count">${c.id === 'all' ? PLACES.length : PLACES.filter(p => p.cat === c.id).length}</span>
    </button>
  `).join('');

  wrap.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentCategory = btn.dataset.cat;
      wrap.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPlaces();
    });
  });
}

// ============================================
// RENDER PLACES
// ============================================
function renderPlaces() {
  const grid = document.getElementById('places-grid');
  if (!grid) return;

  let filtered = PLACES;
  if (currentCategory !== 'all') filtered = filtered.filter(p => p.cat === currentCategory);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.loc.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q)));
  }

  const countEl = document.getElementById('results-count');
  if (countEl) countEl.textContent = `${filtered.length} place${filtered.length !== 1 ? 's' : ''} found`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="places-grid--empty">
        <div class="places-grid--empty__icon">🔍</div>
        <h3 class="places-grid--empty__title">No places found</h3>
        <p class="places-grid--empty__text">Try a different search or category</p>
      </div>`;
    grid.style.display = 'flex';
    return;
  }

  grid.style.display = 'grid';
  const cat = c => CATEGORIES.find(x => x.id === c);
  grid.innerHTML = filtered.map((p, i) => `
    <article class="place-card" style="animation-delay:${i * 50}ms" onclick="openModal(${p.id})" id="place-${p.id}">
      <div class="place-card__image-wrap">
        <img class="place-card__image" src="${p.img1}" alt="${p.name}" loading="lazy">
        <span class="place-card__category-badge">${cat(p.cat)?.icon || ''} ${cat(p.cat)?.name || ''}</span>
        <span class="place-card__photo-count">📷 2 photos</span>
      </div>
      <div class="place-card__body">
        <h3 class="place-card__title">${p.name}</h3>
        <div class="place-card__location">
          <span class="place-card__location-icon">📍</span> ${p.loc}
        </div>
        <p class="place-card__desc">${p.desc}</p>
        <div class="place-card__footer">
          <span class="place-card__map-btn">View on Map →</span>
          <div class="place-card__tags">${p.tags.map(t => `<span class="place-card__tag">${t}</span>`).join('')}</div>
        </div>
      </div>
    </article>
  `).join('');
}

// ============================================
// MODAL
// ============================================
function openModal(id) {
  currentPlace = PLACES.find(p => p.id === id);
  if (!currentPlace) return;
  modalImageIndex = 0;
  const overlay = document.getElementById('modal-overlay');
  const images = [currentPlace.img1, currentPlace.img2];
  const cat = CATEGORIES.find(c => c.id === currentPlace.cat);

  document.getElementById('modal-gallery-img').src = images[0];
  document.getElementById('modal-category').innerHTML = `${cat?.icon || ''} ${cat?.name || ''}`;
  document.getElementById('modal-title').textContent = currentPlace.name;
  document.getElementById('modal-location').innerHTML = `📍 ${currentPlace.loc}`;
  document.getElementById('modal-desc').textContent = currentPlace.desc;
  document.getElementById('modal-map').src = `https://www.google.com/maps?q=${currentPlace.lat},${currentPlace.lng}&z=14&output=embed`;

  // Details
  document.getElementById('modal-detail-coords').textContent = `${currentPlace.lat}°N, ${currentPlace.lng}°E`;
  document.getElementById('modal-detail-category').textContent = cat?.name || '';
  document.getElementById('modal-detail-tags').textContent = currentPlace.tags.join(', ');

  // Gallery dots
  const dotsWrap = document.getElementById('modal-dots');
  dotsWrap.innerHTML = images.map((_, i) => `<span class="modal__gallery-dot ${i === 0 ? 'active' : ''}" onclick="goToSlide(${i})"></span>`).join('');

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
  document.getElementById('modal-map').src = '';
}

function nextSlide() {
  if (!currentPlace) return;
  const images = [currentPlace.img1, currentPlace.img2];
  modalImageIndex = (modalImageIndex + 1) % images.length;
  updateSlide(images);
}

function prevSlide() {
  if (!currentPlace) return;
  const images = [currentPlace.img1, currentPlace.img2];
  modalImageIndex = (modalImageIndex - 1 + images.length) % images.length;
  updateSlide(images);
}

function goToSlide(i) {
  if (!currentPlace) return;
  modalImageIndex = i;
  updateSlide([currentPlace.img1, currentPlace.img2]);
}

function updateSlide(images) {
  const img = document.getElementById('modal-gallery-img');
  img.style.opacity = 0;
  setTimeout(() => {
    img.src = images[modalImageIndex];
    img.style.opacity = 1;
  }, 200);
  document.querySelectorAll('.modal__gallery-dot').forEach((d, i) => d.classList.toggle('active', i === modalImageIndex));
}

function openInGoogleMaps() {
  if (!currentPlace) return;
  window.open(`https://www.google.com/maps?q=${currentPlace.lat},${currentPlace.lng}`, '_blank');
}

// Close on overlay click
document.addEventListener('click', (e) => {
  if (e.target.id === 'modal-overlay') closeModal();
  if (e.target.id === 'weather-modal-overlay') closeWeatherModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    if (typeof closeWeatherModal === 'function') closeWeatherModal();
  }
  if (e.key === 'ArrowRight') nextSlide();
  if (e.key === 'ArrowLeft') prevSlide();
});

// ============================================
// SEARCH
// ============================================
function initSearch() {
  const input = document.getElementById('search-input');
  const clear = document.getElementById('search-clear');
  if (!input) return;
  input.addEventListener('input', () => {
    searchQuery = input.value.trim();
    clear?.classList.toggle('visible', searchQuery.length > 0);
    renderPlaces();
  });
  clear?.addEventListener('click', () => {
    input.value = '';
    searchQuery = '';
    clear.classList.remove('visible');
    renderPlaces();
    input.focus();
  });
}

// ============================================
// NAVBAR
// ============================================
function initNavbar() {
  const nav = document.getElementById('navbar');
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    nav?.classList.toggle('scrolled', window.scrollY > 60);
  });

  toggle?.addEventListener('click', () => {
    links?.classList.toggle('open');
  });

  links?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children').forEach(el => observer.observe(el));
}

// ============================================
// SCROLL BACKGROUND COLOR
// ============================================
function initScrollBackground() {
  const body = document.body;

  window.addEventListener('scroll', () => {
    // Determine the scroll percentage
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) return;
    const scrollProp = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);

    // Interpolate between Off-white (250, 250, 245) and a classic subtle Earthy/Sage tint (232, 238, 228)
    const r = Math.round(250 + (232 - 250) * scrollProp);
    const g = Math.round(250 + (238 - 250) * scrollProp);
    const b = Math.round(245 + (228 - 245) * scrollProp);

    body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
  });
}

// ============================================
// PLACES 3D BACKGROUND PARALLAX
// ============================================
function initPlaces3DBackground() {
  const section = document.getElementById('categories');
  const shapes = document.querySelectorAll('.places-3d-shape');
  const grid = document.querySelector('.places-3d-grid');

  if (!section || !grid) return;

  window.addEventListener('scroll', () => {
    const rect = section.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Check if section is in view
    if (rect.top <= windowHeight && rect.bottom >= 0) {
      // Calculate scroll progress within the section (0 to 1)
      const totalScrollable = windowHeight + rect.height;
      const scrolled = windowHeight - rect.top;
      const progress = Math.min(Math.max(scrolled / totalScrollable, 0), 1);

      // Animate the grid (tilts more and translates back)
      grid.style.transform = `rotateX(${50 + progress * 20}deg) translateZ(${-100 + progress * 200}px) scale(2)`;

      // Animate shapes with different parallax speeds and rotations
      shapes.forEach((shape, i) => {
        const speed = (i + 1) * 0.4;
        const yOffset = (progress - 0.5) * 400 * speed;
        const xOffset = (progress - 0.5) * 100 * (i % 2 === 0 ? 1 : -1);
        const zOffset = (progress - 0.5) * 300 * speed;
        const rotation = progress * 180 * (i % 2 === 0 ? 1 : -1);

        shape.style.transform = `translate3d(${xOffset}px, ${yOffset}px, ${zOffset}px) rotate(${rotation}deg)`;
      });
    }
  });
}

// ============================================
// BACK TO TOP
// ============================================
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    btn?.classList.toggle('visible', window.scrollY > 500);
  });
  btn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ============================================
// PARTICLES
// ============================================
function initParticles() {
  const wrap = document.getElementById('hero-particles');
  if (!wrap) return;
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'hero__particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDelay = Math.random() * 15 + 's';
    p.style.animationDuration = (10 + Math.random() * 10) + 's';
    p.style.width = (2 + Math.random() * 4) + 'px';
    p.style.height = p.style.width;
    wrap.appendChild(p);
  }
}

// ============================================
// COUNT-UP ANIMATION
// ============================================
function initCountUp() {
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.count);
        animateCount(entry.target, target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

function animateCount(el, target) {
  let current = 0;
  const step = target / 40;
  const interval = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target + (el.dataset.suffix || '');
      clearInterval(interval);
    } else {
      el.textContent = Math.floor(current) + (el.dataset.suffix || '');
    }
  }, 30);
}

// Smooth scroll for nav links
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================
// HOTELS & RESTAURANTS
// ============================================
const HOTEL_TYPE_ICONS = { hotel: '🏨', restaurant: '🍽️', cafe: '☕' };
const HOTEL_TYPE_LABELS = { hotel: 'Hotel', restaurant: 'Restaurant', cafe: 'Café' };

function renderHotels() {
  const grid = document.getElementById('hotels-grid');
  if (!grid) return;

  let filtered = HOTELS_RESTAURANTS;
  if (currentHotelType !== 'all') filtered = filtered.filter(h => h.type === currentHotelType);
  if (hotelSearchQuery) {
    const q = hotelSearchQuery.toLowerCase();
    filtered = filtered.filter(h =>
      h.name.toLowerCase().includes(q) ||
      h.desc.toLowerCase().includes(q) ||
      h.loc.toLowerCase().includes(q) ||
      h.tags.some(t => t.toLowerCase().includes(q)) ||
      h.type.toLowerCase().includes(q)
    );
  }

  const countEl = document.getElementById('hotel-results-count');
  if (countEl) countEl.textContent = `${filtered.length} establishment${filtered.length !== 1 ? 's' : ''} found`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="places-grid--empty">
        <div class="places-grid--empty__icon">🏨</div>
        <h3 class="places-grid--empty__title">No results found</h3>
        <p class="places-grid--empty__text">Try a different search or category</p>
      </div>`;
    grid.className = 'hotels-grid hotels-grid--empty-state';
    return;
  }

  grid.className = 'hotels-grid';
  grid.innerHTML = filtered.map((h, i) => {
    const contactLines = [];
    if (h.phone) contactLines.push(`<span class="hotel-card__contact-item">📞 ${h.phone}</span>`);
    if (h.mobile) contactLines.push(`<span class="hotel-card__contact-item">📱 ${h.mobile}</span>`);
    if (h.email) contactLines.push(`<a href="mailto:${h.email}" class="hotel-card__contact-item hotel-card__contact-link">✉️ ${h.email}</a>`);
    if (h.website) contactLines.push(`<a href="https://${h.website}" target="_blank" rel="noopener" class="hotel-card__contact-item hotel-card__contact-link">🌐 ${h.website}</a>`);

    return `
      <article class="hotel-card" style="animation-delay:${i * 50}ms" id="hotel-${h.id}">
        <div class="hotel-card__header">
          <div class="hotel-card__type-badge hotel-card__type-badge--${h.type}">
            ${HOTEL_TYPE_ICONS[h.type] || ''} ${HOTEL_TYPE_LABELS[h.type] || h.type}
          </div>
          <span class="hotel-card__price">${h.priceRange}</span>
        </div>
        <div class="hotel-card__body">
          <h3 class="hotel-card__name">${h.name}</h3>
          <div class="hotel-card__location">
            <span class="hotel-card__location-icon">📍</span> ${h.loc}
          </div>
          <p class="hotel-card__desc">${h.desc}</p>
          <div class="hotel-card__contacts">
            ${contactLines.length > 0 ? contactLines.join('') : '<span class="hotel-card__contact-item hotel-card__no-contact">Contact info not available</span>'}
          </div>
          <div class="hotel-card__footer">
            <a href="https://www.google.com/maps?q=${h.lat},${h.lng}" target="_blank" rel="noopener" class="hotel-card__map-btn">🗺️ View on Map →</a>
            <div class="hotel-card__tags">${h.tags.map(t => `<span class="hotel-card__tag">${t}</span>`).join('')}</div>
          </div>
        </div>
      </article>`;
  }).join('');
}

function initHotelFilters() {
  const wrap = document.getElementById('hotel-type-filters');
  if (!wrap) return;
  wrap.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentHotelType = btn.dataset.hotelType;
      wrap.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderHotels();
    });
  });
}

function initHotelSearch() {
  const input = document.getElementById('hotel-search-input');
  const clear = document.getElementById('hotel-search-clear');
  if (!input) return;
  input.addEventListener('input', () => {
    hotelSearchQuery = input.value.trim();
    clear?.classList.toggle('visible', hotelSearchQuery.length > 0);
    renderHotels();
  });
  clear?.addEventListener('click', () => {
    input.value = '';
    hotelSearchQuery = '';
    clear.classList.remove('visible');
    renderHotels();
    input.focus();
  });
}

// ============================================
// WEATHER API & MODAL
// ============================================
let weatherData = null;

async function initWeather() {
  const navTemp = document.getElementById('nav-weather-temp');
  const navIcon = document.getElementById('nav-weather-icon');

  if (!navTemp) return;

  try {
    // Dang, Nepal coordinates: ~28.04N, 82.48E
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=28.04&longitude=82.48&current_weather=true';
    const res = await fetch(url);
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();

    if (data && data.current_weather) {
      weatherData = data.current_weather;

      navTemp.textContent = `${weatherData.temperature}°C`;
      navIcon.textContent = getWeatherEmoji(weatherData.weathercode);
    }
  } catch (err) {
    console.error('Failed to fetch weather:', err);
    navTemp.textContent = '--°C';
  }
}

function openWeatherModal() {
  const overlay = document.getElementById('weather-modal-overlay');
  if (!overlay) return;

  if (weatherData) {
    document.getElementById('modal-weather-temp').textContent = `${weatherData.temperature}°C`;
    document.getElementById('modal-weather-desc').textContent = getWeatherDesc(weatherData.weathercode);
    document.getElementById('modal-weather-icon').textContent = getWeatherEmoji(weatherData.weathercode);
    document.getElementById('modal-weather-wind').textContent = `${weatherData.windspeed} km/h`;
    document.getElementById('modal-weather-dir').textContent = `${weatherData.winddirection}°`;
  }

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeWeatherModal() {
  const overlay = document.getElementById('weather-modal-overlay');
  if (overlay) {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function getWeatherEmoji(code) {
  if (code === 0) return '☀️';
  if (code === 1 || code === 2 || code === 3) return '🌤️';
  if (code === 45 || code === 48) return '🌫️';
  if (code >= 51 && code <= 67) return '🌧️';
  if (code >= 71 && code <= 77) return '❄️';
  if (code >= 80 && code <= 82) return '🌦️';
  if (code >= 95 && code <= 99) return '⛈️';
  return '☁️';
}

function getWeatherDesc(code) {
  // WMO Weather interpretation codes (simplified)
  if (code === 0) return 'Clear sky';
  if (code === 1 || code === 2 || code === 3) return 'Partly cloudy';
  if (code === 45 || code === 48) return 'Foggy';
  if (code >= 51 && code <= 67) return 'Rainy';
  if (code >= 71 && code <= 77) return 'Snowy';
  if (code >= 80 && code <= 82) return 'Rain showers';
  if (code >= 95 && code <= 99) return 'Thunderstorm';
  return 'Overcast';
}
