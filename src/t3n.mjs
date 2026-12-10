// Real T3N ADK integration (docs.terminal3.io/developers/adk/get-started/quickstart).
// Needs T3N_API_KEY from https://www.terminal3.io/claim-page (self-serve, free test credits).
export async function connectT3n(){
  const key = process.env.T3N_API_KEY;
  if(!key) return { mode:"demo", reason:"T3N_API_KEY not set — claim free key at terminal3.io/claim-page" };
  const sdk = await import("@terminal3/t3n-sdk");
  sdk.setEnvironment("testnet");
  const wasmComponent = await sdk.loadWasmComponent();
  const address = sdk.eth_get_address(key);
  const t3n = new sdk.T3nClient({ trustAnchor: await sdk.resolveTrustAnchor("testnet"), wasmComponent,
    handlers:{ EthSign: sdk.metamask_sign(address, undefined, key) } });
  await t3n.handshake();
  const did = await t3n.authenticate(sdk.createEthAuthInput(address));
  return { mode:"live", tenantDid: did.value, t3n };
}
