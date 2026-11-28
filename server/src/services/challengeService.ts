import { Challenge, ChallengeCompletion } from '../types/index.js';

export const ALL_CHALLENGES: Challenge[] = [
  {
    id: 'ch-01',
    title: 'Avoid Unnecessary Vehicle Idling',
    category: 'Transportation',
    description: 'Switch off your car, scooter, or bike engine at red lights or when waiting curbside for more than 20 seconds.',
    whyItMatters: 'Idling engines burn fuel inefficiently, releasing concentrated hot exhaust gases (CO, NOx, VOCs) directly into street-level pedestrian breathing zones.',
    actionSteps: [
      'Notice when waiting at traffic signals longer than 20 seconds.',
      'Turn the ignition key or start-stop switch off.',
      'Restart smoothly when the opposite light turns amber.',
    ],
    estimatedTime: 'Throughout the day',
    difficulty: 'Easy',
    points: 15,
    impactTip: 'Idling for just 10 minutes wastes up to 0.5 liters of fuel and emits 1.2 kg of CO2.',
  },
  {
    id: 'ch-02',
    title: 'Take Public Transit for One Commute',
    category: 'Transportation',
    description: 'Replace a single private car or ride-hailing trip with the metro, local electric bus, or shared commuter train.',
    whyItMatters: 'A single standard bus can take up to 40 personal vehicles off congested roadways, drastically slashing urban tailpipe emissions per passenger kilometer.',
    actionSteps: [
      'Plan your route using a city transit navigation app.',
      'Board the metro, rail, or electric bus.',
      'Enjoy reading or relaxing while avoiding traffic stress.',
    ],
    estimatedTime: '30-45 minutes',
    difficulty: 'Medium',
    points: 25,
    impactTip: 'Taking mass transit reduces personal greenhouse emissions by up to 76% compared to driving alone.',
  },
  {
    id: 'ch-03',
    title: 'Walk or Cycle for Trips Under 2 km',
    category: 'Transportation',
    description: 'For errands within 1.5 to 2 kilometers (grocery run, coffee, pharmacy), walk or cycle instead of using a motorized vehicle.',
    whyItMatters: 'Cold engine starts produce disproportionately high emissions during the first kilometer because the catalytic converter has not warmed up to operating temperature.',
    actionSteps: [
      'Identify short errands on your schedule today.',
      'Lace up walking shoes or check your bicycle tire pressure.',
      'Take pedestrian paths away from heavy traffic corridors.',
    ],
    estimatedTime: '15-20 minutes',
    difficulty: 'Easy',
    points: 20,
    impactTip: 'Short car trips pollute up to 60% more per kilometer than long uninterrupted highway drives.',
  },
  {
    id: 'ch-04',
    title: 'Inspect & Inflate Vehicle Tires to Proper PSI',
    category: 'Transportation',
    description: 'Check tire pressures on your car or two-wheeler and bring them up to the manufacturer-recommended level.',
    whyItMatters: 'Underinflated tires increase rolling friction, raising fuel consumption by 3–5% and increasing road tire-wear particulate dust.',
    actionSteps: [
      'Locate recommended PSI on the driver door jamb or user manual.',
      'Stop by a tire inflation pump at a fuel station.',
      'Top up all 4 tires (or 2 for bikes) to spec.',
    ],
    estimatedTime: '10 minutes',
    difficulty: 'Easy',
    points: 15,
    impactTip: 'Proper tire pressure extends tire life and prevents unnecessary fuel burn.',
  },
  {
    id: 'ch-05',
    title: 'Switch to Wet-Mopping Instead of Dry Sweeping',
    category: 'Home',
    description: 'Clean your home floors with a damp mop or microfiber cloth rather than dry broom sweeping.',
    whyItMatters: 'Dry brooms aerosolize settled PM10 and PM2.5 dust, suspending respirable particles in the indoor air for hours.',
    actionSteps: [
      'Dampen a mop with plain water or a mild eco-friendly cleaner.',
      'Mop floors starting from the inner corners toward the exit.',
      'Rinse the mop head thoroughly to trap the particulate matter.',
    ],
    estimatedTime: '15 minutes',
    difficulty: 'Easy',
    points: 10,
    impactTip: 'Damp cleaning traps microscopic allergens, pollen, and dust mites without airborne redistribution.',
  },
  {
    id: 'ch-06',
    title: 'No-Incense & Smoke-Free Living Day',
    category: 'Home',
    description: 'Keep your indoor air completely free from burning incense sticks, chemical air fresheners, mosquito coils, or scented candles today.',
    whyItMatters: 'Burning a single incense stick can generate PM2.5 concentrations exceeding 300 µg/m³ inside an unventilated room.',
    actionSteps: [
      'Refrain from lighting agarbatti or scented wax candles today.',
      'Use natural ventilation during clean outdoor hours or an electric mosquito repellent screen.',
      'Notice the lighter, fresher indoor atmosphere.',
    ],
    estimatedTime: 'All day',
    difficulty: 'Easy',
    points: 20,
    impactTip: 'Incense smoke produces ultrafine particles and polycyclic aromatic hydrocarbons (PAHs).',
  },
  {
    id: 'ch-07',
    title: 'Clean or Vacuum AC & Purifier Filters',
    category: 'Home',
    description: 'Check the pre-filter of your room air conditioner or air purifier, rinse off accumulated lint and dust, and dry it.',
    whyItMatters: 'Clogged filters force appliances to consume 15% more electricity and recirculate fine dust back into living spaces.',
    actionSteps: [
      'Unplug the AC or purifier unit safely.',
      'Slide out the washable mesh pre-filters.',
      'Rinse gently under running tap water, air dry, and reinsert.',
    ],
    estimatedTime: '15 minutes',
    difficulty: 'Medium',
    points: 20,
    impactTip: 'Clean filters improve airflow efficiency and lower monthly electricity consumption.',
  },
  {
    id: 'ch-08',
    title: 'Zero-Waste Organic Composting Pledge',
    category: 'Waste',
    description: 'Separate vegetable peels, fruit scraps, and coffee grounds today and prevent them from ending up in mixed municipal trash.',
    whyItMatters: 'Organic waste rotting in landfills generates methane gas and fuels catastrophic spontaneous landfill fires that choke entire cities with toxic haze.',
    actionSteps: [
      'Set up a separate bin or bowl for raw kitchen vegetable scraps.',
      'Keep it free of plastic wrappers or foil.',
      'Deposit in a balcony compost pot or designated green community bin.',
    ],
    estimatedTime: '10 minutes',
    difficulty: 'Easy',
    points: 20,
    impactTip: 'Diverting organics prevents landfill methane generation—a greenhouse gas 28x more potent than CO2.',
  },
  {
    id: 'ch-09',
    title: 'Never Burn Dry Leaves or Garden Waste',
    category: 'Waste',
    description: 'Commit to never burning dried leaves, garden clippings, or yard trash. Mulch them around plant roots or add them to soil.',
    whyItMatters: 'Open leaf burning produces dense toxic smoke containing carbon monoxide, fine particulates, and carcinogenic dioxins.',
    actionSteps: [
      'Gather dry leaves and spread them around the base of potted plants or trees as mulch.',
      'Mulch retains soil moisture and eliminates open fire smoke.',
      'If you see municipal sweepers burning leaves, politely explain the hazard or report to your local helpline.',
    ],
    estimatedTime: '15 minutes',
    difficulty: 'Easy',
    points: 25,
    impactTip: 'Mulched leaves break down naturally into nutrient-rich humus within 6–8 weeks.',
  },
  {
    id: 'ch-10',
    title: 'Eliminate Single-Use Plastic Wrap',
    category: 'Waste',
    description: 'Use a reusable stainless steel lunch box, cloth bag, or glass container instead of cling wrap or disposable plastic bags today.',
    whyItMatters: 'Plastic waste in open drains is frequently incinerated in neighborhood piles, producing some of the most dangerous airborne toxins known.',
    actionSteps: [
      'Pack food in reusable containers.',
      'Refuse single-use carry bags at grocery checkouts.',
      'Carry a compact foldable cloth bag in your backpack.',
    ],
    estimatedTime: 'All day',
    difficulty: 'Easy',
    points: 15,
    impactTip: 'Eliminating throwaway plastics starves the open-burning waste stream.',
  },
  {
    id: 'ch-11',
    title: 'Peak Energy Reduction Hour',
    category: 'Energy',
    description: 'Turn off non-essential lights, monitors, and standby electronics during the regional peak grid hours (6:00 PM – 8:00 PM).',
    whyItMatters: 'Peak electrical demand forces thermal coal and gas peaker power plants into maximum output, emitting heavy sulfur dioxide and fly ash.',
    actionSteps: [
      'Identify appliances on standby mode (TV, chargers, microwave displays).',
      'Turn off wall switches directly.',
      'Enjoy ambient lighting or an unplugged evening conversation.',
    ],
    estimatedTime: '1 hour',
    difficulty: 'Easy',
    points: 20,
    impactTip: 'Lowering peak load prevents utility companies from firing up dirty backup fossil units.',
  },
  {
    id: 'ch-12',
    title: 'Set AC Temperature to 24°C or Above',
    category: 'Energy',
    description: 'Set your air conditioner thermostat to 24°C (75°F) or use a ceiling fan in conjunction rather than dialing down to 18°C.',
    whyItMatters: 'Every 1°C increase in AC setting reduces compressor electrical consumption by approximately 6%, decreasing power plant emissions.',
    actionSteps: [
      'Locate your AC remote control.',
      'Set the temperature display to 24°C or 25°C.',
      'Turn on the ceiling fan at low speed for gentle air circulation.',
    ],
    estimatedTime: 'Instant',
    difficulty: 'Easy',
    points: 15,
    impactTip: '24°C is the optimal human thermal comfort equilibrium recognized by international building standards.',
  },
  {
    id: 'ch-13',
    title: 'Air-Dry Laundry Naturally',
    category: 'Energy',
    description: 'Hang washed clothes on a clothesline or drying rack instead of running an electric heated tumble dryer.',
    whyItMatters: 'Heated tumble dryers are among the most energy-intensive home appliances, consuming up to 3 to 4 kWh per cycle.',
    actionSteps: [
      'Remove washed laundry from the washing machine.',
      'Spread clothes evenly on a balcony drying stand or indoor rack.',
      'Let ambient air and sunlight dry and naturally disinfect the fabric.',
    ],
    estimatedTime: '10 minutes',
    difficulty: 'Easy',
    points: 15,
    impactTip: 'Sunlight UV naturally sanitizes fabrics and saves kilograms of coal-based grid electricity.',
  },
  {
    id: 'ch-14',
    title: 'Nurture an Indoor Air-Purifying Plant',
    category: 'Green habits',
    description: 'Water, wipe dust off leaves, or plant a resilient indoor plant like Snake Plant (Sansevieria), Areca Palm, or Money Plant.',
    whyItMatters: 'Foliage traps settled indoor particulate matter on leaf surfaces and produces oxygen while transpiring clean moisture into dry conditioned rooms.',
    actionSteps: [
      'Take a damp cloth and gently wipe dust off your plant leaves.',
      'Place plants in bright indirect natural light.',
      'Water appropriately without over-saturating the soil.',
    ],
    estimatedTime: '10 minutes',
    difficulty: 'Easy',
    points: 20,
    impactTip: 'Snake plants continue oxygen exchange through Crassulacean Acid Metabolism even at night.',
  },
  {
    id: 'ch-15',
    title: 'Dampen Construction or Soil Dust',
    category: 'Green habits',
    description: 'Sprinkle a bucket of water on unpaved driveways, dry dusty patches in front of your gate, or potted soil.',
    whyItMatters: 'Road and soil re-suspension accounts for more than 30% of total PM10 particulate pollution in arid and developing cities.',
    actionSteps: [
      'Fill a watering can or recycled bucket with graywater/rinse water.',
      'Lightly sprinkle over dry loose dirt patches.',
      'Prevents wind gusts from lifting fine dust clouds into the air.',
    ],
    estimatedTime: '5 minutes',
    difficulty: 'Easy',
    points: 15,
    impactTip: 'Suppression sprinkling stabilizes loose silt before vehicle wheels can grind it into micro-particles.',
  },
  {
    id: 'ch-16',
    title: 'Carpool or Consolidate Errands',
    category: 'Transportation',
    description: 'Combine multiple errands into a single trip or share a ride with a neighbor or colleague heading in the same direction.',
    whyItMatters: 'Trip chaining eliminates cold-starts and halves the vehicle-kilometers traveled for household maintenance tasks.',
    actionSteps: [
      'List the stops you need to make this week.',
      'Order them logically into one continuous circuit route.',
      'Coordinate with a coworker or friend to share the journey.',
    ],
    estimatedTime: 'Planning: 5 minutes',
    difficulty: 'Medium',
    points: 25,
    impactTip: 'A single combined trip produces 40% less total emissions than three separate cold-engine trips.',
  },
  {
    id: 'ch-17',
    title: 'Learn the Difference Between PM2.5 and PM10',
    category: 'Awareness',
    description: 'Read the AirAware Pollution Learning Hub article on particulate matter and share one fact with a friend or colleague.',
    whyItMatters: 'Public awareness drives collective behavior and empowers communities to advocate for cleaner municipal policies.',
    actionSteps: [
      'Open the AirAware Learning Hub.',
      'Read the PM2.5 vs PM10 illustrated guide.',
      'Share the fact that PM2.5 is smaller than a red blood cell with a friend.',
    ],
    estimatedTime: '5 minutes',
    difficulty: 'Easy',
    points: 15,
    impactTip: 'Informed citizens are 4x more likely to adopt proactive clean-air transit habits.',
  },
  {
    id: 'ch-18',
    title: 'Check Your Vehicle Exhaust Certification (PUC)',
    category: 'Transportation',
    description: 'Check the Pollution Under Control (PUC) or local emissions inspection date for your vehicle and ensure it is valid.',
    whyItMatters: 'Faulty catalytic converters, dirty carburetors, or worn fuel injectors can cause a car or motorcycle to emit 10x the legal particulate limits.',
    actionSteps: [
      'Locate your vehicle registration folder or digital mParivahan/PUC app.',
      'Confirm the expiration date of your emissions certificate.',
      'Schedule an immediate check if expired or nearing deadline.',
    ],
    estimatedTime: '5 minutes',
    difficulty: 'Easy',
    points: 20,
    impactTip: 'Proper engine tuning reduces hydrocarbon and CO emissions by up to 50%.',
  },
  {
    id: 'ch-19',
    title: 'Advocate for Clean Air in a Group Chat',
    category: 'Community',
    description: 'Share your city’s current AQI and one practical tip from AirAware AI in your family, neighborhood, or college group chat.',
    whyItMatters: 'Community peer encouragement normalizes clean-air habits like avoiding idling, not burning leaves, and wearing N95 masks on bad days.',
    actionSteps: [
      'Click the "Share Action" button on today’s challenge.',
      'Copy the card text or download the graphic.',
      'Paste it into your neighborhood or family WhatsApp/Telegram group.',
    ],
    estimatedTime: '2 minutes',
    difficulty: 'Easy',
    points: 20,
    impactTip: 'Social diffusion is one of the most effective catalysts for environmental behavioral adoption.',
  },
  {
    id: 'ch-20',
    title: 'Practice Selective Natural Ventilation',
    category: 'Home',
    description: 'Check the real-time AirAware AQI before opening windows. Ventilate only during the lowest-pollution window of the day (usually 1:00 PM – 4:00 PM).',
    whyItMatters: 'Opening windows during morning rush hour allows outdoor PM2.5 peaks and toxic vehicle exhaust to inundate your bedrooms.',
    actionSteps: [
      'Check the current city AQI reading on the AirAware dashboard.',
      'Open windows for 30 minutes during the afternoon clean window.',
      'Seal windows before evening traffic builds up.',
    ],
    estimatedTime: '30 minutes',
    difficulty: 'Easy',
    points: 15,
    impactTip: 'Afternoon solar heating creates atmospheric mixing that disperses surface-level pollutant concentration.',
  },
  {
    id: 'ch-21',
    title: 'Switch Off Your Computer Instead of Sleep Mode',
    category: 'Energy',
    description: 'Fully power down your desktop or laptop computer and peripherals at the end of the working day.',
    whyItMatters: 'Vampire power draw from sleeping monitors, docking stations, and speakers quietly draws billions of kilowatt-hours globally.',
    actionSteps: [
      'Save your active work files.',
      'Click "Shut Down" rather than closing the laptop lid on sleep.',
      'Turn off the power strip socket switch.',
    ],
    estimatedTime: '2 minutes',
    difficulty: 'Easy',
    points: 15,
    impactTip: 'A full shutdown saves up to 50 kWh per workstation annually.',
  },
  {
    id: 'ch-22',
    title: 'Cook with Lids On and Use Range Hood',
    category: 'Home',
    description: 'Cover pots while boiling water and turn on the kitchen exhaust fan whenever cooking with oil or spices.',
    whyItMatters: 'High-heat oil frying without ventilation generates ultrafine aerosolized grease droplets that irritate respiratory pathways.',
    actionSteps: [
      'Turn on the kitchen exhaust hood before heating the pan.',
      'Cover simmering pots with lids to cook faster with 30% less fuel.',
      'Keep kitchen doors to living areas closed while frying.',
    ],
    estimatedTime: 'Mealtime',
    difficulty: 'Easy',
    points: 15,
    impactTip: 'Covers trap heat, cooking food faster and cutting cooking gas (LPG/PNG) emissions.',
  },
  {
    id: 'ch-23',
    title: 'Support a Local Green Business or Farmer',
    category: 'Green habits',
    description: 'Buy vegetables or everyday groceries from a neighborhood vendor or local farmer rather than ordering express freight delivery.',
    whyItMatters: 'Hyper-local sourcing slashes long-distance refrigerated truck freight and last-mile delivery bike congestion in city centers.',
    actionSteps: [
      'Walk to your local sabzi mandi or corner grocery store.',
      'Carry your own tote bag.',
      'Purchase fresh in-season produce.',
    ],
    estimatedTime: '20 minutes',
    difficulty: 'Medium',
    points: 25,
    impactTip: 'In-season local produce has a carbon and air pollution footprint up to 80% lower than imported air-freighted foods.',
  },
  {
    id: 'ch-24',
    title: 'Take the Air Quality Quiz in Learning Hub',
    category: 'Awareness',
    description: 'Complete the 5-question interactive pollution myth-buster quiz in the AirAware Learning Hub.',
    whyItMatters: 'Testing your knowledge dispels common misconceptions, such as believing indoor air is always cleaner than outdoor air.',
    actionSteps: [
      'Navigate to the "Learn" tab.',
      'Scroll to the Interactive Quiz section.',
      'Answer all 5 questions to test your air quality IQ.',
    ],
    estimatedTime: '5 minutes',
    difficulty: 'Easy',
    points: 20,
    impactTip: 'Knowledge retention spikes by 50% when learning is tested through active retrieval quizzes.',
  },
  {
    id: 'ch-25',
    title: 'Wear an N95 Mask When Traveling Near Busy Arterials',
    category: 'Green habits',
    description: 'Wear a certified N95 / FFP2 mask when walking, auto-rickshaw riding, or cycling along high-traffic expressways today.',
    whyItMatters: 'Surgical or cloth masks filter less than 30% of PM2.5, whereas a properly fitted N95 mask filters 95%+ of fine inhalable particulate matter.',
    actionSteps: [
      'Keep an N95 mask in your bag or vehicle pocket.',
      'Ensure the nose clip is pinched snugly against the bridge of your nose.',
      'Breathe normally during street commute.',
    ],
    estimatedTime: 'During commute',
    difficulty: 'Easy',
    points: 20,
    impactTip: 'N95 electrostatic meltblown filters trap sub-micron particles through physical impaction and electrostatic capture.',
  },
  {
    id: 'ch-26',
    title: 'Report a Visible Smoke or Garbage Fire',
    category: 'Community',
    description: 'If you encounter burning trash or illegal industrial smoke, report it via your municipal pollution app or civic helpline.',
    whyItMatters: 'Civic complaints provide data for enforcement agencies to extinguish open fires before they blanket entire residential neighborhoods.',
    actionSteps: [
      'Safely note the location and take a photo if possible.',
      'Use the municipal mobile helpline (e.g., Sameer app, 311, or city portal).',
      'Encourage neighbors to monitor and prevent recurrence.',
    ],
    estimatedTime: '5 minutes',
    difficulty: 'Medium',
    points: 30,
    impactTip: 'Community reporting has helped shut down thousands of illegal open burn sites in urban zones.',
  },
  {
    id: 'ch-27',
    title: 'Switch Incandescent Bulbs to LED',
    category: 'Energy',
    description: 'Replace at least one old incandescent or CFL bulb in your home with an energy-efficient LED bulb.',
    whyItMatters: 'LED bulbs use 75–85% less energy than old filament bulbs, lowering emissions from thermal power plants.',
    actionSteps: [
      'Identify an older bulb that runs for multiple hours every night.',
      'Safely replace it with a warm or cool LED bulb.',
      'Properly dispose of or recycle the old unit.',
    ],
    estimatedTime: '5 minutes',
    difficulty: 'Easy',
    points: 20,
    impactTip: 'LEDs produce very little heat, keeping living spaces cooler and reducing the cooling load on air conditioning.',
  },
  {
    id: 'ch-28',
    title: 'Host a Virtual or In-Person Car-Free Day with Friends',
    category: 'Community',
    description: 'Challenge 2 friends or family members to join you in going 100% car/motorbike-free for 24 hours.',
    whyItMatters: 'Collective car-free days demonstrate the transformative peace, quiet, and clean air possible in sustainable urban design.',
    actionSteps: [
      'Call or message two friends.',
      'Agree to rely only on walking, cycling, or public transit today.',
      'Share your experience and steps taken at the end of the day.',
    ],
    estimatedTime: 'All day',
    difficulty: 'Challenging',
    points: 35,
    impactTip: 'Cities like Paris and Bogotá have shown that car-free days drop localized nitrogen oxides by over 40%.',
  },
  {
    id: 'ch-29',
    title: 'Hydrate & Rinse Mucous Membranes After Outdoor Commute',
    category: 'Home',
    description: 'Drink a glass of warm water and rinse your face, eyes, and nostrils with clean water after returning from outdoor urban transit.',
    whyItMatters: 'Physical rinsing removes trapped particulate matter and irritants from delicate nasal linings before they trigger allergic inflammation.',
    actionSteps: [
      'Wash hands thoroughly upon entering home.',
      'Rinse face, eyes, and outer nostrils with cool fresh water.',
      'Drink a glass of water to support natural airway hydration.',
    ],
    estimatedTime: '3 minutes',
    difficulty: 'Easy',
    points: 10,
    impactTip: 'Well-hydrated respiratory cilia clear trapped dust particles 3x faster than dehydrated airways.',
  },
  {
    id: 'ch-30',
    title: 'Plant or Sponsor a Tree in an Urban Green Belt',
    category: 'Green habits',
    description: 'Plant a native sapling, donate to a community greening initiative, or care for a street tree in front of your home.',
    whyItMatters: 'Mature urban trees absorb gaseous air pollutants (NO2, SO2, O3) and capture up to 20 kg of airborne particulate matter on their canopies each year.',
    actionSteps: [
      'Select a native, hardy species like Neem, Peepal, or Jamun.',
      'Plant in a suitable spot with good soil and protective fencing.',
      'Water regularly during the establishment phase.',
    ],
    estimatedTime: '30 minutes',
    difficulty: 'Challenging',
    points: 40,
    impactTip: 'Canopy streets have up to 60% lower particulate levels at pedestrian height than barren concrete corridors.',
  },
];

export class ChallengeService {
  /**
   * Get 3 distinct clean-air tasks for today, changing daily based on calendar day
   */
  getTodayTasks(): Challenge[] {
    const today = new Date();
    const startOfYear = new Date(today.getFullYear(), 0, 0);
    const diff = today.getTime() - startOfYear.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    const total = ALL_CHALLENGES.length;

    // Pick 3 diverse challenges using deterministic daily strides
    const idx1 = (dayOfYear * 3) % total;
    let idx2 = (dayOfYear * 3 + 7) % total;
    while (idx2 === idx1) {
      idx2 = (idx2 + 1) % total;
    }
    let idx3 = (dayOfYear * 3 + 14) % total;
    while (idx3 === idx1 || idx3 === idx2) {
      idx3 = (idx3 + 1) % total;
    }

    return [
      ALL_CHALLENGES[idx1],
      ALL_CHALLENGES[idx2],
      ALL_CHALLENGES[idx3],
    ];
  }

  /**
   * Get challenge for today based on calendar day (returns primary daily task)
   */
  getTodayChallenge(): Challenge {
    return this.getTodayTasks()[0];
  }

  /**
   * Get all challenges with optional category filter
   */
  getAllChallenges(category?: string): Challenge[] {
    if (!category || category === 'All') {
      return ALL_CHALLENGES;
    }
    return ALL_CHALLENGES.filter(c => c.category.toLowerCase() === category.toLowerCase());
  }

  /**
   * Calculate badges earned based on total points and completions
   */
  calculateBadges(points: number, completedCount: number, streak: number): {
    id: string;
    name: string;
    description: string;
    icon: string;
    unlocked: boolean;
  }[] {
    return [
      {
        id: 'badge-first-step',
        name: 'Clean Air Pioneer',
        description: 'Completed your very first clean-air challenge.',
        icon: '🌱',
        unlocked: completedCount >= 1,
      },
      {
        id: 'badge-streak-3',
        name: 'Consistent Guardian',
        description: 'Maintained a 3-day active clean-air streak.',
        icon: '🔥',
        unlocked: streak >= 3,
      },
      {
        id: 'badge-streak-7',
        name: 'Weekly Champion',
        description: 'Completed 7 days in a row of positive action.',
        icon: '⭐',
        unlocked: streak >= 7,
      },
      {
        id: 'badge-century',
        name: 'Century Contributor',
        description: 'Accumulated over 100 clean-air impact points.',
        icon: '🎯',
        unlocked: points >= 100,
      },
      {
        id: 'badge-master',
        name: 'Urban Atmosphere Hero',
        description: 'Earned 250+ points through dedicated urban actions.',
        icon: '👑',
        unlocked: points >= 250,
      },
      {
        id: 'badge-champion',
        name: 'Eco Master',
        description: 'Reached 500 clean-air impact points.',
        icon: '🏆',
        unlocked: points >= 500,
      },
    ];
  }
}

export const challengeService = new ChallengeService();
