import { App1, App2, Movil } from "../assets/img";

const DownloadApp = () => {
  return (
    // flex  flex-col gap-10 md:flex-row-reverse
    <section className="font-poppins  text-center px-2 flex flex-col gap-10 md:flex-row-reverse container mx-auto lg:items-center lg:justify-center lg:gap-20 pt-16 pb-8 ">
      <div className="items-center flex flex-col   md:items-start md:text-left lg:justify-center max-w-[450px]  ">
        <p
          href=""
          className="mb-2 text-[#069C54] md:text-[16px] font-semibold "
        >
          App
        </p>
        <h2 className=" text-[#393939] font-semibold md:text-[32px] md:mb-[24px] text-2xl mb-6 ">
          App is aviable
        </h2>
        <p className="text-[15px] mb-6 md:text-[16px] text-[#707070] ">
          Find our application and download it, you can make reservations, food
          orders, see your deliveries on the way and much more.
        </p>
        <div className="  flex mt-2 justify-center  md:items-start md:justify-start ">
          <img src={App1} alt="" className=" mx-2 w-[120px]  md:mx-0 " />
          <img src={App2} alt="" className=" mx-2  w-[120px] md:mx-0 " />
        </div>
      </div>
      <div className=" flex justify-center   ">
        <img
          src={Movil}
          className=" w-[200px] md:w-[250px] lg:w-[300px] xl:w-[350px]  "
        />
        {/*  */}
      </div>
    </section>
  );
}

export default DownloadApp


// <section className=" pt-16 pb-8 font-poppins mx-4 grid grid-flow-col  ">
    //   <div className=" text-center md:w-1/2 md:text-start  ">
    //     <p className="mb-2 text-[#069C54] md:text-[16px] font-semibold  ">
    //       App
    //     </p>
    //     <h1 className=" text-[#393939] font-bold md:text-[32px] md:mb-[24px] text-2xl mb-6   ">
    //       App is aviable
    //     </h1>
    //     <p className="text-[15px]  md:text-[16px]  text-[#707070] mb-2  ">
    //       Find our application and download it, you can make reservations, food
    //       orders, see your deliveries on the way and much more.
    //     </p>
    //     <div className="  flex mt-2 justify-center  md:items-start md:justify-start ">
    //       <img src={App1} alt="" className=" mx-2 w-[120px]  md:mx-0 " />
    //       <img src={App2} alt="" className=" mx-2  w-[120px] md:mx-0 " />
    //     </div>
    //   </div>
    //   <div className="flex justify-center">
    //     <img src={Movil} alt="" width={230} />
    //   </div>
    // </section>