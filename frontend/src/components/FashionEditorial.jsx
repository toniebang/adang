import fashionOne from "../assets/images/blue.png";
import fashionTwo from "../assets/images/model-bluer.png";
import fashionThree from "../assets/images/model-2.png";
import fashionFour from "../assets/images/fashion-2.png";

export default function FashionEditorial() {
  return (
    <section className="w-full">

      <div
        className="
          grid
          grid-cols-1
          gap-0
          lg:grid-cols-2
        "
      >

        {/* LEFT SIDE */}
        <div
          className="
            grid
            h-[100vh]
            grid-cols-[1.2fr_0.8fr]
            overflow-hidden
          "
        >

          {/* LARGE LEFT IMAGE */}
          <div
            className="
              group
              relative
              overflow-hidden
            "
          >

            <img
              src={fashionOne}
              alt="Editorial de Moda"
              className="
                h-full
                w-full
                object-cover
                brightness-[0.94]
                contrast-[1.05]
                saturate-[1.05]
                transition-transform
                duration-[2500ms]
                group-hover:scale-105
              "
            />

            {/* OVERLAY */}
            <div
              className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black/35
                via-transparent
                to-transparent
              "
            />

            {/* TEXT */}
            <div className="absolute bottom-8 left-8">

              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.28em]
                  text-white/80
                "
              >
                Adang Couture
              </p>

              <h3
                className="
                  mt-3
                  font-serif
                  text-4xl
                  text-white
                "
              >
                Elegancia Premium
              </h3>

            </div>

          </div>

          {/* RIGHT STACK */}
          <div
            className="
              grid
              grid-rows-2
            "
          >

            {/* TOP IMAGE */}
            <div
              className="
                group
                relative
                overflow-hidden
              "
            >

              <img
                src={fashionTwo}
                alt="Editorial de Lujo"
                className="
                  h-full
                  w-full
                  object-cover
                  brightness-[0.94]
                  contrast-[1.05]
                  saturate-[1.08]
                  transition-transform
                  duration-[2500ms]
                  group-hover:scale-105
                "
              />

              {/* OVERLAY */}
              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/35
                  via-transparent
                  to-transparent
                "
              />

            </div>

            {/* BOTTOM IMAGE */}
            <div
              className="
                group
                relative
                overflow-hidden
              "
            >

              <img
                src={fashionThree}
                alt="Alta Costura Africana"
                className="
                  h-full
                  w-full
                  object-cover
                  brightness-[0.94]
                  contrast-[1.05]
                  saturate-[1.08]
                  transition-transform
                  duration-[2500ms]
                  group-hover:scale-105
                "
              />

              {/* OVERLAY */}
              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/35
                  via-transparent
                  to-transparent
                "
              />

            </div>

          </div>

        </div>

        {/* RIGHT SIDE BIG IMAGE */}
        <div
          className="
            group
            relative
            h-[100vh]
            overflow-hidden
          "
        >

          <img
            src={fashionFour}
            alt="Moda de Lujo"
            className="
              h-full
              w-full
              object-cover
              brightness-[0.92]
              contrast-[1.06]
              saturate-[1.08]
              transition-transform
              duration-[2500ms]
              group-hover:scale-105
            "
          />

          {/* OVERLAY */}
          <div
            className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black/40
              via-transparent
              to-transparent
            "
          />

          {/* TEXT */}
          <div className="absolute bottom-14 left-14">

            <p
              className="
                text-[10px]
                uppercase
                tracking-[0.32em]
                text-white/80
              "
            >
              Colección Exclusiva
            </p>

            <h2
              className="
                mt-4
                max-w-[600px]
                font-serif
                text-6xl
                leading-tight
                text-white
              "
            >
              Diseños creados
              para mujeres
              elegantes
            </h2>

          </div>

        </div>

      </div>

    </section>
  );
}