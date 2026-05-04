export const categories = [
  { id: 'electronics', name: 'Electronics', color: 'blue' },
  { id: 'fashion', name: 'Fashion', color: 'pink' },
  { id: 'accessories', name: 'Accessories', color: 'purple' },
  { id: 'sneakers', name: 'Sneakers', color: 'blue' },
  { id: 'gadgets', name: 'Gadgets', color: 'pink' }
];

export const products = [
  // ELECTRONICS
  {
    id: 'e1', name: 'CyberDeck Pro Laptop', category: 'electronics', price: 1499.00, rating: 4.9,
    image: '/images/cyberdeck_laptop_1777900677409.png',
    description: 'High-performance laptop featuring a transparent OLED display and quantum processing.'
  },
  {
    id: 'e2', name: 'Neon-Core Desktop', category: 'electronics', price: 2199.00, rating: 4.8,
    image: '/images/neon_desktop_1777900702740.png',
    description: 'Extreme gaming rig with liquid nitrogen cooling and dynamic RGB veins.'
  },
  {
    id: 'e3', name: 'HoloDisplay Monitor 32"', category: 'electronics', price: 699.00, rating: 4.7,
    image: '/images/holo_monitor_1777900909184.png',
    description: 'Ultra-wide 8K monitor with holographic projection capabilities.'
  },
  {
    id: 'e4', name: 'Quantum Tablet', category: 'electronics', price: 899.00, rating: 4.6,
    image: '/images/quantum_tablet_1777900936647.png',
    description: 'Ultra-thin foldable tablet with zero-latency input and neon styling.'
  },
  {
    id: 'e5', name: 'Neuro-Link Keyboard', category: 'electronics', price: 199.00, rating: 4.8,
    image: '/images/neuro_keyboard_1777900961355.png',
    description: 'Mechanical keyboard with haptic feedback and thought-predictive switches.'
  },
  {
    id: 'e6', name: 'Plasma Mouse', category: 'electronics', price: 129.00, rating: 4.5,
    image: '/images/plasma_mouse_1777900984963.png',
    description: 'Ergonomic gaming mouse hovering on a magnetic field.'
  },
  {
    id: 'e7', name: 'Data-Spike Drive 4TB', category: 'electronics', price: 299.00, rating: 4.9,
    image: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&q=80&w=800',
    description: 'Military-grade SSD encased in glowing protective shell.'
  },
  {
    id: 'e8', name: 'Omni-Router 6E', category: 'electronics', price: 249.00, rating: 4.4,
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800',
    description: 'Next-gen wireless router broadcasting a visible data aura.'
  },

  // FASHION
  {
    id: 'f1', name: 'Synthwave Jacket', category: 'fashion', price: 125.00, rating: 4.5,
    image: '/images/synthwave_jacket_1777900719310.png',
    description: 'Retro-futuristic jacket with reactive LED piping that syncs to surrounding music.'
  },
  {
    id: 'f2', name: 'Holo-Trench Coat', category: 'fashion', price: 289.00, rating: 4.7,
    image: '/images/holo_trench_coat_1777900736402.png',
    description: 'Weather-proof coat with a shimmering holographic exterior.'
  },
  {
    id: 'f3', name: 'Neon Thread Hoodie', category: 'fashion', price: 85.00, rating: 4.6,
    image: '/images/neon_hoodie_1777901014225.png',
    description: 'Comfortable dark hoodie with woven luminescent threads.'
  },
  {
    id: 'f4', name: 'Cyber-Punk Cargo Pants', category: 'fashion', price: 110.00, rating: 4.4,
    image: '/images/cyber_cargo_pants_1777901034591.png',
    description: 'Tactical cargo pants featuring glowing accents and magnetic pockets.'
  },
  {
    id: 'f5', name: 'Glitch Graphic Tee', category: 'fashion', price: 45.00, rating: 4.3,
    image: '/images/glitch_tee_1777901048799.png',
    description: 'Premium cotton tee with an animated E-Ink glitch pattern.'
  },
  {
    id: 'f6', name: 'Luminous Vest', category: 'fashion', price: 150.00, rating: 4.8,
    image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&q=80&w=800',
    description: 'Armored street vest with customizable LED back panels.'
  },
  {
    id: 'f7', name: 'Stealth Tech-Suit', category: 'fashion', price: 450.00, rating: 4.9,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800',
    description: 'Full-body suit that adapts temperature and shifts colors.'
  },
  {
    id: 'f8', name: 'Neon Visor Beanie', category: 'fashion', price: 35.00, rating: 4.1,
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&q=80&w=800',
    description: 'Winter beanie equipped with a soft glowing rim.'
  },

  // SNEAKERS
  {
    id: 's1', name: 'Neon Flux Sneakers', category: 'sneakers', price: 189.99, rating: 4.8,
    image: '/images/neon_sneakers_1777900751933.png',
    description: 'Ultra-responsive sneakers with integrated luminescent soles.'
  },
  {
    id: 's2', name: 'Aero-Runner High-Tops', category: 'sneakers', price: 155.00, rating: 4.4,
    image: '/images/aero_sneakers_1777900766853.png',
    description: 'Aerodynamic design with shock-absorbing heels and purple neon accents.'
  },
  {
    id: 's3', name: 'Gravity-Defy Boots', category: 'sneakers', price: 299.00, rating: 4.7,
    image: 'https://images.unsplash.com/photo-1515347619362-e612984180d5?auto=format&fit=crop&q=80&w=800',
    description: 'Heavy-duty street boots that reduce impact weight by 30%.'
  },
  {
    id: 's4', name: 'Plasma-Tread Kicks', category: 'sneakers', price: 210.00, rating: 4.5,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800',
    description: 'Everyday wear with dynamic sole patterns that glow as you walk.'
  },
  {
    id: 's5', name: 'Cyber-Sprint V2', category: 'sneakers', price: 175.00, rating: 4.6,
    image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&q=80&w=800',
    description: 'Lightweight track shoes with carbon-fiber reinforced glowing mesh.'
  },
  {
    id: 's6', name: 'Holo-Glide Slip-Ons', category: 'sneakers', price: 95.00, rating: 4.2,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=800',
    description: 'Casual slip-on shoes with holographic shifting colors.'
  },
  {
    id: 's7', name: 'Mecha-Stomp Platform', category: 'sneakers', price: 245.00, rating: 4.8,
    image: 'https://images.unsplash.com/photo-1584735174965-48c48d402aa3?auto=format&fit=crop&q=80&w=800',
    description: 'Bold platform sneakers for the ultimate cyberpunk silhouette.'
  },
  {
    id: 's8', name: 'Night-Run Reflectors', category: 'sneakers', price: 140.00, rating: 4.3,
    image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&q=80&w=800',
    description: 'Optimized for night environments with hyper-reflective coatings.'
  },

  // ACCESSORIES
  {
    id: 'a1', name: 'Quantum Earbuds', category: 'accessories', price: 89.99, rating: 4.7,
    image: '/images/quantum_earbuds_1777900782152.png',
    description: 'True wireless earbuds with spatial audio and a glowing charging case.'
  },
  {
    id: 'a2', name: 'Neon Frame Glasses', category: 'accessories', price: 45.00, rating: 4.2,
    image: '/images/neon_glasses_1777900802448.png',
    description: 'Lightweight glasses with a glowing edge frame, perfect for streaming.'
  },
  {
    id: 'a3', name: 'Cyber-Watch Pro', category: 'accessories', price: 399.00, rating: 4.9,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
    description: 'Holographic smartwatch with biometric tracking and neon bands.'
  },
  {
    id: 'a4', name: 'Data-Link Backpack', category: 'accessories', price: 155.00, rating: 4.8,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800',
    description: 'Smart backpack with an integrated LED screen and charging hub.'
  },
  {
    id: 'a5', name: 'Plasma Ring', category: 'accessories', price: 120.00, rating: 4.5,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b2548e?auto=format&fit=crop&q=80&w=800',
    description: 'Smart ring emitting a soft pulse of light, tracks daily metrics.'
  },
  {
    id: 'a6', name: 'Holo-Choker', category: 'accessories', price: 65.00, rating: 4.1,
    image: 'https://images.unsplash.com/photo-1599643478524-fb524b056075?auto=format&fit=crop&q=80&w=800',
    description: 'Cyberpunk jewelry that projects a small hologram around the neck.'
  },
  {
    id: 'a7', name: 'Tech-Glove Left', category: 'accessories', price: 210.00, rating: 4.6,
    image: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&q=80&w=800',
    description: 'Haptic feedback glove for VR navigation and gesture control.'
  },
  {
    id: 'a8', name: 'Neon Belt', category: 'accessories', price: 40.00, rating: 4.0,
    image: 'https://images.unsplash.com/photo-1620806915152-7b0660f8546b?auto=format&fit=crop&q=80&w=800',
    description: 'Adjustable webbing belt with a glowing magnetic buckle.'
  },

  // GADGETS
  {
    id: 'g1', name: 'Holo-Visor VR', category: 'gadgets', price: 349.50, rating: 4.6,
    image: '/images/holo_visor_1777900816367.png',
    description: 'Next-gen virtual reality headset with an immersive 8K display.'
  },
  {
    id: 'g2', name: 'Plasma Hoverboard', category: 'gadgets', price: 599.99, rating: 4.8,
    image: '/images/plasma_hoverboard_1777900831931.png',
    description: 'Anti-gravity mobility device featuring twin plasma thrusters.'
  },
  {
    id: 'g3', name: 'Drone Companion X', category: 'gadgets', price: 899.00, rating: 4.9,
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=800',
    description: 'Personal AI drone that follows you and streams video directly.'
  },
  {
    id: 'g4', name: 'Neuro-Enhancer Band', category: 'gadgets', price: 250.00, rating: 4.3,
    image: 'https://images.unsplash.com/photo-1574390666579-994c924bcbe5?auto=format&fit=crop&q=80&w=800',
    description: 'Headband that uses micro-currents to improve focus and sleep.'
  },
  {
    id: 'g5', name: 'Portable Forcefield', category: 'gadgets', price: 1200.00, rating: 4.7,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    description: 'Generates a 2-meter weather-resistant bubble around the user.'
  },
  {
    id: 'g6', name: 'Sonic Multi-Tool', category: 'gadgets', price: 145.00, rating: 4.5,
    image: 'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&q=80&w=800',
    description: 'A universal tool that uses sonic waves to manipulate objects.'
  },
  {
    id: 'g7', name: 'Holo-Projector Cube', category: 'gadgets', price: 180.00, rating: 4.4,
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&q=80&w=800',
    description: 'Projects interactive 3D models from any smart device.'
  },
  {
    id: 'g8', name: 'Gravity-Inverter Ball', category: 'gadgets', price: 85.00, rating: 4.2,
    image: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&q=80&w=800',
    description: 'Executive desk toy that floats independently via magnetic fields.'
  }
];
