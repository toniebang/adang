
import logo from "../assets/logos/logo.svg";

import {
  House,
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-adang-zesty-green text-white">

      {/* MAIN FOOTER */}
      <div
        className="
          mx-auto
          grid
          max-w-7xl
          grid-cols-1
          gap-16
          px-6
          py-24
          lg:grid-cols-4
        "
      >

        {/* BRAND */}
        <div>

          {/* LOGO */}
          <img
            src={logo}
            alt="Adang Couture"
            className="
              h-[85px]
              w-auto
              object-contain
              brightness-0
              invert
            "
          />

          <p
            className="
              mt-6
              max-w-sm
              text-sm
              leading-8
              text-white/70
            "
          >
            Diseños exclusivos confeccionados para
            resaltar elegancia, identidad y lujo
            artesanal en cada detalle.
          </p>

          {/* SOCIALS */}
          <div className="mt-8 flex items-center gap-4">

            <a
              href="#"
              className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-full
                border
                border-white/15
                transition-all
                duration-300
                hover:bg-white
                hover:text-adang-zesty-green
              "
            >
              <House size={18} />
            </a>

            <a
              href="#"
              className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-full
                border
                border-white/15
                transition-all
                duration-300
                hover:bg-white
                hover:text-adang-zesty-green
              "
            >
              <ShoppingBag size={18} />
            </a>

          </div>

        </div>

        {/* SHOP */}
        <div>

          <h3
            className="
              text-[13px]
              uppercase
              tracking-[0.22em]
              text-adang-tangerine-shine
            "
          >
            Tienda
          </h3>

          <div className="mt-8 flex flex-col gap-5">

            <a
              href="#"
              className="
                text-sm
                text-white/70
                transition-colors
                duration-300
                hover:text-white
              "
            >
              Vestidos
            </a>

            <a
              href="#"
              className="
                text-sm
                text-white/70
                transition-colors
                duration-300
                hover:text-white
              "
            >
              Alta Costura
            </a>

            <a
              href="#"
              className="
                text-sm
                text-white/70
                transition-colors
                duration-300
                hover:text-white
              "
            >
              Telas Premium
            </a>

            <a
              href="#"
              className="
                text-sm
                text-white/70
                transition-colors
                duration-300
                hover:text-white
              "
            >
              Diseños Personalizados
            </a>

          </div>

        </div>

        {/* COMPANY */}
        <div>

          <h3
            className="
              text-[13px]
              uppercase
              tracking-[0.22em]
              text-adang-tangerine-shine
            "
          >
            Empresa
          </h3>

          <div className="mt-8 flex flex-col gap-5">

            <a
              href="#"
              className="
                text-sm
                text-white/70
                transition-colors
                duration-300
                hover:text-white
              "
            >
              Sobre Nosotros
            </a>

            <a
              href="#"
              className="
                text-sm
                text-white/70
                transition-colors
                duration-300
                hover:text-white
              "
            >
              Editorial
            </a>

            <a
              href="#"
              className="
                text-sm
                text-white/70
                transition-colors
                duration-300
                hover:text-white
              "
            >
              Contacto
            </a>

            <a
              href="#"
              className="
                text-sm
                text-white/70
                transition-colors
                duration-300
                hover:text-white
              "
            >
              Política de Privacidad
            </a>

          </div>

        </div>

        {/* CONTACT */}
        <div>

          <h3
            className="
              text-[13px]
              uppercase
              tracking-[0.22em]
              text-adang-tangerine-shine
            "
          >
            Contacto
          </h3>

          <div className="mt-8 flex flex-col gap-6">

            <div className="flex items-start gap-4">

              <Phone
                size={18}
                className="mt-1 text-adang-tangerine-shine"
              />

              <p className="text-sm text-white/70">
                +240 555 000 000
              </p>

            </div>

            <div className="flex items-start gap-4">

              <Mail
                size={18}
                className="mt-1 text-adang-tangerine-shine"
              />

              <p className="text-sm text-white/70">
                info@adangcouture.com
              </p>

            </div>

            <div className="flex items-start gap-4">

              <MapPin
                size={18}
                className="mt-1 text-adang-tangerine-shine"
              />

              <p className="max-w-xs text-sm leading-7 text-white/70">
                Malabo, Guinea Ecuatorial
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10">

        <div
          className="
            mx-auto
            flex
            max-w-7xl
            flex-col
            items-center
            justify-between
            gap-4
            px-6
            py-8
            text-center
            lg:flex-row
          "
        >

          <p
            className="
              text-[11px]
              uppercase
              tracking-[0.18em]
              text-white/50
            "
          >
            © 2026 Adang Couture. Todos los derechos reservados.
          </p>

          <p
            className="
              text-[11px]
              uppercase
              tracking-[0.18em]
              text-white/50
            "
          >
            Elegancia · Precisión · Exclusividad
          </p>

        </div>

      </div>

    </footer>
  );
}
