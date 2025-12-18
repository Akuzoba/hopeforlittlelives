import TeamCard from '../components/TeamCard';
import { team } from '../data/dummyData';

const Team = () => {
    return (
        <div className="pt-20">
            <section className="bg-primary text-white py-20 text-center relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <h1 className="text-4xl md:text-6xl font-bold font-display mb-4">Meet Our Team</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">The dedicated hearts behind our mission.</p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {team.map((member, index) => (
                            <TeamCard key={member.id} {...member} delay={index * 0.1} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Team;
