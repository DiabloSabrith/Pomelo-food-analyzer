import { ROUTES } from "@/shared/consts";
import { FaBook } from "react-icons/fa6";
import { FaCircleQuestion } from "react-icons/fa6";
import { FaBellConcierge } from "react-icons/fa6";

// import { FaBuffer } from "react-icons/fa6";
// import { FaPizzaSlice } from "react-icons/fa6";


export const widgets = [
    // {
    //   id: 1,
    //   title: "Настройки сканера",
    //   description: "",
    //   icon: FaBuffer,
    //   color: "accent-green",
    //   link: "#",
    // },
    // {
    //   id: 2,
    //   title: "Моя диета",
    //   description: "",
    //   icon: FaPizzaSlice,
    //   color: "accent-green",
    //   link: "#",
    // },
    {
      id: 3,
      title: "Настройки диеты",
      description: "",
      icon: FaBellConcierge,
      color: "accent-green",
      link: ROUTES.DIET_SETTINGS,
    },
    {
      id: 4,
      title: "Глоссарий",
      description: "Список всех добавок",
      icon: FaBook,
      color: "accent-green",
      link: ROUTES.GLOSSARY,
    },
    {
        id: 5,
        title: "Помощь",
        description: "",
        icon: FaCircleQuestion,
        color: "accent-green",
        link: ROUTES.HELP,
    }
  ]

export const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

 export const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }