/* ============================================
   WanderLust Travel Planner — planner.js
   Place in: public/js/planner.js
   ============================================ */
const CITIES_DATA = {
  goa: {
    name: 'Goa', icon: '🏖️', tag: 'Beach + Party', cat: 'beach', budgetPill: 'budget-mid', budgetLabel: 'Mid',
    budgetPerDay: { budget: 2500, mid: 5500, luxury: 14000 },
    hotels: {
      budget: ['Zostel Goa', '₹600–900/night', 'Backpacker dorms, great social vibe'],
      mid: ['Novotel Goa Dona Sylvia', '₹5,500–8,000/night', '4-star, beachfront pool'],
      luxury: ['Taj Exotica Resort Benaulim', '₹22,000+/night', '5-star, private beach, spa']
    },
    tips: ['Best time: Oct–Mar', 'Rent a scooter — most flexible', 'North Goa = party, South = peace', 'Cash preferred at beach shacks'],
    days: [
      { theme: 'North Goa beaches', icon: '🏖️', color: '#1D9E75', bg: '#E1F5EE', acts: [{ t: 'Morning', d: '#5DCAA5', a: 'Baga Beach sunrise + breakfast shack', n: 'Best light 6–8am' }, { t: 'Noon', d: '#1D9E75', a: 'Water sports at Calangute — parasailing & jet ski', n: 'Parasailing ₹800, jet ski ₹700' }, { t: 'Evening', d: '#0F6E56', a: 'Anjuna Flea Market & sunset cocktails', n: 'Wednesday market is the largest' }] },
      { theme: 'Old Goa heritage', icon: '⛪', color: '#534AB7', bg: '#EEEDFE', acts: [{ t: 'Morning', d: '#7F77DD', a: 'Basilica of Bom Jesus UNESCO tour', n: 'Free entry, arrive early' }, { t: 'Afternoon', d: '#534AB7', a: 'Fontainhas Latin Quarter walk', n: 'Colorful Portuguese architecture' }, { t: 'Evening', d: '#3C3489', a: 'Panjim Night Market & seafood dinner', n: 'Try prawn recheado masala' }] },
      { theme: 'South Goa serenity', icon: '🌅', color: '#BA7517', bg: '#FAEEDA', acts: [{ t: 'Morning', d: '#EF9F27', a: 'Palolem Beach — crescent, calm waters', n: 'Far less crowded than North' }, { t: 'Noon', d: '#BA7517', a: 'Dolphin spotting boat tour 1.5hr', n: 'Book at beach shack, ₹400/person' }, { t: 'Evening', d: '#854F0B', a: 'Dudhsagar Falls day trip (if open)', n: '2hr drive, open Oct–May only' }] },
      { theme: 'Spice plantation & hinterland', icon: '🌿', color: '#3B6D11', bg: '#EAF3DE', acts: [{ t: 'Morning', d: '#97C459', a: 'Savoi Spice Plantation guided tour', n: 'See cardamom, pepper, vanilla' }, { t: 'Afternoon', d: '#3B6D11', a: 'Butterfly Beach hike 20-min jungle trail', n: 'One of Goa\'s hidden gems' }, { t: 'Evening', d: '#27500A', a: 'Vagator cliffside sunset + bonfire', n: 'Bring jacket after sunset' }] },
      { theme: 'Island & water day', icon: '⛵', color: '#185FA5', bg: '#E6F1FB', acts: [{ t: 'Morning', d: '#378ADD', a: 'Grand Island snorkelling full day', n: 'Book package ₹1500/person' }, { t: 'Afternoon', d: '#185FA5', a: 'Goa Chitra Museum folk artefacts', n: 'Hidden gem, very few tourists' }, { t: 'Evening', d: '#0C447C', a: 'Mandovi River dinner cruise', n: 'Live Goan folk music included' }] },
      { theme: 'Yoga & wellness', icon: '🧘', color: '#993556', bg: '#FBEAF0', acts: [{ t: 'Morning', d: '#D4537E', a: 'Sunrise yoga at Arambol Beach', n: 'Multiple free classes on sand' }, { t: 'Afternoon', d: '#993556', a: 'Ayurvedic Shirodhara massage session', n: '2hr session, book day before' }, { t: 'Evening', d: '#72243E', a: 'Kala Academy cultural performance', n: 'Check event calendar in advance' }] },
      { theme: 'Shopping & farewell', icon: '🛍️', color: '#888780', bg: '#F1EFE8', acts: [{ t: 'Morning', d: '#B4B2A9', a: 'Mapusa Friday Market for souvenirs', n: 'Cashew feni, spices, fabrics' }, { t: 'Afternoon', d: '#5F5E5A', a: 'Dona Paula viewpoint photo stop', n: 'Zuari River confluence views' }, { t: 'Evening', d: '#444441', a: 'Final meal at Martin\'s Corner Betalbatim', n: 'Best prawn curry in Goa' }] }
    ]
  },
  rajasthan: {
    name: 'Rajasthan', icon: '🏰', tag: 'Forts + Culture', cat: 'heritage', budgetPill: 'budget-mid', budgetLabel: 'Mid',
    budgetPerDay: { budget: 2000, mid: 5000, luxury: 16000 },
    hotels: {
      budget: ['Zostel Jaipur', '₹500–800/night', 'Heritage haveli-style hostel'],
      mid: ['Alsisar Haveli Jaipur', '₹4,500–7,000/night', 'Heritage boutique, rooftop pool'],
      luxury: ['Rambagh Palace Jaipur', '₹35,000+/night', 'Former royal palace, ultra-luxury']
    },
    tips: ['Best time: Oct–Feb', 'Book trains well in advance', 'Negotiate at markets — expected', 'Carry cash in smaller towns'],
    days: [
      { theme: 'Jaipur — Pink City', icon: '🏰', color: '#993556', bg: '#FBEAF0', acts: [{ t: 'Morning', d: '#D4537E', a: 'Amber Fort elephant ride & palace tour', n: 'Book online to skip queue' }, { t: 'Afternoon', d: '#993556', a: 'Hawa Mahal & City Palace walk', n: 'Afternoon light is golden for photos' }, { t: 'Evening', d: '#72243E', a: 'Jantar Mantar & Johari Bazaar shopping', n: 'Bargain hard for gems & textiles' }] },
      { theme: 'Jodhpur — Blue City', icon: '💙', color: '#185FA5', bg: '#E6F1FB', acts: [{ t: 'Morning', d: '#378ADD', a: 'Mehrangarh Fort — one of India\'s largest', n: 'Sunrise view is extraordinary' }, { t: 'Afternoon', d: '#185FA5', a: 'Clock Tower Sardar Market & street food', n: 'Try mirchi bada & mawa kachori' }, { t: 'Evening', d: '#0C447C', a: 'Sunset at Jaswant Thada cenotaph', n: 'Glows golden in last light' }] },
      { theme: 'Udaipur — Lake City', icon: '🏛️', color: '#1D9E75', bg: '#E1F5EE', acts: [{ t: 'Morning', d: '#5DCAA5', a: 'City Palace complex & museum 3–4hr', n: 'Book skip-the-line combo ticket' }, { t: 'Afternoon', d: '#1D9E75', a: 'Lake Pichola boat ride to Jag Mandir', n: 'James Bond island location!' }, { t: 'Evening', d: '#0F6E56', a: 'Bagore-ki-Haveli cultural dance show', n: 'Starts 7pm, book by 5pm' }] },
      { theme: 'Jaisalmer — Desert City', icon: '🐪', color: '#BA7517', bg: '#FAEEDA', acts: [{ t: 'Morning', d: '#EF9F27', a: 'Jaisalmer Fort — a living fort', n: 'Stay inside the fort is possible' }, { t: 'Afternoon', d: '#BA7517', a: 'Patwon-ki-Haveli intricate carvings', n: 'Best merchant haveli in Rajasthan' }, { t: 'Evening', d: '#854F0B', a: 'Sam Sand Dunes camel ride & desert camp', n: 'Overnight camp is magical' }] },
      { theme: 'Pushkar — Sacred Town', icon: '🛕', color: '#534AB7', bg: '#EEEDFE', acts: [{ t: 'Morning', d: '#7F77DD', a: 'Pushkar Lake Ghats & Brahma Temple', n: 'One of few Brahma temples in world' }, { t: 'Afternoon', d: '#534AB7', a: 'Rooftop cafes & Pushkar Bazaar', n: 'Famous for tie-dye & silver jewellery' }, { t: 'Evening', d: '#3C3489', a: 'Savitri Temple sunset via ropeway', n: 'Panoramic view of entire valley' }] },
      { theme: 'Chittorgarh & Kumbhalgarh', icon: '🏯', color: '#A32D2D', bg: '#FCEBEB', acts: [{ t: 'Morning', d: '#E24B4A', a: 'Chittorgarh Fort — largest in India', n: 'Story of Rani Padmini\'s valor' }, { t: 'Afternoon', d: '#A32D2D', a: 'Kumbhalgarh Wall — 38km, second longest wall on Earth', n: 'Incredible views at every turn' }, { t: 'Evening', d: '#791F1F', a: 'Light & sound show at the fort', n: 'Hindi & English shows available' }] },
      { theme: 'Shopping & farewell', icon: '🧵', color: '#888780', bg: '#F1EFE8', acts: [{ t: 'Morning', d: '#B4B2A9', a: 'Block printing workshop Sanganer village', n: 'Make your own printed fabric' }, { t: 'Afternoon', d: '#5F5E5A', a: 'Bapu Bazaar — best value shopping', n: 'Mojris, blue pottery, block print' }, { t: 'Evening', d: '#444441', a: 'Dal Baati Churma farewell dinner', n: 'Laxmi Misthan Bhandar is iconic' }] }
    ]
  },
  kerala: {
    name: 'Kerala', icon: '🌴', tag: 'Backwaters + Nature', cat: 'nature', budgetPill: 'budget-mid', budgetLabel: 'Mid',
    budgetPerDay: { budget: 2200, mid: 5000, luxury: 15000 },
    hotels: {
      budget: ['Zostel Kochi', '₹600–900/night', 'Fort Kochi heritage area'],
      mid: ['Fragrant Nature Kochi', '₹4,000–6,500/night', '4-star, backwater views'],
      luxury: ['Kumarakom Lake Resort', '₹28,000+/night', 'Villas on Vembanad Lake']
    },
    tips: ['Best time: Sep–Mar', 'Book houseboats 2 weeks ahead', 'Light cotton + rain jacket', 'Hire car with driver — most flexible'],
    days: [
      { theme: 'Kochi — Port City', icon: '⛵', color: '#1D9E75', bg: '#E1F5EE', acts: [{ t: 'Morning', d: '#5DCAA5', a: 'Chinese Fishing Nets at Fort Kochi sunrise', n: 'Best photos 6–8am' }, { t: 'Afternoon', d: '#1D9E75', a: 'Mattancherry Palace & Jewish Synagogue', n: 'Dutch Palace murals are stunning' }, { t: 'Evening', d: '#0F6E56', a: 'Kathakali performance — watch makeup from 5pm', n: 'Kerala Kathakali Centre' }] },
      { theme: 'Alleppey backwaters', icon: '🌊', color: '#185FA5', bg: '#E6F1FB', acts: [{ t: 'Morning', d: '#378ADD', a: 'Board houseboat — breakfast on water', n: 'Overnight houseboat is must-do' }, { t: 'Afternoon', d: '#185FA5', a: 'Drift through Vembanad Lake & canals', n: 'Watch village life from deck' }, { t: 'Evening', d: '#0C447C', a: 'Sunset on deck + Kerala dinner', n: 'Fish curry & appam — divine' }] },
      { theme: 'Munnar tea hills', icon: '🍵', color: '#3B6D11', bg: '#EAF3DE', acts: [{ t: 'Morning', d: '#97C459', a: 'Tea Museum & factory visit', n: 'Learn how tea is processed' }, { t: 'Afternoon', d: '#3B6D11', a: 'Eravikulam NP — Nilgiri tahr spotting', n: 'Tickets must be pre-booked' }, { t: 'Evening', d: '#27500A', a: 'Echo Point & Mattupetty Dam walk', n: 'Misty evenings are magical here' }] },
      { theme: 'Thekkady wildlife', icon: '🐘', color: '#854F0B', bg: '#FAEEDA', acts: [{ t: 'Morning', d: '#EF9F27', a: 'Periyar Wildlife boat safari at dawn', n: 'Elephants come to lake banks early' }, { t: 'Afternoon', d: '#854F0B', a: 'Spice plantation tour & cooking class', n: 'Cardamom, pepper, turmeric live' }, { t: 'Evening', d: '#633806', a: 'Kalaripayattu martial arts show', n: 'World\'s oldest martial art' }] },
      { theme: 'Wayanad adventure', icon: '🌄', color: '#534AB7', bg: '#EEEDFE', acts: [{ t: 'Morning', d: '#7F77DD', a: 'Chembra Peak trek — heart-shaped lake', n: 'Guide & permit required' }, { t: 'Afternoon', d: '#534AB7', a: 'Edakkal Caves prehistoric rock art', n: '6000-year-old carvings' }, { t: 'Evening', d: '#3C3489', a: 'Soochippara Waterfalls & bamboo forest', n: 'Best in post-monsoon season' }] },
      { theme: 'Kovalam beach & wellness', icon: '🌞', color: '#D4537E', bg: '#FBEAF0', acts: [{ t: 'Morning', d: '#ED93B1', a: 'Lighthouse Beach morning swim', n: 'Calmer at Hawa Beach nearby' }, { t: 'Afternoon', d: '#D4537E', a: 'Ayurvedic Panchakarma 2hr session', n: 'Book the day before' }, { t: 'Evening', d: '#993556', a: 'Vizhinjam fishing harbour sunset walk', n: 'Watch colorful boats return' }] },
      { theme: 'Trivandrum culture & temples', icon: '🛕', color: '#888780', bg: '#F1EFE8', acts: [{ t: 'Morning', d: '#B4B2A9', a: 'Padmanabhaswamy Temple — world\'s richest', n: 'Dress code strictly enforced' }, { t: 'Afternoon', d: '#5F5E5A', a: 'Napier Museum & Kerala crafts', n: 'Beautiful colonial building' }, { t: 'Evening', d: '#444441', a: 'Kerala Sadhya farewell on banana leaf', n: '24+ dishes, absolutely worth it' }] }
    ]
  },
  mumbai: {
    name: 'Mumbai', icon: '🌆', tag: 'City + Food', cat: 'heritage', budgetPill: 'budget-low', budgetLabel: 'Budget',
    budgetPerDay: { budget: 1800, mid: 4500, luxury: 13000 },
    hotels: {
      budget: ['Backpacker Panda Colaba', '₹700–1000/night', 'Walking distance to Gateway'],
      mid: ['Trident Nariman Point', '₹7,000–11,000/night', '4-star, Marine Drive views'],
      luxury: ['The Taj Mahal Palace', '₹28,000+/night', 'Iconic 5-star, harbour facing']
    },
    tips: ['Use local trains — buy a day pass', 'Best street food is at dusk', 'Auto-rickshaws only in suburbs', 'Monsoon (Jun–Sep) is atmospheric'],
    days: [
      { theme: 'Icons & South Mumbai', icon: '🌆', color: '#185FA5', bg: '#E6F1FB', acts: [{ t: 'Morning', d: '#378ADD', a: 'Gateway of India & Taj Hotel at sunrise', n: 'Arrive 7am for peaceful photos' }, { t: 'Afternoon', d: '#185FA5', a: 'Elephanta Caves UNESCO boat trip', n: '1hr ferry from Gateway ₹200' }, { t: 'Evening', d: '#0C447C', a: 'Marine Drive — Queen\'s Necklace at night', n: 'Walk Nariman Point to Chowpatty' }] },
      { theme: 'Street food & Dharavi', icon: '🍛', color: '#BA7517', bg: '#FAEEDA', acts: [{ t: 'Morning', d: '#EF9F27', a: 'Dharavi slum tour (ethical & eye-opening)', n: 'Book with Reality Tours & Travel' }, { t: 'Afternoon', d: '#BA7517', a: 'Crawford Market & Colaba Causeway', n: 'Best for cheap shopping' }, { t: 'Evening', d: '#854F0B', a: 'Vada Pav, Bhel & Pani Puri at Juhu Beach', n: 'Elco Pani Puri is legendary' }] },
      { theme: 'Bollywood & Bandra', icon: '🎬', color: '#993556', bg: '#FBEAF0', acts: [{ t: 'Morning', d: '#D4537E', a: 'Film City Studios tour in Goregaon', n: 'Book ahead, 3hr guided tour' }, { t: 'Afternoon', d: '#993556', a: 'Siddhivinayak Temple & Bandra Fort', n: 'Sea Link views from Bandra Fort' }, { t: 'Evening', d: '#72243E', a: 'Worli Sea Link drive + dinner at Pali Village', n: 'Pali Village Cafe is outstanding' }] },
      { theme: 'Heritage & art walk', icon: '🏛️', color: '#3B6D11', bg: '#EAF3DE', acts: [{ t: 'Morning', d: '#97C459', a: 'CST Station — Gothic UNESCO marvel', n: 'Still a working station, always buzzing' }, { t: 'Afternoon', d: '#3B6D11', a: 'Bhau Daji Lad Museum & Khotachiwadi', n: 'Oldest Mumbai museum, beautifully restored' }, { t: 'Evening', d: '#27500A', a: 'Kala Ghoda Art Precinct galleries & cafes', n: 'Bombay House & Sassoon Library nearby' }] }
    ]
  },
  manali: {
    name: 'Manali', icon: '🏔️', tag: 'Mountains + Snow', cat: 'mountain', budgetPill: 'budget-low', budgetLabel: 'Budget',
    budgetPerDay: { budget: 1500, mid: 4000, luxury: 12000 },
    hotels: {
      budget: ['Zostel Manali', '₹500–800/night', 'Old Manali, great views & social'],
      mid: ['The Orchard Greens', '₹3,500–6,000/night', 'Apple orchard property'],
      luxury: ['Span Resort & Spa', '₹14,000+/night', 'Riverside luxury, Kullu Valley']
    },
    tips: ['Acclimatize day 1 — avoid alcohol', 'Permit for Rohtang Pass — book online', 'Carry warm clothes even in summer', 'Roads close Nov–May — check before going'],
    days: [
      { theme: 'Old Manali & temples', icon: '🛕', color: '#534AB7', bg: '#EEEDFE', acts: [{ t: 'Morning', d: '#7F77DD', a: 'Hadimba Devi Temple in cedar forest', n: 'Built 1553, no shoes allowed' }, { t: 'Afternoon', d: '#534AB7', a: 'Old Manali village walk & Manu Temple', n: 'Charming cafes & apple orchards' }, { t: 'Evening', d: '#3C3489', a: 'Mall Road & Vashisht hot springs', n: 'Natural sulphur springs till 10pm' }] },
      { theme: 'Rohtang & Solang adventure', icon: '🏔️', color: '#185FA5', bg: '#E6F1FB', acts: [{ t: 'Pre-dawn', d: '#378ADD', a: 'Rohtang Pass — snow even in summer', n: 'Start 5am to beat traffic & clouds' }, { t: 'Afternoon', d: '#185FA5', a: 'Solang Valley — skiing & paragliding', n: 'Book paragliding at valley entry ₹2500' }, { t: 'Evening', d: '#0C447C', a: 'Bonfire & Himachali dinner in Manali', n: 'Try siddu & trout fish curry' }] },
      { theme: 'Spiti Valley drive', icon: '🚗', color: '#888780', bg: '#F1EFE8', acts: [{ t: 'Morning', d: '#B4B2A9', a: 'Drive to Kaza via Kunzum Pass 4551m', n: 'One of highest motorable passes' }, { t: 'Afternoon', d: '#5F5E5A', a: 'Key Monastery & Kibber village', n: 'World\'s highest motorable village' }, { t: 'Evening', d: '#444441', a: 'Stargazing — zero light pollution in Spiti', n: 'Milky Way clearly visible' }] },
      { theme: 'River rafting & trekking', icon: '🏕️', color: '#1D9E75', bg: '#E1F5EE', acts: [{ t: 'Morning', d: '#5DCAA5', a: 'Beas River white-water rafting Grade II–III', n: 'Pirdi to Jhiri, 2hr, ₹1200/person' }, { t: 'Afternoon', d: '#1D9E75', a: 'Jogini Falls trek 3km — waterfall reward', n: 'Moderate difficulty, great views' }, { t: 'Evening', d: '#0F6E56', a: 'Kullu Dussehra cultural show if in season', n: 'International festival, October only' }] }
    ]
  },
  varanasi: {
    name: 'Varanasi', icon: '🕌', tag: 'Temples + Ghats', cat: 'spiritual', budgetPill: 'budget-low', budgetLabel: 'Budget',
    budgetPerDay: { budget: 1200, mid: 3500, luxury: 10000 },
    hotels: {
      budget: ['BrijRama Hostel Assi Ghat', '₹400–700/night', 'Walking distance to all ghats'],
      mid: ['BrijRama Palace', '₹8,000–13,000/night', 'Heritage hotel right on the Ganga'],
      luxury: ['Taj Nadesar Palace', '₹20,000+/night', 'Colonial-era 5-star, royal gardens']
    },
    tips: ['Stay near Assi Ghat for best vibe', 'Tuk-tuks faster in old city lanes', 'Varanasi silk — buy from govt shops only', 'Banarasi paan & kachori are must-eats'],
    days: [
      { theme: 'Ghats at dawn', icon: '🌅', color: '#BA7517', bg: '#FAEEDA', acts: [{ t: 'Pre-dawn', d: '#EF9F27', a: 'Boat ride at Dashashwamedh Ghat 5am', n: 'Most sacred moment of the day' }, { t: 'Morning', d: '#BA7517', a: 'Morning Ganga Aarti & 85-ghat walk', n: 'Each ghat has its own story' }, { t: 'Evening', d: '#854F0B', a: 'Grand Ganga Aarti — fire & chanting', n: 'Arrive 30min early for good spot' }] },
      { theme: 'Temples & old lanes', icon: '🛕', color: '#993556', bg: '#FBEAF0', acts: [{ t: 'Morning', d: '#D4537E', a: 'Kashi Vishwanath — most sacred Shiva temple', n: 'Camera not allowed inside' }, { t: 'Afternoon', d: '#993556', a: 'Gali walk through Vishwanath Gali market', n: 'Silk sarees, silver, religious items' }, { t: 'Evening', d: '#72243E', a: 'Manikarnika Ghat — sacred cremation ghat', n: 'Observe respectfully, no photos' }] },
      { theme: 'Sarnath & Buddhism', icon: '☸️', color: '#1D9E75', bg: '#E1F5EE', acts: [{ t: 'Morning', d: '#5DCAA5', a: 'Sarnath — where Buddha gave first sermon', n: '10km from Varanasi' }, { t: 'Afternoon', d: '#1D9E75', a: 'Dhamek Stupa & Sarnath Museum', n: 'Lion Capital original is here' }, { t: 'Evening', d: '#0F6E56', a: 'Assi Ghat evening scene & local chai', n: 'Most laid-back ghat' }] }
    ]
  },
  delhi: {
    name: 'Delhi', icon: '🏯', tag: 'History + Street Food', cat: 'heritage', budgetPill: 'budget-low', budgetLabel: 'Budget',
    budgetPerDay: { budget: 1800, mid: 5000, luxury: 18000 },
    hotels: {
      budget: ['Moustache Hostel New Delhi', '₹500–800/night', 'Paharganj, near New Delhi station'],
      mid: ['The Lalit New Delhi', '₹6,000–10,000/night', '4-star, Connaught Place'],
      luxury: ['The Imperial New Delhi', '₹22,000+/night', 'Colonial-era luxury, Janpath']
    },
    tips: ['Best time: Oct–Mar', 'Use Metro — cheapest & fastest', 'Chandni Chowk closed Mondays', 'Book Qutub Minar tickets online'],
    days: [
      { theme: 'Old Delhi & Mughal glory', icon: '🏯', color: '#993556', bg: '#FBEAF0', acts: [{ t: 'Morning', d: '#D4537E', a: 'Red Fort & Chandni Chowk rickshaw ride', n: 'Start 8am before crowds swell' }, { t: 'Afternoon', d: '#993556', a: 'Jama Masjid & Karim\'s restaurant', n: 'Oldest mosque, iconic mutton lunch' }, { t: 'Evening', d: '#72243E', a: 'Spice Market & Paranthe Wali Gali', n: '200-year-old parathas, must eat' }] },
      { theme: 'New Delhi monuments', icon: '🏛️', color: '#185FA5', bg: '#E6F1FB', acts: [{ t: 'Morning', d: '#378ADD', a: 'India Gate, Rajpath & Rashtrapati Bhavan', n: 'Vast ceremonial boulevard' }, { t: 'Afternoon', d: '#185FA5', a: 'Qutub Minar UNESCO complex', n: '12th-century 73m minaret' }, { t: 'Evening', d: '#0C447C', a: 'Humayun\'s Tomb — inspiration for Taj Mahal', n: 'Sunset photos are spectacular' }] },
      { theme: 'Markets & culture', icon: '🛒', color: '#BA7517', bg: '#FAEEDA', acts: [{ t: 'Morning', d: '#EF9F27', a: 'Akshardham Temple — Hindu architecture marvel', n: 'No phones, lockers outside' }, { t: 'Afternoon', d: '#BA7517', a: 'Dilli Haat craft market & lunch', n: 'Crafts from every Indian state' }, { t: 'Evening', d: '#854F0B', a: 'Connaught Place dinner & Khan Market', n: 'Wenger\'s pastries since 1926' }] },
      { theme: 'Agra day trip', icon: '🕌', color: '#1D9E75', bg: '#E1F5EE', acts: [{ t: 'Early', d: '#5DCAA5', a: 'Gatimaan Express train to Agra 6am', n: '2hr, book 3 weeks ahead' }, { t: 'Morning', d: '#1D9E75', a: 'Taj Mahal sunrise — one of the 7 wonders', n: 'Book skip-queue ticket online' }, { t: 'Afternoon', d: '#0F6E56', a: 'Agra Fort & Mehtab Bagh sunset view', n: 'Taj from across the river' }] }
    ]
  },
  andaman: {
    name: 'Andaman', icon: '🏝️', tag: 'Islands + Scuba', cat: 'beach', budgetPill: 'budget-high', budgetLabel: 'Luxury',
    budgetPerDay: { budget: 3500, mid: 7000, luxury: 20000 },
    hotels: {
      budget: ['Teal Guest House Neil Island', '₹1,200–1,800/night', 'Simple, clean, beach-facing'],
      mid: ['SeaShell Havelock', '₹5,500–9,000/night', '4-star, Radhanagar Beach access'],
      luxury: ['Barefoot at Havelock', '₹18,000+/night', 'Eco-luxury cottages, private beach']
    },
    tips: ['Best time: Oct–May (avoid monsoon)', 'Book ferry tickets well in advance', 'Carry cash — ATMs unreliable on islands', 'Permit required — included in flight'],
    days: [
      { theme: 'Port Blair arrival', icon: '🏛️', color: '#A32D2D', bg: '#FCEBEB', acts: [{ t: 'Morning', d: '#F09595', a: 'Cellular Jail UNESCO monument tour', n: 'Moving account of freedom fighters' }, { t: 'Afternoon', d: '#A32D2D', a: 'Corbyn\'s Cove Beach & Anthropological Museum', n: 'History of Andamanese tribes' }, { t: 'Evening', d: '#791F1F', a: 'Cellular Jail Sound & Light show', n: 'Book tickets online, deeply moving' }] },
      { theme: 'Havelock Island beaches', icon: '🏖️', color: '#1D9E75', bg: '#E1F5EE', acts: [{ t: 'Morning', d: '#5DCAA5', a: 'Ferry to Havelock — 2hr from Port Blair', n: 'Book Makruzz or Green Ocean ferry' }, { t: 'Afternoon', d: '#1D9E75', a: 'Radhanagar Beach — Asia\'s best beach', n: 'Sunset here is otherworldly' }, { t: 'Evening', d: '#0F6E56', a: 'Elephant Beach snorkelling prep', n: 'Book package for tomorrow morning' }] },
      { theme: 'Scuba & snorkelling', icon: '🤿', color: '#185FA5', bg: '#E6F1FB', acts: [{ t: 'Morning', d: '#378ADD', a: 'Elephant Beach scuba dive / snorkelling', n: 'Coral reefs untouched, crystal water' }, { t: 'Afternoon', d: '#185FA5', a: 'Kalapathar Beach — black rocks, calm', n: 'Least crowded beach in Havelock' }, { t: 'Evening', d: '#0C447C', a: 'Beach bonfire dinner at resort', n: 'Fresh lobster & grilled fish' }] },
      { theme: 'Neil Island escape', icon: '🌴', color: '#3B6D11', bg: '#EAF3DE', acts: [{ t: 'Morning', d: '#97C459', a: 'Ferry to Neil Island — 45min', n: 'Smaller, quieter, more pristine' }, { t: 'Afternoon', d: '#3B6D11', a: 'Bharatpur & Laxmanpur Beach walk', n: 'Natural rock bridge at Laxmanpur' }, { t: 'Evening', d: '#27500A', a: 'Stargazing from beach — zero light pollution', n: 'Clearest night sky in India' }] }
    ]
  },
  ooty: {
    name: 'Ooty', icon: '🌿', tag: 'Hills + Tea Gardens', cat: 'nature', budgetPill: 'budget-low', budgetLabel: 'Budget',
    budgetPerDay: { budget: 1500, mid: 4000, luxury: 12000 },
    hotels: {
      budget: ['Zostel Ooty', '₹600–900/night', 'Colonial bungalow, great hill views'],
      mid: ['Savoy Hotel Ooty', '₹4,500–7,500/night', 'Heritage hotel, IHCL, 1829 original'],
      luxury: ['Taj Savoy Ooty', '₹12,000+/night', 'Fully restored colonial luxury estate']
    },
    tips: ['Best time: Apr–Jun & Sep–Nov', 'Nilgiri Mountain Railway is a must', 'Book toy train months ahead', 'Ooty cheese & chocolate are great souvenirs'],
    days: [
      { theme: 'Toy train & Botanical Garden', icon: '🚂', color: '#3B6D11', bg: '#EAF3DE', acts: [{ t: 'Morning', d: '#97C459', a: 'Nilgiri Mountain Railway toy train ride', n: 'UNESCO heritage, book months ahead' }, { t: 'Afternoon', d: '#3B6D11', a: 'Government Botanical Gardens — 55 acres', n: 'Over 650 plant species, Victorian layout' }, { t: 'Evening', d: '#27500A', a: 'Ooty Lake boating & rose garden walk', n: 'Rose Garden has 20,000 varieties' }] },
      { theme: 'Tea estates & Doddabetta', icon: '🍵', color: '#1D9E75', bg: '#E1F5EE', acts: [{ t: 'Morning', d: '#5DCAA5', a: 'Doddabetta Peak — highest in Nilgiris 2637m', n: 'Telescope house at the top' }, { t: 'Afternoon', d: '#1D9E75', a: 'Tea factory & estate tour near Coonoor', n: 'Free tea tasting at factory' }, { t: 'Evening', d: '#0F6E56', a: 'Lamb\'s Rock & Dolphin\'s Nose viewpoints', n: 'Spectacular valley & waterfall views' }] },
      { theme: 'Mudumalai wildlife & market', icon: '🐘', color: '#BA7517', bg: '#FAEEDA', acts: [{ t: 'Morning', d: '#EF9F27', a: 'Mudumalai Tiger Reserve jeep safari', n: 'Book govt safari, 6am is best' }, { t: 'Afternoon', d: '#BA7517', a: 'Pykara Lake & Pykara Waterfalls', n: 'Boating on the lake is peaceful' }, { t: 'Evening', d: '#854F0B', a: 'Ooty market — local honey, spices & cheese', n: 'Tribal honey is exceptional' }] }
    ]
  },
  ladakh: {
    name: 'Ladakh', icon: '❄️', tag: 'High Altitude + Monasteries', cat: 'mountain', budgetPill: 'budget-high', budgetLabel: 'High',
    budgetPerDay: { budget: 2500, mid: 6000, luxury: 18000 },
    hotels: {
      budget: ['Stok homestay Leh', '₹700–1200/night', 'Authentic homestay, local family'],
      mid: ['The Zen Ladakh', '₹5,000–8,000/night', 'Boutique, mountain views, Leh center'],
      luxury: ['The Chamba Camp Thiksey', '₹35,000+/night', 'Luxury tented camp, monastery backdrop']
    },
    tips: ['Acclimatize 2 full days before any trek', 'Inner line permit for Nubra, Pangong', 'Best time: Jun–Sep — roads open', 'Carry warm layers even in July'],
    days: [
      { theme: 'Leh acclimatization day', icon: '🏙️', color: '#534AB7', bg: '#EEEDFE', acts: [{ t: 'Morning', d: '#7F77DD', a: 'Rest & hydrate — acclimatize at 3500m', n: 'Do NOT rush on arrival day' }, { t: 'Afternoon', d: '#534AB7', a: 'Shanti Stupa sunset walk — gentle exercise', n: 'Panoramic view of entire Leh valley' }, { t: 'Evening', d: '#3C3489', a: 'Leh Market & local Tibetan thukpa dinner', n: 'Momos & butter tea are a must' }] },
      { theme: 'Monasteries of Leh', icon: '🛕', color: '#BA7517', bg: '#FAEEDA', acts: [{ t: 'Morning', d: '#EF9F27', a: 'Thiksey Monastery & Spituk Gompa', n: 'Thiksey resembles Potala Palace Lhasa' }, { t: 'Afternoon', d: '#BA7517', a: 'Hemis Monastery — largest in Ladakh', n: 'Hemis Festival in July is spectacular' }, { t: 'Evening', d: '#854F0B', a: 'Magnetic Hill & Indus-Zanskar confluence', n: 'Natural optical illusion on the road' }] },
      { theme: 'Nubra Valley', icon: '🐪', color: '#1D9E75', bg: '#E1F5EE', acts: [{ t: 'Morning', d: '#5DCAA5', a: 'Khardung La Pass 5359m — world\'s highest road', n: 'Permit required, carry oxygen' }, { t: 'Afternoon', d: '#1D9E75', a: 'Nubra Valley sand dunes & double-hump camel', n: 'Camel safari ₹300 for 15min' }, { t: 'Evening', d: '#0F6E56', a: 'Diskit Monastery & Maitreya Buddha statue', n: '32m statue gazing toward Pakistan border' }] },
      { theme: 'Pangong Tso Lake', icon: '💙', color: '#185FA5', bg: '#E6F1FB', acts: [{ t: 'Morning', d: '#378ADD', a: 'Drive to Pangong Tso — 5hr from Leh', n: 'Carry packed lunch, no shops en route' }, { t: 'Afternoon', d: '#185FA5', a: 'Walk the lake shore — 134km long, 3 countries', n: 'Colors shift blue to turquoise to green' }, { t: 'Evening', d: '#0C447C', a: 'Camp overnight at Pangong lake shore', n: 'Sunrise reflection is absolutely surreal' }] }
    ]
  }
};

// ── State ──────────────────────────────────────────────────────
let selCity = null, budgetType = 'budget', currentCity = '', currentNights = 3;

// ── Boot ───────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => renderCities());

// ── City grid ─────────────────────────────────────────────────
function renderCities(filter = 'all') {
  const g = document.getElementById('cityGrid');
  g.innerHTML = '';
  Object.entries(CITIES_DATA).forEach(([k, c]) => {
    if (filter !== 'all' && c.cat !== filter) return;
    const d = document.createElement('div');
    d.className = 'city-card'; d.dataset.key = k;
    d.innerHTML = `<div class="icon">${c.icon}</div><div class="name">${c.name}</div><div class="tag">${c.tag}</div><span class="budget-pill ${c.budgetPill}">${c.budgetLabel}</span>`;
    d.onclick = () => selectCity(k, d);
    if (selCity === k) d.classList.add('selected');
    g.appendChild(d);
  });
}

function filterCities(f, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCities(f);
}

function selectCity(k, el) {
  document.querySelectorAll('.city-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected'); selCity = k;
  const btn = document.getElementById('genBtn');
  btn.disabled = false;
  btn.textContent = `Plan my ${CITIES_DATA[k].name} trip →`;
}

function updateNights(v) {
  document.getElementById('nightsOut').textContent = `${v} nights · ${parseInt(v) + 1} days`;
}

function setBudget(t, el) {
  document.querySelectorAll('.btype-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active'); budgetType = t;
}

// ── Generate ──────────────────────────────────────────────────
function generatePlan() {
  currentNights = parseInt(document.getElementById('nightsRange').value);
  currentCity = CITIES_DATA[selCity].name;
  ['cityGrid', 'filterRow'].forEach(id => document.getElementById(id).style.display = 'none');
  document.querySelector('.controls-row').style.display = 'none';
  document.querySelector('.ctrl-box').style.display = 'none';
  document.getElementById('genBtn').style.display = 'none';
  document.getElementById('loader').style.display = 'block';
  setTimeout(() => {
    document.getElementById('loader').style.display = 'none';
    renderResult(selCity, currentNights);
  }, 1300);
}

function renderResult(key, nights) {
  const c = CITIES_DATA[key];
  document.getElementById('resultTitle').textContent = `${c.icon} ${c.name} · ${nights}-night itinerary`;
  renderBudget(c, nights); renderHotels(c); renderDays(c, nights); renderTips(c);
  document.getElementById('result').style.display = 'block';
}

// ── Budget summary ────────────────────────────────────────────
function renderBudget(c, nights) {
  const pd = c.budgetPerDay[budgetType];
  const labels = { budget: 'Budget', mid: 'Mid-range', luxury: 'Luxury' };
  const hotel = c.hotels[budgetType];
  document.getElementById('budgetSummary').innerHTML = `
    <div class="bsum-card"><div class="bsum-label">Budget type</div><div class="bsum-val">${labels[budgetType]}</div><div class="bsum-note">per person</div></div>
    <div class="bsum-card"><div class="bsum-label">Per day</div><div class="bsum-val">₹${pd.toLocaleString()}</div><div class="bsum-note">hotel + food + activities</div></div>
    <div class="bsum-card"><div class="bsum-label">Total trip</div><div class="bsum-val">₹${(pd * (nights + 1)).toLocaleString()}</div><div class="bsum-note">${nights} nights</div></div>
    <div class="bsum-card"><div class="bsum-label">Recommended stay</div><div class="bsum-val" style="font-size:12px">${hotel[0]}</div><div class="bsum-note">${hotel[1]}</div></div>`;
}

// ── Hotels ────────────────────────────────────────────────────
function renderHotels(c) {
  const tiers = ['budget', 'mid', 'luxury'];
  const labels = ['Budget stay', 'Mid-range', 'Luxury'];
  const stars = ['★★☆☆☆', '★★★★☆', '★★★★★'];
  const tagStyles = [
    'background:#E1F5EE;color:#0F6E56',
    'background:#FAEEDA;color:#854F0B',
    'background:#FBEAF0;color:#72243E'
  ];
  document.getElementById('hotelsSection').innerHTML = `
    <div class="section-title">Hotel recommendations</div>
    <div class="hotel-grid">${tiers.map((t, i) => `
      <div class="hotel-card">
        <div class="hotel-name">${c.hotels[t][0]}</div>
        <div class="hotel-stars">${stars[i]} ${labels[i]}</div>
        <div class="hotel-price">${c.hotels[t][1]}</div>
        <span class="hotel-tag" style="${tagStyles[i]}">${c.hotels[t][2]}</span>
      </div>`).join('')}
    </div>`;
}

// ── Day cards ─────────────────────────────────────────────────
function renderDays(c, nights) {
  document.getElementById('itnTitle').textContent = 'Day-by-day itinerary';
  const container = document.getElementById('dayCards');
  container.innerHTML = '';
  c.days.slice(0, nights + 1).forEach((day, i) => {
    const card = document.createElement('div');
    card.className = 'day-card';
    card.innerHTML = `
      <div class="day-header">
        <div class="day-num" style="background:${day.bg};color:${day.color}">${i + 1}</div>
        <div><div class="day-title">${day.icon} ${day.theme}</div><div class="day-sub">Day ${i + 1}</div></div>
      </div>
      <div class="activities">
        ${day.acts.map(a => `
          <div class="activity">
            <span class="time-b">${a.t}</span>
            <div class="act-dot" style="background:${a.d}"></div>
            <div><div class="act-text">${a.a}</div><div class="act-note">${a.n}</div></div>
          </div>`).join('')}
      </div>`;
    container.appendChild(card);
  });
}

// ── Tips ──────────────────────────────────────────────────────
function renderTips(c) {
  document.getElementById('tipsSection').innerHTML = `
    <div class="tips-title">Quick tips for ${c.name}</div>
    <ul style="list-style:none">
      ${c.tips.map(t => `<li class="tip-item"><span>→</span>${t}</li>`).join('')}
    </ul>`;
}

// ── Share & Download ──────────────────────────────────────────
function toggleShare() {
  const m = document.getElementById('shareModal');
  m.style.display = m.style.display === 'none' ? 'block' : 'none';
}

function copyLink() {
  navigator.clipboard.writeText(`Check out my ${currentCity} ${currentNights}-night itinerary — planned on WanderLust!`)
    .catch(() => {});
  showToast('Link text copied!');
}

function copyItinText() {
  const c = CITIES_DATA[selCity];
  let text = `My ${currentCity} Trip — ${currentNights} nights\n\n`;
  c.days.slice(0, currentNights + 1).forEach((d, i) => {
    text += `Day ${i + 1}: ${d.theme}\n`;
    d.acts.forEach(a => text += `  ${a.t}: ${a.a}\n`);
    text += '\n';
  });
  text += `Tips:\n${c.tips.map(t => '• ' + t).join('\n')}`;
  navigator.clipboard.writeText(text).catch(() => {});
  showToast('Itinerary copied to clipboard!');
}

function showToast(msg) {
  const t = document.getElementById('copiedToast');
  t.textContent = msg; t.style.display = 'block';
  setTimeout(() => t.style.display = 'none', 2500);
}

function downloadItin() {
  const c = CITIES_DATA[selCity];
  const pd = c.budgetPerDay[budgetType];
  let html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${currentCity} Itinerary — WanderLust</title>
<style>body{font-family:Arial,sans-serif;max-width:720px;margin:40px auto;color:#222;padding:0 20px}
h1{font-size:26px;margin-bottom:4px}h2{font-size:18px;color:#534AB7;margin:20px 0 8px}
.meta{color:#888;font-size:13px;margin-bottom:20px}.day{background:#f9f9f9;border-radius:10px;padding:14px 18px;margin-bottom:14px}
p{margin:5px 0;font-size:13px}strong{color:#1a1a2e}.budget-box{background:#EEEDFE;border-radius:8px;padding:12px 16px;margin-bottom:18px}
.tips{background:#E1F5EE;border-radius:8px;padding:12px 16px;margin-top:20px}
.tips h3{color:#0F6E56;margin-bottom:6px}</style></head><body>
<h1>${c.icon} ${currentCity} — ${currentNights}-Night Itinerary</h1>
<p class="meta">Generated by WanderLust · ${document.getElementById('monthSel').value}</p>
<div class="budget-box"><strong>Budget (${budgetType}):</strong> ₹${pd.toLocaleString()}/day &nbsp;|&nbsp; 
<strong>Total:</strong> ₹${(pd * (currentNights + 1)).toLocaleString()} for ${currentNights} nights<br>
<strong>Recommended stay:</strong> ${c.hotels[budgetType][0]} — ${c.hotels[budgetType][1]}</div>`;
  c.days.slice(0, currentNights + 1).forEach((d, i) => {
    html += `<div class="day"><h2>Day ${i + 1}: ${d.icon} ${d.theme}</h2>
${d.acts.map(a => `<p><strong>${a.t}:</strong> ${a.a} <em style="color:#888">(${a.n})</em></p>`).join('')}</div>`;
  });
  html += `<div class="tips"><h3>Tips for ${currentCity}</h3>${c.tips.map(t => `<p>→ ${t}</p>`).join('')}</div>
</body></html>`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
  a.download = `${currentCity.replace(/\s/g, '_')}_itinerary.html`;
  a.click();
}

function askPackingList() {
  alert(`Packing list tip for ${currentCity} in ${document.getElementById('monthSel').value}:\n\nYou can ask your travel assistant or search:\n"Packing list for ${currentCity} in ${document.getElementById('monthSel').value}"`);
}

function resetAll() {
  document.getElementById('result').style.display = 'none';
  document.getElementById('shareModal').style.display = 'none';
  ['cityGrid', 'filterRow'].forEach(id => document.getElementById(id).style.display = '');
  document.querySelector('.controls-row').style.display = 'grid';
  document.querySelector('.ctrl-box').style.display = 'block';
  document.getElementById('genBtn').style.display = 'block';
  document.getElementById('genBtn').disabled = true;
  document.getElementById('genBtn').textContent = 'Select a city to plan';
  document.querySelectorAll('.city-card').forEach(c => c.classList.remove('selected'));
  selCity = null;
}

let bpChart;

function renderBudgetTrend(baseCost, nights) {
  const labels = [];
  const values = [];

  for (let i = Math.max(2, nights - 2); i <= nights + 2; i++) {
    labels.push(`${i} nights`);
    values.push(Math.round((baseCost / nights) * i));
  }

  const ctx = document.getElementById("bpTrendChart");
  if (!ctx) return;

  if (bpChart) bpChart.destroy();

  bpChart = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Estimated Budget",
        data: values,
        tension: 0.35
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      }
    }
  });
}