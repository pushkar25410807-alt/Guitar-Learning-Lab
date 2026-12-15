/* Bass bx-14: shared theory lesson. Reuses the guitar lesson 3-13 (script and recorded voice). */
import g from "./3-13.mjs";
export default Object.assign({}, g, { inst: g.inst || "acoustic", audio: "3-13" });
