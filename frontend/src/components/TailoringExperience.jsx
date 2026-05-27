
import atelierImage from "../assets/images/model.png";

const steps = [
  {
    id: "01",
    title: "Consulta",
    description:
      "Conocemos tu estilo, esencia y el diseño que deseas crear.",
  },
  {
    id: "02",
    title: "Diseño",
    description:
      "Seleccionamos telas, cortes y detalles exclusivos para tu pieza.",
  },
  {
    id: "03",
    title: "Confección",
    description:
      "Creamos cada diseño cuidadosamente con acabados premium.",
  },
];

export default function TailoringExperience() {
  return (
    <section className="bg-adang-sunlit-glow py-32">

      <div
        className="
          mx-auto
          grid
          max-w-7xl
          grid-cols-1
          items-center
          gap-20
          px-6
          lg:grid-cols-2
        "
      >

        {/* IMAGE SIDE */}
        <div
          className="
            group
            relative
            overflow-hidden
            rounded-[2.5rem]
          "
        >

          <img
            src={atelierImage}
            alt="Adang Atelier"
            className="
              h-[820px]
              w-full
              object-cover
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
              from-black/20
              via-transparent
              to-transparent
            "
          />

        </div>

        {/* CONTENT SIDE */}
        <div>

          {/* LABEL */}
          <p
            className="
              text-[11px]
              uppercase
              tracking-[0.32em]
              text-adang-fruity-orange
            "
          >
            Experiencia Couture
          </p>

          {/* TITLE */}
          <h2
            className="
              mt-6
              font-serif
              text-6xl
              leading-[1]
              tracking-tight
              text-adang-zesty-green
            "
          >
            Diseños hechos
            <br />
            exclusivamente
            <br />
            para ti.
          </h2>

          {/* DESCRIPTION */}
          <p
            className="
              mt-8
              max-w-xl
              text-base
              leading-9
              text-adang-text-secondary
            "
          >
            Cada pieza es desarrollada cuidadosamente
            para reflejar elegancia, identidad y lujo
            artesanal en cada detalle.
          </p>

          {/* STEPS */}
          <div className="mt-14 space-y-10">

            {steps.map((step) => (
              <div
                key={step.id}
                className="
                  flex
                  gap-6
                  border-b
                  border-adang-zesty-green/10
                  pb-8
                "
              >

                {/* NUMBER */}
                <span
                  className="
                    font-serif
                    text-4xl
                    text-adang-fruity-orange
                  "
                >
                  {step.id}
                </span>

                {/* CONTENT */}
                <div>

                  <h3
                    className="
                      text-2xl
                      text-adang-zesty-green
                    "
                  >
                    {step.title}
                  </h3>

                  <p
                    className="
                      mt-3
                      max-w-md
                      text-sm
                      leading-7
                      text-adang-text-secondary
                    "
                  >
                    {step.description}
                  </p>

                </div>

              </div>
            ))}

          </div>

          {/* CTA */}
          <div className="mt-14 flex flex-wrap gap-5">

            <button
              className="
                bg-adang-zesty-green
                px-10
                py-5
                text-[12px]
                uppercase
                tracking-[0.2em]
                text-white
                transition-all
                duration-300
                hover:bg-adang-fruity-orange
              "
            >
              Reservar cita
            </button>

            <button
              className="
                border
                border-adang-zesty-green
                px-10
                py-5
                text-[12px]
                uppercase
                tracking-[0.2em]
                text-adang-zesty-green
                transition-all
                duration-300
                hover:bg-adang-zesty-green
                hover:text-white
              "
            >
              Diseño personalizado
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}
