import Navbar from '@/components/Navbar';
import CropUploader from '@/components/CropUploader';

export default function ValidatePage() {
    return (
        <main className="min-h-screen bg-slate-900">
            <Navbar />
            <div className="container pt-32 pb-20">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-emerald-500/30">
                        🤖 AI-Powered Analysis
                    </div>
                    <h1 className="text-5xl font-bold mb-4 text-white">Plant Disease Detection</h1>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-6">
                        Upload a photo of your agri product to receive instant disease detection, health grading, and price recommendations powered by advanced AI.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500">
                        <span className="flex items-center gap-2">
                            ✓ 20+ Disease Detection
                        </span>
                        <span className="flex items-center gap-2">
                            ✓ Health Score Analysis
                        </span>
                        <span className="flex items-center gap-2">
                            ✓ Treatment Recommendations
                        </span>
                        <span className="flex items-center gap-2">
                            ✓ Dynamic Price Calculation
                        </span>
                    </div>
                </div>
                <CropUploader />
            </div>
        </main>
    );
}
