# Conectar el WhatsApp de SDO Rent a la API de Meta

**Para:** Felipe · **De:** Cristián · **Fecha:** 21-12-2026

Objetivo: que el número **+56 9 6121 6962** quede conectado a la API oficial de WhatsApp (Meta Cloud API) **sin dejar de funcionar en la app WhatsApp Business del celular** (modo «coexistencia»). Con eso el sistema de postulación responde solo a quien escribe por un aviso, y el equipo sigue conversando desde el teléfono como siempre.

Al final tienes que entregarme **tres valores**: el token permanente, el ID del número y la clave secreta de la app. Son contraseñas: **no los mandes por WhatsApp ni por correo**. Me los dictas por teléfono o los pegas tú en Render si te doy acceso.

---

## Antes de empezar

- Acceso como administrador al **Meta Business Manager** de S&V SpA (business.facebook.com). Si la empresa no tiene uno, se crea ahí con el nombre «S&V SpA / SDO Rent».
- El celular con la app **WhatsApp Business** del número +56 9 6121 6962 a mano (te va a pedir escanear un código).
- Yo te paso una **palabra de verificación** (la invento yo y la cargo en el servidor). La vas a necesitar en el paso 5.

## Paso 1 · Crear la app en Meta para desarrolladores

1. Entra a **developers.facebook.com** con la cuenta que administra el Business Manager → **Mis apps** → **Crear app**.
2. Caso de uso: **Otro** → tipo **Negocio** (Business). Nombre: `SDO Comercial`. Asocia el Business Manager de S&V SpA.
3. En el panel de la app, busca el producto **WhatsApp** → **Configurar**.

## Paso 2 · Conectar el número (con coexistencia)

Este es el paso delicado. El número hoy vive en la app del celular y tiene que seguir ahí.

1. En **WhatsApp → Configuración de la API** (API Setup), elige **Agregar número de teléfono**.
2. Cuando Meta pregunte por el número, elige la opción que diga algo como **«Conectar un número que ya uso en la app WhatsApp Business»** (coexistencia). Te pedirá escanear un código QR desde el celular: WhatsApp Business → Configuración → Herramientas para la empresa → buscar la opción de conectar a la plataforma / Meta.
3. **Si en algún momento Meta avisa que el número se va a desvincular de la app del celular, o que se va a borrar el historial, no sigas.** Mándale una captura a Cristián. Ese es el camino sin coexistencia y deja al equipo sin WhatsApp en el teléfono.
4. Si la opción de coexistencia no aparece en tu pantalla, la alternativa oficial es hacerlo a través de un proveedor autorizado por Meta (por ejemplo 360dialog o Twilio), que ofrece el mismo registro con coexistencia. Avísale a Cristián antes de contratar nada.
5. Cuando el número quede conectado, en esa misma pantalla aparece el **Identificador del número de teléfono** (Phone number ID). Cópialo: es el **valor 1** (`WHATSAPP_PHONE_NUMBER_ID`).

## Paso 3 · Token permanente

El token de prueba que muestra la pantalla de configuración dura 24 horas. Necesitamos uno permanente.

1. En **business.facebook.com** → **Configuración del negocio** → **Usuarios** → **Usuarios del sistema** → **Agregar**. Nombre: `sdo-comercial`, rol **Administrador**.
2. Con ese usuario creado: **Agregar activos** → pestaña **Apps** → elegir `SDO Comercial` → activar **Administrar app**. Luego pestaña **Cuentas de WhatsApp** → elegir la cuenta del número → activar control total.
3. **Generar token** → app `SDO Comercial` → caducidad **Nunca** → permisos: `whatsapp_business_messaging` y `whatsapp_business_management` → Generar.
4. Copia el token **en ese momento**: Meta no lo vuelve a mostrar. Es el **valor 2** (`WHATSAPP_TOKEN`).

## Paso 4 · Clave secreta de la app

1. En developers.facebook.com, dentro de la app → **Configuración de la app** → **Básica**.
2. **Clave secreta de la app** → **Mostrar**. Es el **valor 3** (`WHATSAPP_APP_SECRET`).

## Paso 5 · Webhook (cómo le llegan los mensajes al sistema)

1. En la app → **WhatsApp** → **Configuración** (Configuration) → sección **Webhook** → **Editar**.
2. URL de devolución de llamada: `https://comercial.sdorent.cl/webhook/whatsapp`
3. Token de verificación: **la palabra que te pasó Cristián**, exacta.
4. **Verificar y guardar**. Si dice que no pudo verificar, la palabra no coincide con la del servidor: revisa con Cristián.
5. En **Campos del webhook** → **Administrar** → suscribirse a **messages** (solo ese).

## Paso 6 · Verificación del negocio

En **Configuración del negocio → Centro de seguridad → Verificación del negocio**, iniciar la verificación de S&V SpA (RUT 77.070.772-2) con un documento de la empresa. Sin verificar, Meta limita la cantidad de conversaciones nuevas por día; con verificación, el límite sube solo. Se puede hacer en paralelo, tarda de uno a varios días.

## Paso 7 · Entregar

Dale a Cristián, por teléfono o pegándolos tú en Render:

| Valor | Variable en Render |
|---|---|
| Identificador del número de teléfono | `WHATSAPP_PHONE_NUMBER_ID` |
| Token permanente | `WHATSAPP_TOKEN` |
| Clave secreta de la app | `WHATSAPP_APP_SECRET` |

Render: dashboard.render.com → servicio **sdo-comercial** → **Environment** → agregar las tres → **Save**. El servicio se reinicia solo en un minuto y desde ahí el sistema responde.

## Paso 8 · Plantilla del código de verificación (se puede hacer el mismo día)

El portal verifica el celular del interesado con un código de 6 dígitos antes de agendar una visita. Para mandarlo por WhatsApp hace falta una plantilla de **autenticación**, que Meta aprueba en minutos:

1. **WhatsApp Manager → Plantillas de mensajes → Crear plantilla.**
2. Categoría: **Autenticación**. Nombre: `codigo_verificacion`. Idioma: **Español**.
3. Tipo de código: **Copiar código**. Marcar «Agregar recomendación de seguridad» si quieres. Vigencia: 10 minutos.
4. Enviar a revisión. Cuando aparezca **Aprobada**, avisar a Cristián con el nombre exacto: va en Render como `WHATSAPP_PLANTILLA_CODIGO`.

Meta no deja cambiar el texto de estas plantillas: el sistema solo pone el número. No hay que escribir nada más.

## Prueba

Desde un celular distinto al del negocio, escribir al +56 9 6121 6962 un mensaje con un link de Mercado Libre. Debe llegar la bienvenida con tres botones. Si no llega nada, en developers.facebook.com → app → WhatsApp → Configuración se ve si el webhook está recibiendo; y Cristián revisa el registro del servidor.

## Lo que NO hay que hacer

- Registrar el número directo en la API sin coexistencia (deja la app del celular sin servicio).
- Mandar el token o la clave secreta por WhatsApp, correo o chat.
- Crear plantillas de mensajes de marketing: no hacen falta. La única plantilla que sí hay que crear es la del paso 8.
