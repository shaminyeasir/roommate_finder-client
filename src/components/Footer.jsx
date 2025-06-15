import React from 'react';

const ExtraSec2 = () => {
    return (
        <section className="bg-gray-100 py-12">
            <div className="sm:px-8 md:px-16 lg:px-[160px] mx-auto px-4 text-center">
                <h2 className="text-[28px] font-[800] mb-6">Success Stories</h2>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow">
                        <p className="italic">“I found the perfect roommate in just 2 days! The process was easy and stress-free.”</p>
                        <h4 className="mt-4 font-semibold">— Sarah M., Dhaka</h4>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow">
                        <p className="italic">“Great UI and real people. I recommend this site to anyone struggling to find a roommate.”</p>
                        <h4 className="mt-4 font-semibold">— Tanvir A., Chittagong</h4>
                    </div>
                </div>
            </div>
        </section>

    );
};

export default ExtraSec2;