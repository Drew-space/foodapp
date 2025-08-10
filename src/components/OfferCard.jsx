const OfferCard = ({ Icon, heading, des }) => {
  return (
    <div className=" flex flex-col justify-center items-center text-center  ">
      <img
        src={Icon}
        alt=""
        width={64}
        height={64}
        className=" fill-gray-50 mb-4 "
      />

      <h1 className="text-[#393939] font-bold text-xl mb-2   ">{heading} </h1>
      <p className=" text-[15px]  md:text-[16px] px-6 text-[#707070]  ">
        {des}{" "}
      </p>
    </div>
  );
};

export default OfferCard;
