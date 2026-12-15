/* Bass bx-9: shared theory lesson. Reuses the guitar lesson 8-12 (script and recorded voice). */
import g from "./8-12.mjs";
export default Object.assign({}, g, { inst: g.inst || "acoustic", audio: "8-12" });
