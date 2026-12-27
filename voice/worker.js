// Runs the voice model away from the page so the screen never freezes.
importScripts("ort.js", "g2p.js");
let session, ready;
async function load(parts, wasm) {
  ort.env.wasm.numThreads = 1; ort.env.wasm.wasmBinary = wasm;
  ort.env.wasm.wasmPaths = { mjs: new URL("ort-wasm-simd-threaded.mjs", self.location.href).href };
  session = await ort.InferenceSession.create(parts, { executionProviders: ["wasm"], graphOptimizationLevel: "all" });
}
async function say(text, slow) {
  const out = [];
  for (const s of sentences(text)) {
    const x = ids(s), r = await session.run({ input: new ort.Tensor("int64", BigInt64Array.from(x, BigInt), [1, x.length]), input_lengths: new ort.Tensor("int64", BigInt64Array.from([BigInt(x.length)]), [1]), scales: new ort.Tensor("float32", Float32Array.from([.45, slow, .5]), [3]) });
    out.push(Object.values(r)[0].data, new Float32Array(3300));
  }
  const n = out.reduce((a, b) => a + b.length, 0), w = new Float32Array(n); let o = 0; out.forEach(a => { w.set(a, o); o += a.length; });
  let pk = 0; for (const v of w) pk = Math.max(pk, Math.abs(v)); if (pk > .9) for (let i = 0; i < n; i++) w[i] *= .9 / pk;
  return w;
}
let queue = Promise.resolve();
onmessage = ({ data }) => { queue = queue.then(async () => { try {
  if (data.load) { await load(new Uint8Array(data.load), data.wasm); postMessage({ id: data.id, ok: true }); }
  else { const w = await say(data.text, data.slow || 1.12); postMessage({ id: data.id, wave: w }, [w.buffer]); }
} catch (e) { postMessage({ id: data.id, error: String(e && e.message || e) }); } }); };
