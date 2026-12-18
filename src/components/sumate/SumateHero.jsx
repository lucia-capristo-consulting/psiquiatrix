import { motion } from 'framer-motion';
import { fadeUp, stagger, sectionTransition, inViewProps } from '../../motion';
import { HERO, ESTADO, BUSQUEDA_ABIERTA } from '../../contenido/sumate';
import Frase from './Frase';

/**
 * El cartel de estado es lo que vuelve permanente a esta página. Cuando se
 * cubren los puestos no hay que despublicarla: se cambia BUSQUEDA_ABIERTA a
 * false en src/contenido/sumate.js y sigue en pie, recibiendo candidaturas
 * espontáneas, en vez de quedar desactualizada. Con el modo cambian el
 * cartel, la bajada y la nota de debajo del cartel (ver sumate.js).
 */
export default function SumateHero() {
  return (
    <section className="bg-bone border-b border-linen">
      <motion.div
        {...inViewProps}
        variants={stagger(0.1)}
        className="mx-auto max-w-[1280px] px-6 lg:px-14 pt-24 pb-20 lg:pt-32 lg:pb-24"
      >
        <motion.div
          variants={fadeUp}
          transition={sectionTransition}
          className="flex items-center gap-3 mb-8"
        >
          <span className="w-6 h-px bg-accent" />
          <span className="eyebrow text-accent">{HERO.antetitulo}</span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          transition={sectionTransition}
          className="font-serif text-[44px] md:text-[60px] lg:text-[68px] leading-[1.05] tracking-[-0.028em] text-graphite font-normal m-0 max-w-[960px]"
        >
          <Frase texto={HERO.titulo} />
        </motion.h1>

        <motion.p
          variants={fadeUp}
          transition={sectionTransition}
          className="mt-8 max-w-[620px] text-[16px] md:text-[17px] leading-[1.65] text-graphite m-0"
        >
          {BUSQUEDA_ABIERTA ? HERO.bajada.abierta : HERO.bajada.cerrada}
        </motion.p>

        <motion.div variants={fadeUp} transition={sectionTransition} className="mt-10">
          {/* Con busqueda abierta el cartel va lleno, no delineado: es la
              informacion que mas rapido tiene que llegar de toda la pagina.
              Cerrada baja a un tono neutro, para informar sin llamar: el gris
              lo dan el borde y el punto. La letra va en graphite y no en
              taupe porque taupe sobre bone no llega al contraste minimo para
              texto chico (4,2 a 1; hace falta 4,5). */}
          <span
            className={`inline-flex items-center gap-2.5 px-5 py-3 mono-tag uppercase ${
              BUSQUEDA_ABIERTA
                ? 'bg-accent text-bone shadow-card'
                : 'border border-linen text-graphite'
            }`}
          >
            <span
              aria-hidden
              className={`w-[7px] h-[7px] rounded-full ${
                BUSQUEDA_ABIERTA ? 'bg-bone' : 'bg-mute'
              }`}
            />
            {BUSQUEDA_ABIERTA ? ESTADO.abierta : ESTADO.cerrada}
          </span>
          {!BUSQUEDA_ABIERTA && (
            <p className="mt-4 mb-0 max-w-[620px] text-[15px] leading-[1.6] text-graphite">
              {ESTADO.notaCerrada}
            </p>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
