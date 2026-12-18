// ─────────────────────────────────────────────────────────────────────────────
// CONVOCATORIA: TEXTOS DE /sumate
//
// La página es PERMANENTE. No se despublica cuando se cubren los puestos: tiene
// dos modos y se pasa de uno a otro cambiando `BUSQUEDA_ABIERTA`.
//
//   true   CON BÚSQUEDA ACTIVA. Cartel lleno en terracota ("Búsqueda abierta")
//          y la bajada invita: "Buscamos psiquiatras…".
//   false  SIN BÚSQUEDAS ACTIVAS. Cartel delineado en gris ("Sin búsquedas
//          activas"), la bajada describe en vez de convocar ("Trabajamos
//          con…") y debajo del cartel se aclara que igual se reciben
//          postulaciones. Así la página sigue juntando candidaturas
//          espontáneas en vez de quedar vieja o desaparecer.
//
// El modo también cambia lo que se ve al compartir el link (WhatsApp, etc.):
// la descripción y la imagen. Eso está en src/seo/pages.js y toma este mismo
// valor, así que no hay que tocar nada más.
//
// Cada texto entre comillas se edita libremente. Las listas son un renglón por
// ítem: para sumar uno, se agrega otra línea con su coma al final.
// ─────────────────────────────────────────────────────────────────────────────

export const BUSQUEDA_ABIERTA = false;

export const ESTADO = {
  abierta: 'Búsqueda abierta',
  cerrada: 'Sin búsquedas activas',
  // Sólo sin búsquedas, debajo del cartel. Sin esta línea, el formulario de
  // más abajo parece cerrado y deja de llegar gente.
  notaCerrada: 'Igual podés dejarnos tu postulación: la tenemos en cuenta para las próximas.',
};

export const HERO = {
  antetitulo: 'Para psiquiatras y residentes de psiquiatría',
  // Dos líneas, cortadas a propósito: "la experiencia se transmite" tiene que
  // leerse junta. Si se deja al navegador, dónde parte depende del ancho.
  titulo: [
    ['Sumate a un equipo donde'],
    ['la experiencia ', { acento: 'se transmite' }, '.'],
  ],
  // Una por modo. Va justo arriba del cartel: sin búsquedas, un "Buscamos"
  // lo contradiría. Si se cambia algo del resto de la frase, cambiarlo en las dos.
  bajada: {
    abierta:
      'Buscamos psiquiatras y residentes de psiquiatría desde segundo año para atender pacientes derivados por la institución. Vas a llevar tus propios tratamientos, con ateneos quincenales y la dirección clínica de dos psiquiatras con más de treinta años de práctica.',
    cerrada:
      'Trabajamos con psiquiatras y residentes de psiquiatría desde segundo año, que atienden pacientes derivados por la institución. Vas a llevar tus propios tratamientos, con ateneos quincenales y la dirección clínica de dos psiquiatras con más de treinta años de práctica.',
  },
};

export const DIRECCION = {
  antetitulo: 'La dirección clínica',
  // El título afirma qué ES el respaldo. Antes decía "no es una marca lo que
  // respalda", y abrir por la negación obliga a leer dos frases para entender
  // de qué se trata.
  titulo: [
    'Dos psiquiatras con treinta años de práctica, ',
    { acento: 'atentas' },
    ' a la tuya.',
  ],
  parrafos: [
    'Claudia Heller y Amanda Villaverde dirigen clínicamente el equipo. Las dos se formaron en hospitales universitarios, enseñaron durante años en la Facultad de Medicina y siguen ejerciendo. Participan de los ateneos, discuten los casos complejos con el equipo y sostienen el criterio clínico con el que se trabaja.',
    'Psiquiatrix es un equipo clínico, no una plataforma que consigue pacientes. Acá se ejerce acompañado: la formación no se interrumpe, sigue en los ateneos y en la discusión de casos, y vas a formar parte de eso.',
  ],
  puntos: [
    'Ateneos quincenales, con todo el equipo y las directoras.',
    'Las decisiones clínicas complejas se analizan y se consensúan en equipo.',
    'Vas a acompañar la continuidad de cada tratamiento y ver cómo evoluciona en el tiempo.',
  ],
  cierre:
    'Todos los tratamientos se llevan bajo la dirección clínica de Claudia Heller y Amanda Villaverde.',
};

// Responde la primera pregunta que se hace un residente al leer esto: si puede
// hacerlo mientras cursa. Antes la página no la contestaba, y lo único que
// decía de horarios ("cuanto más amplia, mejor") estaba escrito desde lo que
// necesita la institución: se leía como que piden mucho.
export const COMIENZO = {
  antetitulo: 'Cómo se empieza',
  titulo: 'La incorporación es gradual.',
  puntos: [
    'Empezás con pocos pacientes y sumás horas a medida que te integrás a la forma de trabajo del equipo.',
    'Los casos se asignan según la experiencia de cada profesional. Nadie recibe un paciente que exceda su formación.',
    'No necesitás dedicación exclusiva: en el equipo hay profesionales que además ejercen en hospitales y en consultorio propio.',
    'Los días y los horarios los acordamos con vos, para que entren donde te sirvan: la residencia, el hospital, tu consultorio.',
    'Los horarios se planifican con varios meses de anticipación: sabés de antemano cuál es tu compromiso y los pacientes pueden agendar sus consultas con tiempo.',
  ],
};

export const TRABAJO = {
  antetitulo: 'Cómo se trabaja',
  // El título estaba en negativo ("de lo que no te vas a tener que ocupar") y
  // los puntos también. Se enuncian como lo que la persona recibe, que es lo
  // que realmente son: ejercer sin tener que montar un consultorio.
  titulo: 'Vos atendés. Lo demás ya está resuelto.',
  puntos: [
    'Los pacientes te llegan derivados por la institución.',
    'Atendés desde donde estés: la modalidad es enteramente online.',
    'Te brindamos las herramientas para gestionar turnos e historias clínicas.',
    'De la facturación y del cobro al paciente se ocupa la institución.',
    'Cobrás por consulta, cada quince días, con actualización por IPC cada cuatro meses.',
  ],
};

export const PERFIL = {
  antetitulo: 'A quién buscamos',
  // Afirmativo y sin comparar. El título anterior ponía la antigüedad en el
  // centro para después restarle valor, y sonaba raro viniendo de quien
  // justamente ofrece experiencia.
  titulo: ['Nos interesa ', { acento: 'cómo' }, ' atendés.'],
  intro:
    'Buscamos profesionales que ejerzan una psiquiatría cercana: con tiempo real para cada paciente, con un vínculo que se sostiene y con ganas de seguir formándose.',
  requisitos: [
    'Título de médico/a especialista en Psiquiatría, o certificado de residencia en Psiquiatría o curso superior a partir del segundo año.',
    'Matrícula habilitante vigente, nacional o provincial.',
    'Monotributo vigente.',
    'Seguro de mala praxis.',
    'Buena conexión a internet.',
    'Disponibilidad horaria para sostener un día y un horario fijos por semana.',
  ],
  // Dicho sin vueltas: el problema real de la institución es que los
  // profesionales se van cuando consiguen algo mejor pago. Decirlo de entrada
  // no espanta a quien viene a formarse; sí filtra a quien viene de paso.
  cierre:
    'Buscamos vínculos largos: los tratamientos que se sostienen en el tiempo son los que mejor funcionan.',
};

export const NO_ES = {
  antetitulo: 'Qué no es',
  // El titulo anterior --'para que no perdamos tiempo'-- insinuaba que quien
  // lee podria ser una perdida de tiempo. La seccion hace lo contrario: le
  // ahorra a la otra persona una entrevista que no iba a ningun lado.
  titulo: 'Preferimos decirlo antes.',
  puntos: [
    'No hacemos psicoterapia. La atención es psiquiátrica.',
    'No trabajamos con obras sociales ni prepagas.',
    'No somos una plataforma de turnos: hay un equipo detrás, y se espera que participes de él.',
  ],
};

// Los dos links al resto del sitio, al final de la página. No son navegación
// de cortesía: la página le promete al candidato que "los pacientes te llegan
// derivados por la institución", y esa es la afirmación de la que más depende
// que tenga agenda. /psicologos es la prueba de que existe. Los rótulos están
// escritos desde el lugar del candidato, que no es paciente ni psicólogo: los
// del menú ("Soy paciente" / "Soy psicólogo/a") lo tratarían como si se
// hubiera equivocado de página.
export const SITIO = {
  antetitulo: 'El resto del sitio',
  titulo: 'Lo que ve un paciente y lo que ve quien deriva.',
  links: [
    { texto: 'Cómo se presenta el equipo a los pacientes', a: '/' },
    { texto: 'Cómo trabajamos con los psicólogos que derivan', a: '/psicologos' },
  ],
};

export const POSTULACION = {
  antetitulo: 'Postulación',
  // Una sola instrucción y una sola acción. Antes convivían cuatro
  // invitaciones distintas --escribinos, contanos, mandanos el CV por mail, el
  // botón-- y competían entre sí: quien lee tiene que saber exactamente qué se
  // espera que haga.
  titulo: 'Contanos de vos.',
  bajada:
    'Decinos en qué instancia de tu formación estás y qué te interesa de esta modalidad de trabajo. Con eso alcanza para empezar a conversar.',
  // OJO: esta frase es una promesa chica y muy visible. Quien se postula y no
  // recibe respuesta lo cuenta. Si no se va a poder cumplir, se saca.
  promesa: 'Respondemos todas las postulaciones.',
  // El mail NO se muestra salvo que el envío falle. Ofrecido de entrada, parte
  // de la gente lo elige y el formulario --con su CV y su confirmación
  // automática-- deja de servir para lo que se hizo. Apareciendo sólo cuando
  // hace falta, es una salida y no una alternativa.
  nota: 'Si sigue sin andar, mandanos tu postulación por mail a',
  mailCv: 'psiquiatrix.online@gmail.com',
};

// Las opciones del desplegable de formación. El orden va de más a menos
// avanzado, que es como se presenta alguien.
export const INSTANCIAS = [
  'Especialista en Psiquiatría',
  'Curso superior',
  'Residencia — 4.º año',
  'Residencia — 3.º año',
  'Residencia — 2.º año',
  'Otra',
];
