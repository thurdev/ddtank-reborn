// Gerado de `lottery/cell/ChoosedCardCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { BigCardCell } from "./BigCardCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class ChoosedCardCell extends Sprite {
  declare _bgAsset: Bitmap;
  declare _shadingAsset: Bitmap;
  declare _cardCell: BigCardCell;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._shadingAsset = ComponentFactory.Instance.creatBitmap("asset.lotteryCardCell.shadingAsset");
    this.addChild(this._shadingAsset);
    this._bgAsset = ComponentFactory.Instance.creatBitmap("asset.lotteryCardCell.BGAsset");
    this.addChild(this._bgAsset);
    this._cardCell = new BigCardCell();
    this._cardCell.tipDirctions = "0,1,2";
    this.addChild(this._cardCell);
    this._cardCell.visible = false;
  }

  get cardId(): number {
    return this._cardCell.cardId;
  }

  show(param1: number): void {
    param1 |= 0;
    this._cardCell.cardId = param1;
    this._cardCell.visible = this.mouseEnabled = this.mouseChildren = true;
  }

  hide(): void {
    this._cardCell.visible = this.mouseEnabled = this.mouseChildren = false;
  }

  get isEmptyCard(): boolean {
    return this._cardCell.visible == false;
  }

  dispose(): void {
    if (this._bgAsset) {
      ObjectUtils.disposeObject(this._bgAsset);
    }
    this._bgAsset = null;
    if (this._shadingAsset) {
      ObjectUtils.disposeObject(this._shadingAsset);
    }
    this._shadingAsset = null;
    if (this._cardCell) {
      ObjectUtils.disposeObject(this._cardCell);
    }
    this._cardCell = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ChoosedCardCell, "lottery.cell.ChoosedCardCell", {
  implements: [Disposeable],
  fields(this: ChoosedCardCell) {
    this._bgAsset ??= null;
    this._shadingAsset ??= null;
    this._cardCell ??= null;
  },
  describe: "a:cardId:int:readonly;a:isEmptyCard:Boolean:readonly",
});
