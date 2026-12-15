/* Bass bx-1: shared theory lesson. Reuses the guitar lesson 3-1 (script and recorded voice). */
import g from "./3-1.mjs";
export default Object.assign({}, g, { inst: g.inst || "acoustic", audio: "3-1" });
