import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { sponsors } from '../data/dummyData';
import { motion } from 'framer-motion';
import 'swiper/css';
import 'swiper/css/pagination';

const Sponsors = () => {
    return (
        <section className="py-16 bg-white border-t border-gray-100">
            <div className="container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-10"
                >
                    <span className="text-secondary font-bold tracking-widest uppercase text-xs mb-2 block">Our Supporters</span>
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-primary">Sponsors & Partners</h2>
                    <p className="text-gray-500 text-sm mt-3 max-w-xl mx-auto italic">
                        We are proud to be supported by these amazing partners.
                    </p>
                </motion.div>

                <Swiper
                    modules={[Autoplay, Pagination]}
                    spaceBetween={30}
                    slidesPerView={2}
                    loop={true}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    pagination={{ clickable: true }}
                    breakpoints={{
                        640: {
                            slidesPerView: 3,
                        },
                        768: {
                            slidesPerView: 4,
                        },
                        1024: {
                            slidesPerView: 5,
                        },
                    }}
                    className="pb-12"
                >
                    {sponsors.map((sponsor) => (
                        <SwiperSlide key={sponsor.id}>
                            <div className="flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100">
                                <img
                                    src={sponsor.logo}
                                    alt={sponsor.name}
                                    className="max-h-10 w-auto object-contain"
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default Sponsors;
