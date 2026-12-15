/* Bass bx-6: shared theory lesson. Reuses the guitar lesson 8-10 (script and recorded voice). */
import g from "./8-10.mjs";
export default Object.assign({}, g, { inst: g.inst || "acoustic", audio: "8-10" });
