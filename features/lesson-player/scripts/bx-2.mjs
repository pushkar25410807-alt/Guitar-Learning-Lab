/* Bass bx-2: shared theory lesson. Reuses the guitar lesson 3-12 (script and recorded voice). */
import g from "./3-12.mjs";
export default Object.assign({}, g, { inst: g.inst || "acoustic", audio: "3-12" });
