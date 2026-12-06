import test from "node:test";
import assert from "node:assert/strict";
import {SECTORS,PAINS,painOptions,validProfile} from "../src/lib/diagnosticSegments.js";
test("ten unique sectors",()=>{assert.equal(SECTORS.length,10);assert.equal(new Set(SECTORS.map(s=>s.value)).size,10)});
test("conditional pains are exclusive to each category",()=>{for(const [problem,pains] of Object.entries(PAINS)){assert.equal(painOptions(problem).length,5);for(const [value] of pains)assert.equal(validProfile({main_problem:problem,specific_pain:value}),true)}assert.equal(validProfile({main_problem:"cobros",specific_pain:"margen"}),false)});
test("older captures and unknown sectors",()=>{assert.equal(validProfile({main_problem:"ventas"}),true);assert.equal(validProfile({sector:"inventado"}),false);assert.equal(validProfile({sector:"otros",main_problem:"ventas",specific_pain:"otro"}),true)});
