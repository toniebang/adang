import heroMain from "../assets/images/hero.png";
import heroCardOne from "../assets/images/co.png";
import heroCardTwo from "../assets/images/co.png";

import logo from "../assets/logos/logo.svg";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">

      {/* MAIN BACKGROUND */}
      <img
        src={heroMain}
        alt="Adang Couture"
        className="
          absolute
          inset-0
          h-full
          w-full
          object-cover
          brightness-[0.98]
          contrast-[1.08]
          saturate-[1.05]
        "
      />

      {/* CINEMATIC OVERLAY */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-black/80
          via-black/25
          to-black/5
        "
      />

      {/* LIGHT GLOW */}
      <div
        className="
          absolute
          left-[-10%]
          top-1/2
          h-[700px]
          w-[700px]
          -translate-y-1/2
          rounded-full
          bg-[#D3A65A]/10
          blur-[140px]
        "
      />

      {/* CONTENT */}
      <div
        className="
          relative
          z-10
          mx-auto
          flex
          h-full
          max-w-[1700px]
          items-center
          justify-between
          px-8
          lg:px-20
        "
      >

        {/* LEFT SIDE */}
        <div className="max-w-[650px]">

          {/* LABEL */}
          <p
            className="
              mb-8
              text-[11px]
              uppercase
              tracking-[0.38em]
              text-[#D3A65A]
            "
          >
            Casa de moda africana de lujo
          </p>

          {/* LOGO */}
          <div className="flex items-left">

            <img
              src={logo}
              alt="Adang Couture"
              className="
                h-[250px]
                w-auto
                object-contain
                brightness-0
                invert
              "
            />

          </div>

          {/* DESCRIPTION */}
          <p
            className="
              mt-10
              max-w-[520px]
              text-[1.08rem]
              leading-9
              text-white/75
            "
          >
            Diseños exclusivos inspirados en la elegancia
            africana contemporánea, confeccionados para
            mujeres que desean destacar con sofisticación
            y autenticidad.
          </p>

          {/* BUTTONS */}
          <div className="mt-14 flex flex-wrap gap-5">

            <button
              className="
                bg-[#D3A65A]
                px-10
                py-5
                text-[12px]
                uppercase
                tracking-[0.22em]
                text-white
                shadow-[0_20px_60px_rgba(211,166,90,0.35)]
                transition-all
                duration-500
                hover:scale-[1.03]
                hover:bg-[#c7923e]
              "
            >
              Ver colección
            </button>

            <button
              className="
                border
                border-white/20
                bg-white/5
                px-10
                py-5
                text-[12px]
                uppercase
                tracking-[0.22em]
                text-white
                backdrop-blur-sm
                transition-all
                duration-500
                hover:bg-white
                hover:text-black
              "
            >
              Diseños personalizados
            </button>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div
          className="
            relative
            hidden
            h-full
            w-[650px]
            lg:block
          "
        >

          {/* BACK CARD */}
          <div
            className="
              absolute
              right-[40px]
              top-[140px]
              overflow-hidden
              rounded-[2rem]
              border
              border-white/10
              bg-white/5
              shadow-[0_40px_120px_rgba(0,0,0,0.45)]
              backdrop-blur-sm
            "
          >

            <img
              src={heroCardTwo}
              alt="Editorial de Moda"
              className="
                h-[520px]
                w-[320px]
                object-cover
                brightness-[0.92]
              "
            />

          </div>

          {/* FRONT CARD */}
          <div
            className="
              absolute
              right-[-40px]
              top-[60px]
              overflow-hidden
              rounded-[2rem]
              border
              border-white/10
              bg-white/5
              shadow-[0_40px_120px_rgba(0,0,0,0.45)]
              backdrop-blur-sm
            "
          >

            <img
              src={heroCardOne}
              alt="Moda de Lujo"
              className="
                h-[760px]
                w-[420px]
                object-cover
              "
            />

            {/* OVERLAY */}
            <div
              className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black/45
                via-transparent
                to-transparent
              "
            />

            {/* TEXT */}
            <div className="absolute bottom-10 left-10">

              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.3em]
                  text-[#D3A65A]
                "
              >
                Colección Editorial
              </p>

              <h3
                className="
                  mt-4
                  font-serif
                  text-4xl
                  leading-tight
                  text-white
                "
              >
                Elegancia
                <br />
                Africana Moderna
              </h3>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}