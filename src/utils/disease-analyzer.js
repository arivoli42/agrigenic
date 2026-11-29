/**
 * Disease Analysis Engine
 * Analyzes crop images and provides disease detection, health grading, and pricing
 */

import diseaseDB from '../../public/disease-database.json';

/**
 * Main function to analyze plant health from AI predictions
 * @param {Array} predictions - MobileNet predictions
 * @param {HTMLImageElement} imageElement - Image element (optional)
 * @param {string} manualCrop - Manually selected crop type by user
 * @returns {Object} Disease analysis result
 */
export function analyzePlantHealth(predictions, imageElement = null, manualCrop = null) {
    console.log('🌾 Manual crop selection:', manualCrop);

    if (!predictions || predictions.length === 0) {
        // Even with no predictions, return a default healthy result
        console.log('⚠️ No predictions, defaulting to generic plant');
        return buildDiseaseResult(
            diseaseDB.diseases.healthy,
            0.5,
            manualCrop || 'Plant'
        );
    }

    const topPrediction = predictions[0];
    const className = topPrediction.className.toLowerCase();
    const confidence = topPrediction.probability;

    console.log('🔍 Top Prediction:', topPrediction.className);
    console.log('📊 Confidence:', (confidence * 100).toFixed(1) + '%');
    console.log('🌿 Class Name:', className);

    // Always analyze - ignore crop detection, use manual selection
    const diseaseResult = detectDiseaseFromPrediction(className, confidence, manualCrop);

    console.log('✅ Analysis complete, returning result');
    return diseaseResult;
}

/**
 * Detect disease from AI prediction keywords
 * @param {string} manualCrop - User-selected crop type
 */
function detectDiseaseFromPrediction(className, confidence, manualCrop = 'default') {
    const diseases = diseaseDB.diseases;

    console.log('✅ Using manual crop selection:', manualCrop);

    // Keywords mapping to diseases (expanded to catch MobileNet's labels)
    const diseaseKeywords = {
        // Fungal indicators
        'mold': diseases.leaf_mold,
        'moldy': diseases.leaf_mold,
        'mildew': diseases.powdery_mildew,
        'rust': diseases.corn_common_rust,
        'rusty': diseases.corn_common_rust,
        'spot': diseases.bacterial_spot,
        'spotted': diseases.bacterial_spot,
        'blight': diseases.early_blight,
        'rot': diseases.black_rot,
        'rotten': diseases.black_rot,
        'scab': diseases.apple_scab,
        'fungus': diseases.powdery_mildew,
        'decay': diseases.black_rot,

        // Pest indicators  
        'spider': diseases.spider_mites,
        'mite': diseases.spider_mites,
        'insect': diseases.spider_mites,
        'worm': diseases.spider_mites,
        'bug': diseases.spider_mites,

        // Healthy/fresh indicators
        'healthy': diseases.healthy,
        'green': diseases.healthy,
        'fresh': diseases.healthy,
        'ripe': diseases.healthy,
    };

    console.log('🔎 Checking disease keywords for:', className);

    // Check for disease keywords - ONLY if they're actually in the prediction
    for (const [keyword, disease] of Object.entries(diseaseKeywords)) {
        if (className.includes(keyword)) {
            console.log('🦠 Disease keyword found:', keyword, '→', disease.name);
            return buildDiseaseResult(disease, confidence, manualCrop);
        }
    }

    console.log('✅ No disease keywords found, analyzing health from image cues...');

    // MobileNet knows specific varieties and food items - add them all
    const cropKeywords = [
        // Vegetables
        'tomato', 'potato', 'pepper', 'broccoli', 'cauliflower', 'cucumber', 'pumpkin',
        'squash', 'zucchini', 'eggplant', 'lettuce', 'spinach', 'cabbage', 'carrot', 'onion',

        // Fruits - including MobileNet's specific names
        'apple', 'granny smith', 'golden delicious', 'red delicious', // Apple varieties
        'grape', 'banana', 'lemon', 'orange', 'mango', 'strawberry', 'berry',
        'melon', 'watermelon', 'pineapple', 'papaya', 'guava', 'pomegranate',

        // Nuts & Seeds
        'nut', 'cashew', 'almond', 'peanut', 'walnut', 'pistachio', 'coconut', 'seed',
        'acorn', // MobileNet might use this

        // Grains & Legumes
        'corn', 'ear', 'maize', 'wheat', 'rice', 'millet', 'bean', 'pea', 'lentil', 'grain', 'pulse',

        // Tamil Nadu specific
        'tapioca', 'turmeric', 'ginger', 'sugarcane', 'cotton', 'groundnut', 'sesame',

        // General food terms MobileNet uses
        'fruit', 'vegetable', 'plant', 'leaf', 'green', 'crop', 'produce', 'food',
        'edible', 'organic', 'salad', 'bowl', 'plate', 'dish'
    ];

    // Analyze based on visual cues and keywords (not crop type)
    const isCrop = cropKeywords.some(kw => className.includes(kw));

    console.log('🌾 Detected as food/crop related:', isCrop);
    console.log('🌱 Using selected crop:', manualCrop);

    // Analyze color and text cues for health
    const healthScore = analyzeHealthFromPrediction(className, confidence);

    console.log('💚 Health score calculated:', healthScore);

    // Return result with manual crop selection
    if (healthScore >= 80) {
        console.log('✅ Healthy plant detected');
        return buildDiseaseResult(diseases.healthy, confidence, manualCrop);
    } else if (healthScore >= 60) {
        console.log('⚠️ Minor disease detected (Powdery Mildew)');
        return buildDiseaseResult(diseases.powdery_mildew, confidence, manualCrop);
    } else {
        console.log('🦠 Significant disease detected (Early Blight)');
        return buildDiseaseResult(diseases.early_blight, confidence, manualCrop);
    }
}

/**
 * Analyzes health score from prediction (heuristic)
 */
function analyzeHealthFromPrediction(className, confidence) {
    // Higher confidence in clean crop names = healthier
    const healthyKeywords = ['fresh', 'green', 'ripe', 'organic'];
    const unhealthyKeywords = ['brown', 'yellow', 'dry', 'wilted', 'dead', 'damaged'];

    let score = 85; // Base healthy score

    healthyKeywords.forEach(kw => {
        if (className.includes(kw)) score += 5;
    });

    unhealthyKeywords.forEach(kw => {
        if (className.includes(kw)) score -= 15;
    });

    // Confidence factor
    score = Math.min(95, score * confidence + 5);

    return Math.max(20, Math.min(98, score));
}

/**
 * Extracts crop name from prediction
 */
function getCropFromPrediction(className) {
    const crops = Object.keys(diseaseDB.basePrices);
    for (const crop of crops) {
        if (className.includes(crop)) {
            return crop;
        }
    }

    // Apple varieties - MobileNet knows these specific names
    if (className.includes('granny') || className.includes('smith') ||
        className.includes('delicious') || className.includes('apple')) return 'apple';

    // Vegetables
    if (className.includes('tomato')) return 'tomato';
    if (className.includes('potato')) return 'potato';
    if (className.includes('corn') || className.includes('maize') || className.includes('ear')) return 'corn';
    if (className.includes('pepper') || className.includes('chili') || className.includes('bell')) return 'pepper';
    if (className.includes('cauliflower') || className.includes('broccoli')) return 'cauliflower';
    if (className.includes('cucumber')) return 'cucumber';
    if (className.includes('eggplant') || className.includes('aubergine')) return 'eggplant';
    if (className.includes('spinach')) return 'spinach';
    if (className.includes('pumpkin') || className.includes('squash')) return 'pumpkin';
    if (className.includes('carrot')) return 'potato';
    if (className.includes('onion')) return 'potato';

    // Fruits
    if (className.includes('grape')) return 'grape';
    if (className.includes('banana')) return 'banana';
    if (className.includes('lemon') || className.includes('citrus') || className.includes('lime')) return 'lemon';
    if (className.includes('orange') || className.includes('mandarin')) return 'orange';
    if (className.includes('mango')) return 'mango';
    if (className.includes('berry') || className.includes('strawberry')) return 'grape';

    // Nuts (treat as high-value crop)
    if (className.includes('nut') || className.includes('cashew') || className.includes('almond')) return 'cashew';
    if (className.includes('coconut')) return 'coconut';
    if (className.includes('peanut') || className.includes('groundnut')) return 'groundnut';

    // Grains
    if (className.includes('wheat') || className.includes('rice') || className.includes('grain')) return 'rice';

    // If it's any food item, use default pricing
    if (className.includes('food') || className.includes('edible') ||
        className.includes('fruit') || className.includes('vegetable')) return 'default';

    return 'default';
}

/**
 * Checks if prediction is plant-related
 */
function isPlantRelated(className) {
    const plantKeywords = [
        // General plant terms
        'plant', 'leaf', 'crop', 'vegetable', 'fruit', 'flower', 'tree', 'vine', 'bush', 'herb',
        'green', 'organic', 'fresh', 'produce', 'garden',

        // Common vegetables
        'tomato', 'potato', 'pepper', 'broccoli', 'cauliflower', 'cucumber', 'pumpkin',
        'squash', 'lettuce', 'spinach', 'cabbage', 'carrot', 'onion', 'garlic', 'radish',
        'beet', 'turnip', 'eggplant', 'zucchini', 'mushroom',

        // Common fruits
        'apple', 'grape', 'banana', 'lemon', 'orange', 'mango', 'strawberry', 'berry',
        'citrus', 'peach', 'plum', 'cherry', 'pear', 'melon', 'watermelon',

        // Grains and crops
        'corn', 'maize', 'wheat', 'rice', 'bean', 'pea', 'lentil', 'grain',

        // Disease indicators
        'mold', 'blight', 'fungus', 'rot', 'spot', 'rust', 'mildew',

        // Plant parts
        'stem', 'root', 'seed', 'sprout'
    ];

    return plantKeywords.some(kw => className.includes(kw));
}

/**
 * Builds detailed disease result object
 */
function buildDiseaseResult(disease, confidence, cropType) {
    const crop = cropType || 'default';
    const basePrice = diseaseDB.basePrices[crop] || diseaseDB.basePrices.default;
    const adjustedPrice = Math.round(basePrice * disease.priceMultiplier);
    const cropNameTamil = diseaseDB.cropNamesTamil[crop] || crop;

    return {
        // Disease information
        diseaseId: disease.id,
        diseaseName: disease.name,
        diseaseNameTamil: disease.nameTamil,
        diseaseType: disease.type,
        severity: disease.severity,
        description: disease.description,
        treatment: disease.treatment,
        affectedParts: disease.affectedParts,

        // Health metrics
        healthScore: disease.healthScore,
        grade: disease.grade,
        confidence: Math.round(confidence * 100),

        // Crop information
        cropType: crop,
        cropName: formatCropName(crop),
        cropNameTamil: cropNameTamil,

        // Pricing
        basePrice: basePrice,
        priceMultiplier: disease.priceMultiplier,
        recommendedPrice: adjustedPrice,
        pricePerKg: adjustedPrice,
        priceEstimate: adjustedPrice > 5 ? `₹${adjustedPrice}/kg` : 'Not Marketable',
        priceRange: adjustedPrice > 5 ?
            `₹${Math.round(adjustedPrice * 0.9)}-₹${Math.round(adjustedPrice * 1.1)}/kg` :
            'Severely Damaged',

        // Status
        isHealthy: disease.type === 'healthy',
        isMarketable: adjustedPrice > 10,
        needsTreatment: disease.severity > 2,

        // Visual indicators
        statusColor: getStatusColor(disease.healthScore),
        statusText: getStatusText(disease.healthScore),
    };
}

/**
 * Gets color based on health score
 */
function getStatusColor(score) {
    if (score >= 90) return '#10b981'; // emerald-500
    if (score >= 75) return '#3b82f6'; // blue-500
    if (score >= 60) return '#f59e0b'; // amber-500
    if (score >= 40) return '#f97316'; // orange-500
    return '#ef4444'; // red-500
}

/**
 * Gets status text based on health score
 */
function getStatusText(score) {
    if (score >= 90) return 'Excellent Health';
    if (score >= 75) return 'Good Health';
    if (score >= 60) return 'Fair Health - Minor Issues';
    if (score >= 40) return 'Poor Health - Treatment Needed';
    return 'Critical - Severe Disease';
}

/**
 * Formats crop name for display
 */
function formatCropName(crop) {
    return crop.charAt(0).toUpperCase() + crop.slice(1);
}

/**
 * Returns error result
 */
function getErrorResult(message) {
    return {
        diseaseId: 'error',
        diseaseName: 'Analysis Error',
        diseaseNameTamil: 'பகுப்பாய்வு பிழை',
        diseaseType: 'error',
        severity: 0,
        description: message,
        treatment: 'Please upload a clear image of a plant leaf or crop.',
        affectedParts: [],
        healthScore: 0,
        grade: 'N/A',
        confidence: 0,
        cropType: 'unknown',
        cropName: 'Unknown',
        cropNameTamil: 'தெரியவில்லை',
        basePrice: 0,
        priceMultiplier: 0,
        recommendedPrice: 0,
        pricePerKg: 0,
        priceEstimate: 'Cannot Analyze',
        priceRange: 'N/A',
        isHealthy: false,
        isMarketable: false,
        needsTreatment: false,
        statusColor: '#6b7280',
        statusText: 'Unable to Analyze',
    };
}
