/* Bass bx-3: shared theory lesson. Reuses the guitar lesson 3-11 (script and recorded voice). */
import g from "./3-11.mjs";
export default Object.assign({}, g, { inst: g.inst || "acoustic", audio: "3-11" });
