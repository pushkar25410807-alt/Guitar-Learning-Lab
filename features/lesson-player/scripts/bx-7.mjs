/* Bass bx-7: shared theory lesson. Reuses the guitar lesson 8-11 (script and recorded voice). */
import g from "./8-11.mjs";
export default Object.assign({}, g, { inst: g.inst || "acoustic", audio: "8-11" });
