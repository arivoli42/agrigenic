'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, DollarSign, Package, CheckCircle, ArrowLeft, Sparkles, Camera } from 'lucide-react';
import Link from 'next/link';
import { analyzePlantHealth } from '@/utils/disease-analyzer';

const CROP_OPTIONS = [
    { value: 'tomato', label: 'Tomato (தக்காளி)', basePrice: 35 },
    { value: 'potato', label: 'Potato (உருளைக்கிழங்கு)', basePrice: 25 },
    { value: 'pepper', label: 'Pepper/Chilli (மிளகாய்)', basePrice: 50 },
    { value: 'eggplant', label: 'Eggplant (கத்தரிக்காய்)', basePrice: 30 },
    { value: 'corn', label: 'Corn (சோளம்)', basePrice: 28 },
    { value: 'apple', label: 'Apple (ஆப்பிள்)', basePrice: 80 },
    { value: 'grape', label: 'Grape (திராட்சை)', basePrice: 70 },
    { value: 'mango', label: 'Mango (மாம்பழம்)', basePrice: 60 },
    { value: 'banana', label: 'Banana (வாழைப்பழம்)', basePrice: 35 },
    { value: 'lemon', label: 'Lemon (எலுமிச்சை)', basePrice: 60 },
    { value: 'orange', label: 'Orange (ஆரஞ்சு)', basePrice: 55 },
    { value: 'cucumber', label: 'Cucumber (வெள்ளரி)', basePrice: 40 },
    { value: 'cauliflower', label: 'Cauliflower (காலிஃப்ளவர்)', basePrice: 40 },
    { value: 'spinach', label: 'Spinach (கீரை)', basePrice: 45 },
    { value: 'pumpkin', label: 'Pumpkin (பூசணி)', basePrice: 35 },
    { value: 'cashew', label: 'Cashew (முந்திரி)', basePrice: 900 },
    { value: 'coconut', label: 'Coconut (தேங்காய்)', basePrice: 35 },
    { value: 'groundnut', label: 'Groundnut (நிலக்கடலை)', basePrice: 80 },
    { value: 'tapioca', label: 'Tapioca (மரவள்ளி)', basePrice: 20 },
    { value: 'sugarcane', label: 'Sugarcane (கரும்பு)', basePrice: 3 },
    { value: 'turmeric', label: 'Turmeric (மஞ்சள்)', basePrice: 120 },
    { value: 'rice', label: 'Rice (அரிசி)', basePrice: 40 },
];

export default function SellerForm() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        // Seller Information
        farmerName: '',
        phoneNumber: '',
        location: '',
        contactMethod: 'phone',
        // Crop Information
        cropType: 'tomato',
        variety: '',
        quantity: '',
        price: '',
        description: '',
        image: null,
        healthAnalysis: null,
        rejected: false
    });
    const [model, setModel] = useState(null);
    const [modelLoading, setModelLoading] = useState(true);
    const [analyzing, setAnalyzing] = useState(false);
    const [imagePreview, setImagePreview] = useState(null);

    // Load MobileNet model
    useEffect(() => {
        const loadModel = async () => {
            try {
                console.log("🤖 Loading AI model for health analysis...");
                setModelLoading(true);

                await import('@tensorflow/tfjs');
                const mobilenet = await import('@tensorflow-models/mobilenet');
                const loadedModel = await mobilenet.load({ version: 2, alpha: 1.0 });

                setModel(loadedModel);
                setModelLoading(false);
                console.log("✅ AI model ready!");
            } catch (err) {
                console.error("❌ Failed to load model:", err);
                setModelLoading(false);
            }
        };
        loadModel();
    }, []);

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setAnalyzing(true);
        const previewUrl = URL.createObjectURL(file);
        setImagePreview(previewUrl);

        const imgElement = document.createElement('img');
        imgElement.src = previewUrl;

        imgElement.onload = async () => {
            if (model) {
                try {
                    console.log("🔍 Analyzing crop health...");
                    const predictions = await model.classify(imgElement);
                    const healthResult = analyzePlantHealth(predictions, imgElement, formData.cropType);

                    console.log("✅ Health analysis:", healthResult);

                    // Validate crop quality - only accept Grade C or better (health score >= 60)
                    const isValidForMarketplace = healthResult.healthScore >= 60 && healthResult.isMarketable;

                    if (!isValidForMarketplace) {
                        // Crop doesn't meet minimum standards
                        setFormData({
                            ...formData,
                            image: file,
                            healthAnalysis: healthResult,
                            price: '',
                            rejected: true
                        });
                        setAnalyzing(false);
                        return;
                    }

                    // Auto-fill suggested price for valid crops
                    const suggestedPrice = healthResult.priceEstimate?.split('-')[0]?.replace(/[^0-9]/g, '') || '';

                    setFormData({
                        ...formData,
                        image: file,
                        healthAnalysis: healthResult,
                        price: suggestedPrice,
                        rejected: false
                    });

                    setAnalyzing(false);
                } catch (error) {
                    console.error("❌ Analysis error:", error);
                    setAnalyzing(false);
                }
            }
        };
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStep(2);
        setTimeout(() => {
            setStep(3);
        }, 1500);
    };

    const selectedCropData = CROP_OPTIONS.find(c => c.value === formData.cropType);

    return (
        <div className="max-w-3xl mx-auto w-full">
            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="professional-card p-8"
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <Link href="/marketplace">
                                <button className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500">
                                    <ArrowLeft size={20} />
                                </button>
                            </Link>
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900">List Your Agri Product</h2>
                                <p className="text-slate-600 text-sm mt-1">
                                    🌾 Direct Farmer-to-Buyer Marketplace • No Middlemen • Fair Prices
                                </p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Seller Contact Information */}
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
                                <h3 className="font-bold text-blue-900 mb-3 text-sm">📞 Your Contact Information</h3>
                                <p className="text-xs text-blue-700 mb-4">
                                    🎯 Direct farmer-to-buyer contact - No middlemen! Buyers will contact you directly.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700">Your Name *</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="e.g. Anantha Gokul Arivoli Krishnan"
                                            className="w-full bg-white border border-blue-300 rounded-lg px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all"
                                            value={formData.farmerName}
                                            onChange={(e) => setFormData({ ...formData, farmerName: e.target.value })}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700">Phone Number *</label>
                                        <input
                                            required
                                            type="tel"
                                            placeholder="e.g. 75300 54044"
                                            className="w-full bg-white border border-blue-300 rounded-lg px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all"
                                            value={formData.phoneNumber}
                                            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700">Location (Village/District) *</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="e.g. Erode, Tamil Nadu"
                                            className="w-full bg-white border border-blue-300 rounded-lg px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all"
                                            value={formData.location}
                                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700">Preferred Contact</label>
                                        <select
                                            className="w-full bg-white border border-blue-300 rounded-lg px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all"
                                            value={formData.contactMethod}
                                            onChange={(e) => setFormData({ ...formData, contactMethod: e.target.value })}
                                        >
                                            <option value="phone">Phone Call</option>
                                            <option value="whatsapp">WhatsApp</option>
                                            <option value="both">Both</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Crop Selection */}
                            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                                <label className="text-sm font-semibold text-emerald-900 mb-2 block">
                                    Step 1: Select Your Agri Product Type
                                </label>
                                <select
                                    value={formData.cropType}
                                    onChange={(e) => setFormData({ ...formData, cropType: e.target.value, healthAnalysis: null, price: '' })}
                                    className="w-full bg-white border border-emerald-300 rounded-lg px-4 py-3 text-slate-900 font-medium focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all"
                                >
                                    {CROP_OPTIONS.map(crop => (
                                        <option key={crop.value} value={crop.value}>
                                            {crop.label} - Base: ₹{crop.basePrice}/kg
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Image Upload with Health Analysis */}
                            <div className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-dashed border-blue-300 rounded-xl p-6">
                                <label className="text-sm font-semibold text-blue-900 mb-3 flex items-center gap-2">
                                    <Camera size={18} />
                                    Step 2: Upload Agri Product Photo for Health Analysis
                                </label>

                                <input
                                    type="file"
                                    id="crop-image"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    disabled={modelLoading}
                                />

                                {!imagePreview ? (
                                    <label
                                        htmlFor="crop-image"
                                        className="block cursor-pointer text-center py-8 hover:bg-white/50 rounded-lg transition-all"
                                    >
                                        <Upload className="mx-auto text-blue-500 mb-3" size={40} />
                                        <p className="text-slate-700 font-medium">Click to Upload Image</p>
                                        <p className="text-sm text-slate-500 mt-1">
                                            {modelLoading ? '⏳ AI loading...' : '📸 AI will analyze health & suggest price'}
                                        </p>
                                    </label>
                                ) : (
                                    <div className="space-y-4">
                                        <img
                                            src={imagePreview}
                                            alt="Crop preview"
                                            className="w-full max-h-64 object-contain rounded-lg border-2 border-blue-200"
                                        />

                                        {analyzing && (
                                            <div className="text-center py-4">
                                                <div className="w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                                                <p className="text-blue-700 font-medium">🔬 Analyzing crop health...</p>
                                            </div>
                                        )}

                                        {formData.healthAnalysis && !formData.rejected && (
                                            <div className="bg-white rounded-lg p-4 border-2 border-green-200">
                                                <div className="flex items-center justify-between mb-3">
                                                    <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                                        <Sparkles className="text-yellow-500" size={18} />
                                                        AI Health Analysis
                                                    </h4>
                                                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${formData.healthAnalysis.grade === 'A+' ? 'bg-green-100 text-green-700' :
                                                        formData.healthAnalysis.grade.includes('A') || formData.healthAnalysis.grade.includes('B') ? 'bg-blue-100 text-blue-700' :
                                                            'bg-orange-100 text-orange-700'
                                                        }`}>
                                                        Grade: {formData.healthAnalysis.grade}
                                                    </span>
                                                </div>
                                                <div className="grid grid-cols-2 gap-3 text-sm">
                                                    <div>
                                                        <p className="text-slate-500">Health Score</p>
                                                        <p className="font-bold text-lg">{formData.healthAnalysis.healthScore}/100</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-slate-500">Condition</p>
                                                        <p className="font-bold">{formData.healthAnalysis.diseaseName}</p>
                                                    </div>
                                                    <div className="col-span-2">
                                                        <p className="text-slate-500">Recommended Price</p>
                                                        <p className="font-bold text-xl text-emerald-600">
                                                            {formData.healthAnalysis.priceEstimate}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="mt-3 bg-green-50 rounded-lg p-3 border border-green-200">
                                                    <p className="text-sm font-semibold text-green-800">
                                                        ✅ Agri Product Accepted - Meets marketplace quality standards
                                                    </p>
                                                </div>
                                            </div>
                                        )}

                                        {formData.healthAnalysis && formData.rejected && (
                                            <div className="bg-white rounded-lg p-5 border-2 border-red-300">
                                                <div className="flex items-center gap-2 mb-4">
                                                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                                                        <span className="text-2xl">❌</span>
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-red-900">Quality Standards Not Met</h4>
                                                        <p className="text-sm text-red-700">Grade: {formData.healthAnalysis.grade} • Score: {formData.healthAnalysis.healthScore}/100</p>
                                                    </div>
                                                </div>

                                                <div className="bg-red-50 rounded-lg p-4 mb-4 border border-red-200">
                                                    <p className="text-sm font-semibold text-red-900 mb-2">🚫 Why was this rejected?</p>
                                                    <ul className="text-sm text-red-800 space-y-1 list-disc list-inside">
                                                        <li>Health score below minimum (requires ≥60)</li>
                                                        <li>Disease detected: <strong>{formData.healthAnalysis.diseaseName}</strong></li>
                                                        <li>Not marketable in current condition</li>
                                                    </ul>
                                                </div>

                                                {formData.healthAnalysis.treatment && (
                                                    <div className="bg-blue-50 rounded-lg p-4 mb-4 border border-blue-200">
                                                        <p className="text-sm font-semibold text-blue-900 mb-2">💊 Recommended Treatment:</p>
                                                        <p className="text-sm text-blue-800">{formData.healthAnalysis.treatment}</p>
                                                    </div>
                                                )}

                                                <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                                                    <p className="text-sm font-semibold text-amber-900 mb-2">✨ What to do:</p>
                                                    <ol className="text-sm text-amber-800 space-y-1 list-decimal list-inside">
                                                        <li>Apply recommended treatment to your agri products</li>
                                                        <li>Wait for recovery (usually 1-2 weeks)</li>
                                                        <li>Re-analyze after treatment</li>
                                                        <li>List when health grade reaches C or better</li>
                                                    </ol>
                                                </div>

                                                <label
                                                    htmlFor="crop-image"
                                                    className="block mt-4 text-center py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg cursor-pointer transition-colors"
                                                >
                                                    📷 Upload Different/Treated Agri Product
                                                </label>
                                            </div>
                                        )}

                                        <label htmlFor="crop-image" className="block text-center text-sm text-blue-600 hover:text-blue-700 cursor-pointer font-medium">
                                            📷 Upload Different Image
                                        </label>
                                    </div>
                                )}
                            </div>

                            {/* Form Fields */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Variety / Grade</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Erode Special"
                                        className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                                        value={formData.variety}
                                        onChange={(e) => setFormData({ ...formData, variety: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Quantity (Kg)</label>
                                    <div className="relative">
                                        <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                        <input
                                            required
                                            type="text"
                                            placeholder="e.g. 500"
                                            className="w-full bg-white border border-slate-300 rounded-lg pl-10 pr-4 py-3 text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                                            value={formData.quantity}
                                            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 flex items-center justify-between">
                                    <span>Your Price (₹/kg)</span>
                                    {formData.healthAnalysis && (
                                        <span className="text-xs text-emerald-600">✨ AI Suggested</span>
                                    )}
                                </label>
                                <div className="relative">
                                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        required
                                        type="text"
                                        placeholder="e.g. 35"
                                        className={`w-full border rounded-lg pl-10 pr-4 py-3 text-slate-900 outline-none transition-all ${formData.healthAnalysis
                                            ? 'bg-emerald-50 border-emerald-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/50'
                                            : 'bg-white border-slate-300 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500'
                                            }`}
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    />
                                </div>
                                {selectedCropData && (
                                    <p className="text-xs text-slate-500">
                                        Market base: ₹{selectedCropData.basePrice}/kg
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Description (Optional)</label>
                                <textarea
                                    rows={3}
                                    placeholder="Describe your agri product quality, harvest date, organic certification, etc."
                                    className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>

                            <button
                                type="submit"
                                className="primary-btn w-full py-4 text-lg font-bold shadow-lg shadow-emerald-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={!formData.image || formData.rejected || !formData.healthAnalysis}
                            >
                                {!formData.image ? '📸 Upload Image to Continue' :
                                    formData.rejected ? '❌ Agri Product Rejected - Upload Better Quality' :
                                        !formData.healthAnalysis ? '⏳ Analyzing...' :
                                            '✅ List Verified Agri Product'}
                            </button>
                        </form>
                    </motion.div>
                )}

                {step === 2 && (
                    <div className="professional-card p-20 text-center flex flex-col items-center justify-center min-h-[400px]">
                        <div className="w-16 h-16 border-4 border-emerald-500/30 border-t-emerald-600 rounded-full animate-spin mb-6" />
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Verifying Listing...</h3>
                        <p className="text-slate-500">Publishing your {selectedCropData?.label.split('(')[0].trim()} to marketplace</p>
                    </div>
                )}

                {step === 3 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="professional-card p-12 text-center flex flex-col items-center justify-center min-h-[400px]"
                    >
                        <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                            <CheckCircle className="text-emerald-600" size={48} />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Listing Live!</h2>
                        <p className="text-slate-600 mb-2 max-w-sm mx-auto">
                            Your <strong>{selectedCropData?.label.split('(')[0].trim()}</strong> is now listed at <strong>₹{formData.price}/kg</strong>
                        </p>
                        <p className="text-sm text-slate-500 mb-4">
                            📞 Buyers will contact: <strong>{formData.farmerName}</strong> at {formData.phoneNumber}
                        </p>
                        {formData.healthAnalysis && (
                            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-6 max-w-md">
                                <p className="text-sm text-emerald-800">
                                    🏆 <strong>Grade {formData.healthAnalysis.grade}</strong> · Health Score: {formData.healthAnalysis.healthScore}/100
                                </p>
                                <p className="text-xs text-emerald-700 mt-1">
                                    {formData.healthAnalysis.statusText}
                                </p>
                            </div>
                        )}
                        <div className="flex gap-4 justify-center">
                            <Link href="/marketplace" className="primary-btn px-8">
                                View Marketplace
                            </Link>
                            <button onClick={() => {
                                setStep(1);
                                setFormData({
                                    farmerName: '',
                                    phoneNumber: '',
                                    location: '',
                                    contactMethod: 'phone',
                                    cropType: 'tomato',
                                    variety: '',
                                    quantity: '',
                                    price: '',
                                    description: '',
                                    image: null,
                                    healthAnalysis: null
                                });
                                setImagePreview(null);
                            }} className="outline-btn">
                                List Another
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
