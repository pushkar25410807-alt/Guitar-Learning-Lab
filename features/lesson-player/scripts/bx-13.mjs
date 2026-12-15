/* Bass bx-13: shared theory lesson. Reuses the guitar lesson 1-6 (script and recorded voice). */
import g from "./1-6.mjs";
export default Object.assign({}, g, { inst: g.inst || "acoustic", audio: "1-6" });
