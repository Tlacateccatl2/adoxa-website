// Support and "Delete your data". Menu names are the app's own (src/i18n in the app repo). 1.0 has no shields, so none are mentioned.
const mail = '<a href="mailto:contact@martifexlabs.com">contact@martifexlabs.com</a>';
export const help = {
  en: {
    support: {
      eyebrow: 'Support', title: 'How can we help?', lede: `Most answers are below. If yours isn’t, write to ${mail}, in English or Spanish. We reply within two business days.`,
      desc: 'Help with Adoxa: Premium, moving to a new phone, reminders, your data and how to reach us.',
      groups: [
        ['Premium', [
          ['How do I cancel?', '<p>In the store you bought it from. In Adoxa, <b>You → Subscription → Manage subscription</b> opens the right page.</p><ul><li><b>iPhone:</b> Settings, your name, Subscriptions, Adoxa, Cancel Subscription.</li><li><b>Android:</b> Play Store, your profile picture, Payments &amp; subscriptions, Subscriptions, Adoxa, Cancel subscription.</li></ul><p>Cancel at least 24 hours before the period ends. Premium stays on until then. Deleting the app does not cancel it.</p>'],
          ['I paid, but Premium isn’t on', '<p>Go to <b>You → Subscription → Restore purchases</b>, using the same Apple or Google account you bought with. If the store says the payment is pending, Premium starts once it confirms.</p>'],
          ['Can I get a refund?', `<p>Apple handles App Store refunds at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. For Google Play, ask Google or write to us with your order number.</p>`],
          ['Prices didn’t load', '<p>The app couldn’t reach the store. Check your connection and try again. Nothing is charged until you confirm in the store’s own screen.</p>'],
          ['I have a code', '<p>Tap <b>Have a code?</b> on the Premium screen. iPhone opens Apple’s code screen, and Android opens Google Play’s.</p>'],
        ]],
        ['Your phone', [
          ['How do I move to a new phone?', '<p>On the old phone, go to <b>You → Privacy &amp; data → Back up to a file</b>. It’s plain text with your birthday and history, so keep it somewhere only you can open.</p><p>On the new phone, tap <b>Restore from a backup</b> on the first screen. Then use <b>Restore purchases</b> if you have Premium.</p>'],
          ['Does it sync between devices?', '<p>No. There’s no account and no cloud. Everything lives on the phone you use it on.</p>'],
          ['I don’t get reminders', '<p>Check that notifications are allowed for Adoxa in your phone’s settings, then look at <b>You → Notifications</b>. During quiet hours, only the habit reminders you set inside them come through.</p>'],
          ['Why can’t I continue after my birthday?', '<p>Adoxa is for ages 13 and up.</p>'],
        ]],
        ['Your data', [
          ['What do you know about me?', '<p>Very little. Your birthday, name, habits and phone time stay on your phone. If you say yes to sharing usage stats or crash reports, they come to us under a random ID. The <a href="/privacy">privacy policy</a> has the details.</p>'],
          ['How do I delete everything?', '<p>In the app, in about a minute. <a href="/delete-data">Here are the steps</a>.</p>'],
        ]],
      ],
      still: 'Still stuck?', stillP: 'Tell us your phone model, the app version (You → About) and what happened. A screenshot helps.', write: 'Write to us',
      security: 'Found a security problem? Use the subject “Security”, and please give us time to fix it before sharing it.',
    },
    del: {
      eyebrow: 'Your data', title: 'Delete your data', lede: 'Adoxa has no account, so there’s nothing to close. Your data is on your phone, and you can delete it there.',
      desc: 'How to delete your Adoxa data from your phone, and how to ask us to delete usage stats and crash reports.',
      steps: ['Open Adoxa and go to <b>You → Privacy &amp; data</b>.', 'Tap <b>Delete all data</b>.', 'Confirm with <b>Delete everything</b>. This can’t be undone.'],
      sections: [
        ['What gets deleted', '<p>Your birthday, country, name and numbers. Your habits, check-ins and streaks. Your companions, focus sessions, notifications and settings.</p><p>If you want a copy first, use <b>Back up to a file</b> on the same screen.</p>'],
        ['If you shared usage stats or crash reports', `<p>They’re only sent if you said yes. The app opens an email to us with your analytics ID, already written. Send it, and we delete that data within 30 days.</p><p>You can also write to ${mail} with the ID shown in <b>You → Privacy &amp; data</b>. We need it because nothing else links that data to you, so copy it before you delete the app.</p>`],
        ['What this doesn’t do', '<ul><li>It doesn’t cancel Premium. <a href="/support">Cancel it in your store</a>.</li><li>It doesn’t remove purchase records, which Apple, Google and RevenueCat keep, some of them because tax law requires it.</li><li>It doesn’t remove copies in your own iCloud or Google backup, or backup files you saved.</li></ul>'],
      ],
    },
    site: ['about-this-website', 'About this website', `<p>The policy above covers the app. This website, adoxa.app, does less:</p><ul><li>The birthday, country and phone time you enter on the home page are used in your browser to draw your calendar. They aren’t sent to us or saved. The image you download is made on your device.</li><li>There are no accounts, no analytics and no advertising cookies.</li><li>Cloudflare hosts the site. To deliver pages and block attacks, it processes your IP address and request details, and it may set one strictly necessary security cookie.</li><li>Our poster store, shop.adoxa.app, runs on Shopify and has <a href="https://shop.adoxa.app/policies/privacy-policy">its own privacy policy</a>.</li></ul>`],
  },
  es: {
    support: {
      eyebrow: 'Ayuda', title: '¿Cómo te ayudamos?', lede: `Casi todo está aquí abajo. Si no encuentras tu respuesta, escribe a ${mail}, en español o en inglés. Respondemos en un máximo de dos días hábiles.`,
      desc: 'Ayuda con Adoxa: Premium, cambiar de teléfono, recordatorios, tus datos y cómo contactarnos.',
      groups: [
        ['Premium', [
          ['¿Cómo cancelo?', '<p>En la tienda donde lo compraste. En Adoxa, <b>Tú → Suscripción → Administrar suscripción</b> abre la página correcta.</p><ul><li><b>iPhone:</b> Configuración, tu nombre, Suscripciones, Adoxa, Cancelar suscripción.</li><li><b>Android:</b> Play Store, tu foto de perfil, Pagos y suscripciones, Suscripciones, Adoxa, Cancelar suscripción.</li></ul><p>Cancela al menos 24 horas antes de que termine el periodo. Premium sigue activo hasta entonces. Borrar la app no cancela la suscripción.</p>'],
          ['Pagué, pero Premium no está activo', '<p>Ve a <b>Tú → Suscripción → Restaurar compras</b>, con la misma cuenta de Apple o Google con la que compraste. Si la tienda dice que el pago está pendiente, Premium empieza cuando lo confirme.</p>'],
          ['¿Puedo pedir un reembolso?', '<p>Apple atiende los reembolsos del App Store en <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. En Google Play, pídelo a Google o escríbenos con tu número de pedido.</p>'],
          ['No cargaron los precios', '<p>La app no pudo conectarse con la tienda. Revisa tu conexión e inténtalo de nuevo. No se cobra nada hasta que confirmes en la pantalla de la tienda.</p>'],
          ['Tengo un código', '<p>Toca <b>¿Tienes un código?</b> en la pantalla de Premium. En iPhone se abre la pantalla de códigos de Apple y en Android, la de Google Play.</p>'],
        ]],
        ['Tu teléfono', [
          ['¿Cómo me cambio de teléfono?', '<p>En el teléfono anterior, ve a <b>Tú → Privacidad y datos → Hacer una copia en un archivo</b>. Es texto simple con tu fecha de nacimiento y tu historial, así que guárdalo donde solo tú puedas abrirlo.</p><p>En el nuevo, toca <b>Restaurar desde una copia</b> en la primera pantalla. Si tienes Premium, usa después <b>Restaurar compras</b>.</p>'],
          ['¿Se sincroniza entre dispositivos?', '<p>No. No hay cuenta ni nube. Todo vive en el teléfono donde la usas.</p>'],
          ['No me llegan los recordatorios', '<p>Revisa que las notificaciones de Adoxa estén permitidas en los ajustes de tu teléfono y luego ve a <b>Tú → Notificaciones</b>. En las horas de silencio solo pasan los recordatorios de hábitos que pongas dentro.</p>'],
          ['¿Por qué no puedo seguir después de mi cumpleaños?', '<p>Adoxa es para mayores de 13 años.</p>'],
        ]],
        ['Tus datos', [
          ['¿Qué saben de mí?', '<p>Muy poco. Tu fecha de nacimiento, tu nombre, tus hábitos y tu tiempo en el teléfono se quedan en tu teléfono. Si aceptas compartir estadísticas de uso o informes de errores, nos llegan con un ID al azar. Los detalles están en la <a href="/es/privacy">política de privacidad</a>.</p>'],
          ['¿Cómo borro todo?', '<p>En la app, en más o menos un minuto. <a href="/es/delete-data">Aquí están los pasos</a>.</p>'],
        ]],
      ],
      still: '¿Sigues con el problema?', stillP: 'Dinos el modelo de tu teléfono, la versión de la app (Tú → Acerca de) y qué pasó. Una captura ayuda.', write: 'Escríbenos',
      security: '¿Encontraste un problema de seguridad? Usa el asunto “Seguridad” y danos tiempo para corregirlo antes de compartirlo.',
    },
    del: {
      eyebrow: 'Tus datos', title: 'Borra tus datos', lede: 'Adoxa no tiene cuentas, así que no hay nada que cerrar. Tus datos están en tu teléfono y ahí los puedes borrar.',
      desc: 'Cómo borrar tus datos de Adoxa de tu teléfono y cómo pedirnos que borremos estadísticas de uso e informes de errores.',
      steps: ['Abre Adoxa y ve a <b>Tú → Privacidad y datos</b>.', 'Toca <b>Borrar todos los datos</b>.', 'Confirma con <b>Borrar todo</b>. No se puede deshacer.'],
      sections: [
        ['Qué se borra', '<p>Tu fecha de nacimiento, tu país, tu nombre y tus números. Tus hábitos, registros y rachas. Tus compañeros, sesiones de enfoque, notificaciones y ajustes.</p><p>Si antes quieres una copia, usa <b>Hacer una copia en un archivo</b> en la misma pantalla.</p>'],
        ['Si compartiste estadísticas o informes de errores', `<p>Solo se envían si dijiste que sí. La app abre un correo para nosotros con tu ID de estadísticas, ya escrito. Envíalo y borramos esos datos en un plazo de 30 días.</p><p>También puedes escribir a ${mail} con el ID que aparece en <b>Tú → Privacidad y datos</b>. Lo necesitamos porque nada más liga esos datos contigo, así que cópialo antes de borrar la app.</p>`],
        ['Qué no hace', '<ul><li>No cancela Premium. <a href="/es/support">Cancélalo en tu tienda</a>.</li><li>No borra los registros de compra, que guardan Apple, Google y RevenueCat, algunos porque lo exige la ley fiscal.</li><li>No borra las copias en tu propio respaldo de iCloud o Google, ni los archivos de copia que guardaste.</li></ul>'],
      ],
    },
    site: ['sobre-este-sitio', 'Sobre este sitio web', '<p>La política de arriba cubre la app. Este sitio, adoxa.app, hace menos:</p><ul><li>La fecha de nacimiento, el país y el tiempo de teléfono que pones en la página de inicio se usan en tu navegador para dibujar tu calendario. No se nos envían ni se guardan. La imagen que descargas se hace en tu dispositivo.</li><li>No hay cuentas, ni analítica, ni cookies de publicidad.</li><li>Cloudflare aloja el sitio. Para entregar las páginas y bloquear ataques, procesa tu dirección IP y los datos de la solicitud, y puede poner una sola cookie de seguridad estrictamente necesaria.</li><li>Nuestra tienda de pósters, shop.adoxa.app, funciona con Shopify y tiene <a href="https://shop.adoxa.app/policies/privacy-policy">su propia política de privacidad</a>.</li></ul>'],
  },
};
