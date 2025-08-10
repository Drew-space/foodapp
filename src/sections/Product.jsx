import MenuCard from "../components/MenuCard";
import { menuPlates } from "../constant";

const Product = () => {
  return (
    <section className=" font-poppins flex flex-col bg-[#FBFEFD]  pt-32 ">
      <div>
        <p className="mb-2 text-[#069C54] md:text-[16px] font-semibold text-center  ">
          Special
        </p>
        <h1 className=" text-[#393939] font-bold md:text-[32px] md:mb-[24px] text-2xl mb-6 text-center  ">
          Menu of the week
        </h1>
      </div>
      {/* */}

      <div className=" grid grid-cols-2 md:grid-cols-3 gap-8  px-4 mx-auto mt-10 ">
        {menuPlates.map((menu) => (
          <MenuCard
            img={menu.imgURL}
            food={menu.Food}
            des={menu.des}
            price={menu.price}
          />
        ))}
      </div>
    </section>
  );
}

export default Product