import http from "node:http"; import { readFile } from "node:fs/promises";
import { buildOrderMessage, askYesNo, redact } from "./agent.mjs";
import { connectT3n } from "./t3n.mjs";
const vault = { name:"Demo Customer", phone:"+6281200000000", address:"Jl. Demo No. 1, Surakarta", payment_ref:"PAY-DEMO-001", paid:true };
const t3 = await connectT3n().catch(e=>({mode:"demo",reason:String(e.message||e)}));
http.createServer(async (req,res)=>{
  if(req.url==="/api/status"){ res.setHeader("content-type","application/json");
    return res.end(JSON.stringify({ t3n:t3.mode, tenantDid:t3.tenantDid||null, note:t3.reason||"connected" })); }
  if(req.url==="/api/order"){ res.setHeader("content-type","application/json");
    const msg = buildOrderMessage({id:"ORD-1",item:"Ayam Kremes",qty:2});
    return res.end(JSON.stringify({ agentSees:msg, paid:askYesNo(vault,"paid?"),
      leakCheck: redact("ship to "+vault.name+" "+vault.phone, vault) })); }
  const html = await readFile(new URL("../docs/index.html", import.meta.url));
  res.setHeader("content-type","text/html"); res.end(html);
}).listen(process.env.PORT||4176, ()=>console.log("SealedShop on", process.env.PORT||4176, "T3N:", t3.mode));
