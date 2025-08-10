import React from "react";
import Button from "../components/Button";
import { Aboutimg } from "../assets/img";

const About = () => {
  return (
    //
    <section className="font-poppins   text-center px-2 flex flex-col gap-10 md:flex-row-reverse container mx-auto lg:items-center lg:justify-center lg:gap-20  md:pt-32  ">
      <div className="items-center flex flex-col   md:items-start md:text-left lg:justify-center  ">
        <a
          href=""
          className="mb-2 text-[#069C54] md:text-[16px] font-semibold "
        >
          About us
        </a>
        <h2 className=" text-[#393939] font-semibold md:text-[32px] md:mb-[24px] text-2xl mb-6 ">
          We cook the best
          <br />
          tasty food
        </h2>
        <p className="text-[15px] mb-6 md:text-[16px] text-[#707070] ">
          We cook the best food in the entire city, with <br /> excellent
          customer service, the best meals and <br /> at the best price, visit
          us.
        </p>
        <Button label="Explore history" />
      </div>
      <div className=" flex justify-center   ">
        <img
          src={Aboutimg}
          className=" rounded-lg h-72 w-72 md:h-[400px] md:w-[400px]   "
        />
        {/*  */}
      </div>
    </section>
  );
};

export default About;
