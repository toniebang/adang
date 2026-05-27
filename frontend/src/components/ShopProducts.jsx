import productOne from "../assets/images/fashion-2.png";
import productTwo from "../assets/images/model.png";
import productThree from "../assets/images/model-2.png";
import productFour from "../assets/images/model-2.png";
import productFive from "../assets/images/blue.png";
import productSix from "../assets/images/atelier-1.png";

const products = [
  {
    id: 1,
    name: "Vestido Imperial Ankara",
    category: "Alta Costura",
    price: "XAF 85.000",
    image: productOne,
  },
  {
    id: 2,
    name: "Elegancia Azul",
    category: "Colección Privada",
    price: "XAF 120.000",
    image: productTwo,
  },
  {
    id: 3,
    name: "Conjunto Atelier",
    category: "Diseño Exclusivo",
    price: "XAF 95.000",
    image: productThree,
  },
  {
    id: 4,
    name: "Herencia Africana",
    category: "Edición Premium",
    price: "XAF 78.000",
    image: productFour,
  },
  {
    id: 5,
    name: "Vestido Royal Essence",
    category: "Alta Costura",
    price: "XAF 135.000",
    image: productFive,
  },
  {
    id: 6,
    name: "Colección Ébano",
    category: "Diseño Personalizado",
    price: "XAF 110.000",
    image: productSix,
  },
];

export default function ShopProducts() {
  return (
    <section className="bg-white py-24">

      {/* HEADER */}
      <div
        className="
          mx-auto
          mb-20
          flex
          max-w-[1600px]
          flex-col
          items-start
          justify-between
          gap-10
          px-6
          lg:flex-row
          lg:items-end
        "
      >

        {/* LEFT */}
        <div>

          <p
            className="
              text-[11px]
              uppercase
              tracking-[0.32em]
              text-adang-fruity-orange
            "
          >
            Boutique Adang
          </p>

          <h2
            className="
              mt-5
              font-serif
              text-6xl
              leading-none
              tracking-tight
              text-adang-zesty-green
            "
          >
            Diseños Exclusivos
          </h2>

        </div>

        {/* FILTERS */}
        <div
          className="
            flex
            flex-wrap
            gap-4
          "
        >

          {[
            "Todo",
            "Alta Costura",
            "Vestidos",
            "Colecciones",
            "Premium",
          ].map((item) => (
            <button
              key={item}
              className="
                border
                border-black/8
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
              {item}
            </button>
          ))}

        </div>

      </div>

      {/* PRODUCTS GRID */}
      <div
        className="
          mx-auto
          grid
          max-w-[1600px]
          grid-cols-1
          gap-x-8
          gap-y-16
          px-6
          sm:grid-cols-2
          xl:grid-cols-3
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
                  h-[700px]
                  w-full
                  object-cover
                  transition-transform
                  duration-[1800ms]
                  group-hover:scale-105
                "
              />

              {/* OVERLAY */}
              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/20
                  via-transparent
                  to-transparent
                  opacity-0
                  transition-all
                  duration-500
                  group-hover:opacity-100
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
                    py-4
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
                    border-white/30
                    bg-white/10
                    px-6
                    py-4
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
            <div className="pt-7">

              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.24em]
                  text-adang-fruity-orange
                "
              >
                {product.category}
              </p>

              <div
                className="
                  mt-4
                  flex
                  items-end
                  justify-between
                  gap-4
                "
              >

                <h3
                  className="
                    font-serif
                    text-3xl
                    leading-tight
                    text-adang-zesty-green
                  "
                >
                  {product.name}
                </h3>

                <p
                  className="
                    whitespace-nowrap
                    text-sm
                    uppercase
                    tracking-[0.16em]
                    text-adang-text-secondary
                  "
                >
                  {product.price}
                </p>

              </div>

            </div>

          </div>
        ))}

      </div>

      {/* PAGINATION */}
<div
  className="
    mt-24
    flex
    items-center
    justify-center
    gap-3
  "
>

  {/* PREVIOUS */}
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
      text-sm
      text-adang-zesty-green
      transition-all
      duration-300
      hover:bg-adang-zesty-green
      hover:text-white
    "
  >
    ←
  </button>

  {/* PAGE 1 */}
  <button
    className="
      flex
      h-12
      min-w-[48px]
      items-center
      justify-center
      rounded-full
      bg-adang-zesty-green
      px-5
      text-[12px]
      font-medium
      text-white
    "
  >
    1
  </button>

  {/* PAGE 2 */}
  <button
    className="
      flex
      h-12
      min-w-[48px]
      items-center
      justify-center
      rounded-full
      border
      border-black/8
      px-5
      text-[12px]
      text-adang-zesty-green
      transition-all
      duration-300
      hover:bg-adang-zesty-green
      hover:text-white
    "
  >
    2
  </button>

  {/* PAGE 3 */}
  <button
    className="
      flex
      h-12
      min-w-[48px]
      items-center
      justify-center
      rounded-full
      border
      border-black/8
      px-5
      text-[12px]
      text-adang-zesty-green
      transition-all
      duration-300
      hover:bg-adang-zesty-green
      hover:text-white
    "
  >
    3
  </button>

  {/* DOTS */}
  <span
    className="
      px-2
      text-adang-text-secondary
    "
  >
    ...
  </span>

  {/* PAGE 8 */}
  <button
    className="
      flex
      h-12
      min-w-[48px]
      items-center
      justify-center
      rounded-full
      border
      border-black/8
      px-5
      text-[12px]
      text-adang-zesty-green
      transition-all
      duration-300
      hover:bg-adang-zesty-green
      hover:text-white
    "
  >
    8
  </button>

  {/* NEXT */}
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
      text-sm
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

    </section>
  );
}