const rpcUrls = [
  "https://api.mainnet-beta.solana.com",
  "https://solana-rpc.publicnode.com",
  "https://rpc.ankr.com/solana",
  "https://solana-mainnet.g.allnodes.com",
  "https://ssc-dao.genesysgo.net",
  "https://rpc.shdwdrive.com"
];

const address = "6BNVN3xDypMBuMTNYiHnFevmdYjRyfkiWS9TMjH7R2o";

async function test() {
  for (const url of rpcUrls) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "getBalance",
          params: [address]
        })
      });
      const data = await res.json();
      console.log(`${url}:`, JSON.stringify(data));
    } catch (err) {
      console.log(`${url} ERROR:`, err.message);
    }
  }
}

test();
