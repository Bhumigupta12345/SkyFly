import React from 'react';
import { motion } from 'framer-motion';
import { Tag, CreditCard, Award, Plane } from 'lucide-react';

function Offers() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="container mt-8"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Offers & Deals</h1>
        <p className="text-xl text-muted max-w-2xl mx-auto">
          Take advantage of our latest promotions, partner offers, and frequent flyer benefits.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Deal 1 */}
        <div className="glass-panel p-8 flex flex-col md:flex-row gap-6 items-center">
          <div className="w-full md:w-1/3 flex justify-center text-primary">
            <Tag size={80} />
          </div>
          <div className="w-full md:w-2/3">
            <h3 className="text-2xl font-bold mb-2">Summer Getaway Sale</h3>
            <p className="text-muted mb-4">
              Book your summer vacation early and save up to 25% on all international flights. Offer valid until June 30th.
            </p>
            <div className="text-sm font-mono bg-black/30 p-2 rounded inline-block text-white border border-white/10 mb-4">
              CODE: SUMMER25
            </div>
            <div>
              <button className="btn btn-primary">Book Now</button>
            </div>
          </div>
        </div>

        {/* Deal 2 */}
        <div className="glass-panel p-8 flex flex-col md:flex-row gap-6 items-center">
          <div className="w-full md:w-1/3 flex justify-center text-primary">
            <CreditCard size={80} />
          </div>
          <div className="w-full md:w-2/3">
            <h3 className="text-2xl font-bold mb-2">SkyFly Platinum Card</h3>
            <p className="text-muted mb-4">
              Earn 50,000 bonus miles after your first purchase. Enjoy complimentary lounge access and priority boarding on every flight.
            </p>
            <div>
              <button className="btn btn-outline hover:bg-primary hover:text-white">Apply Today</button>
            </div>
          </div>
        </div>

        {/* Deal 3 */}
        <div className="glass-panel p-8 flex flex-col md:flex-row gap-6 items-center">
          <div className="w-full md:w-1/3 flex justify-center text-primary">
            <Award size={80} />
          </div>
          <div className="w-full md:w-2/3">
            <h3 className="text-2xl font-bold mb-2">Frequent Flyer Perks</h3>
            <p className="text-muted mb-4">
              Double your miles on all domestic flights this month. Reach Gold status twice as fast!
            </p>
            <div>
              <button className="btn btn-outline hover:bg-primary hover:text-white">Learn More</button>
            </div>
          </div>
        </div>

        {/* Deal 4 */}
        <div className="glass-panel p-8 flex flex-col md:flex-row gap-6 items-center">
          <div className="w-full md:w-1/3 flex justify-center text-primary">
            <Plane size={80} />
          </div>
          <div className="w-full md:w-2/3">
            <h3 className="text-2xl font-bold mb-2">Student Discount</h3>
            <p className="text-muted mb-4">
              Verify your student status and receive a flat 10% discount on all bookings year-round.
            </p>
            <div>
              <button className="btn btn-outline hover:bg-primary hover:text-white">Verify Status</button>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}

export default Offers;
