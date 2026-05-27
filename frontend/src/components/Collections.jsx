import heroOne from "../assets/images/ankara-2.jpg";
import heroTwo from "../assets/images/6a0773a378d641dbadc8e20d9656e08a~tplv-fhlh96nyum-crop-webp_2048_2048.webp";
import heroThree from "../assets/images/d5e5a4c397e32d70ff3a22725be8b8af.jpg";
import heroFour from "../assets/images/IMG_4323.webp";

import collectionBanner from "../assets/images/collection-banner.png";

import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Vestido Ankara Real",
    category: "Vestido Premium",
    price: "XAF 80.000",
    image: heroOne,
  },
  {
    id: 2,
    name: "Herencia Dorada",
    category: "Alta Costura",
    price: "XAF 15.000",
    image: heroTwo,
  },
  {
    id: 3,
    name: "Conjunto Élite",
    category: "Colección Exclusiva",
    price: "XAF 108.000",
    image: heroThree,
  },
  {
    id: 4,
    name: "Elegancia Africana",
    category: "Diseño Personalizado",
    price: "XAF 15.000",
    image: heroFour,
  },
];

export default function FeaturedProducts() {
  return (
    <section className="bg-[#F8F4EC]">

      {/* HERO BANNER */}
      <div
        className="
          relative
          h-[75vh]
          overflow-hidden
        "
      >

        <img
          src={collectionBanner}
          alt="Colección Adang Couture"
          className="
            h-full
            w-full
            object-cover
          "
        />

        {/* OVERLAY */}
        <div
          className="
            absolute
            inset-0
            bg-gradient-to-r
            from-black/70
            via-black/25
            to-black/10
          "
        />

        {/* CONTENT */}
        <div
          className="
            absolute
            inset-0
            flex
            items-center
          "
        >

          <div
            className="
              mx-auto
              w-full
              max-w-7xl
              px-6
            "
          >

            <p
              className="
                text-[11px]
                uppercase
                tracking-[0.35em]
                text-[#D3A65A]
              "
            >
              Colección Exclusiva
            </p>

            <h1
              className="
                mt-6
                max-w-[700px]
                font-serif
                text-6xl
                leading-[0.9]
                tracking-tight
                text-white
                lg:text-8xl
              "
            >
              Alta Costura
              Africana
            </h1>

            <p
              className="
                mt-8
                max-w-[520px]
                text-lg
                leading-9
                text-white/75
              "
            >
              Diseños confeccionados artesanalmente
              para mujeres que buscan exclusividad,
              elegancia y presencia.
            </p>

          </div>

        </div>

      </div>

      {/* TOP FILTER BAR */}
      <div
        className="
          sticky
          top-[92px]
          z-20
          border-b
          border-black/5
          bg-[#F8F4EC]/95
          backdrop-blur-md
        "
      >

        <div
          className="
            mx-auto
            flex
            max-w-7xl
            flex-wrap
            items-center
            justify-between
            gap-6
            px-6
            py-6
          "
        >

          {/* FILTERS */}
          <div className="flex flex-wrap gap-3">

            {[
              "Todo",
              "Alta Costura",
              "Vestidos",
              "Premium",
              "Editorial",
              "Personalizados",
            ].map((item) => (
              <button
                key={item}
                className="
                  border
                  border-black/10
                  px-5
                  py-3
                  text-[11px]
                  uppercase
                  tracking-[0.18em]
                  text-adang-zesty-green
                  transition-all
                  duration-300
                  hover:bg-adang-zesty-green
                  hover:text-white
                "
              >
                {item}
              </button>
            ))}

          </div>

          {/* RESULTS */}
          <p
            className="
              text-[11px]
              uppercase
              tracking-[0.2em]
              text-adang-text-secondary
            "
          >
            Mostrando 12 diseños
          </p>

        </div>

      </div>

      {/* COLLECTION INFO */}
      <div
        className="
          mx-auto
          flex
          max-w-7xl
          flex-col
          items-start
          justify-between
          gap-10
          px-6
          py-20
          lg:flex-row
          lg:items-end
        "
      >

        <div>

          <p
            className="
              text-[11px]
              uppercase
              tracking-[0.32em]
              text-adang-fruity-orange
            "
          >
            Atelier Adang
          </p>

          <h2
            className="
              mt-5
              font-serif
              text-5xl
              leading-none
              tracking-tight
              text-adang-zesty-green
              lg:text-6xl
            "
          >
            Diseños
            Exclusivos
          </h2>

        </div>

        <p
          className="
            max-w-[520px]
            text-base
            leading-8
            text-adang-text-secondary
          "
        >
          Cada pieza es confeccionada con precisión,
          materiales premium y detalles inspirados
          en la elegancia africana contemporánea.
        </p>

      </div>

      {/* PRODUCTS GRID */}
      <div
        className="
          mx-auto
          grid
          max-w-7xl
          grid-cols-1
          gap-8
          px-6
          pb-24
          md:grid-cols-2
          xl:grid-cols-4
        "
      >

        {products.map((product) => (
          <div
            key={product.id}
            className="group"
          >

            {/* IMAGE */}
            <div
              className="
                relative
                overflow-hidden
                rounded-[2rem]
                bg-adang-soft-beige
              "
            >

              <img
                src={product.image}
                alt={product.name}
                className="
                  h-[520px]
                  w-full
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-105
                "
              />

              {/* OVERLAY */}
              <div
                className="
                  absolute
                  inset-0
                  bg-black/0
                  transition-all
                  duration-500
                  group-hover:bg-black/10
                "
              />

              {/* ACTIONS */}
              <div
                className="
                  absolute
                  bottom-6
                  left-1/2
                  flex
                  -translate-x-1/2
                  translate-y-10
                  items-center
                  gap-3
                  opacity-0
                  transition-all
                  duration-500
                  group-hover:translate-y-0
                  group-hover:opacity-100
                "
              >

                <button
                  className="
                    bg-white
                    px-6
                    py-3
                    text-[11px]
                    uppercase
                    tracking-[0.18em]
                    text-adang-zesty-green
                    transition-all
                    duration-300
                    hover:bg-adang-zesty-green
                    hover:text-white
                  "
                >
                  Ver diseño
                </button>

                <button
                  className="
                    border
                    border-white/20
                    bg-white/10
                    px-6
                    py-3
                    text-[11px]
                    uppercase
                    tracking-[0.18em]
                    text-white
                    backdrop-blur-sm
                    transition-all
                    duration-300
                    hover:bg-white
                    hover:text-black
                  "
                >
                  Comprar
                </button>

              </div>

            </div>

            {/* INFO */}
            <div className="pt-5">

              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.18em]
                  text-adang-fruity-orange
                "
              >
                {product.category}
              </p>

              <h3
                className="
                  mt-2
                  text-2xl
                  text-adang-zesty-green
                "
              >
                {product.name}
              </h3>

              <p
                className="
                  mt-3
                  text-sm
                  uppercase
                  tracking-[0.14em]
                  text-adang-text-secondary
                "
              >
                {product.price}
              </p>

            </div>

          </div>
        ))}

      </div>

      {/* PAGINATION */}
      <div
        className="
          flex
          items-center
          justify-center
          gap-3
          pb-24
        "
      >

        <button
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            border
            border-black/8
            text-adang-zesty-green
            transition-all
            duration-300
            hover:bg-adang-zesty-green
            hover:text-white
          "
        >
          ←
        </button>

        {[1, 2, 3].map((page) => (
          <button
            key={page}
            className={`
              flex
              h-12
              min-w-[48px]
              items-center
              justify-center
              rounded-full
              px-5
              text-[12px]
              transition-all
              duration-300
              ${
                page === 1
                  ? "bg-adang-zesty-green text-white"
                  : "border border-black/8 text-adang-zesty-green hover:bg-adang-zesty-green hover:text-white"
              }
            `}
          >
            {page}
          </button>
        ))}

        <button
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            border
            border-black/8
            text-adang-zesty-green
            transition-all
            duration-300
            hover:bg-adang-zesty-green
            hover:text-white
          "
        >
          →
        </button>

      </div>

      {/* CTA SECTION */}
      <div
        className="
          border-t
          border-black/5
          py-24
        "
      >

        <div
          className="
            mx-auto
            flex
            max-w-5xl
            flex-col
            items-center
            px-6
            text-center
          "
        >

          <p
            className="
              text-[11px]
              uppercase
              tracking-[0.35em]
              text-adang-fruity-orange
            "
          >
            Diseños Personalizados
          </p>

          <h2
            className="
              mt-6
              font-serif
              text-5xl
              leading-tight
              text-adang-zesty-green
            "
          >
            Creamos piezas únicas
            para ocasiones especiales
          </h2>

          <p
            className="
              mt-8
              max-w-2xl
              text-base
              leading-8
              text-adang-text-secondary
            "
          >
            Nuestro atelier confecciona diseños exclusivos
            adaptados a tu estilo, medidas y esencia.
          </p>

          <Link to="/contacto">

            <button
              className="
                mt-10
                bg-adang-zesty-green
                px-10
                py-5
                text-[12px]
                uppercase
                tracking-[0.22em]
                text-white
                transition-all
                duration-300
                hover:bg-adang-fruity-orange
              "
            >
              Solicitar diseño
            </button>

          </Link>

        </div>

      </div>

    </section>
  );
}