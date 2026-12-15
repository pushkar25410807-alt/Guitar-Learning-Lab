/* Bass bx-4: shared theory lesson. Reuses the guitar lesson 5-14 (script and recorded voice). */
import g from "./5-14.mjs";
export default Object.assign({}, g, { inst: g.inst || "acoustic", audio: "5-14" });
