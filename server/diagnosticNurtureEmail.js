import { diagnosticEmail } from "./diagnosticEmailTemplate.js";
import { diagnosticProfile } from "../src/lib/diagnosticGuidance.js";
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
export function diagnosticNurtureEmail(lead, day) {
 const profile = lead.diagnostic_result?.profile || diagnosticProfile(lead.diagnostic_answers || {});
 const name = String(lead.name || "").trim().split(/\s+/)[0] || "";
 const story = {
 rentabilidad: "Imagina un pedido que se vende bien, pero cuyo precio no incluye el tiempo invertido. En apariencia hay ingresos; al sumar todos los costos, el margen puede ser insuficiente.",
 cobros: "Imagina que entregas un pedido y el cliente promete pagar después. La venta está hecha, pero el efectivo todavía no entra.",
 ventas: "Imagina que recibes muchas consultas, pero no registras cuáles terminan en pedidos. Es difícil saber dónde concentrar tu esfuerzo.",
 inventario: "Imagina comprar materiales sin revisar las existencias. Puedes inmovilizar dinero que necesitas para otros gastos.",
 flujo_caja: "Imagina que tus pagos vencen antes de cobrar los pedidos. Aunque vendas, puedes quedarte sin efectivo."
 }[profile.problem] || "Imagina terminar una semana de trabajo sin saber cuánto quedó después de pagar los gastos.";
 const messages = {
 2: ["Una venta no siempre significa ganancia",story+" "+profile.example,profile.first_action],
 4: ["Un ejercicio para entender tus números","Elige una oferta o pedido reciente y utiliza datos reales de tu negocio. "+profile.first_action,profile.next_action],
 7: ["Convierte tus números en decisiones","Tu prioridad es "+profile.title.toLowerCase()+". "+profile.summary,"CEO Rentable te ayuda a organizar costos, precios, ventas y cobros en un mismo lugar. Empieza revisando tu oferta más importante."],
 10: ["Da el siguiente paso con CEO Rentable","Ya identificaste una prioridad y tienes un ejercicio concreto para trabajarla. No necesitas seguir tomando decisiones a ciegas.","Conoce CEO Rentable y consulta las condiciones actuales de la prueba gratuita de 10 días."]
 };
 if(!Object.hasOwn(messages,day)) throw new Error("INVALID_NURTURE_DAY");
 const [subject,body,action]=messages[day], base=diagnosticEmail(lead);
 const unsub="https://app.ceorentable.com/api/commercial-unsubscribe?token="+encodeURIComponent(lead.unsubscribe_token);
 const url="https://ceorentable.com";
 const text=["Hola, "+name+":",body,action,day>=7?url:"","Star Espinal · CEO Rentable OS™","Recibes este contenido porque aceptaste recibir consejos personalizados.","Darme de baja: "+unsub].filter(Boolean).join("\n\n");
 const html='<!doctype html><html lang="es"><body style="margin:0;background:#FAF7F4;color:#242424;font-family:Arial,sans-serif"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:20px 10px"><table role="presentation" width="100%" style="max-width:580px;background:white;border:1px solid #e7e1d9;border-radius:16px"><tr><td align="center" style="padding:24px"><img src="https://app.ceorentable.com/brand/isotipo.png" width="52" alt="CEO Rentable OS"><p style="color:#B44776;font-weight:bold;letter-spacing:2px">CEO RENTABLE OS™</p></td></tr><tr><td style="padding:24px;font-size:16px;line-height:1.65"><h1 style="color:#B44776;font-size:25px">'+escapeHtml(subject)+'</h1><p>Hola, '+escapeHtml(name)+':</p><p>'+escapeHtml(body)+'</p><div style="background:#FAF7F4;border:1px solid #D7B77A;border-radius:10px;padding:16px"><strong>Tu siguiente paso</strong><p>'+escapeHtml(action)+'</p></div>'+(day>=7?'<p><a href="'+url+'" style="display:inline-block;background:#B44776;color:white;padding:12px 20px;border-radius:8px;text-decoration:none">Conocer CEO Rentable</a></p>':'')+'<p>Star Espinal<br>Fundadora de CEO Rentable OS™</p></td></tr><tr><td align="center" style="padding:20px;background:#FAF7F4;font-size:12px;color:#695961">Recibes este contenido porque aceptaste recibir consejos personalizados.<br><a href="'+escapeHtml(unsub)+'">Darme de baja</a></td></tr></table></td></tr></table></body></html>';
 return {...base,subject:(lead.is_test?"[PRUEBA] ":"")+subject,text,html};
}
