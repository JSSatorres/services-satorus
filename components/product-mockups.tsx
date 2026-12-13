import styles from "./product-mockups.module.css";

// Maquetas ilustrativas de los productos (no son capturas de clientes reales): cada una lo dice en pantalla.

export function PedidosPhoneMock({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`${styles.phone} ${compact ? styles.compact : ""}`} role="img" aria-label="Ejemplo ilustrativo: el asistente pregunta a un cliente por WhatsApp, apunta su pedido y a las 13:30 manda el resumen">
      <p className={styles.phoneTop}><span>Tu negocio</span><small>ejemplo ilustrativo</small></p>
      <div className={styles.thread}>
        <p className={styles.them}>¡Hola Marta! 👋 ¿Qué pedido vas a necesitar para mañana?</p>
        <p className={styles.me}>2 cajas de tomate pera y un saco de patatas</p>
        <p className={styles.them}>Apuntado, Marta ✅<br />• Tomate pera: 2 cajas<br />• Patatas: 1 saco</p>
        {!compact && <p className={`${styles.me} ${styles.voice}`}>🎤 Nota de voz · 0:08</p>}
        {!compact && <p className={styles.them}>Añado 1 caja de limones. ¡Gracias!</p>}
      </div>
      <p className={styles.summary}><b>13:30 · Pedidos para mañana</b><span>14 clientes · 3 proveedores · PDF listo</span></p>
    </div>
  );
}

export function WebChatMock({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`${styles.widget} ${compact ? styles.compact : ""}`} role="img" aria-label="Ejemplo ilustrativo: el chat de una web responde a una visita y le ofrece horas libres para una llamada">
      <p className={styles.widgetTop}><span className={styles.widgetMark} aria-hidden="true">T</span><span>Tu web<small>ejemplo ilustrativo</small></span></p>
      <div className={styles.thread}>
        <p className={styles.me}>¿Hacéis primera visita los sábados?</p>
        <p className={styles.them}>Los sábados no abrimos, pero de lunes a viernes tenemos primera visita de 30 minutos. ¿Quieres que te reserve una llamada para verlo?</p>
        {!compact && <p className={styles.me}>Sí, porfa</p>}
      </div>
      <div className={styles.slots} aria-hidden="true">
        <span>Mar 15 · 12:30</span>
        <span className={styles.slotOn}>Mié 16 · 17:00</span>
        {!compact && <span>Jue 17 · 13:00</span>}
      </div>
      <p className={styles.summary}><b>Llamada reservada</b><span>En tu Google Calendar, con su enlace de Meet</span></p>
    </div>
  );
}

const tareas = [
  { origen: "WhatsApp · 22:14", texto: "«¿Tenéis hueco el jueves por la tarde?»", hecho: "Cita propuesta" },
  { origen: "Tu web · 08:02", texto: "Consulta sobre un presupuesto", hecho: "Datos en tu correo" },
  { origen: "Pedidos · 13:30", texto: "14 clientes, 3 proveedores", hecho: "PDF listo" },
];

export function AutomationMock() {
  return (
    <div className={`${styles.widget} ${styles.tasks}`} role="img" aria-label="Ejemplo ilustrativo: tres tareas del día resueltas solas (una cita propuesta por WhatsApp, una consulta de la web enviada por correo y el resumen de pedidos en PDF)">
      <p className={styles.widgetTop}><span className={styles.widgetMark} aria-hidden="true">S</span><span>Tu negocio, hoy<small>ejemplo ilustrativo</small></span></p>
      <div className={styles.thread}>
        {tareas.map((tarea) => (
          <p className={styles.task} key={tarea.origen}><small>{tarea.origen}</small><span>{tarea.texto}</span><b>{tarea.hecho}</b></p>
        ))}
      </div>
      <p className={styles.summary}><b>Lo dudoso, para ti</b><span>Lo que no tiene claro lo marca para que lo revises</span></p>
    </div>
  );
}
