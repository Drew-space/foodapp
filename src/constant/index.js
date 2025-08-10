import { DishIcon, PizzaIcon, TruckIcon } from "../assets/icons";
import {
  Aboutimg,
  App1,
  App2,
  Home,
  Movil,
  Plate1,
  Plate2,
  Plate3,
} from "../assets/img";
// import { dish, pizza, truck } from "../assets/icons";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/", label: "About" },
  { href: "/", label: "Services" },
  { href: "/", label: "Menu" },
  { href: "/", label: "Contact us" },
];

export const offers = [
  {
    Icon: DishIcon,
    heading: "Excellent food",
    des: "We offer our clients excellent quality services for many years, with the best and delicious food in the city.",
  },

  {
    Icon: PizzaIcon,
    heading: "Fast food",
    des: "We offer our clients excellent quality services for many years, with the best and delicious food in the city.",
  },
  {
    Icon: TruckIcon,
    heading: "Delivery",
    des: "We offer our clients excellent quality services for many years, with the best and delicious food in the city.",
  },
];

export const menuPlates = [
  {
    imgURL: Plate1,
    Food: "Barbecue salad",
    des: "Delicious dish",
    price: "$22.00",
  },
  {
    imgURL: Plate2,
    Food: "Salad with fish",
    des: "Delicious dish",
    price: "$12.00",
  },
  {
    imgURL: Plate3,
    Food: "Spinach salad",
    des: "Delicious dish",
    price: "$9.50",
  },
];

export const footerLinks = [
  {
    title: "Services",
    links: [
      { name: "Delivery", link: "/" },
      { name: "Pricing", link: "/" },
      { name: "How it works", link: "/" },
      { name: "Fast food", link: "/" },
      { name: "Reserve your spot", link: "/" },
    ],
  },

  {
    title: "Information",
    links: [
      { name: "Event", link: "/" },
      { name: "Contact us", link: "/" },
      { name: "Privacy policy ", link: "/" },
      { name: "Fast food", link: "/" },
      { name: "Terms of services", link: "/" },
    ],
  },

  {
    title: "Address",
    links: [
      { name: "Lima - Peru", link: "/" },
      { name: "Jr Union #999", link: "/" },
      { name: "999 - 888 - 777", link: "/" },
      { name: "Fast food", link: "/" },
      { name: "tastyfood@email.com", link: "/" },
    ],
  },
];
