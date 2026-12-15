/* Bass bx-5: shared theory lesson. Reuses the guitar lesson 6-2 (script and recorded voice). */
import g from "./6-2.mjs";
export default Object.assign({}, g, { inst: g.inst || "acoustic", audio: "6-2" });
