import init, { greet } from "../pkg/rust_wasm_browser_demo.js";

async function run() {
    await init(new URL("../pkg/rust_wasm_browser_demo_bg.wasm", import.meta.url));
    greet();
}

document.getElementById("btn").addEventListener("click", run);
