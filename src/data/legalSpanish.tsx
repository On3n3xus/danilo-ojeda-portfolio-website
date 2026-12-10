import { emailAddress } from "./brokerageContact";

const emailLink = <a href={`mailto:${emailAddress}`}>{emailAddress}</a>;

export const legalSpanish = {
  privacy: {
    label: "Política de privacidad",
    summary: "Cómo se trata tu información cuando visitas el portafolio de Danilo Ojeda o te comunicas con él sobre bienes raíces comerciales.",
    sections: [
      {
        id: "scope",
        title: "Alcance",
        content: <p>Esta política explica cómo Danilo Ojeda trata la información cuando visitas daniloojeda.com, propones un inmueble que cumple los criterios de un cliente o te comunicas con él por correo electrónico o teléfono sobre bienes raíces comerciales.</p>,
      },
      {
        id: "information",
        title: "Información que se recopila",
        content: <>
          <h3>Cuando visitas el sitio</h3>
          <p>Los servicios de alojamiento y seguridad pueden procesar tu dirección IP, datos del navegador y del dispositivo, las páginas solicitadas, la página de procedencia, la hora de las solicitudes e información sobre errores.</p>
          <h3>Cuando te comunicas con Danilo</h3>
          <p>El formulario para proponer un inmueble solicita la dirección de la propiedad, la superficie en pies cuadrados, el precio solicitado, la ocupación actual y tu correo de contacto. También puedes añadir notas. Al seleccionar «Enviar los datos de la propiedad», el sitio envía estos datos a una función de Vercel que usa Resend para mandarlos por correo a {emailLink}. Se incluye tu correo para que Danilo pueda responderte.</p>
          <p>Si el sitio no puede confirmar el envío, conserva los datos en pantalla y ofrece la opción de abrir un correo con los datos ya incluidos. Se abrirá un borrador en tu aplicación de correo para que puedas revisarlo y enviarlo. Los demás enlaces de correo o teléfono abren la aplicación correspondiente.</p>
        </>,
      },
      {
        id: "analytics",
        title: "Estadísticas del sitio",
        content: <>
          <p>Vercel Web Analytics ayuda a Danilo a entender qué páginas visita la gente y cómo encuentra el sitio. Puede recopilar la URL de la página, la página de procedencia, la hora de la visita, datos del navegador y del dispositivo y una ubicación aproximada. Según Vercel, la medición de visitantes usa un identificador de corta duración sin cookies de terceros.</p>
          <p>El sitio registra un evento de envío exitoso después de que el servicio de correo acepta la solicitud. El evento no incluye los valores de ningún campo del formulario. Los intentos fallidos y los correos enviados mediante la opción alternativa no generan este evento. Puedes consultar la <a href="https://vercel.com/docs/analytics/privacy-policy">documentación de privacidad de Vercel Web Analytics</a>.</p>
        </>,
      },
      {
        id: "uses",
        title: "Uso de la información",
        content: <p>Danilo usa los datos de tu consulta para evaluar si el inmueble cumple los criterios de un cliente y hacer el seguimiento que corresponda. Los datos del sitio y sus estadísticas ayudan a mantenerlo en funcionamiento, protegerlo, resolver errores y entender qué páginas y funciones utilizan los visitantes.</p>,
      },
      {
        id: "providers",
        title: "Proveedores de servicios y enlaces externos",
        content: <>
          <p>Vercel aloja el sitio y procesa las solicitudes del formulario y las estadísticas. Resend se encarga del envío directo de los correos del formulario. Tu proveedor de correo o teléfono y los proveedores del destinatario procesan los mensajes y las llamadas que tú decidas realizar.</p>
          <p>Cuando sigues un enlace a una fuente inmobiliaria, un crédito fotográfico, WYN Group o un perfil social, ese sitio recibe tu visita. La información que compartas allí se rige por su propia política de privacidad.</p>
        </>,
      },
      {
        id: "sharing",
        title: "Divulgación y venta de información",
        content: <p>Danilo no vende información personal. Puede compartir información con proveedores que prestan servicios para el sitio y las comunicaciones, con asesores profesionales cuando sea necesario, con un sucesor en caso de transferencia del negocio o con las autoridades cuando lo exija la ley o sea necesario para proteger derechos y seguridad.</p>,
      },
      {
        id: "retention",
        title: "Conservación y seguridad",
        content: <p>Las propuestas de inmuebles pueden conservarse como correspondencia por correo electrónico durante el tiempo razonablemente necesario para responder, hacer seguimiento, resolver controversias y cumplir las obligaciones aplicables. Los proveedores pueden aplicar otros plazos de conservación. Evita incluir documentos confidenciales o datos personales sensibles en el formulario y en los primeros correos.</p>,
      },
      {
        id: "choices",
        title: "Solicitudes de privacidad",
        content: <p>Según dónde vivas, podrías tener derecho a acceder a tus datos personales, corregirlos, eliminarlos, recibir una copia u oponerte a ciertos tratamientos o restringirlos. Para presentar una solicitud, escribe a {emailLink}. Es posible que se te pida verificar tu identidad.</p>,
      },
      {
        id: "children",
        title: "Menores de edad",
        content: <p>Este portafolio profesional está dirigido a adultos. Danilo no recopila a sabiendas datos personales de menores de 13 años. Si crees que un menor compartió información mediante un enlace de contacto, escribe a {emailLink} para que se revise el caso.</p>,
      },
      {
        id: "changes",
        title: "Actualizaciones y contacto",
        content: <p>Esta política puede cambiar cuando haya cambios en el sitio o sus proveedores. La fecha de actualización indica la revisión más reciente. Envía tus preguntas sobre privacidad a {emailLink}.</p>,
      },
    ],
  },
  terms: {
    label: "Condiciones de uso",
    summary: "Condiciones para utilizar el portafolio de bienes raíces comerciales de Danilo Ojeda, sus estudios de propiedades y sus enlaces de contacto.",
    sections: [
      {
        id: "acceptance",
        title: "Uso de este sitio",
        content: <p>Estas condiciones rigen el uso de daniloojeda.com. Al usar el sitio, aceptas estas condiciones y la <a href="/es/privacy">Política de privacidad</a>.</p>,
      },
      {
        id: "purpose",
        title: "Estudios de propiedades",
        content: <>
          <p>El portafolio de Danilo Ojeda analiza inmuebles comerciales de las Ciudades Gemelas a partir de registros públicos y materiales publicados sobre cada propiedad. Cada estudio indica sus fuentes, las preguntas que examina y la fecha del análisis.</p>
          <p>Los estudios ofrecen información general. Antes de tomar una decisión sobre una operación, confirma los datos actuales del inmueble, su disponibilidad, los supuestos financieros y los requisitos legales con las partes pertinentes. Leer un estudio o usar un enlace de contacto no crea una relación de representación ni asesoría.</p>
        </>,
      },
      {
        id: "acceptable-use",
        title: "Uso permitido",
        content: <p>Puedes utilizar el portafolio para evaluaciones personales o comerciales lícitas. No interfieras con el sitio, intentes acceder sin autorización, sobrecargues sus servicios, compartas material malicioso ni uses sus contenidos de manera engañosa.</p>,
      },
      {
        id: "ownership",
        title: "Propiedad y créditos",
        content: <p>Los textos y diseños originales pertenecen a sus respectivos titulares. Los nombres de los inmuebles, las fotografías y los materiales de terceros están sujetos a los derechos de sus titulares. Respeta las condiciones de licencia y atribución que acompañan a los materiales acreditados. Para otros usos que excedan lo permitido por la ley, solicita permiso al titular de los derechos.</p>,
      },
      {
        id: "submissions",
        title: "Mensajes y propuestas",
        content: <>
          <p>Usa el formulario para proponer un inmueble que cumpla los criterios de un cliente. Proporciona datos exactos que tengas permiso para compartir. Evita incluir información confidencial de terceros, credenciales o datos personales sensibles en el formulario o en los correos posteriores. Conservas la titularidad de los materiales que compartes.</p>
          <p>Una confirmación de envío significa que el servicio de correo aceptó la solicitud para su entrega. Al proponer un inmueble, invitas a Danilo a revisarlo y darle seguimiento si corresponde. La propuesta no crea una relación de intermediación inmobiliaria ni compromete a ninguna de las partes a realizar una operación. Si el formulario no puede confirmar el envío, puedes usar la opción de correo con los datos ya incluidos para contactar directamente a Danilo.</p>
        </>,
      },
      {
        id: "third-parties",
        title: "Enlaces externos",
        content: <p>Los registros de propiedades, las publicaciones de prensa, los sitios de agencias inmobiliarias y los perfiles sociales están a cargo de sus respectivos titulares. Su contenido, disponibilidad y condiciones pueden cambiar independientemente de este portafolio.</p>,
      },
      {
        id: "availability",
        title: "Disponibilidad y cambios",
        content: <p>El sitio y estas condiciones pueden actualizarse periódicamente. Algunas funciones o contenidos pueden modificarse o retirarse. Si sigues usando el sitio después de una actualización, aceptas las condiciones revisadas.</p>,
      },
      {
        id: "disclaimers",
        title: "Exclusión de garantías",
        content: <p>En la medida en que lo permita la ley, el sitio y su contenido se ofrecen según su disponibilidad, sin garantías de exactitud, disponibilidad, comerciabilidad, idoneidad para un propósito determinado, titularidad o ausencia de infracción de derechos de terceros. El análisis de un inmueble no garantiza su rendimiento futuro.</p>,
      },
      {
        id: "liability",
        title: "Limitación de responsabilidad",
        content: <p>En la medida en que lo permita la ley, Danilo Ojeda no será responsable por daños indirectos, incidentales, especiales, consecuentes, ejemplares o punitivos, lucro cesante, pérdida de datos o interrupciones del negocio que surjan del uso del sitio, su contenido o sus enlaces externos. Se mantiene la responsabilidad que exija la legislación aplicable.</p>,
      },
      {
        id: "law",
        title: "Ley aplicable",
        content: <p>Estas condiciones se rigen por las leyes de Minnesota, sin aplicar sus normas sobre conflictos de leyes. Las controversias relacionadas con el sitio se presentarán ante un tribunal estatal o federal con jurisdicción en Minnesota, salvo que la legislación aplicable exija otra cosa. Si alguna disposición no se puede hacer cumplir, el resto de las condiciones seguirá vigente.</p>,
      },
      {
        id: "contact",
        title: "Contacto",
        content: <p>Si tienes preguntas sobre estas condiciones o el uso de los materiales del portafolio, escribe a {emailLink}.</p>,
      },
    ],
  },
};
