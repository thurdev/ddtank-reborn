// Gerado de `com/pickgliss/ui/text/FilterFrameTextWithTips.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { FilterFrameText } from "./FilterFrameText";
import { ITipedDisplay } from "../core/ITipedDisplay";
import { ShowTipManager } from "../ShowTipManager";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class FilterFrameTextWithTips extends FilterFrameText {
  declare _tipStyle: string;
  declare _tipGapV: number;
  declare _tipGapH: number;
  declare _tipDirctions: string;
  declare _tipData: any;

  constructor() {
    super();
    ShowTipManager.Instance.addTip(this);
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    this._tipData = param1;
  }

  get tipDirctions(): string {
    return this._tipDirctions;
  }

  set tipDirctions(param1: string) {
    this._tipDirctions = param1;
  }

  get tipGapH(): number {
    return this._tipGapH;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
    this._tipGapH = param1;
  }

  get tipGapV(): number {
    return this._tipGapV;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
    this._tipGapV = param1;
  }

  get tipStyle(): string {
    return this._tipStyle;
  }

  set tipStyle(param1: string) {
    this._tipStyle = param1;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    super.dispose();
    ShowTipManager.Instance.removeTip(this);
  }

}
$class(FilterFrameTextWithTips, "com.pickgliss.ui.text.FilterFrameTextWithTips", {
  implements: [ITipedDisplay],
  fields(this: FilterFrameTextWithTips) {
    this._tipStyle ??= null;
    this._tipGapV ??= 0;
    this._tipGapH ??= 0;
    this._tipDirctions ??= null;
    this._tipData ??= null;
  },
  describe: "a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
