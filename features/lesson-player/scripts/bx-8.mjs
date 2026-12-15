/* Bass bx-8: shared theory lesson. Reuses the guitar lesson 8-6 (script and recorded voice). */
import g from "./8-6.mjs";
export default Object.assign({}, g, { inst: g.inst || "acoustic", audio: "8-6" });
