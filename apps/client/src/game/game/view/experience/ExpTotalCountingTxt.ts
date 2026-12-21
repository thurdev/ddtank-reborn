// Gerado de `game/view/experience/ExpTotalCountingTxt.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $pre } from "@ddt/flash/as3";
import { ExpCountingTxt } from "./ExpCountingTxt";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class ExpTotalCountingTxt extends ExpCountingTxt {
  declare _bg: Bitmap;
  declare _color: number;

  static readonly RED: number = 16711680;
  static readonly GREEN: number = 65280;

  constructor(param1: string, param2: string, param3: number) {
    param3 >>>= 0;
    var $pre__color: number = 0;
    $pre__color = param3;
    super(...$pre(new.target, { "_color": $pre__color }, [param1, param2]) as [any, any]);
  }

  init(): void {
    super.init();
    if (this._color == ExpTotalCountingTxt.RED) {
      this._bg = ComponentFactory.Instance.creatBitmap("asset.experience.TotalTxtRedBg");
    }
    else {
      this._bg = ComponentFactory.Instance.creatBitmap("asset.experience.TotalTxtGreenBg");
    }
    this.addChildAt(this._bg, 0);
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    super.dispose();
  }

}
$class(ExpTotalCountingTxt, "game.view.experience.ExpTotalCountingTxt", {
  fields(this: ExpTotalCountingTxt) {
    this._bg ??= null;
    this._color ??= 0;
  },
});
