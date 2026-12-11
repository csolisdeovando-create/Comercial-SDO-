const fs = require('node:fs');
const path = require('node:path');

// Carga .env si existe (Node >= 20.12 trae process.loadEnvFile)
const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath) && !process.env.SDO_SKIP_ENV_FILE) {
  process.loadEnvFile(envPath);
}

const lista = (valor, porDefecto = '') =>
  String(valor ?? porDefecto)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

const bool = (valor, porDefecto = false) =>
  valor === undefined || valor === '' ? porDefecto : ['1', 'true', 'si', 'sí', 'yes'].includes(String(valor).toLowerCase());

function cargarConfig(env = process.env) {
  const dataDir = path.resolve(env.DATA_DIR || path.join(__dirname, '..', 'data'));
  return {
    port: Number(env.PORT || 3000),
    baseUrl: (env.BASE_URL || `http://localhost:${env.PORT || 3000}`).replace(/\/$/, ''),
    secret: env.APP_SECRET || 'cambia-esta-clave-secreta',
    // Lectura automática de liquidaciones y certificados AFP (Claude). Sin clave, la revisión queda manual.
    anthropicApiKey: env.ANTHROPIC_API_KEY || '',
    // En pausa: true activa la lectura de liquidaciones/AFP y su sección en la ficha
    revisionAutomatica: bool(env.REVISION_AUTOMATICA, false),
    dataDir,
    uploadsDir: path.join(dataDir, 'uploads'),
    zonaHoraria: env.ZONA_HORARIA || 'America/Santiago',

    empresa: {
      nombre: env.EMPRESA_NOMBRE || 'SDO Rent',
      whatsappComercial: env.WHATSAPP_COMERCIAL || '+56961216962',
    },

    // Agenda de visitas
    agenda: {
      // Bloques de 1 hora: la última visita parte a las 18:00
      horas: lista(env.AGENDA_HORAS, '9,10,11,12,13,14,15,16,17,18').map(Number),
      // Días con visitas: 1 = lunes … 6 = sábado
      diasSemana: lista(env.AGENDA_DIAS, '1,2,3,4,5,6').map(Number),
      // Los sábados no se trabaja: solo se ofrecen las horas que el equipo habilita en el calendario del panel
      horasSabado: lista(env.AGENDA_HORAS_SABADO, '').map(Number),
      horasSabadoHabilitables: lista(env.AGENDA_HORAS_SABADO_HABILITABLES, '9,10,11,12,13,14,15,16,17,18').map(Number),
      diasHabiles: Number(env.AGENDA_DIAS_HABILES || 15),
      anticipacionHoras: Number(env.AGENDA_ANTICIPACION_HORAS || 2),
      cuposPorBloque: Number(env.AGENDA_CUPOS_POR_BLOQUE || 1),
      duracionMinutos: Number(env.AGENDA_DURACION_MINUTOS || 60),
      feriados: lista(env.AGENDA_FERIADOS, '2026-12-08,2026-12-25,2027-01-01'),
      // false: Bárbara aprueba los documentos y recién ahí se envía el calendario.
      // true: el calendario se envía apenas el interesado sube sus documentos.
      automatica: bool(env.AGENDA_AUTOMATICA, false),
    },

    correo: {
      documentos: lista(env.EMAIL_DOCUMENTOS, 'sdopropiedades@sdorent.cl,csolisdeovando@sdocapital.cl'),
      // Bárbara va con su correo propio: sdopropiedades@ es quien envía (organizador del evento) y Google no se avisa a sí mismo
      visitas: lista(
        env.EMAIL_VISITAS,
        'julio.mendoza@sdorent.cl,barbara.diaz@sdorent.cl,sdopropiedades@sdorent.cl,csolisdeovando@sdocapital.cl,josecano@sdorent.cl'
      ),
      // Quien hace las visitas: a él se le pide el resultado; el resto del equipo recibe su respuesta
      ejecutivoVisitas: lista(env.EMAIL_EJECUTIVO_VISITAS, 'julio.mendoza@sdorent.cl'),
      // SDO Capital · Ventas: postulaciones de compra, negociación y avisos de venta
      ventas: lista(env.EMAIL_VENTAS, 'sdopropiedades@sdorent.cl,csolisdeovando@sdocapital.cl,julio.mendoza@sdorent.cl'),
      from: env.EMAIL_FROM || 'SDO Rent <sdopropiedades@sdorent.cl>',
      maxAdjuntosMB: Number(env.EMAIL_MAX_ADJUNTOS_MB || 20),
      smtp: {
        host: env.SMTP_HOST || '',
        port: Number(env.SMTP_PORT || 465),
        secure: bool(env.SMTP_SECURE, Number(env.SMTP_PORT || 465) === 465),
        user: env.SMTP_USER || '',
        pass: env.SMTP_PASS || '',
      },
    },

    whatsapp: {
      token: env.WHATSAPP_TOKEN || '',
      phoneNumberId: env.WHATSAPP_PHONE_NUMBER_ID || '',
      verifyToken: env.WHATSAPP_VERIFY_TOKEN || '',
      appSecret: env.WHATSAPP_APP_SECRET || '',
      graphVersion: env.WHATSAPP_GRAPH_VERSION || 'v23.0',
      // Horas que deben pasar antes de volver a enviar el link al mismo número
      enfriamientoHoras: Number(env.WHATSAPP_ENFRIAMIENTO_HORAS || 12),
      // Plantilla aprobada por Meta para mensajes fuera de la ventana de 24 h (opcional)
      plantillaAgenda: env.WHATSAPP_PLANTILLA_AGENDA || '',
      plantillaIdioma: env.WHATSAPP_PLANTILLA_IDIOMA || 'es',
    },

    admin: {
      usuario: env.ADMIN_USUARIO || 'admin',
      clave: env.ADMIN_CLAVE || '',
      // Usuarios adicionales del panel, cada uno con su clave: "cristian:clave1,barbara:clave2"
      adicionales: lista(env.PANEL_USUARIOS, '')
        .filter((par) => par.indexOf(':') > 0)
        .map((par) => ({ usuario: par.slice(0, par.indexOf(':')).trim().toLowerCase(), clave: par.slice(par.indexOf(':') + 1) }))
        .filter((u) => u.usuario && u.clave),
    },
    // SDO Capital · Ventas: reglas para calificar a un comprador (el equipo decide igual)
    venta: {
      empresa: env.VENTA_EMPRESA_NOMBRE || 'SDO Capital',
      pieMinimo: Number(env.VENTA_PIE_MINIMO || 0.2), // 20% del precio
      // Pie según el precio: "hasta_uf:porcentaje" separados por coma, ej "2500:0.1,4000:0.15" (sobre el último tramo, pieMinimo)
      pieTramos: lista(env.VENTA_PIE_TRAMOS, '1500:0.1')
        .map((t) => t.split(':').map(Number))
        .filter(([hasta, pct]) => hasta > 0 && pct > 0 && pct <= 1)
        .sort((a, b) => a[0] - b[0]),
      cargaMaxima: Number(env.VENTA_CARGA_MAXIMA || 0.25), // dividendo hasta 25% de la renta líquida
      tasaAnual: Number(env.VENTA_TASA_ANUAL || 0.045), // tasa de referencia para estimar el dividendo
      plazoAnios: Number(env.VENTA_PLAZO_ANIOS || 30),
      // Valor de la UF si no se puede consultar en línea (mindicador.cl)
      valorUf: Number(env.VALOR_UF || 40000),
      // Consultar la UF del día en línea (en las pruebas automáticas no se consulta)
      ufEnLinea: bool(env.VALOR_UF_EN_LINEA, !process.env.NODE_TEST_CONTEXT),
    },
    // Clave para leer los indicadores en JSON desde otro sistema (panel de Cristian). Vacía = desactivado.
    indicadoresToken: env.INDICADORES_TOKEN || '',
    // Etiqueta de Google (Tag Manager) en las páginas públicas: formularios y calendario. GTM_ID vacío = desactivada.
    gtmId: ((id) => (/^GTM-[A-Z0-9]+$/.test(id) ? id : ''))(String(env.GTM_ID ?? 'GTM-NFFNVQ3X').trim()),

    archivos: {
      maxMB: Number(env.ARCHIVO_MAX_MB || 50),
      maxPorRequisito: Number(env.ARCHIVO_MAX_POR_REQUISITO || 6),
    },
  };
}

module.exports = { cargarConfig };
