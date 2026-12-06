import test from "node:test";
import assert from "node:assert/strict";
import { diagnosticResult, diagnosticScore } from "../src/lib/diagnosticModel.js";
import { PAINS, SECTORS } from "../src/lib/diagnosticSegments.js";
test("all declared pain and sector combinations have guidance and preserve score",()=>{
 const actions=new Set();
 for(const [problem,pains] of Object.entries(PAINS)) for(const [pain] of pains) for(const sector of SECTORS){
 const answers={main_problem:problem,specific_pain:pain,sector:sector.value,business_type:"productos",monthly_sales:"under_30k",knows_margin:false,controls_costs:true,knows_best_product:false};
 const r=diagnosticResult(answers);assert.equal(r.score,30);assert.equal(r.score,diagnosticScore(answers));assert.equal(r.profile.specific_pain,pain);assert.equal(r.profile.sector,sector.value);assert.ok(r.profile.example);assert.equal(r.recommendations[0],r.profile.first_action);actions.add(r.profile.first_action);
 }assert.equal(actions.size,20);
});
test("missing or inconsistent pain never invents a specific profile",()=>{
 const r=diagnosticResult({main_problem:"cobros",specific_pain:"precio",sector:"invalid",business_type:"servicios"});
 assert.equal(r.profile.specific_pain,null);assert.equal(r.profile.sector,null);assert.equal(r.profile.title,"Cobros y anticipos");
 assert.equal(diagnosticResult({}).profile.title,"Organización del negocio");
});
test("sector changes examples without changing priority",()=>{
 const a={main_problem:"cobros",specific_pain:"anticipos"};
 const x=diagnosticResult({...a,sector:"reposteria"}),y=diagnosticResult({...a,sector:"profesional"});
 assert.equal(x.profile.first_action,y.profile.first_action);assert.notEqual(x.profile.example,y.profile.example);
});
