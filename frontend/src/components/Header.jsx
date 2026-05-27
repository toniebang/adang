
import { Link } from "react-router-dom";
import logo from "../assets/logos/logo.svg";


import {
  House,
  ShoppingBag,
} from "lucide-react";

export default function Header() {
  return (
    <header
      className="
        absolute
        left-0
        top-0
        z-50
        w-full
      "
    >

      <div
        className="
          mx-auto
          flex
          max-w-7xl
          items-center
          justify-between
          px-6
          py-8
        "
      >

        {/* LEFT NAV */}
        <nav
          className="
            hidden
            items-center
            gap-10
            lg:flex
          "
        >

          <Link
            to="/"
            href="/"
            
            className="
              text-[12px]
              uppercase
              tracking-[0.22em]
              text-white
              transition-all
              duration-300
              hover:text-adang-tangerine-shine
            "
          >
            Inicio
          </Link>

          <Link
            to="/collections"
            href="/collections"
            className="
              text-[12px]
              uppercase
              tracking-[0.22em]
              text-white
              transition-all
              duration-300
              hover:text-adang-tangerine-shine
            "
          >
            Colecciones
          </Link>

          <a
            href="/tienda"
            className="
              text-[12px]
              uppercase
              tracking-[0.22em]
              text-white
              transition-all
              duration-300
              hover:text-adang-tangerine-shine
            "
          >
            Tienda
          </a>

        </nav>

        {/* Home icon
        <div className="flex items-center justify-center">

          <House className="h-6 w-6 text-white" />

        </div> */}

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-6">

          <nav
            className="
              hidden
              items-center
              gap-10
              lg:flex
            "
          >

            <a
              href="/sobre-nosotros"
              className="
                text-[12px]
                uppercase
                tracking-[0.22em]
                text-white
                transition-all
                duration-300
                hover:text-adang-tangerine-shine
              "
            >
              Sobre Nosotros
            </a>

            <a
              href="/contact"
              className="
                text-[12px]
                uppercase
                tracking-[0.22em]
                text-white
                transition-all
                duration-300
                hover:text-adang-tangerine-shine
              "
            >
              Contacto
            </a>

          </nav>

          {/* CTA */}
          <button
            className="
              border
              border-white/20
              bg-white/10
              px-6
              py-3
              text-[11px]
              uppercase
              tracking-[0.2em]
              text-white
              backdrop-blur-sm
              transition-all
              duration-300
              hover:bg-white
              hover:text-black
            "
          >
            Reservar cita
          </button>

        </div>

      </div>

    </header>
  );
}
