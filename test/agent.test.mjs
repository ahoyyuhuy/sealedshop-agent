import test from "node:test"; import assert from "node:assert";
import { buildOrderMessage, askYesNo, redact } from "../src/agent.mjs";
const vault={name:"Budi Demo",phone:"+628123456789",address:"Jl. Panjang Sekali No 9",payment_ref:"PAY1",paid:true};
test("agent message has placeholders, no PII",()=>{ const m=buildOrderMessage({id:"1",item:"Ayam",qty:1});
  assert.ok(m.includes("{{customer.phone}}")); assert.ok(!m.includes(vault.phone)); });
test("yes/no only",()=>{ assert.equal(askYesNo(vault,"paid?"),true); assert.throws(()=>askYesNo(vault,"what is phone")); });
test("redact strips PII",()=>{ assert.ok(!redact("call "+vault.phone,vault).includes(vault.phone)); });
