
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logos/logo.svg";

import {
  Search,
  User,
  ShoppingBag,
} from "lucide-react";

export default function HeaderShop() {

  const location = useLocation();

  const navItems = [
    {
      name: "Inicio",
      path: "/",
    },
    {
      name: "Tienda",
      path: "/tienda",
    },
    {
      name: "Colecciones",
      path: "/collections",
    },
    {
      name: "Sobre Nosotros",
      path: "/sobre-nosotros",
    },
    {
      name: "Contacto",
      path: "/contact",
    },
  ];

  return (
    <header
      className="
        sticky
        top-0
        z-50
        w-full
        border-b
        border-black/5
        bg-white/95
        backdrop-blur-md
      "
    >

      <div
        className="
          mx-auto
          flex
          h-[92px]
          max-w-[1600px]
          items-center
          justify-between
          px-8
          lg:px-14
        "
      >

        {/* LEFT */}
        <div className="flex items-center gap-16">

          {/* LOGO */}
          <Link to="/">

            <img
              src={logo}
              alt="Adang Couture"
              className="
                h-[56px]
                w-auto
                object-contain
              "
            />

          </Link>

          {/* NAV */}
          <nav
            className="
              hidden
              items-center
              gap-10
              lg:flex
            "
          >

            {navItems.map((item) => {

              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    relative
                    text-[12px]
                    uppercase
                    tracking-[0.24em]
                    transition-all
                    duration-300
                    hover:text-adang-fruity-orange
                    ${
                      isActive
                        ? "text-adang-zesty-green"
                        : "text-adang-zesty-green/70"
                    }
                  `}
                >

                  {item.name}

                  {/* ACTIVE LINE */}
                  {isActive && (
                    <span
                      className="
                        absolute
                        -bottom-3
                        left-0
                        h-[2px]
                        w-full
                        bg-adang-fruity-orange
                      "
                    />
                  )}

                </Link>
              );
            })}

          </nav>

        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-5">

          {/* SEARCH */}
          <button
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              border
              border-black/8
              text-adang-zesty-green
              transition-all
              duration-300
              hover:border-adang-fruity-orange
              hover:text-adang-fruity-orange
            "
          >
            <Search size={18} />
          </button>

          {/* ACCOUNT */}
          <button
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              border
              border-black/8
              text-adang-zesty-green
              transition-all
              duration-300
              hover:border-adang-fruity-orange
              hover:text-adang-fruity-orange
            "
          >
            <User size={18} />
          </button>

          {/* CART */}
          <button
            className="
              relative
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              border
              border-black/8
              text-adang-zesty-green
              transition-all
              duration-300
              hover:border-adang-fruity-orange
              hover:text-adang-fruity-orange
            "
          >

            <ShoppingBag size={18} />

            {/* COUNT */}
            <span
              className="
                absolute
                -right-1
                -top-1
                flex
                h-5
                w-5
                items-center
                justify-center
                rounded-full
                bg-adang-fruity-orange
                text-[9px]
                font-medium
                text-white
              "
            >
              2
            </span>

          </button>

        </div>

      </div>

    </header>
  );
}
