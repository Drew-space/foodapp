import "boxicons/css/boxicons.min.css";

const MenuCard = ({ img, food, des, price }) => {
  return (
    <div className=" drop-shadow-lg  rounded-lg flex flex-col p-3 md:p-8 bg-[#FFFFFF] relative  ">
      <img
        src={img}
        alt=""
        width={140}
        height={140}
        className=" flex self-center mb-4 "
      />
      <h1 className="text-base  font-semibold text-[#393939] ">{food} </h1>
      <p className="text-sm mb-2 ">{des} </p>
      <h1 className="text-sm font-semibold text-[#393939] ">{price} </h1>
      <i className="bx bx-cart-alt text-xl absolute bottom-0 right-0 bg-[#069C54] text-white py-[10px] px-[13px] rounded-tl-lg "></i>
    </div>
  );
};

<div className=" flex items-center justify-center  "></div>;

export default MenuCard;
