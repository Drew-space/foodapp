import React from "react";
import { footerLinks } from "../constant";

const Footer = () => {
  return (
    <footer  className=" px-4" >
      <div className=" font-poppins grid grid-flow-row md:grid-flow-col pt-[128px] pb-[32px]  ">
        <div>
          <h1 className="mb-2 text-[#069C54] md:text-[16px] font-semibold">
            Tasty Food
          </h1>
          <p className=" text-[15px] mb-6 md:text-[16px] text-[#707070] ">
            Restaurant
          </p>
          <div className=" flex space-x-5 max-w-20  ">
            <a href="#" class="footer__social">
              <i class="bx bxl-facebook"></i>
            </a>
            <a href="#" class="footer__social">
              <i class="bx bxl-instagram"></i>
            </a>
            <a href="#" class="footer__social">
              <i class="bx bxl-twitter"></i>
            </a>
          </div>
        </div>

        {/* footer list */}

        <div className=" grid grid-flow-row gap-10 md:grid-flow-col ">
          {footerLinks.map((section) => (
            <div key={section}>
              <h4 className=" text-base  font-semibold text-[#393939] ">
                {section.title}
              </h4>
              <ul>
                {section.links.map((link) => (
                  <li
                    className="text-[15px] mb-2 md:text-[16px] text-[#707070]"
                    key={link.name}
                  >
                    <a>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className=" text-[15px] mb-6 md:text-[16px] text-[#707070] text-center ">
          © 2020 Bedimcode. All right reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
