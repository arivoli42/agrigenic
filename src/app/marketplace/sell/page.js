import Navbar from '@/components/Navbar';
import SellerForm from '@/components/SellerForm';

export default function SellPage() {
    return (
        <main className="min-h-screen bg-[#022c22] relative overflow-hidden">
            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[100px]" />
            </div>

            <Navbar />

            <div className="container relative py-32">
                <SellerForm />
            </div>
        </main>
    );
}
