import HeaderShop from "../components/HeaderShop";
import Footer from "../components/Footer";

import {
  Mail,
  Phone,
  MapPin,
  Camera,
} from "lucide-react";

const ContactPage = () => {
  return (
    <>
      <HeaderShop />

      <main className="bg-[#F8F4EC]">

        {/* CONTACT SECTION */}
        <section className="pt-32 pb-24">

          <div
            className="
              mx-auto
              grid
              max-w-7xl
              grid-cols-1
              gap-20
              px-6
              lg:grid-cols-2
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
                Hablemos
              </p>

              <h2
                className="
                  mt-5
                  font-serif
                  text-5xl
                  leading-tight
                  text-adang-zesty-green
                "
              >
                Diseñamos piezas
                exclusivas para
                mujeres únicas
              </h2>

              <p
                className="
                  mt-8
                  max-w-[520px]
                  text-base
                  leading-9
                  text-adang-text-secondary
                "
              >
                Nuestro atelier está disponible para
                ayudarte con pedidos personalizados,
                colaboraciones editoriales y consultas
                sobre nuestras colecciones.
              </p>

              {/* INFO */}
              <div className="mt-14 flex flex-col gap-10">

                {/* PHONE */}
                <div className="flex items-start gap-5">

                  <div
                    className="
                      flex
                      h-14
                      w-14
                      items-center
                      justify-center
                      rounded-full
                      bg-adang-zesty-green
                      text-white
                    "
                  >
                    <Phone size={20} />
                  </div>

                  <div>

                    <p
                      className="
                        text-[11px]
                        uppercase
                        tracking-[0.25em]
                        text-adang-fruity-orange
                      "
                    >
                      Teléfono
                    </p>

                    <p
                      className="
                        mt-3
                        text-lg
                        text-adang-zesty-green
                      "
                    >
                      +240 555 000 000
                    </p>

                  </div>

                </div>

                {/* EMAIL */}
                <div className="flex items-start gap-5">

                  <div
                    className="
                      flex
                      h-14
                      w-14
                      items-center
                      justify-center
                      rounded-full
                      bg-adang-zesty-green
                      text-white
                    "
                  >
                    <Mail size={20} />
                  </div>

                  <div>

                    <p
                      className="
                        text-[11px]
                        uppercase
                        tracking-[0.25em]
                        text-adang-fruity-orange
                      "
                    >
                      Correo
                    </p>

                    <p
                      className="
                        mt-3
                        text-lg
                        text-adang-zesty-green
                      "
                    >
                      info@adangcouture.com
                    </p>

                  </div>

                </div>

                {/* LOCATION */}
                <div className="flex items-start gap-5">

                  <div
                    className="
                      flex
                      h-14
                      w-14
                      items-center
                      justify-center
                      rounded-full
                      bg-adang-zesty-green
                      text-white
                    "
                  >
                    <MapPin size={20} />
                  </div>

                  <div>

                    <p
                      className="
                        text-[11px]
                        uppercase
                        tracking-[0.25em]
                        text-adang-fruity-orange
                      "
                    >
                      Ubicación
                    </p>

                    <p
                      className="
                        mt-3
                        max-w-[300px]
                        text-lg
                        leading-8
                        text-adang-zesty-green
                      "
                    >
                      Malabo, Guinea Ecuatorial
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* FORM */}
            <div
              className="
                rounded-[2.5rem]
                bg-white
                p-10
                shadow-[0_30px_80px_rgba(0,0,0,0.06)]
                lg:p-14
              "
            >

              <p
                className="
                  text-[11px]
                  uppercase
                  tracking-[0.32em]
                  text-adang-fruity-orange
                "
              >
                Formulario de contacto
              </p>

              <h3
                className="
                  mt-5
                  font-serif
                  text-4xl
                  text-adang-zesty-green
                "
              >
                Envíanos un mensaje
              </h3>

              <form className="mt-12 flex flex-col gap-8">

                {/* NAME */}
                <div>

                  <label
                    className="
                      text-[11px]
                      uppercase
                      tracking-[0.2em]
                      text-adang-text-secondary
                    "
                  >
                    Nombre completo
                  </label>

                  <input
                    type="text"
                    placeholder="Tu nombre"
                    className="
                      mt-4
                      h-16
                      w-full
                      border-b
                      border-black/10
                      bg-transparent
                      px-1
                      text-adang-zesty-green
                      outline-none
                      transition-all
                      duration-300
                      focus:border-adang-fruity-orange
                    "
                  />

                </div>

                {/* EMAIL */}
                <div>

                  <label
                    className="
                      text-[11px]
                      uppercase
                      tracking-[0.2em]
                      text-adang-text-secondary
                    "
                  >
                    Correo electrónico
                  </label>

                  <input
                    type="email"
                    placeholder="correo@ejemplo.com"
                    className="
                      mt-4
                      h-16
                      w-full
                      border-b
                      border-black/10
                      bg-transparent
                      px-1
                      text-adang-zesty-green
                      outline-none
                      transition-all
                      duration-300
                      focus:border-adang-fruity-orange
                    "
                  />

                </div>

                {/* SUBJECT */}
                <div>

                  <label
                    className="
                      text-[11px]
                      uppercase
                      tracking-[0.2em]
                      text-adang-text-secondary
                    "
                  >
                    Asunto
                  </label>

                  <input
                    type="text"
                    placeholder="Consulta o servicio"
                    className="
                      mt-4
                      h-16
                      w-full
                      border-b
                      border-black/10
                      bg-transparent
                      px-1
                      text-adang-zesty-green
                      outline-none
                      transition-all
                      duration-300
                      focus:border-adang-fruity-orange
                    "
                  />

                </div>

                {/* MESSAGE */}
                <div>

                  <label
                    className="
                      text-[11px]
                      uppercase
                      tracking-[0.2em]
                      text-adang-text-secondary
                    "
                  >
                    Mensaje
                  </label>

                  <textarea
                    rows={5}
                    placeholder="Escribe tu mensaje..."
                    className="
                      mt-4
                      w-full
                      resize-none
                      border-b
                      border-black/10
                      bg-transparent
                      px-1
                      py-4
                      text-adang-zesty-green
                      outline-none
                      transition-all
                      duration-300
                      focus:border-adang-fruity-orange
                    "
                  />

                </div>

                {/* BUTTON */}
                <button
                  className="
                    mt-6
                    w-fit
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
                  Enviar mensaje
                </button>

              </form>

            </div>

          </div>

        </section>

        {/* SOCIAL CTA */}
        <section className="pb-24">

          <div
            className="
              mx-auto
              flex
              max-w-5xl
              flex-col
              items-center
              rounded-[2.5rem]
              bg-adang-zesty-green
              px-10
              py-20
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
                bg-white/10
                text-white
              "
            >
              <Camera size={28} />
            </div>

            <p
              className="
                mt-8
                text-[11px]
                uppercase
                tracking-[0.32em]
                text-[#D3A65A]
              "
            >
              Síguenos
            </p>

            <h2
              className="
                mt-6
                max-w-[700px]
                font-serif
                text-5xl
                leading-tight
                text-white
              "
            >
              Descubre nuevas
              colecciones y editoriales
            </h2>

            <p
              className="
                mt-8
                max-w-2xl
                text-base
                leading-9
                text-white/70
              "
            >
              Sigue el universo visual de Adang Couture
              y mantente al día con nuestras piezas
              exclusivas y campañas editoriales.
            </p>

            <button
              className="
                mt-10
                border
                border-white/20
                bg-white/10
                px-8
                py-5
                text-[11px]
                uppercase
                tracking-[0.2em]
                text-white
                backdrop-blur-sm
                transition-all
                duration-300
                hover:bg-white
                hover:text-adang-zesty-green
              "
            >
              Seguir en Instagram
            </button>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
};

export default ContactPage;