import React from 'react'
import { offers } from '../constant';
import OfferCard from '../components/OfferCard';

const Offering = () => {
  return (
    <section className=" mt-16  ">
      <div className=" flex flex-col items-center   ">
        <p className="mb-2 text-[#069C54] md:text-[16px] font-semibold  ">
          Offering
        </p>
        <h1 className=" text-[#393939] font-bold md:text-[32px] md:mb-[24px] text-2xl mb-6 ">
          Our amazing services
        </h1>
      </div>

      <div className=" grid md:grid-flow-col grid-flow-row gap-4  mx-auto px-6 ">
        {/* flex flex-col justify-center items-center gap-10 px-4  flex-wrap  */}
        {offers.map((offer) => (
          <OfferCard
            Icon={offer.Icon}
            heading={offer.heading}
            des={offer.des}
          />
        ))}
      </div>
    </section>
  );
}

export default Offering



