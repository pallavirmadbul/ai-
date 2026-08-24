// data.js - Complete Database for Travel Risk Prediction System

// Destination Database with comprehensive risk data
const destinationsData = {
    tokyo: {
        name: "Tokyo, Japan",
        country: "Japan",
        continent: "Asia",
        baseRisk: 15,
        crimeRate: 0.12,
        healthRisk: 0.10,
        politicalStability: 0.95,
        infrastructure: 0.98,
        emergencyResponse: 0.95,
        description: "One of the safest major cities in the world with excellent infrastructure.",
        
        dangerZones: [
            { name: "Kabukicho Red Light District", severity: "medium", latitude: 35.694, longitude: 139.703, 
              description: "Watch for touts, scams, and overcharging in bars" },
            { name: "Roppongi Nightlife Area", severity: "low", latitude: 35.662, longitude: 139.731, 
              description: "Occasional fights and drug-related incidents" },
            { name: "Shinjuku Station Area", severity: "low", latitude: 35.690, longitude: 139.700, 
              description: "Pickpocketing during rush hours" }
        ],
        
        crimeHotspots: [
            { type: "Pickpocketing", locations: ["Shibuya Crossing", "Shinjuku Station", "Asakusa Temple"], 
              frequency: "low", timeOfDay: "rush hours" },
            { type: "Credit Card Fraud", locations: ["Tourist Shops", "International Hotels"], 
              frequency: "low", timeOfDay: "anytime" },
            { type: "Bar Overcharging", locations: ["Kabukicho", "Roppongi"], 
              frequency: "medium", timeOfDay: "night" }
        ],
        
        safetyTips: [
            "Keep valuables secure in crowded areas like Shibuya Crossing",
            "Use official taxis or public transport - avoid unlicensed cabs",
            "Learn basic Japanese phrases for emergencies",
            "Register at your embassy if staying long-term"
        ],
        
        emergencyContacts: {
            police: "110",
            ambulance: "119",
            fire: "119",
            embassy: "+81-3-3224-5000"
        }
    },
    
    london: {
        name: "London, UK",
        country: "United Kingdom",
        continent: "Europe",
        baseRisk: 20,
        crimeRate: 0.18,
        healthRisk: 0.12,
        politicalStability: 0.85,
        infrastructure: 0.92,
        emergencyResponse: 0.90,
        description: "Major metropolitan city with good security but watch for pickpocketing.",
        
        dangerZones: [
            { name: "West End Late Night", severity: "medium", latitude: 51.512, longitude: -0.134, 
              description: "Pickpocketing and late-night altercations" },
            { name: "Stratford Area", severity: "medium", latitude: 51.542, longitude: -0.004, 
              description: "Gang-related activity, avoid after dark" },
            { name: "Camden Market", severity: "low", latitude: 51.539, longitude: -0.143, 
              description: "Crowded - watch for pickpockets" }
        ],
        
        crimeHotspots: [
            { type: "Pickpocketing", locations: ["Oxford Street", "Leicester Square", "Westminster Bridge"], 
              frequency: "high", timeOfDay: "daytime/evening" },
            { type: "Phone Snatching", locations: ["Tube Stations", "Busy Crossings"], 
              frequency: "high", timeOfDay: "anytime" },
            { type: "Bicycle Theft", locations: ["City Center", "Near Stations"], 
              frequency: "medium", timeOfDay: "overnight" }
        ],
        
        safetyTips: [
            "Keep phones secured - snatching is common on streets",
            "Use licensed black cabs or Uber for night travel",
            "Avoid using headphones when walking at night",
            "Keep bags zipped in crowded tourist areas"
        ],
        
        emergencyContacts: {
            police: "999",
            ambulance: "999",
            fire: "999",
            embassy: "+44-20-7499-9000"
        }
    },
    
    nyc: {
        name: "New York City, USA",
        country: "USA",
        continent: "North America",
        baseRisk: 25,
        crimeRate: 0.22,
        healthRisk: 0.15,
        politicalStability: 0.82,
        infrastructure: 0.94,
        emergencyResponse: 0.92,
        description: "Generally safe but some neighborhoods require caution, especially at night.",
        
        dangerZones: [
            { name: "East Harlem", severity: "high", latitude: 40.795, longitude