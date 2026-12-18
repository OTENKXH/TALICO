import "./style.css";

import Swiper from "swiper";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const products = {
  names: [
    { coffee: "نوشیدنی گرم بر پایه قهوه" },
    { coffeeColdBar: "نوشیدنی سرد بر پایه قهوه" },
    { milkShakes: "میلک شیک" },
    { hotBar: "نوشیدنی گرم" },
    { coldBar: "نوشیدنی سرد" },
    { breakfast: "ساندویچ و صبحانه" },
  ],
  coffee: [
    {
      id: 100,
      title: "قهوه میکس سینگل 80/20",
      price: 85,
    },
    {
      id: 101,
      title: "قهوه میکس دبل 80/20",
      price: 130,
    },
    {
      id: 102,
      title: "سینگل عربیکا 80/20",
      price: 130,
    },
    {
      id: 103,
      title: "دبل عربیکا 80/20 ",
      price: 180,
    },
    {
      id: 104,
      title: "سینگل 50/50",
      price: 100,
    },
    {
      id: 105,
      title: "دبل 50/50",
      price: 160,
    },
    {
      id: 106,
      title: "سینگل اسپیشال عربیکا 100",
      price: 190,
    },
    {
      id: 107,
      title: "دبل اسپیشال عربیکا 100",
      price: 220,
    },
  ],
  coffeeColdBar: [
    {
      id: 200,
      title: "آیس کارامل ماکیاتو",
      price: 300,
    },
    {
      id: 201,
      title: "آیس کارامل عربیکا",
      price: 350,
    },
    {
      id: 202,
      title: "آیس لته",
      price: 220,
    },
    {
      id: 203,
      title: "آیس لته عربیکا",
      price: 260,
    },
    {
      id: 204,
      title: "آیس امریکانو",
      price: 170,
    },
    {
      id: 205,
      title: "آیس موکا",
      price: 250,
    },
    {
      id: 206,
      title: "آیس امریکانو عربیکا",
      price: 220,
    },
    {
      id: 207,
      title: "آیس امریکانو با سودا و لیمو",
      price: 240,
    },
    {
      id: 208,
      title: "آیس ماچا",
      price: 250,
    },
    {
      id: 209,
      title: "آیس اوبه",
      price: 400,
    },
    {
      id: 210,
      title: "اسپیرولینا",
      price: 380,
    },
  ],
  milkShakes: [
    {
      id: 300,
      title: "شیک نوتلا",
      price: 420,
    },
    {
      id: 301,
      title: "شیک اورئو",
      price: 410,
    },
    {
      id: 302,
      title: "شیک لوتوس",
      price: 410,
    },
    {
      id: 303,
      title: "شیک موز شکلات",
      price: 390,
    },
    {
      id: 304,
      title: "شیک معجون",
      price: 500,
    },
    {
      id: 305,
      title: "شیک انبه",
      price: 500,
    },
    {
      id: 306,
      title: "شیک آلبالو",
      price: 380,
    },
    {
      id: 307,
      title: "شیک لوتوس قهوه",
      price: 430,
    },
    {
      id: 308,
      title: "شیک توت فرنگی",
      price: 400,
    },
  ],
  hotBar: [
    {
      id: 400,
      title: "کاپوچینو",
      price: 220,
    },
    {
      id: 401,
      title: "هات چاکلت",
      price: 220,
    },
    {
      id: 402,
      title: "پسته چاکلت",
      price: 300,
    },
    {
      id: 403,
      title: "توت فرنگی چاکلت",
      price: 280,
    },
    {
      id: 404,
      title: "هات چاکلت فندق",
      price: 260,
    },
    {
      id: 405,
      title: "لته",
      price: 200,
    },
    {
      id: 406,
      title: "موکا",
      price: 250,
    },
    {
      id: 407,
      title: "ماسالا",
      price: 220,
    },
    {
      id: 408,
      title: "کرک",
      price: 230,
    },
  ],
  coldBar: [
    {
      id: 500,
      title: "آب هندوانه",
      price: 170,
    },
    {
      id: 501,
      title: "آب طالبی",
      price: 220,
    },
    {
      id: 502,
      title: "طالبی بستنی",
      price: 270,
    },
    {
      id: 503,
      title: "آب انبه",
      price: 500,
    },
    {
      id: 504,
      title: "زنجبیل سودا",
      price: 250,
    },
    {
      id: 505,
      title: "لیموناد",
      price: 220,
    },
    {
      id: 506,
      title: "رد لیموناد",
      price: 250,
    },
    {
      id: 507,
      title: "موهیتو",
      price: 280,
    },
    {
      id: 508,
      title: "بلو موهیتو",
      price: 320,
    },
    {
      id: 509,
      title: "رد موهیتو",
      price: 320,
    },
    {
      id: 510,
      title: "مارگاریتا",
      price: 250,
    },
  ],
  breakfast: [
    {
      id: 600,
      title: "قرمه با گوشت گوسفندی",
      price: 500,
    },
    {
      id: 601,
      title: "سوسیس تخم مرغ با رب",
      price: 400,
    },
    {
      id: 602,
      title: "املت",
      price: 280,
    },
    {
      id: 603,
      title: "نیمرو",
      price: 200,
    },
    {
      id: 604,
      title: "تخم مرغ برگر",
      price: 500,
    },
    {
      id: 605,
      title: "تخم مرغ سوجوک",
      price: 450,
    },
    {
      id: 606,
      title: "تخم مرغ فیله",
      price: 400,
    },
    {
      id: 607,
      title: "تخم مرغ آب پز",
      price: "  ",
    },
    {
      id: 608,
      title: "تخم مرغ قارچ",
      price: "  ",
    },
  ],
};

const loader = document.querySelector("#page-loader");

document.fonts.ready.then(() => {
  document.documentElement.classList.add("font-ready");
});

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("fade-out");

    loader.addEventListener("transitionend", () => loader.remove(), {
      once: true,
    });
  }, 1000);
});

const talicoCircle = document.querySelectorAll(".circle");
const menuButton = document.querySelectorAll(".menu-button");

const showSubMenuItems = (wrapper) => {
  const letter = wrapper.querySelector(".talico-letter");
  const menuName = letter.dataset.menu;
  const menuItems = products[menuName];
  const subMenu = wrapper.querySelector(".submenu");
  const subMenuList = subMenu.querySelector(".submenu-list");
  const subMenuTitle = subMenu.querySelector(".submenu-title");

  const menuTitle = products.names.find((item) => item[menuName]);
  const title = menuTitle ? menuTitle[menuName] : menuName;

  subMenuList.innerHTML = "";

  menuItems.forEach((item) => {
    subMenuTitle.innerHTML = title;
    subMenuList.insertAdjacentHTML(
      "beforeend",
      `
        <li class="flex h-8 items-center justify-between font-peyda">
          <span>${item.price}</span>
          <span class="border border-b-px border-text mx-4 grow"></span>
          <span class="flex text-center shrink-0 whitespace-nowrap">${item.title}</span>
        </li>
        `,
    );
  });

  subMenu.classList.remove("hidden");
  subMenu.classList.add("flex");
  setTimeout(() => {
    subMenu.classList.remove("opacity-0");
    subMenu.classList.add("opacity-100");
  }, 600);
};

const hideSubMenuItems = (wrapper) => {
  const subMenu = wrapper.querySelector(".submenu");

  subMenu.classList.remove("opacity-100");
  subMenu.classList.add("opacity-0");

  setTimeout(() => {
    subMenu.classList.remove("flex");
    subMenu.classList.add("hidden");
  }, 500);
};

const showAllLetters = () => {
  const activeWrapper = document.querySelector(".talico-letters.active");

  if (!activeWrapper) return;

  const current = activeWrapper.getBoundingClientRect();

  hideSubMenuItems(activeWrapper);

  setTimeout(() => {
    talicoCircle.forEach((circle) => {
      const wrapper = circle.parentElement.parentElement;

      wrapper.classList.remove("hidden", "active");
    });

    requestAnimationFrame(() => {
      const target = activeWrapper.getBoundingClientRect();

      const x = current.left - target.left;
      const y = current.top - target.top;

      activeWrapper.style.transition = "none";
      activeWrapper.style.transform = `translate(${x}px, ${y}px)`;

      requestAnimationFrame(() => {
        activeWrapper.style.transition = "transform 1000ms ease-in-out";
        activeWrapper.style.transform = "";

        activeWrapper.addEventListener(
          "transitionend",
          () => {
            activeWrapper.style.transition = "";

            talicoCircle.forEach(function (circle) {
              const wrapper = circle.parentElement.parentElement;

              if (wrapper !== activeWrapper) {
                wrapper.classList.remove(
                  "-translate-x-[100vw]",
                  "-translate-y-[100vh]",
                );
              }
            });
          },
          { once: true },
        );
      });
    });
  }, 500);
};

const openMainLetter = (event) => {
  const clickedCircle = event.currentTarget;
  const clickedWrapper = clickedCircle.parentElement.parentElement;

  clickedWrapper.style.transform = "none";

  if (clickedWrapper.classList.contains("active")) {
    showAllLetters();
    return;
  }

  const first = clickedWrapper.getBoundingClientRect();

  talicoCircle.forEach((circle) => {
    const wrapper = circle.parentElement.parentElement;

    if (circle !== clickedCircle) {
      if (window.innerWidth < 640) {
        wrapper.classList.add("-translate-x-[100vw]");
      } else {
        wrapper.classList.add("-translate-y-[100vh]");
      }
    }
  });

  clickedWrapper.classList.add("active");
  setTimeout(() => {
    talicoCircle.forEach(function (circle) {
      const wrapper = circle.parentElement.parentElement;

      if (circle !== clickedCircle) {
        wrapper.classList.add("hidden");
      }
    });

    showSubMenuItems(clickedWrapper);

    requestAnimationFrame(() => {
      // LAST
      const last = clickedWrapper.getBoundingClientRect();

      // INVERT
      const x = first.left - last.left;
      const y = first.top - last.top;

      clickedWrapper.style.transition = "none";
      clickedWrapper.style.transform = `translate(${x}px, ${y}px)`;

      // PLAY
      requestAnimationFrame(() => {
        clickedWrapper.style.transition = "transform 1000ms ease-in-out";
        clickedWrapper.style.transform = "";
      });
    });
  }, 600);
};

talicoCircle.forEach((circle) => {
  circle.addEventListener("click", openMainLetter);
});
menuButton.forEach((button) => {
  button.addEventListener("click", showAllLetters);
});
