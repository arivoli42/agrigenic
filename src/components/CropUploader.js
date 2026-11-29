'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Loader2, Leaf } from 'lucide-react';
import { analyzePlantHealth } from '@/utils/disease-analyzer';
import DiseaseResultCard from './DiseaseResultCard';

const CROP_OPTIONS = [
    { value: 'tomato', label: 'Tomato (தக்காளி)', emoji: '🍅' },
    { value: 'potato', label: 'Potato (உருளைக்கிழங்கு)', emoji: '🥔' },
    { value: 'pepper', label: 'Pepper/Chilli (மிளகாய்)', emoji: '🌶️' },
    { value: 'eggplant', label: 'Eggplant (கத்தரிக்காய்)', emoji: '🍆' },
    { value: 'corn', label: 'Corn (சோளம்)', emoji: '🌽' },
    { value: 'apple', label: 'Apple (ஆப்பிள்)', emoji: '🍎' },
    { value: 'grape', label: 'Grape (திராட்சை)', emoji: '🍇' },
    { value: 'mango', label: 'Mango (மாம்பழம்)', emoji: '🥭' },
    { value: 'banana', label: 'Banana (வாழைப்பழம்)', emoji: '🍌' },
    { value: 'lemon', label: 'Lemon (எலுமிச்சை)', emoji: '🍋' },
    { value: 'orange', label: 'Orange (ஆரஞ்சு)', emoji: '🍊' },
    { value: 'cucumber', label: 'Cucumber (வெள்ளரி)', emoji: '🥒' },
    { value: 'cauliflower', label: 'Cauliflower (காலிஃப்ளவர்)', emoji: '🥦' },
    { value: 'spinach', label: 'Spinach (கீரை)', emoji: '🥬' },
    { value: 'pumpkin', label: 'Pumpkin (பூசணி)', emoji: '🎃' },
    { value: 'cashew', label: 'Cashew (முந்திரி)', emoji: '🥜' },
    { value: 'coconut', label: 'Coconut (தேங்காய்)', emoji: '🥥' },
    { value: 'groundnut', label: 'Groundnut (நிலக்கடலை)', emoji: '🥜' },
    { value: 'tapioca', label: 'Tapioca (மரவள்ளி)', emoji: '🍠' },
    { value: 'sugarcane', label: 'Sugarcane (கரும்பு)', emoji: '🎋' },
    { value: 'turmeric', label: 'Turmeric (மஞ்சள்)', emoji: '🌿' },
    { value: 'rice', label: 'Rice (அரிசி)', emoji: '🌾' },
];

export default function CropUploader() {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [selectedCrop, setSelectedCrop] = useState('tomato');
    const [status, setStatus] = useState('idle'); // idle, analyzing, success
    const [result, setResult] = useState(null);
    const [model, setModel] = useState(null);
    const [modelLoading, setModelLoading] = useState(true);

    // Load MobileNet model on mount
    useEffect(() => {
        const loadModel = async () => {
            // Only run on client side
            if (typeof window === 'undefined') {
                console.log("⏭️ Skipping model load on server");
                return;
            }

            try {
                console.log("🤖 Loading TensorFlow MobileNet AI model...");
                setModelLoading(true);

                // Dynamically import TensorFlow with backend specified
                const tf = await import('@tensorflow/tfjs');

                // Set backend explicitly to avoid issues
                await tf.ready();
                console.log("✅ TensorFlow.js backend:", tf.getBackend());

                const mobilenet = await import('@tensorflow-models/mobilenet');

                console.log("📦 TensorFlow library loaded, initializing model...");

                // Load with explicit parameters and fromTFHub option disabled
                const loadedModel = await mobilenet.load({
                    version: 2,
                    alpha: 1.0,
                    modelUrl: undefined // Use default CDN
                });

                setModel(loadedModel);
                setModelLoading(false);
                console.log("✅ AI model loaded successfully!");
            } catch (err) {
                console.error("❌ Failed to load model:", err);
                console.error("❌ Error details:", {
                    name: err.name,
                    message: err.message,
                    stack: err.stack
                });
                setModelLoading(false);
            }
        };
        loadModel();
    }, []);

    const handleFileChange = async (e) => {
        const selected = e.target.files[0];
        if (!selected) return;

        setFile(selected);
        setStatus('analyzing');

        const previewUrl = URL.createObjectURL(selected);
        setPreview(previewUrl);

        const imgElement = document.createElement('img');
        imgElement.src = previewUrl;

        imgElement.onload = async () => {
            if (model) {
                try {
                    console.log("🔍 Analyzing crop image...");
                    console.log("🌾 User selected crop:", selectedCrop);

                    const predictions = await model.classify(imgElement);
                    console.log("📊 AI Predictions:", predictions);

                    // Pass the user-selected crop to analyzer
                    const diseaseResult = analyzePlantHealth(predictions, imgElement, selectedCrop);
                    console.log("🌿 Disease Analysis Result:", diseaseResult);

                    setResult(diseaseResult);
                    setStatus('success');
                } catch (error) {
                    console.error("❌ Prediction error:", error);
                    setResult({
                        diseaseId: 'error',
                        diseaseName: 'Analysis Failed',
                        diseaseNameTamil: 'பகுப்பாய்வு தோல்வி',
                        diseaseType: 'error',
                        description: 'The AI model encountered an error. Please try again.',
                        treatment: 'Upload a clear, well-lit image.',
                        healthScore: 0,
                        grade: 'Error',
                        confidence: 0,
                        cropName: 'Unknown',
                        priceEstimate: 'N/A',
                        isHealthy: false,
                        isMarketable: false,
                        needsTreatment: false,
                        statusColor: '#6b7280',
                        statusText: 'Analysis Error',
                    });
                    setStatus('success');
                }
            } else {
                console.warn("⏳ Model not loaded yet, waiting...");
                setTimeout(() => {
                    setStatus('idle');
                }, 3000);
            }
        };
    };

    const handleScanAnother = () => {
        setStatus('idle');
        setFile(null);
        setPreview(null);
        setResult(null);
    };

    return (
        <div className="w-full max-w-3xl mx-auto">
            {/* AI Model Loading Indicator */}
            {modelLoading && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 bg-blue-900/30 border border-blue-500/30 rounded-lg p-4 flex items-center gap-3"
                >
                    <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                    <div>
                        <p className="text-blue-200 font-semibold text-sm">🤖 AI Model Initializing...</p>
                        <p className="text-blue-300/70 text-xs">Downloading TensorFlow (first time only, ~5MB)</p>
                    </div>
                </motion.div>
            )}

            {/* Crop Selector */}
            {status === 'idle' && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 bg-emerald-900/30 border border-emerald-500/30 rounded-lg p-6"
                >
                    <div className="flex items-center gap-2 mb-4">
                        <Leaf className="text-emerald-400" size={20} />
                        <label className="text-emerald-200 font-semibold text-lg">
                            Step 1: Select Your Agri Product Type
                        </label>
                    </div>
                    <select
                        value={selectedCrop}
                        onChange={(e) => setSelectedCrop(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white text-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all"
                        disabled={modelLoading}
                    >
                        {CROP_OPTIONS.map(crop => (
                            <option key={crop.value} value={crop.value}>
                                {crop.emoji} {crop.label}
                            </option>
                        ))}
                    </select>
                    <p className="text-slate-400 text-sm mt-3">
                        💡 Select the agri product you're analyzing, then upload its image below
                    </p>
                </motion.div>
            )}

            <AnimatePresence mode="wait">
                {status === 'idle' && (
                    <motion.div
                        key="upload"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-slate-800/50 backdrop-blur border-2 border-dashed border-emerald-500/30 hover:border-emerald-500/50 rounded-2xl p-12 text-center transition-all cursor-pointer"
                    >
                        <input
                            type="file"
                            id="file-upload"
                            className="hidden"
                            accept="image/*"
                            onChange={handleFileChange}
                            disabled={modelLoading}
                        />
                        <label
                            htmlFor="file-upload"
                            className={`cursor-pointer flex flex-col items-center gap-6 ${modelLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 border-2 border-emerald-500/30">
                                <Upload size={48} />
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold mb-3 text-white">
                                    Step 2: Upload {CROP_OPTIONS.find(c => c.value === selectedCrop)?.emoji} Image
                                </h3>
                                <p className="text-slate-400 text-lg max-w-md mx-auto">
                                    {modelLoading ?
                                        '⏳ Please wait for AI to load...' :
                                        `📸 Upload a photo of your ${CROP_OPTIONS.find(c => c.value === selectedCrop)?.label.split('(')[0].trim()}`
                                    }
                                </p>
                                <p className="text-emerald-400 text-sm mt-4 font-semibold">
                                    ✓ Disease Detection • ✓ Health Grading • ✓ Price Prediction
                                </p>
                            </div>
                        </label>
                    </motion.div>
                )}

                {status === 'analyzing' && (
                    <motion.div
                        key="analyzing"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-2xl p-10 text-center"
                    >
                        {preview && (
                            <div className="mb-6">
                                <img
                                    src={preview}
                                    alt="Agri Product preview"
                                    className="max-w-xs mx-auto rounded-lg border border-slate-600/50"
                                />
                            </div>
                        )}

                        <div className="relative w-24 h-24 mx-auto mb-6">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                className="w-full h-full border-4 border-emerald-500/30 border-t-emerald-500 rounded-full"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Loader2 className="text-emerald-400 animate-pulse" size={40} />
                            </div>
                        </div>

                        <h3 className="text-2xl font-bold mb-3 text-white">
                            🔬 Analyzing {CROP_OPTIONS.find(c => c.value === selectedCrop)?.emoji} {CROP_OPTIONS.find(c => c.value === selectedCrop)?.label.split('(')[0].trim()} Health...
                        </h3>
                        <p className="text-slate-400">Detecting diseases • Calculating health score • Estimating price</p>

                        <div className="mt-6 flex justify-center gap-2">
                            <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                            <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                            <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                        </div>
                    </motion.div>
                )}

                {status === 'success' && result && (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        {preview && (
                            <div className="mb-6">
                                <img
                                    src={preview}
                                    alt="Analyzed agri product"
                                    className="max-w-sm mx-auto rounded-lg border-2 border-slate-600/50 shadow-lg"
                                />
                            </div>
                        )}

                        <DiseaseResultCard
                            result={result}
                            onScanAnother={handleScanAnother}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
