import React from 'react';

const ExtraSec1 = () => {
    return (
        <section className="bg-white py-12">
            <div className="px-4 sm:px-8 md:px-16 lg:px-[160px] mx-auto text-center">
                <h2 className="text-[28px] font-[800] mb-6">How It Works</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="p-6 rounded-lg border shadow-sm">
                        <h3 className="text-xl font-semibold mb-2">1. Create a Listing</h3>
                        <p>Sign up and add details about your room or roommate preferences.</p>
                    </div>
                    <div className="p-6 rounded-lg border shadow-sm">
                        <h3 className="text-xl font-semibold mb-2">2. Browse Matches</h3>
                        <p>Explore listings that fit your lifestyle and location needs.</p>
                    </div>
                    <div className="p-6 rounded-lg border shadow-sm">
                        <h3 className="text-xl font-semibold mb-2">3. Connect Securely</h3>
                        <p>Chat with potential roommates and finalize your match!</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ExtraSec1;
