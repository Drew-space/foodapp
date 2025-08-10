import Button from "../components/Button";

const Contact = () => {
  return (
    <section className=" font-poppins justify-cengter items-center  text-center px-2 flex flex-col gap-10 md:flex-row container mx-auto lg:items-center lg:justify-center lg:gap-20 pt-16 pb-8 ">
      <div className="items-center flex flex-col   md:items-start md:text-left lg:justify-center max-w-[450px]  ">
        <p
          href=""
          className="mb-2 text-[#069C54] md:text-[16px] font-semibold "
        >
          Let's talk
        </p>
        <h2 className=" text-[#393939] font-semibold md:text-[32px] md:mb-[24px] text-2xl mb-6 ">
          Contact Us
        </h2>
        <p className="text-[15px] mb-6 md:text-[16px] text-[#707070] ">
          If you want to reserve a table in our restaurant, contact us and we
          will attend you quickly, with our 24/7 chat service.
        </p>
      </div>

      <Button label="Contact us now" />
    </section>
  );
}

export default Contact