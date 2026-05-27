import fabricOne from "../assets/images/fabric-1.png";
import fabricTwo from "../assets/images/fabric-2.png";
import fabricThree from "../assets/images/fabric-3.png";
import fabricFour from "../assets/images/fabric-2.png";
import fabricFive from "../assets/images/fabric-3.png";
import fabricSix from "../assets/images/fabric-1.png";

const fabrics = [
  {
    id: 1,
    name: "Ankara Luxe",
    price: "$18.000",
    image: fabricOne,
  },
  {
    id: 2,
    name: "Velvet Royal",
    price: "$24.000",
    image: fabricTwo,
  },
  {
    id: 3,
    name: "Lino Premium",
    price: "$16.000",
    image: fabricThree,
  },
  {
    id: 4,
    name: "Silk Essence",
    price: "$28.000",
    image: fabricFour,
  },
  {
    id: 5,
    name: "Golden Texture",
    price: "$22.000",
    image: fabricFive,
  },
  {
    id: 6,
    name: "Couture Print",
    price: "$19.000",
    image: fabricSix,
  },
];

export default function FabricCollection() {
  return (
    <section className="overflow-hidden bg-adang-sunlit-glow py-20">

      {/* HEADER */}
      <div className="mx-auto mb-10 flex max-w-7xl items-end justify-between px-6">

        <div>

          <p
            className="
              text-[11px]
              uppercase
              tracking-[0.25em]
              text-adang-fruity-orange
            "
          >
            Materiales Exclusivos
          </p>

          <h2
            className="
              mt-3
              font-serif
              text-4xl
              tracking-tight
              text-adang-zesty-green
            "
          >
            Telas Premium
          </h2>

        </div>

        <button
          className="
            hidden
            items-center
            gap-3
            text-[12px]
            uppercase
            tracking-[0.18em]
            text-adang-zesty-green
            transition-all
            duration-300
            hover:text-adang-fruity-orange
            lg:flex
          "
        >
          Ver todas

          <span>→</span>
        </button>

      </div>

   {/* SCROLLABLE ROW */}
<div
  className="
    flex
    justify-center
    gap-4
    overflow-x-auto
    px-6
    pb-2
    scroll-smooth
    scrollbar-hide
  "
>

  {fabrics.map((fabricItem) => (
    <div
      key={fabricItem.id}
      className="
        group
        min-w-[135px]
        max-w-[135px]
        flex-shrink-0
        cursor-pointer
      "
    >

      {/* IMAGE */}
      <div
        className="
          relative
          aspect-square
          overflow-hidden
          rounded-md
          bg-adang-soft-beige
        "
      >

        <img
          src={fabricItem.image}
          alt={fabricItem.name}
          className="
            h-full
            w-full
            object-cover
            transition-transform
            duration-500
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
            duration-300
            group-hover:bg-black/5
          "
        />

      </div>

      {/* INFO */}
      <div className="pt-2 text-center">

        <h3
          className="
            truncate
            text-[13px]
            text-adang-zesty-green
          "
        >
          {fabricItem.name}
        </h3>

        <p
          className="
            mt-1
            text-[9px]
            uppercase
            tracking-[0.12em]
            text-adang-text-secondary
          "
        >
          {fabricItem.price} / metro
        </p>

      </div>

    </div>
  ))}

</div>

    </section>
  );
}