
import {
  Scissors,
  Gem,
  Shirt,
  Truck,
} from "lucide-react";

export default function HeroFeatures() {
  return (
    <section className="w-full bg-adang-zesty-green">
      <div
        className="
          grid
          grid-cols-1
          lg:grid-cols-4
        "
      >

        {/* ITEM */}
        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            border-white/10
            px-10
            py-14
            text-center
            lg:border-r
          "
        >
          <div
            className="
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              border
              border-white/20
            "
          >
            <Scissors
              size={26}
              className="text-adang-tangerine-shine"
              strokeWidth={1.8}
            />
          </div>

          <h3
            className="
              mt-6
              text-[13px]
              uppercase
              tracking-[0.22em]
              text-white
            "
          >
            Hecho a Mano
          </h3>

          <p
            className="
              mt-4
              max-w-[240px]
              text-sm
              leading-7
              text-white/70
            "
          >
            Cada pieza es confeccionada
            con dedicación y detalle.
          </p>
        </div>

        {/* ITEM */}
        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            border-white/10
            px-10
            py-14
            text-center
            lg:border-r
          "
        >
          <div
            className="
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              border
              border-white/20
            "
          >
            <Gem
              size={26}
              className="text-adang-tangerine-shine"
              strokeWidth={1.8}
            />
          </div>

          <h3
            className="
              mt-6
              text-[13px]
              uppercase
              tracking-[0.22em]
              text-white
            "
          >
            Telas Premium
          </h3>

          <p
            className="
              mt-4
              max-w-[240px]
              text-sm
              leading-7
              text-white/70
            "
          >
            Materiales seleccionados
            cuidadosamente para cada diseño.
          </p>
        </div>

        {/* ITEM */}
        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            border-white/10
            px-10
            py-14
            text-center
            lg:border-r
          "
        >
          <div
            className="
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              border
              border-white/20
            "
          >
            <Shirt
              size={26}
              className="text-adang-tangerine-shine"
              strokeWidth={1.8}
            />
          </div>

          <h3
            className="
              mt-6
              text-[13px]
              uppercase
              tracking-[0.22em]
              text-white
            "
          >
            Diseños a Medida
          </h3>

          <p
            className="
              mt-4
              max-w-[240px]
              text-sm
              leading-7
              text-white/70
            "
          >
            Creamos piezas únicas
            adaptadas a tu esencia.
          </p>
        </div>

        {/* ITEM */}
        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            px-10
            py-14
            text-center
          "
        >
          <div
            className="
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              border
              border-white/20
            "
          >
            <Truck
              size={26}
              className="text-adang-tangerine-shine"
              strokeWidth={1.8}
            />
          </div>

          <h3
            className="
              mt-6
              text-[13px]
              uppercase
              tracking-[0.22em]
              text-white
            "
          >
            Envíos Seguros
          </h3>

          <p
            className="
              mt-4
              max-w-[240px]
              text-sm
              leading-7
              text-white/70
            "
          >
            Envíos rápidos y seguros
            a todo el país.
          </p>
        </div>

      </div>
    </section>
  );
}
