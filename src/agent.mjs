// SealedShop Agent: AI never sees raw customer PII.
// Sensitive values live as placeholders; T3N TEE contract fills them in-enclave
// after checking the owner's delegation grant (docs.terminal3.io ADK).
export const FIELDS = ["name","phone","address","payment_ref"];
export function placeholder(field){ if(!FIELDS.includes(field)) throw new Error("unknown field "+field); return "{{customer."+field+"}}"; }
export function buildOrderMessage(order){
  return `Order ${order.id}: ${order.item} x${order.qty}. Ship to ${placeholder("name")}, ${placeholder("address")}. Call ${placeholder("phone")} on arrival. Payment ${placeholder("payment_ref")}.`;
}
export function askYesNo(vault, question){
  // Agent may only ask yes/no questions of the sealed vault, never read values.
  const q = question.toLowerCase();
  if(q.includes("paid")) return vault.paid === true;
  if(q.includes("address complete")) return Boolean(vault.address && vault.address.length > 10);
  if(q.includes("phone valid")) return /^\+?\d{9,15}$/.test(String(vault.phone||"").replace(/[\s-]/g,""));
  throw new Error("only yes/no vault questions allowed");
}
export function redact(text, vault){
  let out = String(text);
  for(const f of FIELDS){ const v = vault[f]; if(v) out = out.split(String(v)).join(placeholder(f)); }
  return out;
}
