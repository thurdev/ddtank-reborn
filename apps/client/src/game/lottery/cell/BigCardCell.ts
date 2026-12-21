// Gerado de `lottery/cell/BigCardCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { SmallCardCell } from "./SmallCardCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class BigCardCell extends SmallCardCell {
  declare _bg: Bitmap;
  declare _nameField: FilterFrameText;
  declare _shading: Bitmap;
  declare _isShowName: boolean;

  constructor() {
    super();
  }

  get isShowName(): boolean {
    return this._isShowName;
  }

  set isShowName(param1: boolean) {
    this._isShowName = param1;
  }

  initView(): void {
    super.initView();
    this._nameField = ComponentFactory.Instance.creatComponentByStylename("lottery.lotteryCardCell.nameField");
    this.addChild(this._nameField);
    this._selectedBg.setFrame(2);
    ShowTipManager.Instance.removeTip(this);
    this.addEventListener(MouseEvent.CLICK, $m(this, "__cellClick"));
  }

  updateSize(): void {
    var _loc1_: Rectangle = null;
    _loc1_ = null;
    _loc1_ = ComponentFactory.Instance.creatCustomObject("lottery.cardCell.picBigSize");
    this._pic.width = _loc1_.width;
    this._pic.height = _loc1_.height;
    _loc1_ = ComponentFactory.Instance.creatCustomObject("lottery.cardCell.selectedBigSize");
    this._selectedBg.width = _loc1_.width;
    this._selectedBg.height = _loc1_.height;
    this._selectedBg.x = _loc1_.x;
    this._selectedBg.y = _loc1_.y;
  }

  set cardId(param1: number) {
    param1 |= 0;
    super.cardId = param1;
    this._nameField.text = String(this._tipData);
    this._nameField.visible = this.isShowName;
  }

  __cellClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__cellClick"));
    if (this._nameField) {
      ObjectUtils.disposeObject(this._nameField);
    }
    this._nameField = null;
    super.dispose();
  }

  get cardId(): any { return super.cardId; }
}
$class(BigCardCell, "lottery.cell.BigCardCell", {
  fields(this: BigCardCell) {
    this._bg ??= null;
    this._nameField ??= null;
    this._shading ??= null;
    this._isShowName = true;
  },
  describe: "a:isShowName:Boolean:readwrite;a:cardId:int:writeonly",
});
