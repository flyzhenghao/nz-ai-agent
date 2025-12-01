/**
 * Mock NLP Engine for parsing buyer requirements from natural language text.
 */

// Mock list of known locations for detection
const KNOWN_LOCATIONS = [
    "Auckland Central", "Ponsonby", "Remuera", "North Shore", "Takapuna",
    "Devonport", "Albany", "Mount Eden", "Epsom", "Grey Lynn", "Mission Bay",
    "Parnell", "Newmarket", "Manukau", "Henderson", "Waitakere"
];

export const parseRequirements = (text) => {
    const lowerText = text.toLowerCase();
    const result = {
        location: null,
        budget: null,
        bedrooms: null,
        bathrooms: null,
        features: []
    };

    // --- 1. Location Detection ---
    // Check against known list
    for (const loc of KNOWN_LOCATIONS) {
        if (lowerText.includes(loc.toLowerCase())) {
            result.location = loc;
            break; // Assume primary location is mentioned first or is sufficient
        }
    }

    // --- 2. Budget Detection ---
    // Matches: $1.5m, $1,500,000, 800k, 1.2 million, etc.
    const budgetRegex = /\$?\d+(?:,\d{3})*(?:\.\d+)?(?:k|m| million)?/i;
    const budgetMatch = text.match(budgetRegex);
    if (budgetMatch) {
        // Simple normalization (could be improved)
        result.budget = budgetMatch[0];
    }

    // --- 3. Bedroom Detection ---
    // Matches: 3 bed, 3bd, 3 bedroom, 3+ bed
    const bedRegex = /(\d+)\+?\s*(?:bed|bdrm|bedroom)/i;
    const bedMatch = text.match(bedRegex);
    if (bedMatch) {
        result.bedrooms = bedMatch[1];
    }

    // --- 4. Bathroom Detection ---
    // Matches: 2 bath, 2ba, 2 bathroom
    const bathRegex = /(\d+)\+?\s*(?:bath|bth|bathroom)/i;
    const bathMatch = text.match(bathRegex);
    if (bathMatch) {
        result.bathrooms = bathMatch[1];
    }

    // --- 5. Feature Detection (Simple Keyword Matching) ---
    const featureKeywords = [
        "sea view", "ocean view", "water view",
        "garden", "backyard", "pool",
        "modern", "renovated", "new build",
        "garage", "parking",
        "school zone", "quiet"
    ];

    featureKeywords.forEach(keyword => {
        if (lowerText.includes(keyword)) {
            result.features.push(keyword.charAt(0).toUpperCase() + keyword.slice(1));
        }
    });

    return result;
};

/**
 * Determines the next best question to ask based on missing fields.
 */
export const getNextQuestion = (currentData) => {
    const missing = [];
    if (!currentData.location) missing.push('location');
    if (!currentData.budget) missing.push('budget');
    if (!currentData.bedrooms) missing.push('bedrooms');
    // Bathrooms are often inferred or secondary, but we can ask if bedrooms are known but baths aren't.

    if (missing.length === 0) return null; // All done

    // Prioritize missing fields
    if (missing.includes('location')) {
        return "To start, which suburbs or areas are you most interested in?";
    }
    if (missing.includes('budget')) {
        return "To help me find properties that fit, what is your price range?";
    }
    if (missing.includes('bedrooms')) {
        return "How many bedrooms do you need for your household?";
    }

    return null;
};
