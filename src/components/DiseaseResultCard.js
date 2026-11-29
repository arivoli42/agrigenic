'use client';
import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, XCircle, Info, Leaf, DollarSign, Activity, AlertCircle } from 'lucide-react';
import { useState } from 'react';

export default function DiseaseResultCard({ result, onScanAnother }) {
    const [showTreatment, setShowTreatment] = useState(false);

    if (!result) return null;

    // Icon based on health
    const HealthIcon = result.healthScore >= 80 ? CheckCircle :
        result.healthScore >= 50 ? AlertTriangle : XCircle;

    // Type badge colors
    const typeBadgeColors = {
        'healthy': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
        'fungal': 'bg-orange-500/20 text-orange-300 border-orange-500/30',
        'bacterial': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
        'viral': 'bg-red-500/20 text-red-300 border-red-500/30',
        'pest': 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
        'error': 'bg-slate-500/20 text-slate-300 border-slate-500/30',
    };

    const badgeClass = typeBadgeColors[result.diseaseType] || typeBadgeColors.error;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-3xl mx-auto"
        >
            {/* Header with status */}
            <div
                className="p-6 flex items-center gap-4 border-b"
                style={{
                    backgroundColor: `${result.statusColor}15`,
                    borderColor: `${result.statusColor}30`
                }}
            >
                <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${result.statusColor}20` }}
                >
                    <HealthIcon size={32} style={{ color: result.statusColor }} />
                </div>
                <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-1">{result.diseaseName}</h3>
                    <p className="text-slate-300 text-sm">{result.diseaseNameTamil}</p>
                    <div className="flex items-center gap-2 mt-2">
                        <span className={`text-xs px-3 py-1 rounded-full border font-semibold ${badgeClass}`}>
                            {result.diseaseType.toUpperCase()}
                        </span>
                        <span className="text-xs text-slate-400">
                            Confidence: {result.confidence}%
                        </span>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="p-6 bg-slate-800/50 backdrop-blur">
                {/* Health Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    {/* Health Score */}
                    <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
                        <div className="flex items-center gap-2 mb-2">
                            <Activity size={16} className="text-emerald-400" />
                            <span className="text-xs text-slate-400 uppercase tracking-wide">Health Score</span>
                        </div>
                        <div className="text-2xl font-bold" style={{ color: result.statusColor }}>
                            {result.healthScore}/100
                        </div>
                        <div className="text-xs text-slate-500 mt-1">Grade: {result.grade}</div>
                    </div>

                    {/* Agri Product Type */}
                    <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
                        <div className="flex items-center gap-2 mb-2">
                            <Leaf size={16} className="text-green-400" />
                            <span className="text-xs text-slate-400 uppercase tracking-wide">Agri Product</span>
                        </div>
                        <div className="text-lg font-bold text-white">{result.cropName}</div>
                        <div className="text-xs text-slate-500 mt-1">{result.cropNameTamil}</div>
                    </div>

                    {/* Base Price */}
                    <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
                        <div className="flex items-center gap-2 mb-2">
                            <DollarSign size={16} className="text-blue-400" />
                            <span className="text-xs text-slate-400 uppercase tracking-wide">Base Price</span>
                        </div>
                        <div className="text-lg font-bold text-white">₹{result.basePrice}/kg</div>
                        <div className="text-xs text-slate-500 mt-1">Market Rate</div>
                    </div>

                    {/* Recommended Price */}
                    <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
                        <div className="flex items-center gap-2 mb-2">
                            <DollarSign size={16} className="text-emerald-400" />
                            <span className="text-xs text-slate-400 uppercase tracking-wide">Your Price</span>
                        </div>
                        <div className="text-lg font-bold text-emerald-400">{result.priceEstimate}</div>
                        <div className="text-xs text-slate-500 mt-1">
                            {result.priceMultiplier < 1 ?
                                `${Math.round((1 - result.priceMultiplier) * 100)}% reduction` :
                                'Full price'}
                        </div>
                    </div>
                </div>

                {/* Status Banner */}
                <div className={`p-4 rounded-lg mb-6 border flex items-start gap-3 ${result.isHealthy ? 'bg-emerald-500/10 border-emerald-500/30' :
                        result.needsTreatment ? 'bg-red-500/10 border-red-500/30' :
                            'bg-yellow-500/10 border-yellow-500/30'
                    }`}>
                    <Info size={20} className={
                        result.isHealthy ? 'text-emerald-400' :
                            result.needsTreatment ? 'text-red-400' :
                                'text-yellow-400'
                    } />
                    <div className="flex-1">
                        <h4 className="font-semibold text-white mb-1">{result.statusText}</h4>
                        <p className="text-sm text-slate-300">{result.description}</p>
                        {result.affectedParts && result.affectedParts.length > 0 && (
                            <p className="text-xs text-slate-400 mt-2">
                                Affected parts: <span className="font-semibold">{result.affectedParts.join(', ')}</span>
                            </p>
                        )}
                    </div>
                </div>

                {/* Price Range Info */}
                {result.isMarketable && (
                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-6">
                        <h4 className="text-sm font-semibold text-blue-300 mb-2 flex items-center gap-2">
                            <DollarSign size={16} />
                            Recommended Price Range
                        </h4>
                        <p className="text-2xl font-bold text-blue-400 mb-1">{result.priceRange}</p>
                        <p className="text-xs text-slate-400">
                            Based on health score of {result.healthScore}/100 and current market conditions
                        </p>
                    </div>
                )}

                {/* Treatment Section */}
                {result.needsTreatment && result.treatment && (
                    <div className="mb-6">
                        <button
                            onClick={() => setShowTreatment(!showTreatment)}
                            className="w-full bg-orange-500/20 hover:bg-orange-500/30 border border-orange-500/30 rounded-lg p-4 text-left transition-colors flex items-center justify-between"
                        >
                            <div className="flex items-center gap-3">
                                <AlertCircle size={20} className="text-orange-400" />
                                <span className="font-semibold text-white">Treatment Recommendations</span>
                            </div>
                            <span className="text-orange-400 text-sm">
                                {showTreatment ? '▼' : '▶'}
                            </span>
                        </button>

                        {showTreatment && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="bg-slate-900/50 border-x border-b border-orange-500/30 rounded-b-lg p-4 mt-0"
                            >
                                <p className="text-slate-300 leading-relaxed">{result.treatment}</p>
                                {result.diseaseType === 'viral' && (
                                    <div className="mt-3 p-3 bg-red-500/10 border border-red-500/30 rounded">
                                        <p className="text-xs text-red-300">
                                            <strong>⚠️ Note:</strong> Viral diseases cannot be cured. Prevention and removal are key.
                                        </p>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4 border-t border-slate-700/50">
                    <button
                        onClick={onScanAnother}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                    >
                        Scan Another Agri Product
                    </button>
                    {result.isMarketable && (
                        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                            List on Marketplace
                        </button>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
