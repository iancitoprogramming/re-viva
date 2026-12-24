# Changelog

Versiones del sitio en producción (`https://www.revivabyigz.com`). Cómo se numeran: `CLAUDE.md` §11, "Versiones".

## 1.4.0 — sin publicar (PR en borrador)

- **Suplementos con foto y precio.** Cada tarjeta de `/suplementos` muestra la foto del producto de Mercado Libre (cuadrada, sobre blanco, como en Club de Piel) y el precio grande con su fecha ("precio al 7/12"). Si el precio tiene más de 30 días sin actualizar, no se muestra el número.
- **Admin de suplementos:** campo de foto con vista previa (se pega la URL de la imagen grande de la publicación), el precio se puede pegar tal cual de ML (`$ 24.693`), y cada producto avisa "Sin foto" / "Sin precio". La fecha de relevamiento sólo se mueve si cambia el precio o el link.
- La página sigue fuera del menú hasta que la base vuelva a estar activa.

## 1.3.0 — 2026-12-22

- **Las compras se cierran por WhatsApp.** Los botones de planes, ebooks y curso abren un chat con el plan y el precio ya escritos. La base está apagada, así que el registro y el checkout no funcionan.
- **Precios de diciembre 2026.** Cambian Online ($93.000), Online + 1 clase ($155.150) y sus trimestrales ($251.000 y $419.000). Se muestra el precio por transferencia en todos los planes mensuales.
- **Mercado Pago queda desactivado en la web.** Se paga por transferencia. `/checkout` y `/pendiente` llevan a la home; el código queda para reactivarlo.
- **"Suplementos" sale del menú, del pie y del sitemap**, porque la página necesita la base.

## 1.2.0 — 2026-11-20

Formulario de ingreso (`/ingreso`), tras recorrerlo completo desde el celular:

- **Borrador automático.** Lo cargado se guarda en el navegador a cada cambio. Si la persona cierra la pestaña (pasa seguido en el navegador de WhatsApp), al volver ve "Tenés un formulario a medio completar" con *Seguir donde lo dejé* / *Empezar de cero*. Se borra al enviar y vence a los 14 días.
- **Botones "Ninguno", "Ninguna" y "No tomo nada"** en las tres preguntas obligatorias que pedían escribirlo a mano (cae mal, alergias, medicación).
- **Aviso si días y sesiones no coinciden.** Si en Horarios marcó 3 días y en Entrenamiento las sesiones suman otro número, se le avisa (no bloquea).
- Las casillas "no la hago" de las comidas tienen nombre accesible.

## 1.1.5 — 2026-11-20

- **El cobro pasa a la página de Mercado Pago (Checkout Pro).** El formulario de pago embebido (Payment Brick) falló en las dos compras reales: la preferencia se creaba pero el pago nunca llegaba a existir en MP. Ahora `/checkout` muestra el plan y un botón "Pagar con Mercado Pago" que abre la página oficial: tarjeta, débito, dinero en cuenta o efectivo, sin necesidad de cuenta, y con el motivo del rechazo a la vista del comprador. El resultado vuelve por las back_urls y lo registra el webhook.
- Se eliminan `/api/payments/process` y la dependencia `@mercadopago/sdk-js`.

## 1.1.4 — 2026-11-16

- **Pagar con la cuenta de Mercado Pago ya no falla.** En el checkout, la opción "Cuenta de Mercado Pago" mandaba el pago al cobro con tarjeta sin datos de tarjeta, y el comprador terminaba en la página de error. Ahora el Brick lo lleva a Mercado Pago y el resultado lo registra el webhook. Se detectó en la primera compra real (ebook, 16/11).
- Las páginas de éxito, pendiente y error muestran el plan también cuando el comprador vuelve desde Mercado Pago.

## 1.1.3 — 2026-11-15

- **El mail de cliente nuevo sale con el formato de la ficha.** Quien se registra por la landing (registro → `/onboarding`) generaba el mail viejo en tabla HTML; ahora llega igual que el alta de `/ingreso`: alertas arriba (consentimientos sin aceptar, lesión actual, condiciones médicas, guía para comer afuera, FBEOD en 3x…), ficha en texto plano con el pre-cálculo IGZ y link directo a `/admin/cliente/[id]`. Asunto: `Nuevo cliente Re-Viva — <nombre>`. Ficha en `src/lib/fichaCliente.ts`, destino `ALTA_NOTIFICACION_EMAIL` (o `TRAINER_EMAIL`).

## 1.1.2 — 2026-11-15

- **El panel admin ya no lista a las cuentas admin como clientes.** La cuenta del trainer aparecía en "Pendientes de activación" y "Sin perfil", y sumaba en los contadores. `/api/admin/clientes` excluye los emails de `ADMIN_EMAILS` (helper `emailsAdmin()` en `src/lib/auth.ts`).

## 1.1.1 — 2026-11-14

Cobro con Mercado Pago, listo para la prueba real.

- **El webhook registra cada cobro del débito automático** con el evento `subscription_authorized_payment` (antes dependía de que el pago trajera el id de la suscripción, que era el supuesto menos seguro).
- **Un cobro se registra una sola vez** aunque MP lo avise dos veces en paralelo: índice único en `Payment.paymentId` (migración `20261114000000_payment_mp_id_unico`) y cambio de estado condicional. Antes, dos avisos simultáneos podían correr el vencimiento dos meses y mandar dos mails.
- Devoluciones y contracargos de un pago aprobado avisan al trainer.
- Las notificaciones de prueba del panel de MP (ids que no existen) responden 200 en vez de 500.
- `/api/payments/process` toma del brick solo medio de pago y pagador; `notification_url` pide solo webhooks firmados (`source_news=webhooks`); el resumen de la tarjeta dice `REVIVA IGZ`.

## 1.1.0 — 2026-11-14

- **Se eliminó la generación de planes con IA.** Los planes se arman a mano, así que se borraron la cola de revisiones del admin (`/admin/revisiones`), las rutas `/api/plans/*` y `/api/admin/reviews/*`, el pipeline (`src/lib/plans/`) y la dependencia `@anthropic-ai/sdk`. Las tablas `PlanGeneration`, `PendingTrainerReview` y `PlanToRegenerate` quedan en la base, sin uso.
- Mails activos: `RESEND_FROM_EMAIL=REVIVA IGZ <noreply@revivabyigz.com>`, con el dominio verificado en Resend.
- Avisos automáticos (cumpleaños, vencimientos, check-in) protegidos con `CRON_SECRET`.

## 1.0.0 — 2026-11-13

También entró el PR #35: recordatorio semanal de check-in, archivado de planes y prellenado del cuestionario desde `/ingreso`.


Primera versión numerada: el sitio pasa a su dominio propio.

- `www.revivabyigz.com` sirve esta app (antes la servía la landing del dev); `revivabyigz.com` redirige con 308.
- Base de Supabase reactivada y migraciones al día: catálogo de suplementos del research (14 productos con link), biblioteca de ejercicios, débito automático y límite de intentos.
- Variables de producción apuntadas al dominio: `NEXT_PUBLIC_BASE_URL`, `NEXT_PUBLIC_SITE_URL`, `WEBAUTHN_RPID`, `WEBAUTHN_ORIGIN`. Las passkeys creadas en `re-viva.vercel.app` hay que registrarlas de nuevo.
- Regla de trabajo: todo cambio pasa por preview antes de producción.
