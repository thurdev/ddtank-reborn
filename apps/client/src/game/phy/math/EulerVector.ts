// Gerado de `phy/math/EulerVector.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class EulerVector {
  declare x0: number;
  declare x1: number;
  declare x2: number;

  constructor(param1: number, param2: number, param3: number) {
    param1 = +param1; param2 = +param2; param3 = +param3;
    $init(this);
    this.x0 = param1;
    this.x1 = param2;
    this.x2 = param3;
  }

  clear(): void {
    this.x0 = 0;
    this.x1 = 0;
    this.x2 = 0;
  }

  clearMotion(): void {
    this.x1 = 0;
    this.x2 = 0;
  }

  ComputeOneEulerStep(param1: number, param2: number, param3: number, param4: number): void {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    this.x2 = (param3 - param2 * this.x1) / param1;
    this.x1 += this.x2 * param4;
    this.x0 += this.x1 * param4;
  }

  toString(): string {
    return "x:" + this.x0 + ",v:" + this.x1 + ",a" + this.x2;
  }

}
$class(EulerVector, "phy.math.EulerVector", {
  fields(this: EulerVector) {
    this.x0 ??= NaN;
    this.x1 ??= NaN;
    this.x2 ??= NaN;
  },
  describe: "v:x0:Number;v:x1:Number;v:x2:Number",
});
