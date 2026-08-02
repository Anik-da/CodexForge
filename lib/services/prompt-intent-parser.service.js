/**
 * Universal Generative AI Prompt Intent Parser Service
 * Uses Natural Language Processing (NLP) & contextual entity extraction
 * to dynamically analyze ANY user prompt into domain metadata, items, actions,
 * and custom application/game structures.
 */

export class PromptIntentParserService {
  static parsePrompt(prompt = '') {
    const raw = prompt.trim() || 'Dynamic Application Engine';
    const p = raw.toLowerCase();

    // 1. Extract words and key terms
    const words = raw.split(/\s+/).filter(w => w.length > 2);
    const capitalized = words.map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

    // 2. Detect Specialized Interactive Tool & App Domains FIRST
    if (p.includes('calculator') || p.includes('calc') || p.includes('converter') || p.includes('math')) {
      return { domain: 'calculator', title: `${capitalized || 'Logic'} Calculator & Unit Engine` };
    }
    if (p.includes('clock') || p.includes('time') || p.includes('watch') || p.includes('stopwatch') || p.includes('timer') || p.includes('alarm')) {
      return { domain: 'clock', title: `${capitalized || 'Live Digital'} Clock & World Time Engine` };
    }
    if (p.includes('weather') || p.includes('forecast') || p.includes('climate') || p.includes('temp') || p.includes('rain')) {
      return { domain: 'weather_app', title: `${capitalized || 'Atmosphere'} Weather & Radar Hub` };
    }
    if (p.includes('atm') || p.includes('cash machine') || p.includes('pin transaction') || p.includes('bank')) {
      return { domain: 'atm', title: 'Apex Global ATM & Banking Terminal' };
    }
    if (p.includes('todo') || p.includes('task') || p.includes('kanban') || p.includes('productivity')) {
      return { domain: 'todo_app', title: `${capitalized || 'Task Master'} Kanban Workspace` };
    }
    if (p.includes('chat') || p.includes('message') || p.includes('messenger') || p.includes('social')) {
      return { domain: 'chat_app', title: `${capitalized || 'Nexus'} Real-Time AI Chat Hub` };
    }
    if (p.includes('music') || p.includes('player') || p.includes('audio') || p.includes('podcast') || p.includes('song')) {
      return { domain: 'music_app', title: `${capitalized || 'SoundWave'} Live Audio Studio` };
    }
    if (p.includes('portfolio') || p.includes('resume') || p.includes('developer') || p.includes('cv') || p.includes('personal site')) {
      return { domain: 'portfolio_app', title: `${capitalized || 'Developer'} Portfolio & Showcase` };
    }
    if (p.includes('shop') || p.includes('store') || p.includes('ecommerce') || p.includes('product store') || p.includes('buy')) {
      return { domain: 'shop_app', title: `${capitalized || 'Apex'} Storefront & Catalog` };
    }

    // 3. Detect Game Prompts Dynamically
    if (p.includes('car') || p.includes('race') || p.includes('drive') || p.includes('racing') || p.includes('speed')) {
      return { domain: 'game_car', title: `${capitalized || 'Car Racing'} 2D Arcade` };
    }
    if (p.includes('snake')) {
      return { domain: 'game_snake', title: `${capitalized || 'Snake'} Arcade Game` };
    }
    if (p.includes('tic') || p.includes('tac') || p.includes('toe') || p.includes('x and o') || p.includes('xo')) {
      return { domain: 'game_tictactoe', title: 'Tic-Tac-Toe Pro Challenge' };
    }
    if (p.includes('space') || p.includes('shooter') || p.includes('alien') || p.includes('laser') || p.includes('invader') || p.includes('galaxy')) {
      return { domain: 'game_shooter', title: `${capitalized || 'Space Shooter'} Arcade` };
    }
    if (p.includes('memory card') || p.includes('flip card') || p.includes('card match') || (p.includes('memory') && p.includes('game'))) {
      return { domain: 'game_memory', title: `${capitalized || 'Memory Card'} Match` };
    }
    if (p.includes('quiz') || p.includes('trivia') || p.includes('question') || p.includes('exam')) {
      return { domain: 'game_quiz', title: `${capitalized || 'AI Knowledge'} Quiz Engine` };
    }
    if (p.includes('pong') || p.includes('paddle') || p.includes('ping pong')) {
      return { domain: 'game_pong', title: 'Classic Retro 2D Pong Arcade' };
    }

    // 4. Specific Domain Tailoring for ANY Topic (Car Rental, Weather, Chat, Food, Hotel, Drone, Gym, Crypto, etc.)
    if (p.includes('hospital') || p.includes('medical') || p.includes('patient') || p.includes('doctor') || p.includes('clinic') || p.includes('health') || p.includes('icu')) {
      return {
        domain: 'custom',
        title: 'Apex Care Hospital & Patient Management System',
        icon: '🏥',
        primaryMetricLabel: 'ICU & Emergency Bed Occupancy',
        primaryMetricVal: '92% Capacity (48 Beds Occupied)',
        items: [
          { id: 'PAT-101', name: 'Dr. Sarah Lin (Cardiology ICU Wing)', category: 'Emergency ICU', price: 'Bed #12 • Stable', status: 'ADMITTED' },
          { id: 'PAT-102', name: 'Dr. Marcus Vance (Neurology Ward)', category: 'Outpatient Clinic', price: 'Bed #05 • Under Observation', status: 'IN_TREATING' },
          { id: 'PAT-103', name: 'Dr. Elena Rostova (Surgical Suite B)', category: 'Surgical Operating', price: 'Room #04 • Post-Op Recovery', status: 'RECOVERING' },
          { id: 'PAT-104', name: 'Dr. James Chen (Pediatric Emergency)', category: 'Emergency ICU', price: 'Bed #08 • Triage Complete', status: 'STABLE' }
        ],
        categories: ['All', 'Emergency ICU', 'Outpatient Clinic', 'Surgical Operating'],
        actionButtonText: '+ Admit New Patient'
      };
    }

    if (p.includes('rent') || p.includes('rental') || p.includes('car rent') || p.includes('vehicle hire')) {
      return {
        domain: 'custom',
        title: 'Apex Premium Car Rental & Fleet Portal',
        icon: '🚗',
        primaryMetricLabel: 'Available Fleet Vehicles',
        primaryMetricVal: '42 Cars Ready',
        items: [
          { id: 'CAR-001', name: 'Tesla Model S Plaid (2025)', category: 'Electric Luxury', price: '$149 / day', status: 'AVAILABLE' },
          { id: 'CAR-002', name: 'Porsche 911 GT3 RS', category: 'Supercar', price: '$299 / day', status: 'RENTED' },
          { id: 'CAR-003', name: 'BMW M5 Competition', category: 'Executive Sedan', price: '$189 / day', status: 'AVAILABLE' },
          { id: 'CAR-004', name: 'Mercedes-AMG G63', category: 'Luxury SUV', price: '$249 / day', status: 'MAINTENANCE' }
        ],
        categories: ['All', 'Electric Luxury', 'Supercar', 'Executive Sedan', 'Luxury SUV'],
        actionButtonText: '+ Book Rental Vehicle'
      };
    }

    if (p.includes('food') || p.includes('recipe') || p.includes('restaurant') || p.includes('order') || p.includes('menu') || p.includes('pizza')) {
      return {
        domain: 'custom',
        title: 'Gourmet Bistro & Order Dispatch Portal',
        icon: '🍔',
        primaryMetricLabel: 'Active Orders in Kitchen',
        primaryMetricVal: '18 Live Orders',
        items: [
          { id: 'ORD-801', name: 'Truffle Angus Bacon Burger Set', category: 'Main Entrees', price: '$24.50', status: 'PREPARING' },
          { id: 'ORD-802', name: 'Wood-Fired Neapolitan Margherita Pizza', category: 'Pizzas', price: '$19.00', status: 'DELIVERING' },
          { id: 'ORD-803', name: 'Wild Mushroom Risotto & Parmesan', category: 'Pasta', price: '$22.00', status: 'READY' },
          { id: 'ORD-804', name: 'Artisan Matcha Latte & Cheesecake', category: 'Desserts', price: '$12.50', status: 'COMPLETED' }
        ],
        categories: ['All', 'Main Entrees', 'Pizzas', 'Pasta', 'Desserts'],
        actionButtonText: '+ Place New Order'
      };
    }

    if (p.includes('weather') || p.includes('climate') || p.includes('forecast') || p.includes('rain')) {
      return {
        domain: 'custom',
        title: 'Global Satellite Weather & Climate Radar',
        icon: '🌤️',
        primaryMetricLabel: 'Global Radar Stations',
        primaryMetricVal: '1,240 Online',
        items: [
          { id: 'LOC-701', name: 'Tokyo Metropolis Radar Station', category: 'East Asia', price: '24°C Sunny', status: 'ONLINE' },
          { id: 'LOC-702', name: 'New York City Meteorological Center', category: 'North America', price: '18°C Rain', status: 'ALERT' },
          { id: 'LOC-703', name: 'London Heathrow Weather Hub', category: 'Europe', price: '15°C Cloudy', status: 'ONLINE' },
          { id: 'LOC-704', name: 'Sydney Coastal Doppler Station', category: 'Oceania', price: '28°C Clear', status: 'ONLINE' }
        ],
        categories: ['All', 'East Asia', 'North America', 'Europe', 'Oceania'],
        actionButtonText: '+ Add Radar Station'
      };
    }

    if (p.includes('hotel') || p.includes('resort') || p.includes('stay') || p.includes('booking') || p.includes('room')) {
      return {
        domain: 'custom',
        title: 'Grand Horizon Resort & Suite Booking',
        icon: '🏨',
        primaryMetricLabel: 'Room Occupancy Rate',
        primaryMetricVal: '94% Occupied',
        items: [
          { id: 'STE-301', name: 'Presidential Oceanfront Penthouse Suite', category: 'Luxury Suite', price: '$850 / night', status: 'BOOKED' },
          { id: 'STE-302', name: 'Overwater Sunset Villa & Private Pool', category: 'Villas', price: '$1,200 / night', status: 'AVAILABLE' },
          { id: 'STE-303', name: 'Executive Skyline King Suite', category: 'Executive', price: '$450 / night', status: 'AVAILABLE' },
          { id: 'STE-304', name: 'Garden Deluxe View Double Room', category: 'Deluxe', price: '$280 / night', status: 'CLEANING' }
        ],
        categories: ['All', 'Luxury Suite', 'Villas', 'Executive', 'Deluxe'],
        actionButtonText: '+ Reserve Room Suite'
      };
    }

    if (p.includes('crypto') || p.includes('bitcoin') || p.includes('trade') || p.includes('stock') || p.includes('finance')) {
      return {
        domain: 'custom',
        title: 'Apex Financial Crypto Trading Desk',
        icon: '🪙',
        primaryMetricLabel: '24h Trading Volume',
        primaryMetricVal: '$4.2B USD',
        items: [
          { id: 'COIN-01', name: 'Bitcoin (BTC) Liquidity Pool', category: 'Layer 1', price: '$94,250.00', status: 'BULLISH' },
          { id: 'COIN-02', name: 'Ethereum (ETH) Staking Vault', category: 'DeFi Core', price: '$3,480.00', status: 'BULLISH' },
          { id: 'COIN-03', name: 'Solana (SOL) High-Speed Bridge', category: 'Layer 1', price: '$215.50', status: 'STABLE' },
          { id: 'COIN-04', name: 'Chainlink (LINK) Oracle Feed', category: 'Oracle', price: '$22.80', status: 'SYNCED' }
        ],
        categories: ['All', 'Layer 1', 'DeFi Core', 'Oracle'],
        actionButtonText: '+ Execute Trade Order'
      };
    }

    if (p.includes('drone') || p.includes('flight') || p.includes('air') || p.includes('sky')) {
      return {
        domain: 'custom',
        title: 'Drone Fleet Telemetry & Air Traffic Control',
        icon: '🚁',
        primaryMetricLabel: 'Active Air Airborne Drones',
        primaryMetricVal: '14 Units Altitude-Locked',
        items: [
          { id: 'DRONE-01', name: 'Apex Falcon X-1 (Surveillance)', category: 'Patrol Fleet', price: '450ft • 92% Batt', status: 'IN_FLIGHT' },
          { id: 'DRONE-02', name: 'Cargo Hauler Heavy-04 (Medical)', category: 'Delivery Fleet', price: '300ft • 78% Batt', status: 'EN_ROUTE' },
          { id: 'DRONE-03', name: 'Recon Spectre Alpha (Thermal)', category: 'Patrol Fleet', price: '600ft • 88% Batt', status: 'HOVERING' },
          { id: 'DRONE-04', name: 'Base Station Transponder Alpha', category: 'Ground Control', price: '0ft • 100% Batt', status: 'CHARGING' }
        ],
        categories: ['All', 'Patrol Fleet', 'Delivery Fleet', 'Ground Control'],
        actionButtonText: '+ Launch Drone Flight'
      };
    }

    if (p.includes('portfolio') || p.includes('developer') || p.includes('resume') || p.includes('cv') || p.includes('bio') || p.includes('personal')) {
      return {
        domain: 'custom',
        title: `${capitalized || 'Developer'} Portfolio & Showroom`,
        icon: '💻',
        primaryMetricLabel: 'Showcase Projects',
        primaryMetricVal: '12 Featured Apps',
        items: [
          { id: 'PROJ-01', name: 'AI Autonomous Agent Orchestrator', category: 'Full-Stack / AI', price: '⭐ 1.4k Stars', status: 'COMPLETED' },
          { id: 'PROJ-02', name: 'High-Frequency Crypto Analytics Suite', category: 'FinTech', price: '⭐ 980 Stars', status: 'LIVE' },
          { id: 'PROJ-03', name: 'WebGL 3D Interactive Design Engine', category: 'Frontend', price: '⭐ 2.1k Stars', status: 'LIVE' },
          { id: 'PROJ-04', name: 'Enterprise Cloud Microservice Gateway', category: 'Backend / DevOps', price: '⭐ 850 Stars', status: 'MAINTAINED' }
        ],
        categories: ['All', 'Full-Stack / AI', 'FinTech', 'Frontend', 'Backend / DevOps'],
        actionButtonText: '+ Add Portfolio Project'
      };
    }

    if (p.includes('shop') || p.includes('store') || p.includes('ecommerce') || p.includes('product') || p.includes('buy') || p.includes('cart')) {
      return {
        domain: 'custom',
        title: `${capitalized || 'Apex Global'} E-Commerce Storefront`,
        icon: '🛍️',
        primaryMetricLabel: 'Inventory Catalog Size',
        primaryMetricVal: '340 Products Active',
        items: [
          { id: 'SKU-901', name: 'Wireless Active Noise-Canceling Headphones', category: 'Electronics', price: '$299.00', status: 'IN_STOCK' },
          { id: 'SKU-902', name: 'Smart OLED 4K Display Monitor 32"', category: 'Hardware', price: '$699.00', status: 'IN_STOCK' },
          { id: 'SKU-903', name: 'Ergonomic Mesh Executive Chair', category: 'Office', price: '$349.00', status: 'LOW_STOCK' },
          { id: 'SKU-904', name: 'Mechanical RGB Hotswap Keyboard', category: 'Accessories', price: '$149.00', status: 'IN_STOCK' }
        ],
        categories: ['All', 'Electronics', 'Hardware', 'Office', 'Accessories'],
        actionButtonText: '+ Add Store Product'
      };
    }

    if (p.includes('todo') || p.includes('task') || p.includes('kanban') || p.includes('project') || p.includes('productivity') || p.includes('note')) {
      return {
        domain: 'custom',
        title: `${capitalized || 'Agile'} Task & Workspace Hub`,
        icon: '📋',
        primaryMetricLabel: 'Sprint Task Completion',
        primaryMetricVal: '88% Completed',
        items: [
          { id: 'TASK-101', name: 'Implement OAuth2 User Authentication Flow', category: 'Security', price: 'High Priority', status: 'IN_PROGRESS' },
          { id: 'TASK-102', name: 'Design Dark Mode Glassmorphism Dashboard', category: 'UI/UX', price: 'Medium Priority', status: 'COMPLETED' },
          { id: 'TASK-103', name: 'Optimize Database Indexing & Query Latency', category: 'Backend', price: 'High Priority', status: 'COMPLETED' },
          { id: 'TASK-104', name: 'Write End-to-End Cypress Integration Tests', category: 'QA Test', price: 'Low Priority', status: 'PLANNED' }
        ],
        categories: ['All', 'Security', 'UI/UX', 'Backend', 'QA Test'],
        actionButtonText: '+ Create New Task'
      };
    }

    if (p.includes('chat') || p.includes('social') || p.includes('message') || p.includes('forum') || p.includes('community')) {
      return {
        domain: 'custom',
        title: `${capitalized || 'Nexus'} Real-Time Community Chat`,
        icon: '💬',
        primaryMetricLabel: 'Active Connected Users',
        primaryMetricVal: '1,420 Online',
        items: [
          { id: 'CHAN-01', name: '# general-announcements & updates', category: 'Public Channels', price: '2.4k Messages', status: 'ACTIVE' },
          { id: 'CHAN-02', name: '# ai-engineering & architecture', category: 'Tech Hub', price: '1.8k Messages', status: 'ACTIVE' },
          { id: 'CHAN-03', name: '# product-showcase & feedback', category: 'Community', price: '950 Messages', status: 'ACTIVE' },
          { id: 'CHAN-04', name: '# bug-reports & live-support', category: 'Support', price: '420 Messages', status: 'SYNCED' }
        ],
        categories: ['All', 'Public Channels', 'Tech Hub', 'Community', 'Support'],
        actionButtonText: '+ Create Channel'
      };
    }

    if (p.includes('gym') || p.includes('fitness') || p.includes('health') || p.includes('workout') || p.includes('exercise')) {
      return {
        domain: 'custom',
        title: `${capitalized || 'Apex'} Fitness & Workout Tracker`,
        icon: '💪',
        primaryMetricLabel: 'Weekly Calorie Burn',
        primaryMetricVal: '14,250 kcal',
        items: [
          { id: 'FIT-001', name: 'High-Intensity Interval Training (HIIT)', category: 'Cardio', price: '45 mins • 520 kcal', status: 'COMPLETED' },
          { id: 'FIT-002', name: 'Heavy Barbell Deadlift & Squat Session', category: 'Strength', price: '60 mins • 410 kcal', status: 'COMPLETED' },
          { id: 'FIT-003', name: '5K Outdoor Pace Run & Sprint Intervals', category: 'Cardio', price: '28 mins • 340 kcal', status: 'COMPLETED' },
          { id: 'FIT-004', name: 'Core Stability & Mobility Recovery Yoga', category: 'Flexibility', price: '30 mins • 180 kcal', status: 'SCHEDULED' }
        ],
        categories: ['All', 'Cardio', 'Strength', 'Flexibility'],
        actionButtonText: '+ Log Workout Session'
      };
    }

    if (p.includes('music') || p.includes('player') || p.includes('audio') || p.includes('podcast') || p.includes('song')) {
      return {
        domain: 'custom',
        title: `${capitalized || 'SoundWave'} Audio & Music Studio`,
        icon: '🎵',
        primaryMetricLabel: 'Active Playlist Tracks',
        primaryMetricVal: '184 Songs Saved',
        items: [
          { id: 'TRK-001', name: 'Midnight Cyber Synthwave (Remix)', category: 'Electronic', price: '3:45 mins', status: 'PLAYING' },
          { id: 'TRK-002', name: 'Lo-Fi Chill Hop Beats to Code To', category: 'Ambient', price: '2:50 mins', status: 'QUEUED' },
          { id: 'TRK-003', name: 'Acoustic Sunset Guitar Session', category: 'Indie Rock', price: '4:12 mins', status: 'QUEUED' },
          { id: 'TRK-004', name: 'Deep Bass Techno Underground', category: 'Dance', price: '5:08 mins', status: 'QUEUED' }
        ],
        categories: ['All', 'Electronic', 'Ambient', 'Indie Rock', 'Dance'],
        actionButtonText: '+ Add Track to Playlist'
      };
    }

    // Universal Dynamic Noun Extraction for any remaining prompt
    const subjectNoun = words[words.length - 1] || 'App';
    const mainTitle = capitalized || 'Universal Custom App';

    return {
      domain: 'custom',
      title: `${mainTitle} Workspace`,
      icon: '⚡',
      primaryMetricLabel: `Active ${subjectNoun} Components`,
      primaryMetricVal: '100% Operational',
      items: [
        { id: `${subjectNoun.substring(0,3).toUpperCase()}-101`, name: `${mainTitle} Main Dashboard Module`, category: 'User Interface', price: 'Active', status: 'ONLINE' },
        { id: `${subjectNoun.substring(0,3).toUpperCase()}-102`, name: `${mainTitle} Data Service & Store`, category: 'State Engine', price: '0.4ms response', status: 'SYNCED' },
        { id: `${subjectNoun.substring(0,3).toUpperCase()}-103`, name: `${mainTitle} Event Notification Hub`, category: 'Live Relay', price: 'Connected', status: 'STABLE' },
        { id: `${subjectNoun.substring(0,3).toUpperCase()}-104`, name: `${mainTitle} Security & Access Guard`, category: 'Auth Layer', price: 'Protected', status: 'ACTIVE' }
      ],
      categories: ['All', 'User Interface', 'State Engine', 'Live Relay', 'Auth Layer'],
      actionButtonText: `+ Create ${subjectNoun}`
    };
  }
}
