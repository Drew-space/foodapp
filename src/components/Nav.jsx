import { navLinks } from "../constant";

const Nav = () => {
  return (
    <header className=" w-full  p-4  text-[#707070]  font-poppins sticky -top-1 z-10 ">
      <nav className=" font-bold flex justify-between  max-w-[1024px] container mx-auto ">
        <div className=" cursor-pointer">
          <h1 className="hover:text-[#048654] ">Tasty</h1>
        </div>
        <div className=" gap-10  hidden md:flex    ">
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
      </nav>
    </header>
  );
};

export default Nav;
