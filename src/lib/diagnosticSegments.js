// Stable identifiers shared by questionnaire and server.
export const SECTORS = [
["reposteria","Pastelería y repostería"],["belleza","Belleza y estética"],["papeleria","Papelería y personalización"],["digital","Productos digitales"],["moda","Ropa y accesorios"],["gastronomia","Gastronomía"],["profesional","Servicios profesionales"],["comercio","Comercio y reventa"],["artesania","Artesanía"],["otros","Otros"]
].map(([value,label])=>({value,label}));
export const PAINS = {
 ventas:[["clientes","Me cuesta conseguir clientes"],["seguimiento","Pierdo el seguimiento de cotizaciones"],["pedidos","Tengo pedidos desorganizados"],["cancelaciones","Me cancelan pedidos confirmados"]],
 rentabilidad:[["precio","No sé cuánto cobrar"],["margen","No sé cuánto gano realmente"],["mano_obra","No incluyo mi tiempo en los costos"],["costos","Vendo mucho, pero no me queda dinero"]],
 cobros:[["anticipos","No solicito anticipos"],["atrasos","Mis clientes no pagan a tiempo"],["saldos","No sé cuánto me deben"],["recordatorios","Me cuesta dar seguimiento a los pagos"]],
 inventario:[["exceso","Compro más de lo necesario"],["faltantes","Me quedo sin materiales o productos"],["existencias","No sé cuánto tengo disponible"],["desperdicio","No controlo mis desperdicios"]],
 flujo_caja:[["mezcla","Mezclo el dinero personal y del negocio"],["liquidez","No tengo dinero para cubrir gastos"],["planificacion","No planifico mis pagos"],["disponible","No sé cuánto dinero tengo disponible"]]
};
export function painOptions(problem){return [...(PAINS[problem]||[]),["otro","Otra situación / No estoy seguro"]].map(([value,label])=>({value,label}));}
export function validProfile(a){return (!a.sector||SECTORS.some(s=>s.value===a.sector))&&(!a.specific_pain||painOptions(a.main_problem).some(p=>p.value===a.specific_pain));}
