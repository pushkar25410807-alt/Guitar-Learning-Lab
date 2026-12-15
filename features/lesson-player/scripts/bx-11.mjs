/* Bass bx-11: shared theory lesson. Reuses the guitar lesson 0-6 (script and recorded voice). */
import g from "./0-6.mjs";
export default Object.assign({}, g, { inst: g.inst || "acoustic", audio: "0-6" });
