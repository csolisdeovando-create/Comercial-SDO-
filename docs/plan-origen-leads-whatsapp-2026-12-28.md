# Saber por dónde llega cada lead, sin preguntarle al interesado

**De:** Cristián · **Fecha:** 28-12-2026 · **Para:** Felipe (Meta), José y Bárbara (portales y panel)

**Objetivo.** Que cada interesado quede registrado con su origen (Yapo, Portal Inmobiliario, Mercado Libre, Kutt, Instagram, portal SDO Rent) y su propiedad, **sin que tenga que pegar links ni responder de dónde viene**. El sistema lo saca del link con que llega: del mensaje de WhatsApp que genera el botón «Contactar» de cada portal, o del link de postulación propio de cada canal.

**Qué cambia al terminar.** Cuando alguien toque «Contactar» en un aviso, su mensaje llega al celular como siempre **y además** al sistema, que crea el lead con origen y propiedad y le contesta con botones. Nadie copia nada a mano.

---

## Parte A · Cristián (hoy, 15 minutos)

1. **Definir el número único de leads.** Es el **+56 9 6121 6962**, el celular de leads. Todo lo que sigue se hace con ese número. Ningún aviso puede mostrar otro.
2. **Cargar la palabra de verificación en Render.** Inventa una palabra larga (30 letras y números al azar). En dashboard.render.com → servicio **sdo-comercial** → **Environment** → agregar `WHATSAPP_VERIFY_TOKEN` con esa palabra → **Save**. Pásasela a Felipe por teléfono: la necesita en el paso 5 de su guía.
3. **Tener el celular de leads a mano el día que Felipe haga el paso 2 de su guía** (escanear un código QR desde la app WhatsApp Business de ese teléfono). Si el celular lo tienes tú, coordinen una videollamada de 10 minutos para ese paso.
4. **Aprobar la publicación de la propuesta 114** (formulario sin link, dirección ni «¿Dónde viste el aviso?», más «Kutt» como canal). Hasta que esté publicada, el formulario sigue pidiendo esos datos.

## Parte B · Felipe (Meta, de 1 a 3 días por la verificación del negocio)

Seguir la guía **«Conectar el WhatsApp de SDO Rent a la API de Meta»** (`docs/whatsapp-api-pasos-felipe.md`), pasos 1 a 7, eligiendo **coexistencia** en el paso 2: el número sigue en la app del celular y además entra al sistema.

Puntos donde parar y avisar a Cristián con captura:
- Si Meta avisa que el número se va a desvincular de la app del celular o que se borra el historial (paso 2).
- Si la opción de coexistencia no aparece: la alternativa es un proveedor autorizado (360dialog o Twilio) y hay que decidirlo antes de contratar.
- Al terminar: entregar los **tres valores** (token permanente, ID del número, clave secreta de la app) **por teléfono o pegándolos él mismo en Render**. Nunca por WhatsApp, correo ni chat.

## Parte C · José y Bárbara (portales y Kutt, 1 hora)

1. **Kutt.** Entrar a la cuenta de Kutt → perfil / datos de contacto del agente → confirmar que el teléfono de contacto es **+56 9 6121 6962**. Kutt lo replica a todos los avisos. Si hay más de un agente o perfil, revisar cada uno.
2. **Yapo y Portal Inmobiliario (avisos publicados directo, fuera de Kutt).** Abrir cada aviso activo y confirmar que el teléfono mostrado es el mismo número. Corregir los que tengan otro.
3. **Mercado Libre.** Lo mismo en la configuración de contacto de la cuenta.
4. **Descripción de los avisos en Kutt.** Agregar al final del texto una línea: «Postula en comercial.sdorent.cl/postular?origen=kutt». Algunos portales borran los links de la descripción; donde quede, cada postulación por ahí llega marcada como Kutt.
5. **Links de postulación por canal.** En https://comercial.sdorent.cl/admin, sección «Links de postulación por canal», copiar el link de cada canal y usarlo solo ahí:

| Dónde va | Link |
|---|---|
| Mensaje de bienvenida de WhatsApp Business (hasta que se conecte la API) | `https://comercial.sdorent.cl/postular?origen=whatsapp` |
| Anuncios de Instagram y Facebook | `https://comercial.sdorent.cl/postular?origen=meta` |
| Sitio web sdorent.cl | `https://comercial.sdorent.cl/postular?origen=web` |
| Descripción de avisos en Kutt | `https://comercial.sdorent.cl/postular?origen=kutt` |
| Avisos publicados directo en Yapo | `https://comercial.sdorent.cl/postular?origen=yapo` |
| Avisos publicados directo en Portal Inmobiliario | `https://comercial.sdorent.cl/postular?origen=portalinmobiliario` |
| Portal de propiedades SDO Rent | Nada que hacer: el botón «Postular» ya lo trae |

Para medir una campaña puntual, agregar un guion y el nombre: `?origen=meta-sanmiguel`.

## Parte D · Rutina del equipo mientras la API no esté conectada

Cada WhatsApp que llegue con el link de un aviso:
1. Abrir la ficha del interesado en el panel (o crearlo con «Agendar visita» / mandarle el link de postulación del canal).
2. En «Origen», elegir el canal (Yapo, Portal Inmobiliario, Mercado Libre, **Kutt** si el título del aviso termina con el número de Kutt) → **Guardar**.
3. En «Agregar la dirección de la propiedad a visitar», pegar el link del aviso o escribir la dirección → **Guardar dirección**.

Cuando la API esté conectada, los pasos 2 y 3 los hace el sistema solo.

## Parte E · Cristián, al recibir los tres valores de Felipe

1. **Avisar «publica el 114»** si aún no está publicada (para que la primera respuesta real ya sea la conversación con botones; la conversación en sí está publicada desde el 21-12).
2. **Cargar en Render** → sdo-comercial → Environment: `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_APP_SECRET` → **Save**. El servicio se reinicia en un minuto.
3. **Prueba desde tu celular personal (no el de leads)**: tocar «Contactar» en un aviso de Yapo, otro de Portal Inmobiliario y otro de Mercado Libre, y mandar el mensaje tal cual. En menos de un minuto debe:
   - llegar la bienvenida con botones (dependiente / independiente / hablar con el equipo);
   - aparecer el lead en https://comercial.sdorent.cl/admin con el origen correcto, la propiedad y la marca Kutt si el aviso venía de Kutt.
   Después, borrar esas fichas de prueba desde el panel.
4. **Piloto de una semana** con el equipo mirando el panel antes de cambiar el mensaje de bienvenida de la app del celular.

## Dónde se ve el resultado

- **https://comercial.sdorent.cl/admin/indicadores**, tabla «Por origen»: postularon, aprobados, visitaron, continúan y reservaron por canal y campaña.
- **Visor**: Kutt agrupa los avisos replicados aunque se hayan visto en Yapo o Mercado Libre.

## Qué no hacer

- Publicar avisos con un teléfono distinto al de leads.
- Registrar el número en la API sin coexistencia.
- Mandar el token o la clave secreta por WhatsApp, correo o chat.
- Usar el mismo link de postulación en todos los canales: entonces todo llega como «WhatsApp» y no se puede medir.
