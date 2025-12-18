import { motion } from 'framer-motion';
import { FaHeart, FaCreditCard, FaLock } from 'react-icons/fa';

const Donate = () => {
    const amounts = [50, 100, 200, 500];

    return (
        <div className="pt-20">
            <section className="bg-primary text-white py-20 text-center relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <h1 className="text-4xl md:text-6xl font-bold font-display mb-4">Donate</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">Your contribution brings health, hope, and happiness to children.</p>
                </div>
            </section>

            <section className="py-20 bg-light">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
                        <div className="flex flex-col md:flex-row">
                            {/* Left Side Info */}
                            {/* Left Side Info */}
                            <div className="md:w-5/12 relative overflow-hidden min-h-[400px] md:min-h-full group">
                                <div className="absolute inset-0">
                                    <img
                                        src="https://static.wixstatic.com/media/ba569e_7a35454ecdfd43a2990bc517c87555a9~mv2.jpg/v1/fill/w_882,h_909,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ba569e_7a35454ecdfd43a2990bc517c87555a9~mv2.jpg"
                                        alt="Donate to help children"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-90"></div>
                                </div>

                                <div className="relative z-10 p-10 h-full flex flex-col justify-end text-white">
                                    <h2 className="text-2xl md:text-3xl font-bold font-display mb-3 leading-tight">
                                        TRANSFORM A LIFE THROUGH YOUR GENEROSITY
                                    </h2>
                                    <p className="text-lg font-medium text-secondary mb-4">
                                        Together, we can make a difference, and your support is vital.
                                    </p>
                                    <p className="text-gray-200 leading-relaxed">
                                        Become a part of our mission to bring joy to the faces of children - you can help make dreams a reality.
                                    </p>
                                </div>
                            </div>

                            {/* Right Side Form */}
                            <div className="md:w-7/12 p-10">
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Select Donation Amount</h3>
                                    <div className="grid grid-cols-2 gap-4 mb-8">
                                        {amounts.map((amount) => (
                                            <button key={amount} className="border-2 border-gray-200 hover:border-secondary hover:bg-secondary/5 py-4 rounded-xl font-bold text-lg text-gray-700 hover:text-secondary transition-all">
                                                Gh₵ {amount}
                                            </button>
                                        ))}
                                    </div>

                                    <div className="mb-8">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Or Enter Custom Amount</label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-bold">Gh₵</span>
                                            <input type="number" className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-secondary transition-colors font-bold text-gray-700" placeholder="0.00" />
                                        </div>
                                    </div>

                                    <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg transition-transform transform active:scale-95 flex items-center justify-center gap-3">
                                        <FaCreditCard /> Proceed to Pay
                                    </button>

                                    <p className="text-center text-gray-400 text-xs mt-4 flex items-center justify-center gap-1">
                                        <FaLock size={10} /> Secure Payment processed by Paystack
                                    </p>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Donate;
