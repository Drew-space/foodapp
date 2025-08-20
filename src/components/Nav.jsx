import Hamburger from "hamburger-react";
import { navLinks } from "../constant";
import { useState } from "react";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false)
  const handleToggle = () => {
    setIsOpen(!isOpen)
  }


  return (
    <header className=" w-full  p-4  text-[#707070]  font-poppins sticky -top-1 z-10  ">
      <nav className=" font-bold flex justify-between  max-w-[1024px] container mx-auto  items-center ">
        <div className=" cursor-pointer">
          <h1 className="hover:text-[#048654]  ">Tasty</h1>
        </div>
        <div className=" gap-10  hidden md:flex  items-center  ">
          {navLinks.map((link) => (
            <a
              href={link.href}
              key={link.label}
              className="hover:text-[#048654] "
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className=" md:hidden ">
          <Hamburger size={20} rounded onToggle={handleToggle} />
        </div>
      </nav>
      {isOpen && (
        <div className=" flex flex-col items-center font-bold  absolute w-full  space-y-2 rounded-b-lg text-black pb-2 ">
          {navLinks.map((link) => (
            <a
              href={link.href}
              key={link.label}
              className="hover:text-[#069C54]  "
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Nav;
