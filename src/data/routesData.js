// Programmatic intercity cab, distance & fare dataset for Rajasthan & North India.
// Each entry automatically generates a statically prerendered SEO page at /routes/:slug.

const CITY_ROUTE_MAP = [
  // ── FROM JAIPUR ────────────────────────────────────────────────────────────
  ["Jaipur", "Ranthambore", 190, "3.5 – 4 hrs", "NH52 via Tonk & Sawai Madhopur", "Chokhi Dhani / Tonk Highway Dhabas, Banas River Bridge", "Depart by 5:30 AM for afternoon safari or afternoon arrival for next-day morning safari."],
  ["Jaipur", "Pushkar", 145, "2.5 – 3 hrs", "NH48 (Ajmer Expressway) via Kishangarh", "Dudu Midway Plaza, Kishangarh Marble Dumping Yard", "Morning departure lets you visit Ajmer Dargah + Pushkar Lake sunset in one day."],
  ["Jaipur", "Ajmer", 135, "2 – 2.5 hrs", "NH48 (Jaipur–Ajmer Expressway)", "Bagru Textile Village, Dudu Midway", "Smooth 6-lane expressway; ideal for same-day return."],
  ["Jaipur", "Udaipur", 395, "6.5 – 7 hrs", "NH48 via Kishangarh, Bhilwara & Chittorgarh", "Kishangarh, Bhilwara Highway Resorts, Chittorgarh Fort detour", "Start by 7:00 AM to enjoy Udaipur Lake Pichola sunset."],
  ["Jaipur", "Jodhpur", 335, "5.5 – 6 hrs", "NH48 & NH25 via Ajmer & Beawar", "Pushkar bypass, Beawar Midway, Bar Pali highway", "Scenic drive through central Marwar; optional Pushkar lunch stop."],
  ["Jaipur", "Jaisalmer", 555, "9 – 10 hrs", "NH25 & NH125 via Ajmer, Jodhpur & Pokhran", "Beawar, Jodhpur bypass, Pokhran Midway", "Best done as an early morning start or broken with a 1-night Jodhpur stop."],
  ["Jaipur", "Delhi", 280, "4.5 – 5 hrs", "NE4 (Delhi–Mumbai Expressway) / NH48", "Dausa Expressway Food Plaza, Sohna/Manesar", "Use the new Delhi–Mumbai Expressway (NE4) for the fastest, smoothest ride."],
  ["Jaipur", "Agra", 240, "4 – 4.5 hrs", "NH21 via Dausa, Mehandipur & Bharatpur", "Chand Baori Stepwell (Abhaneri), Fatehpur Sikri", "Add Abhaneri Stepwell & Fatehpur Sikri en route for the classic Golden Triangle."],
  ["Jaipur", "Bikaner", 335, "5.5 – 6 hrs", "NH52 & NH11 via Sikar & Fatehpur Shekhawati", "Sikar, Fatehpur Havelis, Ratangarh", "Great road via Shekhawati; stop at painted havelis in Fatehpur."],
  ["Jaipur", "Khatu Shyam Ji", 80, "1.5 – 2 hrs", "NH52 via Chomu & Ringas", "Chomu Highway Dhabas, Ringas", "Early morning 5:30 AM pickup avoids peak darshan queues."],
  ["Jaipur", "Salasar Balaji", 170, "3 – 3.5 hrs", "NH52 via Sikar & Laxmangarh", "Ringas, Sikar Highway Food Court", "Easily combined with Khatu Shyam Ji in a single-day round trip."],
  ["Jaipur", "Mehandipur Balaji", 105, "2 – 2.5 hrs", "NH21 via Dausa", "Dausa Highway Dhabas, Abhaneri Stepwell", "Popular same-day spiritual round trip from Jaipur."],
  ["Jaipur", "Mount Abu", 495, "8 – 8.5 hrs", "NH48 & NH27 via Ajmer, Beawar & Abu Road", "Beawar, Pali, Abu Road", "Cool mountain winding road after Abu Road; daytime driving recommended."],
  ["Jaipur", "Jawai", 380, "6.5 – 7 hrs", "NH48 & NH62 via Ajmer, Beawar & Pali", "Beawar, Pali Highway Midway", "Arrive by 2:30 PM to catch the evening Jawai leopard safari."],
  ["Jaipur", "Chittorgarh", 310, "5 – 5.5 hrs", "NH48 via Kishangarh & Bhilwara", "Kishangarh, Bhilwara", "Ideal en-route heritage stop between Jaipur and Udaipur."],
  ["Jaipur", "Kota", 250, "4 – 4.5 hrs", "NH52 via Tonk & Bundi", "Tonk, Bundi Stepwells", "4-lane highway; stop at Bundi Palace on the way."],
  ["Jaipur", "Sariska", 110, "2.5 hrs", "NH248 via Shahpura & Thanagazi", "Bhangarh Fort detour, Thanagazi", "Combine Sariska Tiger Reserve with Bhangarh Fort on a weekend."],
  ["Jaipur", "Bhangarh Fort", 85, "2 hrs", "NH21 via Dausa & Gola Ka Bas", "Dausa, Abhaneri Stepwell", "Entry closes at sunset (5:30 PM), so depart Jaipur by 10:00 AM."],
  ["Jaipur", "Gurgaon", 245, "4 hrs", "NE4 (Delhi–Mumbai Expressway) / NH48", "Dausa Food Plaza, Sohna", "Fastest expressway commute to Gurugram & IGI Airport."],
  ["Jaipur", "Noida", 295, "5 hrs", "NE4 / NH48 via DND / Yamuna Expressway", "Dausa Expressway Plaza", "Direct doorstep cab pickup across all Noida sectors."],

  // ── FROM DELHI ─────────────────────────────────────────────────────────────
  ["Delhi", "Jaipur", 280, "4.5 – 5 hrs", "NE4 (Delhi–Mumbai Expressway) via Sohna & Dausa", "Sohna Expressway Plaza, Dausa", "Leave Delhi by 6:00 AM to beat NCR traffic and reach Amber Fort by 11 AM."],
  ["Delhi", "Ranthambore", 385, "5.5 – 6.5 hrs", "NE4 (Delhi–Mumbai Expressway) via Dausa & Lalsot", "Sohna, Dausa, Sawai Madhopur", "The new Mumbai Expressway cuts Delhi–Ranthambore drive time dramatically."],
  ["Delhi", "Udaipur", 660, "10.5 – 11.5 hrs", "NE4 & NH48 via Jaipur, Kishangarh & Chittorgarh", "Dausa, Kishangarh, Bhilwara", "Best done with a 1-night Jaipur halt or overnight Innova Crysta."],
  ["Delhi", "Pushkar", 410, "6.5 – 7 hrs", "NE4 & NH48 via Jaipur bypass & Kishangarh", "Manesar, Jaipur Ring Road, Dudu", "Popular 3-day weekend spiritual & desert escape from Delhi NCR."],
  ["Delhi", "Agra", 230, "3.5 – 4 hrs", "Yamuna Expressway", "Jewar Toll Plaza, Mathura Midway", "Smooth 6-lane access-controlled expressway; ideal same-day Taj Mahal tour."],
  ["Delhi", "Jodhpur", 600, "9.5 – 10.5 hrs", "NH48 via Jaipur bypass & Ajmer", "Behror, Ajmer bypass, Beawar", "Comfortable in an Ertiga or Innova Crysta for family trips."],
  ["Delhi", "Jaisalmer", 790, "13 – 14 hrs", "NH11 via Rewari, Jhunjhunu, Bikaner & Pokhran", "Jhunjhunu, Bikaner, Pokhran", "Recommended with an overnight stop in Bikaner or Jodhpur."],
  ["Delhi", "Khatu Shyam Ji", 275, "5 – 5.5 hrs", "NH48 & NH52 via Behror, Kotputli & Ringas", "Behror Midway, Shahpura", "Huge weekend pilgrimage route from Delhi NCR; AC cabs available 24x7."],
  ["Delhi", "Sariska", 200, "4 hrs", "NE4 via Sohna & Alwar", "Alwar Highway Resorts", "Closest tiger reserve weekend drive from Delhi & Gurugram."],
  ["Delhi", "Neemrana", 125, "2.5 hrs", "NH48 (Delhi–Jaipur Highway)", "Manesar, Dharuhera", "Quick royal fort day trip or overnight stay from Delhi."],

  // ── FROM UDAIPUR ───────────────────────────────────────────────────────────
  ["Udaipur", "Jodhpur", 250, "4.5 – 5 hrs", "NH62 via Ranakpur & Pali", "Ranakpur Jain Temple, Kumbhalgarh detour", "One of Rajasthan's most scenic drives through the Aravalli hills."],
  ["Udaipur", "Mount Abu", 165, "3 – 3.5 hrs", "NH27 via Pindwara & Abu Road", "Pindwara Midway, Abu Road", "Easy half-day mountain drive to Nakki Lake & Dilwara Temples."],
  ["Udaipur", "Kumbhalgarh", 85, "2 hrs", "State Highway 32 via Haldighati", "Haldighati Museum, Nathdwara", "Combine Kumbhalgarh Fort Light & Sound Show with Ranakpur."],
  ["Udaipur", "Jaipur", 395, "6.5 – 7 hrs", "NH48 via Chittorgarh, Bhilwara & Kishangarh", "Chittorgarh Fort, Bhilwara, Kishangarh", "6-lane national highway all the way to Pink City."],
  ["Udaipur", "Jaisalmer", 530, "9 hrs", "NH62 & NH125 via Ranakpur, Jodhpur & Pokhran", "Ranakpur, Jodhpur bypass, Pokhran", "Stop at Ranakpur Jain Temple and Jodhpur Mehrangarh Fort."],
  ["Udaipur", "Chittorgarh", 115, "2 hrs", "NH48 / NH27", "Dabok, Mangalwar", "Easy half-day heritage excursion from Udaipur."],
  ["Udaipur", "Nathdwara", 48, "1 hr", "NH58 (Udaipur–Ajmer Highway)", "Eklingji Temple, Sas Bahu Temple", "Cover Eklingji Temple & Shrinathji Darshan in a single morning."],
  ["Udaipur", "Jawai", 140, "2.5 – 3 hrs", "NH27 & SH16 via Gogunda & Sumerpur", "Ranakpur Jain Temple", "Pair Udaipur lakes with a 1-night Jawai Leopard Camp."],
  ["Udaipur", "Ahmedabad", 260, "4.5 – 5 hrs", "NH48 via Himmatnagar & Shamlaji", "Shamlaji Temple, Himmatnagar", "Smooth 6-lane highway; popular weekend route from Gujarat."],

  // ── FROM JODHPUR ───────────────────────────────────────────────────────────
  ["Jodhpur", "Jaisalmer", 285, "4.5 – 5 hrs", "NH125 via Agolai & Pokhran", "Pokhran Fort, Ramdevra Temple", "Flat, fast desert highway straight to Sam Sand Dunes."],
  ["Jodhpur", "Udaipur", 250, "4.5 – 5 hrs", "NH62 via Pali & Ranakpur", "Bullet Baba Temple (Om Banna), Ranakpur Jain Temple", "Must-stop at Ranakpur's 1,444-pillar marble Jain temple en route."],
  ["Jodhpur", "Jaipur", 335, "5.5 – 6 hrs", "NH25 & NH48 via Beawar & Ajmer", "Beawar, Pushkar detour", "Smooth highway; easy to add Pushkar Lake on the way."],
  ["Jodhpur", "Jawai", 160, "3 hrs", "NH62 via Pali & Sumerpur", "Om Banna Temple, Pali", "Direct drive to Jawai Bandh granite leopard hills."],
  ["Jodhpur", "Bikaner", 250, "4.5 hrs", "NH62 via Nagaur & Deshnoke", "Nagaur Fort, Karni Mata Temple (Deshnoke)", "Ideal northern Rajasthan desert triangle connection."],
  ["Jodhpur", "Mount Abu", 265, "4.5 – 5 hrs", "NH62 & NH27 via Pali, Sirohi & Abu Road", "Pali, Sirohi", "Great transition from Blue City to Rajasthan's hill station."],
  ["Jodhpur", "Pushkar", 190, "3.5 – 4 hrs", "NH25 via Bilara & Beawar", "Bilara, Beawar", "Scenic rural Marwar highway straight to Pushkar."],

  // ── FROM JAISALMER ─────────────────────────────────────────────────────────
  ["Jaisalmer", "Jodhpur", 285, "4.5 – 5 hrs", "NH125 via Pokhran & Agolai", "Pokhran, War Museum Jaisalmer", "Depart after breakfast at your desert camp to reach Jodhpur by afternoon."],
  ["Jaisalmer", "Bikaner", 330, "5.5 hrs", "NH11 via Pokhran, Phalodi & Kolayat", "Khichan Demoiselle Crane Village (Phalodi), Kolayat", "In winter (Nov–Feb), stop at Khichan to see thousands of migratory cranes."],
  ["Jaisalmer", "Udaipur", 530, "9 hrs", "NH125 & NH62 via Jodhpur & Ranakpur", "Pokhran, Jodhpur, Ranakpur", "Ideal with an Innova Crysta for comfort across the Thar & Aravallis."],
  ["Jaisalmer", "Jaipur", 555, "9 – 10 hrs", "NH125 & NH48 via Jodhpur & Ajmer", "Pokhran, Jodhpur, Beawar", "Direct return cab to Jaipur Airport or Railway Station."],
  ["Jaisalmer", "Sam Sand Dunes", 42, "50 mins", "Sam Road via Kuldhara", "Kuldhara Abandoned Village, Desert National Park", "Short scenic sunset drive; stop at Kuldhara heritage village on the way."],

  // ── FROM RANTHAMBORE / AGRA / AHMEDABAD ────────────────────────────────────
  ["Ranthambore", "Jaipur", 190, "3.5 – 4 hrs", "NH52 via Sawai Madhopur & Tonk", "Tonk Highway Dhabas", "Direct drop to Jaipur Airport / Hotel after your morning tiger safari."],
  ["Ranthambore", "Agra", 265, "5 – 5.5 hrs", "NH23 via Karauli, Bharatpur & Fatehpur Sikri", "Keoladeo Bird Sanctuary (Bharatpur), Fatehpur Sikri", "Best wildlife + Taj Mahal combination route."],
  ["Ranthambore", "Delhi", 385, "5.5 – 6.5 hrs", "NE4 (Delhi–Mumbai Expressway)", "Dausa, Sohna Expressway Plaza", "Direct expressway drop to Delhi / Gurugram / IGI Airport."],
  ["Agra", "Jaipur", 240, "4 – 4.5 hrs", "NH21 via Fatehpur Sikri & Dausa", "Fatehpur Sikri, Chand Baori Stepwell (Abhaneri)", "Golden Triangle classic road journey with heritage stops."],
  ["Agra", "Ranthambore", 265, "5 – 5.5 hrs", "NH23 via Bharatpur & Karauli", "Fatehpur Sikri, Bharatpur Bird Sanctuary", "Leave Agra after sunrise Taj Mahal visit to reach Ranthambore by evening."],
  ["Ahmedabad", "Udaipur", 260, "4.5 – 5 hrs", "NH48 via Himmatnagar & Shamlaji", "Shamlaji Temple, Ratanpur Border", "Most popular weekend getaway drive from Gujarat to Rajasthan."],
  ["Ahmedabad", "Mount Abu", 225, "4 – 4.5 hrs", "NH27 via Mehsana, Palanpur & Abu Road", "Mehsana, Palanpur, Ambaji detour", "Easy 4-hour escape from Ahmedabad to Mount Abu."],
  ["Ahmedabad", "Jaisalmer", 545, "9.5 – 10 hrs", "NH68 via Patan, Sanchore & Barmer", "Rani ki Vav (Patan), Barmer", "Direct desert corridor from Gujarat to Jaisalmer camps."],
  ["Bikaner", "Jaipur", 335, "5.5 – 6 hrs", "NH11 & NH52 via Fatehpur & Sikar", "Fatehpur Shekhawati, Sikar", "Smooth highway back to Jaipur Airport/Station."],

  // ── HIMACHAL PRADESH ROUTES (SHIMLA, MANALI, KASOL, DALHOUSIE) ─────────────
  ["Delhi", "Shimla", 345, "7 – 7.5 hrs", "NH44 & NH5 via Ambala, Chandigarh & Solan", "Murthal Dhabas, Timber Trail Parwanoo", "Leave Delhi by 5:30 AM to cross Chandigarh smoothly and reach Shimla Mall Road by afternoon."],
  ["Delhi", "Manali", 535, "11 – 12 hrs", "NH44 & NH154 via Chandigarh, Bilaspur & Mandi", "Murthal, Kiratpur Sahib, Pandoh Dam, Kullu", "New Kiratpur–Nerchowk four-lane expressway cuts Manali travel time by 2+ hours."],
  ["Chandigarh", "Shimla", 115, "3 – 3.5 hrs", "NH5 (Himalayan Expressway) via Pinjore & Solan", "Timber Trail, Barog Pine View", "Shortest, smoothest mountain drive to Shimla & Kufri."],
  ["Chandigarh", "Manali", 290, "6.5 – 7.5 hrs", "NH205 & NH154 via Kiratpur, Bilaspur, Mandi & Kullu", "Sundernagar Lake, Pandoh Dam, Kullu Shawl Market", "Fastest hill gateway for flights arriving at Chandigarh Airport (IXC)."],
  ["Shimla", "Manali", 250, "7 – 7.5 hrs", "NH205 & NH154 via Bilaspur, Sundernagar & Kullu", "Sundernagar Lake, Pandoh Dam, Hanogi Mata Temple", "Classic Himachal sightseeing transfer connecting Shimla and Manali."],
  ["Chandigarh", "Dharamshala", 240, "5 – 5.5 hrs", "NH503 via Una & Kangra", "Anandpur Sahib, Chintpurni / Kangra Devi", "Scenic smooth drive straight to McLeodGanj & Dharamshala."],
  ["Chandigarh", "Dalhousie", 315, "6.5 – 7 hrs", "NH503 & NH154 via Hoshiarpur & Pathankot", "Pathankot Midway, Dunera Hills", "Ideal private SUV drive to Dalhousie and Khajjiar."],
  ["Delhi", "Kasol", 515, "10.5 – 11.5 hrs", "NH44 & NH154 via Chandigarh, Mandi & Bhuntar", "Murthal, Bilaspur, Bhuntar Parvati Valley", "Overnight or early-morning cab to Kasol cafes & Manikaran Sahib."],
  ["Jaipur", "Shimla", 620, "10.5 – 11.5 hrs", "NH152D (Trans-Haryana) & NH5 via Ambala & Solan", "Ambala, Pinjore, Solan", "Smooth expressway route from Jaipur to Himachal hills."],
  ["Jaipur", "Manali", 805, "14 – 15 hrs", "NH152D & NH154 via Chandigarh, Bilaspur & Kullu", "Chandigarh, Mandi, Kullu", "Best done with an Ertiga, Innova Crysta, or 12-Seater Tempo Traveller."],

  // ── UTTARAKHAND ROUTES (NAINITAL, MUSSOORIE, RISHIKESH, CORBETT, AULI) ─────
  ["Delhi", "Nainital", 300, "6.5 – 7 hrs", "NH9 via Hapur, Moradabad, Rampur & Haldwani", "Gajraula Food Plaza, Haldwani Foothills", "Depart early morning for Naini Lake boating & Kainchi Dham darshan."],
  ["Delhi", "Mussoorie", 285, "6 – 6.5 hrs", "NH334 via Meerut, Roorkee & Dehradun", "Cheetal Grand Khatauli, Dehradun", "Weekend favourite drive to Mall Road, Kempty Falls & Dhanaulti."],
  ["Delhi", "Rishikesh", 240, "5 – 5.5 hrs", "NH334 via Meerut, Muzaffarnagar & Haridwar", "Khatauli Midway, Har Ki Pauri Haridwar", "Arrive by 4:30 PM to catch Triveni Ghat or Parmarth Niketan Ganga Aarti."],
  ["Delhi", "Haridwar", 220, "4.5 – 5 hrs", "NH334 (Delhi–Haridwar Highway)", "Meerut Bypass, Khatauli", "Smooth 6-lane highway ideal for same-day or weekend pilgrimage."],
  ["Delhi", "Jim Corbett", 245, "5 – 5.5 hrs", "NH9 via Hapur, Gajraula, Moradabad & Ramnagar", "Gajraula Midway, Kashipur", "Direct drop to Dhikuli / Ramnagar jungle resorts before afternoon safari."],
  ["Delhi", "Auli", 500, "12 – 13 hrs", "NH334 & NH7 via Haridwar, Rishikesh, Devprayag & Joshimath", "Rishikesh, Devprayag Sangam, Rudraprayag", "Recommended with a 1-night Rishikesh/Joshimath stop in an Innova/SUV."],
  ["Dehradun", "Mussoorie", 35, "1.5 hrs", "Mussoorie Road via Rajpur", "Malsi Deer Park, Bhatta Falls", "Quick winding hill transfer from Dehradun Airport (DED) or Station."],
  ["Dehradun", "Rishikesh", 45, "1 – 1.5 hrs", "NH7 via Doiwala & Jolly Grant", "Jolly Grant Airport, Laxman Jhula", "Direct 45-minute transfer from Jolly Grant Airport to Rishikesh camps."],
  ["Dehradun", "Auli", 295, "8.5 – 9.5 hrs", "NH7 via Rishikesh, Devprayag, Srinagar & Joshimath", "Devprayag Confluence, Rudraprayag, Karnaprayag", "Most convenient airport-to-ski-resort drive in Uttarakhand."],
  ["Jaipur", "Haridwar", 515, "8.5 – 9 hrs", "NE4 / NH48 & NH334 via Delhi bypass & Meerut", "Behror, Meerut Bypass, Khatauli", "Direct family AC cab for Haridwar & Rishikesh Ganga Snan."],
  ["Jaipur", "Rishikesh", 535, "9 – 9.5 hrs", "NE4 & NH334 via Gurugram, Meerut & Haridwar", "Manesar, Khatauli, Haridwar", "Popular weekend rafting & spiritual group cab from Jaipur."],

  // ── GUJARAT ROUTES (RANN OF KUTCH, DWARKA, SOMNATH, GIR, STATUE OF UNITY) ──
  ["Ahmedabad", "Dwarka", 440, "8 – 8.5 hrs", "NH47 & NH947 via Rajkot & Jamnagar", "Limbdi, Rajkot Midway, Jamnagar", "Smooth 4-lane highway for Dwarkadhish & Nageshwar Jyotirlinga darshan."],
  ["Ahmedabad", "Somnath", 410, "7.5 – 8 hrs", "NH47 & NH51 via Rajkot, Jetpur & Junagadh", "Limbdi, Rajkot, Virpur Jalaram Temple", "Combine Somnath Jyotirlinga with Sasan Gir Asiatic Lion Safari."],
  ["Ahmedabad", "Statue of Unity", 200, "3.5 – 4 hrs", "NE1 (Ahmedabad–Vadodara Expressway) & SH11 via Dabhoi", "Vadodara Expressway Plaza, Dabhoi", "Easy same-day or overnight trip to Kevadia & Sardar Sarovar Dam."],
  ["Ahmedabad", "Bhuj", 335, "6 – 6.5 hrs", "NH947 & NH27 via Viramgam, Dhrangadhra & Samakhiali", "Dhrangadhra, Samakhiali Midway", "Main gateway drive to Rann Utsav White Desert Tent City (Dhordo)."],
  ["Ahmedabad", "Gir National Park", 365, "7 – 7.5 hrs", "NH47 & NH51 via Rajkot & Junagadh to Sasan Gir", "Rajkot, Gondal, Junagadh", "Direct drop to Sasan Gir resorts for morning/afternoon lion safari."],
  ["Rajkot", "Dwarka", 225, "4 – 4.5 hrs", "NH947 via Jamnagar & Khambhalia", "Jamnagar, Khambhalia", "Fastest airport/rail gateway to Dwarka & Bet Dwarka."],
  ["Rajkot", "Somnath", 195, "3.5 – 4 hrs", "NH51 via Gondal, Virpur & Junagadh", "Virpur Temple, Junagadh", "Half-day coastal drive to Somnath Temple & Triveni Sangam."],
  ["Surat", "Statue of Unity", 155, "3 – 3.5 hrs", "NH48 & SH64 via Bharuch & Rajpipla", "Ankleshwar, Rajpipla", "Most popular weekend family cab route from South Gujarat."],
  ["Vadodara", "Statue of Unity", 90, "1.5 – 2 hrs", "SH11 via Dabhoi", "Dabhoi Heritage Gate", "Closest city & airport transfer to Kevadia Statue of Unity."],
];

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function calcFare(distanceKm, perKm, minFare) {
  return Math.max(minFare, Math.round((distanceKm * perKm) / 100) * 100);
}

export const ROUTES_DATA = CITY_ROUTE_MAP.map(
  ([origin, destination, distanceKm, durationHrs, highway, pitstops, bestTime]) => {
    const slug = `${slugify(origin)}-to-${slugify(destination)}-cab-fare`;
    const reverseSlug = `${slugify(destination)}-to-${slugify(origin)}-cab-fare`;
    const sedanOneWay = calcFare(distanceKm, 14.5, 1800);
    const suvOneWay = calcFare(distanceKm, 19, 2500);
    const innovaOneWay = calcFare(distanceKm, 23, 3200);
    const tempoOneWay = calcFare(distanceKm, 32, 5500);

    return {
      slug,
      reverseSlug,
      origin,
      destination,
      distanceKm,
      durationHrs,
      highway,
      pitstops: pitstops.split(",").map((p) => p.trim()),
      bestTime,
      fares: {
        sedan: { name: "AC Sedan (Dzire / Etios)", seats: "4 Guests + 2 Bags", oneWay: sedanOneWay, perKm: 12 },
        suv: { name: "AC SUV (Ertiga / Kia Carens)", seats: "6 Guests + 4 Bags", oneWay: suvOneWay, perKm: 16 },
        innova: { name: "Innova Crysta (Premium AC)", seats: "6–7 Guests + 5 Bags", oneWay: innovaOneWay, perKm: 19 },
        tempo: { name: "12-Seater Tempo Traveller", seats: "12 Guests + Luggage", oneWay: tempoOneWay, perKm: 26 },
      },
    };
  }
);

export const ROUTES_BY_SLUG = Object.fromEntries(ROUTES_DATA.map((r) => [r.slug, r]));

