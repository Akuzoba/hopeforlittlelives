import ServiceCard from '../components/ServiceCard';
import { services } from '../data/dummyData';

const Services = () => {
    return (
        <div className="pt-20">
            <section className="bg-primary text-white py-20 text-center relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <h1 className="text-4xl md:text-6xl font-bold font-display mb-4">Our Services</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">Holistic care for every child.</p>
                </div>
            </section>

            <section className="py-20 bg-light">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {services.map((service, index) => (
                            <ServiceCard key={service.id} {...service} delay={index * 0.1} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
