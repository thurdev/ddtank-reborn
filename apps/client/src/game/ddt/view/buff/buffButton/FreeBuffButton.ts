// Gerado de `ddt/view/buff/buffButton/FreeBuffButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BuffButton } from "./BuffButton";
import { BuffInfo } from "../../../data/BuffInfo";
import { BuffTipInfo } from "../../tips/BuffTipInfo";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class FreeBuffButton extends BuffButton {
  constructor() {
    super("asset.core.freeAsset");
    this.info = new BuffInfo(BuffInfo.FREE);
  }

  __onclick(param1: MouseEvent): void {
  }

  set info(param1: BuffInfo) {
  }

  get tipData(): any {
    if (this._tipData == null) {
      this._tipData = new BuffTipInfo();
      this._tipData.isActive = true;
      this._tipData.isFree = true;
    }
    return this._tipData;
  }

  get info(): any { return super.info; }
  set tipData(value: any) { super.tipData = value; }
}
$class(FreeBuffButton, "ddt.view.buff.buffButton.FreeBuffButton", {
  describe: "a:info:ddt.data::BuffInfo:writeonly;a:tipData:Object:readonly",
});
