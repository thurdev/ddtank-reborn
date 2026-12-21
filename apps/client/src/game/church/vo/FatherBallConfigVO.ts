// Gerado de `church/vo/FatherBallConfigVO.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class FatherBallConfigVO {
  declare _isMask: string;
  declare _rowNumber: number;
  declare _rowWitdh: number;
  declare _rowHeight: number;
  declare _frameStep: number;
  declare _sleepSecond: number;

  constructor() {
    $init(this);
  }

  get isMask(): string {
    return this._isMask;
  }

  set isMask(param1: string) {
    this._isMask = param1;
  }

  get sleepSecond(): number {
    return this._sleepSecond;
  }

  set sleepSecond(param1: number) {
    param1 |= 0;
    this._sleepSecond = param1;
  }

  get frameStep(): number {
    return this._frameStep;
  }

  set frameStep(param1: number) {
    param1 = +param1;
    this._frameStep = param1;
  }

  get rowHeight(): number {
    return this._rowHeight;
  }

  set rowHeight(param1: number) {
    param1 = +param1;
    this._rowHeight = param1;
  }

  get rowWitdh(): number {
    return this._rowWitdh;
  }

  set rowWitdh(param1: number) {
    param1 = +param1;
    this._rowWitdh = param1;
  }

  get rowNumber(): number {
    return this._rowNumber;
  }

  set rowNumber(param1: number) {
    param1 |= 0;
    this._rowNumber = param1;
  }

}
$class(FatherBallConfigVO, "church.vo.FatherBallConfigVO", {
  fields(this: FatherBallConfigVO) {
    this._isMask ??= null;
    this._rowNumber ??= 0;
    this._rowWitdh ??= NaN;
    this._rowHeight ??= NaN;
    this._frameStep ??= NaN;
    this._sleepSecond ??= 0;
  },
  describe: "a:isMask:String:readwrite;a:sleepSecond:int:readwrite;a:frameStep:Number:readwrite;a:rowHeight:Number:readwrite;a:rowWitdh:Number:readwrite;a:rowNumber:int:readwrite",
});
