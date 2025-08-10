import { Home } from "../assets/img";
import Button from "../components/Button"

const Hero = () => {
  return (
    <section className=" max-sm:h-screen container mx-auto p-6 gap-6 md:flex-row md:flex justify-between items-center md:leading-8 font-poppins ">
      <div className=" md:flex  md:flex-col flex flex-col  ">
        <h1 className="text-4xl font-semibold text-[#069C54] mb-2 md:text-[64px]  md:leading-loose ">
          Tasty food
        </h1>
        <h2 className=" text-2xl font-semibold mb-6 md:text-4xl md:mb-8  ">
          Try the best food of <br /> the week.
        </h2>
        <Button label="View Menu" />
      </div>

      <div>
        <img src={Home} alt="" className=" md:h-80 md:w-80 lg:w-96 lg:h-96 " />
      </div>
    </section>
  );
}

export default Hero