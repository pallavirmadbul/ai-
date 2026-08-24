// app.js - Main Application Logic for Travel Risk AI System

// Global variables
let currentRiskEngine = null;
let currentUser = null;

// Initialize application on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Main initialization function
function initializeApp() {
    // Check authentication
    if (!checkAuth()) return;
    
    // Initialize risk engine
    currentRiskEngine = new TravelRiskEngine();
    
    // Load user data
    loadUserData();
    
    // Set up event listeners
    setupEventListeners();
    
    // Initial risk calculation with default values
    calculateRisk();
    
    // Load destination-specific data
    updateDangerZones();
    updateCrimeHotspots();
    
    // Display welcome message
    displayWelcomeMessage();
}

// Authentication check
function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentPage = window.location.pathname;
    
    if (isLoggedIn !== 'true' && !currentPage.includes('index.html')) {
        window.location.href = 'index.html';
        return false;
    }
    
    if (isLoggedIn === 'true' && currentPage.includes('index.html')) {
        window.location.href = 'dashboard.html';
        return false;
    }
    
    return true;
}

// Load user data from localStorage
function loadUserData() {
    currentUser = {
        email: localStorage.getItem('userEmail'),
        name: localStorage.getItem('userName'),
        loginTime: localStorage.getItem('loginTime')
    };
    
    const userNameDisplay = document.getElementById('userNameDisplay');
    if (userNameDisplay && currentUser.name) {
        userNameDisplay.textContent = currentUser.name.charAt(0).toUpperCase() + currentUser.name.slice(1);
    }
}

// Display welcome message based on time of day
function displayWelcomeMessage() {
    const hour = new Date().getHours();
    let greeting = '';
    
    if (hour < 12) greeting = 'Good Morning';
    else if (hour < 18) greeting = 'Good Afternoon';
    else greeting = 'Good Evening';
    
    console.log(`${greeting}, ${currentUser?.name || 'Traveler'}! Welcome to TravelRisk AI`);
}

// Set up all event listeners
function setupEventListeners() {
    // Listen for changes on all select elements
    const selectElements = ['destination', 'season', 'travelerType', 'weather', 'dangerZone', 'crimeIndex'];
    
    selectElements.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('change', function() {
                // Auto-update risk when parameters change
                calculateRisk();
                updateDangerZones();
                updateCrimeHotspots();
            });
        }
    });
}

// Main risk calculation function
function calculateRisk() {
    // Get all parameter values
    const params = {
        destination: document.getElementById('destination')?.value || 'tokyo',
        season: document.getElementById('season')?.value || 'spring',
        travelerType: document.getElementById('travelerType')?.value || 'solo',
        weather: document.getElementById('weather')?.value || 'clear',
        dangerZone: document.getElementById('dangerZone')?.value || 'low',
        crimeIndex: document.getElementById('crimeIndex')?.value || 'low'
    };
    
    // Calculate risk score
    const riskScore = currentRiskEngine.calculateRisk(params);
    const riskCategory = currentRiskEngine.getRiskCategory(riskScore);
    const componentRisks = currentRiskEngine.getComponentRisks(params);
    
    // Update UI with risk score
    updateRiskDisplay(riskScore, riskCategory);
    
    // Update component risks
    updateComponentRisks(componentRisks);
    
    // Generate and display AI recommendation
    generateAIRecommendation(riskScore, riskCategory, params);
    
    // Update safety tips based on risk level
    updateSafetyTips(riskScore, params.destination);
    
    // Log prediction for analytics
    logRiskPrediction(params, riskScore);
    
    return { riskScore, riskCategory, componentRisks };
}

// Update the risk meter display
function updateRiskDisplay(score, category) {
    const riskScoreElement = document.getElementById('riskScore');
    const riskFillElement = document.getElementById('riskFill');
    const riskCategoryElement = document.getElementById('riskCategory');
    
    if (riskScoreElement) {
        riskScoreElement.textContent = score;
    }
    
    if (riskFillElement) {
        riskFillElement.style.width = `${score}%`;
        riskFillElement.style.backgroundColor = category.color;
    }
    
    if (riskCategoryElement) {
        riskCategoryElement.textContent = category.label;
        riskCategoryElement.style.color = category.color;
    }
    
    // Add animation effect
    animateRiskMeter(score);
}

// Animate the risk meter
function animateRiskMeter(score) {
    const riskFill = document.getElementById('riskFill');
    if (riskFill) {
        riskFill.style.transition = 'width 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        setTimeout(() => {
            riskFill.style.transition = '';
        }, 800);
    }
}

// Update individual risk components display
function updateComponentRisks(risks) {
    const weatherRiskElem = document.getElementById('weatherRisk');
    const dangerRiskElem = document.getElementById('dangerRisk');
    const crimeRiskElem = document.getElementById('crimeRisk');
    const healthRiskElem = document.getElementById('healthRisk');
    
    if (weatherRiskElem) {
        weatherRiskElem.textContent = `${risks.weather}/100`;
        updateRiskBadgeColor(weatherRiskElem, risks.weather);
    }
    
    if (dangerRiskElem) {
        dangerRiskElem.textContent = `${risks.danger}/100`;
        updateRiskBadgeColor(dangerRiskElem, risks.danger);
    }
    
    if (crimeRiskElem) {
        crimeRiskElem.textContent = `${risks.crime}/100`;
        updateRiskBadgeColor(crimeRiskElem, risks.crime);
    }
    
    if (healthRiskElem) {
        healthRiskElem.textContent = `${risks.health}/100`;
        updateRiskBadgeColor(healthRiskElem, risks.health);
    }
}

// Update color of risk badges
function updateRiskBadgeColor(element, value) {
    if (value <= 30) {
        element.style.color = '#48bb78';
    } else if (value <= 60) {
        element.style.color = '#f6ad55';
    } else {
        element.style.color = '#f56565';
    }
}

// Generate AI-powered recommendation
function generateAIRecommendation(score, category, params) {
    const recommendationText = document.getElementById('recommendationText');
    if (!recommendationText) return;
    
    const destinationName = getDestinationName(params.destination);
    const seasonName = getSeasonName(params.season);
    const travelerTypeName = getTravelerTypeName(params.travelerType);
    
    let recommendation = '';
    
    if (score <= 20) {
        recommendation = `✅ EXCELLENT CONDITIONS for travel to ${destinationName}. The AI risk assessment indicates very low risk levels. 
        ${seasonName} is a great time to visit. As a ${travelerTypeName} traveler, you can proceed with standard precautions. 
        Enjoy your trip with peace of mind, but always stay aware of your surroundings.`;
    } 
    else if (score <= 40) {
        recommendation = `🟢 LOW RISK for travel to ${destinationName}. The AI model shows minimal concerns. 
        ${seasonName} conditions are favorable. For ${travelerTypeName} travelers: exercise normal caution, especially in tourist areas. 
        Keep copies of important documents and stay informed about local events.`;
    }
    else if (score <= 60) {
        recommendation = `🟡 MODERATE RISK detected for ${destinationName}. The AI recommends increased vigilance. 
        ${seasonName} travel requires extra preparation. As a ${travelerTypeName} traveler, avoid isolated areas after dark, 
        keep valuables secure, and monitor local news. Consider travel insurance with comprehensive coverage.`;
    }
    else if (score <= 80) {
        recommendation = `🟠 HIGH RISK for travel to ${destinationName}. The AI strongly advises reconsidering non-essential travel. 
        ${seasonName} conditions amplify risks. ${travelerTypeName} travelers should exercise extreme caution. 
        Register with your embassy, avoid high-crime districts, and maintain constant communication with family. 
        Have an emergency evacuation plan ready.`;
    }
    else {
        recommendation = `🔴 CRITICAL RISK - The AI recommends AVOIDING travel to ${destinationName} at this time. 
        Severe risk factors detected including ${seasonName} hazards and safety concerns. 
        If travel is absolutely necessary, consult with security professionals, maintain a low profile, 
        and prepare emergency protocols. Consider alternative destinations with lower risk profiles.`;
    }
    
    // Add personalized tips based on traveler type
    recommendation += getPersonalizedTips(travelerTypeName, score);
    
    recommendationText.innerHTML = recommendation;
}

// Get personalized tips based on traveler type
function getPersonalizedTips(travelerType, riskScore) {
    let tips = '<br><br><strong>🎯 AI Personalized Recommendations:</strong><br>';
    
    switch(travelerType) {
        case 'Solo':
            tips += '• Share your live location with trusted contacts<br>';
            tips += '• Check in daily with family members<br>';
            tips += '• Stay in well-reviewed accommodations in safe areas<br>';
            if (riskScore > 50) {
                tips += '• Consider joining group tours for safety in numbers<br>';
            }
            break;
        case 'Family':
            tips += '• Keep children close in crowded areas<br>';
            tips += '• Research family-friendly neighborhoods<br>';
            tips += '• Carry emergency contact information for all family members<br>';
            if (riskScore > 40) {
                tips += '• Choose accommodations with 24/7 security and medical facilities nearby<br>';
            }
            break;
        case 'Business':
            tips += '• Use corporate security services if available<br>';
            tips += '• Book trusted transportation services<br>';
            tips += '• Keep digital copies of all documents<br>';
            if (riskScore > 60) {
                tips += '• Consider rescheduling non-essential meetings<br>';
            }
            break;
        case 'Backpacker':
            tips += '• Choose hostels with good security reviews<br>';
            tips += '• Avoid displaying expensive gear in public<br>';
            tips += '• Join online backpacker communities for local advice<br>';
            if (riskScore > 50) {
                tips += '• Consider moving to safer regions or using trusted guides<br>';
            }
            break;
    }
    
    return tips;
}

// Update danger zones display
function updateDangerZones() {
    const destination = document.getElementById('destination')?.value || 'tokyo';
    const zonesList = document.getElementById('dangerZonesList');
    const alertMessage = document.getElementById('alertMessage');
    
    if (!zonesList) return;
    
    const destinationInfo = getDestinationInfo(destination);
    const dangerZones = destinationInfo?.dangerZones || getDefaultDangerZones();
    const selectedDangerLevel = document.getElementById('dangerZone')?.value || 'low';
    
    // Clear existing content
    zonesList.innerHTML = '';
    
    // Display danger zones
    dangerZones.forEach(zone => {
        const zoneElement = document.createElement('div');
        zoneElement.className = `danger-zone-item ${zone.severity}`;
        
        let severityIcon = '';
        let severityText = '';
        
        switch(zone.severity) {
            case 'critical':
                severityIcon = '🔴';
                severityText = 'CRITICAL';
                break;
            case 'high':
                severityIcon = '🟠';
                severityText = 'HIGH';
                break;
            case 'medium':
                severityIcon = '🟡';
                severityText = 'MEDIUM';
                break;
            default:
                severityIcon = '🟢';
                severityText = 'LOW';
        }
        
        zoneElement.innerHTML = `
            <div>
                <strong>${severityIcon} ${zone.name}</strong>
                <div style="font-size: 0.8rem; margin-top: 5px;">${zone.description}</div>
            </div>
            <div style="font-weight: bold; color: ${getSeverityColor(zone.severity)}">${severityText}</div>
        `;
        
        zonesList.appendChild(zoneElement);
    });
    
    // Update alert banner
    if (alertMessage) {
        if (selectedDangerLevel === 'extreme' || selectedDangerLevel === 'high') {
            alertMessage.innerHTML = '<i class="fas fa-exclamation-triangle"></i> ⚠️ HIGH ALERT: Danger zones active in this destination. Avoid non-essential travel to listed areas.';
            document.getElementById('alertBanner')?.classList.add('critical-alert');
        } else if (selectedDangerLevel === 'medium') {
            alertMessage.innerHTML = '<i class="fas fa-info-circle"></i> ⚠️ Caution advised in certain districts. Review danger zones carefully.';
        } else {
            alertMessage.innerHTML = '<i class="fas fa-check-circle"></i> ✅ Danger zones monitored. Exercise standard precautions.';
        }
    }
}

// Update crime hotspots display
function updateCrimeHotspots() {
    const destination = document.getElementById('destination')?.value || 'tokyo';
    const crimeSpotsElement = document.getElementById('crimeHotspots');
    const crimeTrendElement = document.getElementById('crimeTrend');
    
    if (!crimeSpotsElement) return;
    
    const destinationInfo = getDestinationInfo(destination);
    const crimeHotspots = destinationInfo?.crimeHotspots || getDefaultCrimeHotspots();
    const selectedCrimeLevel = document.getElementById('crimeIndex')?.value || 'low';
    
    // Clear existing content
    crimeSpotsElement.innerHTML = '';
    
    // Display crime hotspots
    crimeHotspots.forEach(hotspot => {
        const crimeElement = document.createElement('div');
        crimeElement.className = 'crime-item';
        
        let crimeIcon = '';
        switch(hotspot.type) {
            case 'Pickpocketing':
                crimeIcon = '👛';
                break;
            case 'Phone Snatching':
                crimeIcon = '📱';
                break;
            case 'Credit Card Fraud':
                crimeIcon = '💳';
                break;
            case 'Street Robbery':
                crimeIcon = '🔪';
                break;
            default:
                crimeIcon = '⚠️';
        }
        
        crimeElement.innerHTML = `
            <span><strong>${crimeIcon} ${hotspot.type}</strong><br>
            <small>📍 ${hotspot.locations.slice(0, 2).join(', ')}</small></span>
            <span style="text-align: right;">
                <span style="color: ${getFrequencyColor(hotspot.frequency)}">${hotspot.frequency.toUpperCase()}</span><br>
                <small>${hotspot.timeOfDay}</small>
            </span>
        `;
        
        crimeSpotsElement.appendChild(crimeElement);
    });
    
    // Update crime trend message
    if (crimeTrendElement) {
        if (selectedCrimeLevel === 'high') {
            crimeTrendElement.innerHTML = '<i class="fas fa-chart-line"></i> 📈 Crime trend: RISING - Violent crime reported in entertainment districts. Avoid walking alone after dark.';
            crimeTrendElement.style.background = '#fed7d7';
        } else if (selectedCrimeLevel === 'moderate') {
            crimeTrendElement.innerHTML = '<i class="fas fa-chart-line"></i> 📊 Crime trend: STABLE - Petty crime common in tourist areas. Stay vigilant with belongings.';
            crimeTrendElement.style.background = '#feebc8';
        } else {
            crimeTrendElement.innerHTML = '<i class="fas fa-chart-line"></i> 📉 Crime trend: DECREASING - Low crime rates reported. Normal precautions sufficient.';
            crimeTrendElement.style.background = '#c6f6d5';
        }
    }
}

// Update safety tips based on risk level
function updateSafetyTips(riskScore, destination) {
    const tipsGrid = document.getElementById('safetyTips');
    if (!tipsGrid) return;
    
    const destinationInfo = getDestinationInfo(destination);
    const baseTips = destinationInfo?.safetyTips || getDefaultSafetyTips();
    
    // Clear existing tips
    tipsGrid.innerHTML = '';
    
    // Add risk-level specific tips
    let enhancedTips = [...baseTips];
    
    if (riskScore > 70) {
        enhancedTips.unshift('🚨 HIGH ALERT: Consider postponing or rerouting your trip');
        enhancedTips.unshift('📞 Keep emergency contacts on speed dial - local police, embassy, hotel');
    } else if (riskScore > 50) {
        enhancedTips.unshift('⚠️ Extra caution: Avoid displaying valuables in public');
        enhancedTips.unshift('🌙 Limit nighttime movement to well-lit, populated areas');
    } else if (riskScore > 30) {
        enhancedTips.unshift('👀 Stay aware of your surroundings, especially in crowded areas');
    }
    
    // Display tips
    enhancedTips.slice(0, 6).forEach(tip => {
        const tipElement = document.createElement('div');
        tipElement.className = 'tip-item';
        
        let icon = 'fas fa-shield-alt';
        if (tip.includes('🚨')) icon = 'fas fa-exclamation-triangle';
        else if (tip.includes('⚠️')) icon = 'fas fa-exclamation-circle';
        else if (tip.includes('📞')) icon = 'fas fa-phone-alt';
        else if (tip.includes('🌙')) icon = 'fas fa-moon';
        else if (tip.includes('👀')) icon = 'fas fa-eye';
        
        tipElement.innerHTML = `
            <i class="${icon}"></i>
            <span>${tip}</span>
        `;
        
        tipsGrid.appendChild(tipElement);
    });
}

// Helper function to get destination name
function getDestinationName(destId) {
    const names = {
        tokyo: "Tokyo, Japan",
        london: "London, UK",
        nyc: "New York, USA",
        dubai: "Dubai, UAE",
        sydney: "Sydney, Australia",
        paris: "Paris, France",
        bangkok: "Bangkok, Thailand",
        rio: "Rio de Janeiro, Brazil",
        capetown: "Cape Town, South Africa",
        mumbai: "Mumbai, India"
    };
    return names[destId] || "this destination";
}

// Helper function to get season name
function getSeasonName(seasonId) {
    const names = {
        spring: "Spring",
        summer: "Summer",
        autumn: "Autumn",
        winter: "Winter"
    };
    return names[seasonId] || seasonId;
}

// Helper function to get traveler type name
function getTravelerTypeName(typeId) {
    const names = {
        solo: "Solo",
        family: "Family",
        business: "Business",
        backpacker: "Backpacker"
    };
    return names[typeId] || typeId;
}

// Helper function to get destination info
function getDestinationInfo(destId) {
    if (window.destinationsData && window.destinationsData[destId]) {
        return window.destinationsData[destId];
    }
    return null;
}

// Get default danger zones if destination not found
function getDefaultDangerZones() {
    return [
        { name: "Tourist District at Night", severity: "medium", description: "Watch for pickpockets and scams" },
        { name: "Train Stations", severity: "low", description: "Bag theft reported during rush hours" },
        { name: "Entertainment Area", severity: "medium", description: "Avoid unlicensed establishments" }
    ];
}

// Get default crime hotspots
function getDefaultCrimeHotspots() {
    return [
        { type: "Pickpocketing", locations: ["Main Square", "Shopping District"], frequency: "medium", timeOfDay: "daytime" },
        { type: "Street Scams", locations: ["Tourist Attractions"], frequency: "low", timeOfDay: "anytime" }
    ];
}

// Get default safety tips
function getDefaultSafetyTips() {
    return [
        "Keep copies of important documents",
        "Use registered taxis only",
        "Stay in well-reviewed accommodations",
        "Learn basic local emergency phrases"
    ];
}

// Get severity color for danger zones
function getSeverityColor(severity) {
    switch(severity) {
        case 'critical': return '#c53030';
        case 'high': return '#dd6b20';
        case 'medium': return '#d69e2e';
        default: return '#48bb78';
    }
}

// Get frequency color for crime hotspots
function getFrequencyColor(frequency) {
    switch(frequency) {
        case 'high': return '#c53030';
        case 'medium': return '#d69e2e';
        default: return '#48bb78';
    }
}

// Log risk prediction for analytics
function logRiskPrediction(params, riskScore) {
    const prediction = {
        timestamp: new Date().toISOString(),
        user: currentUser?.email || 'anonymous',
        params: params,
        riskScore: riskScore,
        sessionId: localStorage.getItem('sessionId') || generateSessionId()
    };
    
    // Store in localStorage for analytics (max 50 entries)
    let predictions = JSON.parse(localStorage.getItem('riskPredictions') || '[]');
    predictions.unshift(prediction);
    if (predictions.length > 50) predictions.pop();
    localStorage.setItem('riskPredictions', JSON.stringify(predictions));
    
    console.log('Risk prediction logged:', prediction);
}

// Generate unique session ID
function generateSessionId() {
    const sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('sessionId', sessionId);
    return sessionId;
}

// Logout function
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    window.location.href = 'index.html';
}

// Export functions for global access
window.calculateRisk = calculateRisk;
window.logout = logout;
window.updateDangerZones = updateDangerZones;
window.updateCrimeHotspots = updateCrimeHotspots;
function login() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email === "demo@travelrisk.com" && password.length >= 4) {

        alert("Login Successful");

        window.location.href = "dashboard.html";

    } else {

        alert("Invalid Email or Password");

    }
}