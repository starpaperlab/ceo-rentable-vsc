import test from "node:test";
import assert from "node:assert/strict";
import { diagnosticNurtureEmail } from "../server/diagnosticNurtureEmail.js";
const lead={name:"Ana <test>",email:"ana@example.com",unsubscribe_token:"test-token",is_test:false,diagnostic_answers:{sector:"reposteria",main_problem:"rentabilidad",specific_pain:"precio"},diagnostic_result:{score:50,classification:"Inestable",profile:{title:"Precios rentables",problem:"rentabilidad",summary:"Revisa costos",first_action:"Calcula tus costos",next_action:"Compara márgenes",example:"Aplica esto a un pastel"}}};
test("four distinct followups include opt-out and personalized content",()=>{const emails=[2,4,7,10].map(day=>diagnosticNurtureEmail(lead,day));assert.equal(new Set(emails.map(x=>x.subject)).size,4);for(const e of emails){assert.ok(e.html.includes("commercial-unsubscribe?token=test-token"));assert.ok(e.text.includes("Ana"));assert.equal(e.to,lead.email);}assert.throws(()=>diagnosticNurtureEmail(lead,3));});
