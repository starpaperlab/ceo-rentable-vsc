// Educational guidance, not inferred financial facts.
import { SECTORS, PAINS } from "./diagnosticSegments.js";

const topics = {
 ventas: ["Ventas y pedidos","Organizar el proceso comercial ayuda a detectar oportunidades que no reciben seguimiento.","Revisa las últimas cinco solicitudes de clientes y anota su estado."],
 rentabilidad: ["Rentabilidad y precios","Sin revisar costos completos, las ventas por sí solas no indican cuánto ganas.","Elige una oferta y registra su precio, costos directos y tiempo de trabajo."],
 cobros: ["Cobros y anticipos","Separar lo vendido de lo cobrado permite identificar dinero pendiente y reducir el riesgo de impago.","Lista los pedidos o servicios pendientes con importe, abonos y fecha de pago."],
 inventario: ["Inventario y materiales","Conocer las existencias permite planificar compras y evitar faltantes o excesos.","Cuenta cinco materiales o artículos importantes y registra su consumo."],
 flujo_caja: ["Flujo de caja","Planificar entradas y salidas ayuda a detectar faltantes antes de que llegue una obligación.","Anota el dinero disponible y los pagos de los próximos siete días."]
};
const guidance = {
 clientes:["Conseguir clientes","Conviene identificar qué oferta atrae consultas y cuáles se convierten en pedidos.","Anota de dónde llegaron tus últimas cinco consultas y cuáles compraron.","Compara los canales según consultas, pedidos e ingresos, sin confundir alcance con ventas."],
 seguimiento:["Seguimiento de cotizaciones","Una cotización enviada no es una venta confirmada; registrar el próximo contacto evita olvidos.","Haz una lista de cotizaciones abiertas con fecha, valor y próxima acción.","Define un momento diario para revisar cotizaciones y registrar su respuesta."],
 pedidos:["Organización de pedidos","Un registro único de pedidos facilita cumplir las fechas y detectar tareas pendientes.","Registra cinco pedidos o servicios con estado, fecha prometida y responsable.","Distingue solicitudes, confirmaciones, entregas y cancelaciones."],
 cancelaciones:["Cancelaciones de pedidos","Confirmar condiciones y costos comprometidos antes de empezar ayuda a reducir pérdidas por cancelación.","Escribe tus condiciones de confirmación, cambios y cancelación antes de aceptar el próximo pedido.","Evalúa un anticipo proporcional a los costos comprometidos e informa las condiciones al cliente."],
 precio:["Precios rentables","Copiar precios del mercado sin conocer tus costos puede dejar un margen insuficiente.","Registra el costo completo de una oferta, incluidos tiempo y gastos atribuibles.","Compara precio, costo y margen: (precio menos costo) dividido entre precio."],
 margen:["Margen real","El dinero que entra por ventas no es necesariamente beneficio.","Toma una venta y resta los costos directos, tiempo y gastos atribuibles.","Compara márgenes de varias ofertas y registra aparte los gastos que falten."],
 mano_obra:["Valor de tu tiempo","No contabilizar tu tiempo puede ocultar el costo real de producir o prestar un servicio.","Define una remuneración mensual objetivo y divide entre tus horas productivas facturables estimadas.","Multiplica el costo por hora por el tiempo de cada trabajo, sin contar dos veces la remuneración."],
 costos:["Costos completos","Un volumen alto de ventas no compensa automáticamente costos elevados.","Registra ventas y costos de una semana, incluyendo empaques, comisiones y entregas cuando correspondan.","Identifica qué oferta deja menos margen y revisa su costo antes de cambiar precios."],
 anticipos:["Anticipos de clientes","Empezar trabajos personalizados sin acordar un anticipo puede comprometer tus recursos.","Calcula materiales o tiempo comprometidos antes de confirmar tu próximo pedido.","Define el anticipo, saldo, fecha de pago y condiciones por escrito; registra cada abono."],
 atrasos:["Pagos atrasados","Una venta pendiente de pago no equivale a efectivo disponible.","Ordena tus saldos por fecha de vencimiento y distingue los atrasados.","Acuerda fechas de pago y envía recordatorios respetuosos con el importe correcto."],
 saldos:["Cuentas por cobrar","Tener cobros dispersos dificulta identificar cuánto falta por recibir.","Crea un registro por cliente: total, abonos, saldo y vencimiento.","Concilia los abonos con los comprobantes y actualiza los saldos."],
 recordatorios:["Seguimiento de cobros","Un calendario de seguimiento evita depender únicamente de la memoria.","Selecciona tres saldos pendientes y prepara un recordatorio con monto y fecha acordada.","Registra cada contacto y la próxima fecha de seguimiento."],
 exceso:["Compras e inventario","Comprar de más inmoviliza dinero que podría financiar otras obligaciones.","Revisa cinco artículos y compara su cantidad con el consumo reciente.","Define mínimos y máximos de reposición considerando el plazo de entrega."],
 faltantes:["Reposición de materiales","Los faltantes pueden retrasar trabajos o provocar compras urgentes.","Identifica cinco materiales críticos y cuánto tardas en reponerlos.","Establece un mínimo de existencias según consumo y plazo de reposición."],
 existencias:["Control de existencias","Un conteo actualizado permite tomar decisiones de compra con datos reales.","Realiza un conteo físico de cinco artículos y registra sus unidades.","Registra entradas, salidas y ajustes; compara periódicamente con el conteo real."],
 desperdicio:["Desperdicios y mermas","Las pérdidas de materiales forman parte del costo cuando ocurren en el proceso.","Registra el material utilizado y descartado en tres trabajos.","Identifica la causa de cada merma y revisa el costo de producción."],
 mezcla:["Separación de finanzas","Mezclar gastos personales y comerciales dificulta conocer la situación del negocio.","Clasifica los movimientos de esta semana como personales o del negocio.","Define una retirada personal planificada y lleva registros separados."],
 liquidez:["Dinero para cubrir gastos","Puede existir una diferencia entre los ingresos registrados y el efectivo necesario para pagar.","Compara el dinero disponible hoy con los compromisos de los próximos siete días.","Ordena pagos por fecha y revisa los cobros que realmente esperas recibir."],
 planificacion:["Planificación de pagos","Conocer los vencimientos permite anticipar necesidades de efectivo.","Crea un calendario de gastos y cobros esperados para las próximas cuatro semanas.","Actualiza el calendario cada semana con las cantidades realmente recibidas y pagadas."],
 disponible:["Dinero disponible","Los saldos pendientes de cobro no deben confundirse con dinero en caja.","Suma caja y cuentas del negocio y resta los compromisos inmediatos que identifiques.","Concilia tus registros con el saldo real y actualízalos semanalmente."]
};
const examples = {
 reposteria:"Por ejemplo, aplica el ejercicio a un pastel, una bandeja o un pedido de repostería.",
 belleza:"Por ejemplo, aplica el ejercicio a una cita, un tratamiento o un producto de belleza.",
 papeleria:"Por ejemplo, aplica el ejercicio a una agenda, una invitación o un pedido personalizado.",
 digital:"Por ejemplo, aplica el ejercicio a una plantilla, un archivo digital o un servicio asociado.",
 moda:"Por ejemplo, aplica el ejercicio a una prenda, un accesorio o un pedido.",
 gastronomia:"Por ejemplo, aplica el ejercicio a un plato, un menú o un pedido de comida.",
 profesional:"Por ejemplo, aplica el ejercicio a una asesoría, un proyecto o una sesión profesional.",
 comercio:"Por ejemplo, aplica el ejercicio a un artículo de reventa o un pedido.",
 artesania:"Por ejemplo, aplica el ejercicio a una pieza artesanal o un encargo."
};
const general=["Organización del negocio","Un registro de ventas, costos y cobros ayuda a tomar decisiones con información real.","Anota tus ventas, gastos y cobros pendientes de esta semana."];
export function diagnosticProfile(a = {}) {
 const sector = SECTORS.find(s=>s.value===a.sector);
 const problem = Object.hasOwn(topics,a.main_problem)?a.main_problem:null;
 const pain = problem && PAINS[problem].some(([id])=>id===a.specific_pain)?a.specific_pain:null;
 const base = problem?topics[problem]:general;
 const selected = pain?guidance[pain]:base;
 const example = sector && Object.hasOwn(examples,sector.value)?examples[sector.value]:a.business_type==="servicios"?"Aplica el ejercicio a un servicio que ofreces.":a.business_type==="productos"?"Aplica el ejercicio a un producto que vendes.":"Aplica el ejercicio a una de tus ofertas habituales.";
 return {sector:sector?.value||null,sector_label:sector?.label||null,problem,specific_pain:pain,title:selected[0],summary:selected[1],first_action:selected[2],next_action:selected[3]||"Revisa los datos registrados y elige una mejora concreta para esta semana.",example};
}
