'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Phone, MessageCircle, MapPin, Star, Award, TrendingUp, Leaf } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/utils/translations';

// Sample listings - In production, this would come from a database
const SAMPLE_LISTINGS = [
    {
        id: 1,
        farmerName: 'Anantha Gokul Arivoli Krishnan',
        phone: '75300 54044',
        location: 'Erode, Tamil Nadu',
        contactMethod: 'both',
        cropType: 'tomato',
        cropName: 'Tomato (தக்காளி)',
        variety: 'Hybrid Special',
        quantity: '500',
        price: '35',
        healthGrade: 'A+',
        healthScore: 95,
        condition: 'Healthy Plant',
        image: '/api/placeholder/300/300',
        listedDate: '2 hours ago',
        certified: true
    },
    {
        id: 2,
        farmerName: 'Kumar Selvam',
        phone: '98765 43210',
        location: 'Coimbatore, Tamil Nadu',
        contactMethod: 'phone',
        cropType: 'turmeric',
        cropName: 'Turmeric (மஞ்சள்)',
        variety: 'Salem Quality',
        quantity: '200',
        price: '120',
        healthGrade: 'A',
        healthScore: 88,
        condition: 'Healthy Plant',
        image: '/api/placeholder/300/300',
        listedDate: '5 hours ago',
        certified: true
    },
    {
        id: 3,
        farmerName: 'Rajesh Murugan',
        phone: '94456 78901',
        location: 'Madurai, Tamil Nadu',
        contactMethod: 'whatsapp',
        cropType: 'mango',
        cropName: 'Mango (மாம்பழம்)',
        variety: 'Alphonso',
        quantity: '1000',
        price: '60',
        healthGrade: 'B+',
        healthScore: 82,
        condition: 'Healthy Plant',
        image: '/api/placeholder/300/300',
        listedDate: '1 day ago',
        certified: false
    },
    {
        id: 4,
        farmerName: 'Lakshmi Devi',
        phone: '91234 56789',
        location: 'Thanjavur, Tamil Nadu',
        contactMethod: 'both',
        cropType: 'rice',
        cropName: 'Rice (அரிசி)',
        variety: 'Ponni Variety',
        quantity: '2000',
        price: '40',
        healthGrade: 'A+',
        healthScore: 96,
        condition: 'Healthy Plant',
        image: '/api/placeholder/300/300',
        listedDate: '3 hours ago',
        certified: true
    },
    {
        id: 5,
        farmerName: 'Senthil Kumar',
        phone: '98888 77777',
        location: 'Erode, Tamil Nadu',
        contactMethod: 'whatsapp',
        cropType: 'banana',
        cropName: 'Banana (வாழைப்பழம்)',
        variety: 'Robusta',
        quantity: '800',
        price: '35',
        healthGrade: 'A',
        healthScore: 90,
        condition: 'Healthy Plant',
        image: '/api/placeholder/300/300',
        listedDate: '4 hours ago',
        certified: true
    },
    {
        id: 6,
        farmerName: 'Muthu Pandian',
        phone: '97777 88888',
        location: 'Salem, Tamil Nadu',
        contactMethod: 'both',
        cropType: 'sugarcane',
        cropName: 'Sugarcane (கரும்பு)',
        variety: 'Co 86032',
        quantity: '5000',
        price: '3',
        healthGrade: 'B+',
        healthScore: 85,
        condition: 'Healthy Plant',
        image: '/api/placeholder/300/300',
        listedDate: '6 hours ago',
        certified: true
    },
    {
        id: 7,
        farmerName: 'Padma Vathi',
        phone: '93333 44444',
        location: 'Coimbatore, Tamil Nadu',
        contactMethod: 'phone',
        cropType: 'coconut',
        cropName: 'Coconut (தேங்காய்)',
        variety: 'Tall Variety',
        quantity: '300',
        price: '35',
        healthGrade: 'A+',
        healthScore: 94,
        condition: 'Healthy Plant',
        image: '/api/placeholder/300/300',
        listedDate: '7 hours ago',
        certified: true
    },
    {
        id: 8,
        farmerName: 'Velu Naicker',
        phone: '96666 55555',
        location: 'Trichy, Tamil Nadu',
        contactMethod: 'both',
        cropType: 'groundnut',
        cropName: 'Groundnut (நிலக்கடலை)',
        variety: 'TMV 13',
        quantity: '600',
        price: '80',
        healthGrade: 'A',
        healthScore: 87,
        condition: 'Healthy Plant',
        image: '/api/placeholder/300/300',
        listedDate: '8 hours ago',
        certified: true
    },
    {
        id: 9,
        farmerName: 'Arjun Prasad',
        phone: '99999 11111',
        location: 'Dindigul, Tamil Nadu',
        contactMethod: 'whatsapp',
        cropType: 'pepper',
        cropName: 'Pepper/Chilli (மிளகாய்)',
        variety: 'G4 Hybrid',
        quantity: '400',
        price: '50',
        healthGrade: 'B+',
        healthScore: 83,
        condition: 'Healthy Plant',
        image: '/api/placeholder/300/300',
        listedDate: '10 hours ago',
        certified: false
    },
    {
        id: 10,
        farmerName: 'Divya Raman',
        phone: '94444 22222',
        location: 'Karur, Tamil Nadu',
        contactMethod: 'both',
        cropType: 'tapioca',
        cropName: 'Tapioca (மரவள்ளி)',
        variety: 'Local Variety',
        quantity: '900',
        price: '20',
        healthGrade: 'A',
        healthScore: 89,
        condition: 'Healthy Plant',
        image: '/api/placeholder/300/300',
        listedDate: '12 hours ago',
        certified: true
    },
    {
        id: 11,
        farmerName: 'Ravi Chandran',
        phone: '98765 11111',
        location: 'Namakkal, Tamil Nadu',
        contactMethod: 'phone',
        cropType: 'eggplant',
        cropName: 'Eggplant (கத்தரிக்காய்)',
        variety: 'KKM 1',
        quantity: '350',
        price: '30',
        healthGrade: 'B+',
        healthScore: 81,
        condition: 'Healthy Plant',
        image: '/api/placeholder/300/300',
        listedDate: '14 hours ago',
        certified: true
    },
    {
        id: 12,
        farmerName: 'Priya Moorthy',
        phone: '91111 88888',
        location: 'Pollachi, Tamil Nadu',
        contactMethod: 'whatsapp',
        cropType: 'cashew',
        cropName: 'Cashew (முந்திரி)',
        variety: 'VRI 3',
        quantity: '150',
        price: '900',
        healthGrade: 'A+',
        healthScore: 97,
        condition: 'Healthy Plant',
        image: '/api/placeholder/300/300',
        listedDate: '1 day ago',
        certified: true
    },
    {
        id: 13,
        farmerName: 'Ganesh Kumar',
        phone: '97654 33333',
        location: 'Madurai, Tamil Nadu',
        contactMethod: 'both',
        cropType: 'corn',
        cropName: 'Corn (சோளம்)',
        variety: 'Sweet Corn',
        quantity: '700',
        price: '28',
        healthGrade: 'A',
        healthScore: 86,
        condition: 'Healthy Plant',
        image: '/api/placeholder/300/300',
        listedDate: '1 day ago',
        certified: true
    },
    {
        id: 14,
        farmerName: 'Kavitha Selvan',
        phone: '93456 77777',
        location: 'Tirunelveli, Tamil Nadu',
        contactMethod: 'phone',
        cropType: 'lemon',
        cropName: 'Lemon (எலுமிச்சை)',
        variety: 'Seedless',
        quantity: '250',
        price: '60',
        healthGrade: 'B+',
        healthScore: 84,
        condition: 'Healthy Plant',
        image: '/api/placeholder/300/300',
        listedDate: '1 day ago',
        certified: false
    },
    {
        id: 15,
        farmerName: 'Bala Subramanian',
        phone: '99876 22222',
        location: 'Vellore, Tamil Nadu',
        contactMethod: 'whatsapp',
        cropType: 'grape',
        cropName: 'Grape (திராட்சை)',
        variety: 'Thompson Seedless',
        quantity: '450',
        price: '70',
        healthGrade: 'A+',
        healthScore: 93,
        condition: 'Healthy Plant',
        image: '/api/placeholder/300/300',
        listedDate: '2 days ago',
        certified: true
    },
];

const GRADE_COLORS = {
    'A+': 'bg-green-100 text-green-800 border-green-300',
    'A': 'bg-green-50 text-green-700 border-green-200',
    'B+': 'bg-blue-100 text-blue-800 border-blue-300',
    'B': 'bg-blue-50 text-blue-700 border-blue-200',
    'C+': 'bg-orange-100 text-orange-800 border-orange-300',
    'C': 'bg-orange-50 text-orange-700 border-orange-200',
};

export default function MarketplacePage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedGrade, setSelectedGrade] = useState('all');
    const [selectedLocation, setSelectedLocation] = useState('all');
    const { language } = useLanguage();

    const filteredListings = SAMPLE_LISTINGS.filter(listing => {
        const matchesSearch = listing.cropName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            listing.farmerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            listing.location.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesGrade = selectedGrade === 'all' || listing.healthGrade === selectedGrade;
        const matchesLocation = selectedLocation === 'all' || listing.location.includes(selectedLocation);

        return matchesSearch && matchesGrade && matchesLocation;
    });

    const handleWhatsApp = (phone, cropName, farmerName) => {
        const message = `Hi ${farmerName}, I'm interested in buying your ${cropName}. Is it still available?`;
        window.open(`https://wa.me/91${phone.replace(/\s/g, '')}?text=${encodeURIComponent(message)}`, '_blank');
    };

    const handleCall = (phone) => {
        window.open(`tel:+91${phone.replace(/\s/g, '')}`, '_self');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl font-bold text-slate-900 mb-3"
                    >
                        {t('buyDirectFromFarmers', language)}
                    </motion.h1>
                    <p className="text-lg text-slate-600">
                        {t('aiVerified', language)}
                    </p>
                </div>

                {/* Search and Filters */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {/* Search */}
                        <div className="md:col-span-2">
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search crops, farmers, location..."
                                    className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Grade Filter */}
                        <div>
                            <select
                                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all"
                                value={selectedGrade}
                                onChange={(e) => setSelectedGrade(e.target.value)}
                            >
                                <option value="all">All Grades</option>
                                <option value="A+">Grade A+ Only</option>
                                <option value="A">Grade A</option>
                                <option value="B+">Grade B+</option>
                                <option value="B">Grade B</option>
                            </select>
                        </div>

                        {/* Location Filter */}
                        <div>
                            <select
                                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all"
                                value={selectedLocation}
                                onChange={(e) => setSelectedLocation(e.target.value)}
                            >
                                <option value="all">All Locations</option>
                                <option value="Erode">Erode</option>
                                <option value="Coimbatore">Coimbatore</option>
                                <option value="Madurai">Madurai</option>
                                <option value="Chennai">Chennai</option>
                            </select>
                        </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                        <p className="text-sm text-slate-600">
                            <strong>{filteredListings.length}</strong> health-verified crops available
                        </p>
                        <Link href="/marketplace/sell" className="primary-btn text-sm px-4 py-2">
                            + List Your Crop
                        </Link>
                    </div>
                </div>

                {/* Listings Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredListings.map((listing) => (
                        <motion.div
                            key={listing.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all border border-slate-200"
                        >
                            {/* Crop Image */}
                            <div className="relative h-48 bg-slate-200 bg-cover bg-center" style={{ backgroundImage: `url('/images/${listing.cropType}.png')` }}>
                                {/* Health Badge */}
                                <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-sm font-bold border-2 bg-white/90 backdrop-blur-sm ${GRADE_COLORS[listing.healthGrade]}`}>
                                    Grade {listing.healthGrade}
                                </div>

                                {/* Certified Badge */}
                                {listing.certified && (
                                    <div className="absolute top-3 left-3 bg-blue-600/90 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm">
                                        <Award size={12} />
                                        AI Verified
                                    </div>
                                )}
                            </div>

                            {/* Listing Details */}
                            <div className="p-5">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900">{listing.cropName}</h3>
                                        {listing.variety && (
                                            <p className="text-sm text-slate-600">{listing.variety}</p>
                                        )}
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-bold text-emerald-600">₹{listing.price}</p>
                                        <p className="text-xs text-slate-500">/kg</p>
                                    </div>
                                </div>

                                {/* Health Info */}
                                <div className="bg-emerald-50 rounded-lg p-3 mb-4 border border-emerald-200">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-emerald-900 font-medium">Health Score</span>
                                        <span className="text-emerald-700 font-bold">{listing.healthScore}/100</span>
                                    </div>
                                    <div className="mt-1 w-full bg-emerald-200 rounded-full h-2">
                                        <div
                                            className="bg-emerald-600 h-2 rounded-full transition-all"
                                            style={{ width: `${listing.healthScore}%` }}
                                        />
                                    </div>
                                    <p className="text-xs text-emerald-800 mt-2">✓ {listing.condition}</p>
                                </div>

                                {/* Farmer Info */}
                                <div className="border-t border-slate-200 pt-4 mb-4">
                                    <div className="flex items-start gap-2 mb-2">
                                        <span className="text-2xl">👨‍🌾</span>
                                        <div className="flex-1">
                                            <p className="font-semibold text-slate-900">{listing.farmerName}</p>
                                            <div className="flex items-center gap-1 text-sm text-slate-600 mt-1">
                                                <MapPin size={14} />
                                                {listing.location}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between text-xs text-slate-500">
                                        <span>📦 {listing.quantity} kg available</span>
                                        <span>🕒 {listing.listedDate}</span>
                                    </div>
                                </div>

                                {/* Contact Buttons */}
                                <div className="grid grid-cols-2 gap-2">
                                    {(listing.contactMethod === 'whatsapp' || listing.contactMethod === 'both') && (
                                        <button
                                            onClick={() => handleWhatsApp(listing.phone, listing.cropName, listing.farmerName)}
                                            className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 rounded-lg transition-colors"
                                        >
                                            <MessageCircle size={18} />
                                            WhatsApp
                                        </button>
                                    )}
                                    {(listing.contactMethod === 'phone' || listing.contactMethod === 'both') && (
                                        <button
                                            onClick={() => handleCall(listing.phone)}
                                            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition-colors"
                                        >
                                            <Phone size={18} />
                                            Call
                                        </button>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* No Results */}
                {filteredListings.length === 0 && (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">🔍</div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">No crops found</h3>
                        <p className="text-slate-600">Try adjusting your filters or search terms</p>
                    </div>
                )}
            </div>
        </div>
    );
}
