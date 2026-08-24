// AI Risk Prediction Engine
class TravelRiskEngine {
    constructor() {
        this.destinationData = {
            tokyo: { baseRisk: 15, crimeRate: 0.12, healthRisk: 0.1, politicalStability: 0.95 },
            london: { baseRisk: 20, crimeRate: 0.18, healthRisk: 0.12, politicalStability: 0.85 },
            nyc: { baseRisk: 25, crimeRate: 0.22, healthRisk: 0.15, politicalStability: 0.82 },
            dubai: { baseRisk: 12, crimeRate: 0.08, healthRisk: 0.09, politicalStability: 0.98 },
            sydney: { baseRisk: 14, crimeRate: 0.14, healthRisk: 0.11, politicalStability: 0.92 },
            paris: { baseRisk: 22, crimeRate: 0.20, healthRisk: 0.13, politicalStability: 0.80 },
            bangkok: { baseRisk: 35, crimeRate: 0.28, healthRisk: 0.25, politicalStability: 0.70 },
            rio: { baseRisk: 55, crimeRate: 0.45, healthRisk: 0.30, politicalStability: 0.55 },
            capetown: { baseRisk: 60, crimeRate: 0.52, healthRisk: 0.28, politicalStability: 0.50 },
            mumbai: { baseRisk: 45, crimeRate: 0.35, healthRisk: 0.35, politicalStability: 0.65 }
        };
        
        this.seasonMultipliers = {
            spring: 1.0,
            summer: 1.15,
            autumn: 0.95,
            winter: 1.10
        };
        
        this.travelerMultipliers = {
            solo: 1.2,
            family: 0.9,
            business: 0.8,
            backpacker: 1.15
        };
        
        this.weatherMultipliers = {
            clear: 1.0,
            rain: 1.25,
            storm: 1.8,
            snow: 1.4,
            heatwave: 1.35
        };
        
        this.dangerMultipliers = {
            low: 1.0,
            medium: 1.4,
            high: 2.0,
            extreme: 2.8
        };
        
        this.crimeMultipliers = {
            low: 1.0,
            moderate: 1.5,
            high: 2.2
        };
    }
    
    calculateRisk(params) {
        const destination = this.destinationData[params.destination];
        if (!destination) return 50;
        
        let riskScore = destination.baseRisk;
        
        // Apply multipliers
        riskScore *= this.seasonMultipliers[params.season];
        riskScore *= this.travelerMultipliers[params.travelerType];
        riskScore *= this.weatherMultipliers[params.weather];
        riskScore *= this.dangerMultipliers[params.dangerZone];
        riskScore *= this.crimeMultipliers[params.crimeIndex];
        
        // Add health and political factors
        riskScore += destination.healthRisk * 30;
        riskScore += (1 - destination.politicalStability) * 40;
        
        // Normalize to 0-100
        riskScore = Math.min(100, Math.max(0, Math.round(riskScore)));
        
        return riskScore;
    }
    
    getRiskCategory(score) {
        if (score <= 20) return { label: '🟢 Very Low Risk', color: '#48bb78', advice: 'Safe for all types of travel. Standard precautions only.' };
        if (score <= 40) return { label: '🟢 Low Risk', color: '#68d391', advice: 'Generally safe. Maintain normal security awareness.' };
        if (score <= 60) return { label: '🟡 Moderate Risk', color: '#f6ad55', advice: 'Exercise caution. Avoid high-risk areas after dark.' };
        if (score <= 80) return { label: '🟠 High Risk', color: '#fc8181', advice: 'Reconsider non-essential travel. Stay informed about local conditions.' };
        return { label: '🔴 Critical Risk', color: '#f56565', advice: 'Avoid travel if possible. Emergency protocols recommended.' };
    }
    
    getComponentRisks(params) {
        const destination = this.destinationData[params.destination];
        
        return {
            weather: Math.min(100, Math.round(this.weatherMultipliers[params.weather] * 30)),
            danger: Math.min(100, Math.round(this.dangerMultipliers[params.dangerZone] * 25)),
            crime: Math.min(100, Math.round(this.crimeMultipliers[params.crimeIndex] * 35)),
            health: Math.min(100, Math.round(destination ? destination.healthRisk * 100 : 20))
        };
    }
    
    getDangerZones(destination) {
        const zones = {
            tokyo: [
                { name: 'Kabukicho Night District', severity: 'medium', description: 'Watch for touts and scams' },
                { name: 'Roppongi Bars Area', severity: 'low', description: 'Occasional altercations' }
            ],
            rio: [
                { name: 'Zona Norte', severity: 'critical', description: 'Gang activity, avoid completely' },
                { name: 'Copacabana at Night', severity: 'high', description: 'High robbery risk after dark' },
                { name: 'Santa Teresa', severity: 'medium', description: 'Watch for muggings' }
            ],
            capetown: [
                { name: 'Cape Flats', severity: 'critical', description: 'Gang violence, no-go zone' },
                { name: 'Township