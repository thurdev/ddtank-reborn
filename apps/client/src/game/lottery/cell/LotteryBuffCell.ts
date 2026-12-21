// Gerado de `lottery/cell/LotteryBuffCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { Event } from "@ddt/flash/events/Event";
import { EquipType } from "../../ddt/data/EquipType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";

export class LotteryBuffCell extends BaseCell {
  declare _timeLimit: ScaleFrameImage;
  declare _buffName: ScaleFrameImage;

  constructor() {
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 46, 60);
    _loc1_.graphics.endFill();
    super(_loc1_);
    this.initII();
    this.addEvent();
  }

  initII(): void {
    this._timeLimit = ComponentFactory.Instance.creatComponentByStylename("lottery.buffCell.timeLimit");
    this.addChild(this._timeLimit);
    this._buffName = ComponentFactory.Instance.creatComponentByStylename("lottery.buffCell.buffName");
    this.addChild(this._buffName);
    this.PicPos = new Point(-3, -6);
  }

  addEvent(): void {
    this.addEventListener(Event.CHANGE, $m(this, "__infoChange"));
  }

  __infoChange(param1: Event): void {
    this._buffName.visible = true;
    switch (this._info.TemplateID) {
      case EquipType.PREVENT_KICK:
        this._buffName.visible = false;
        break;
      case EquipType.DOUBLE_GESTE_CARD:
        this._buffName.setFrame(2);
        break;
      case EquipType.DOUBLE_EXP_CARD:
        this._buffName.setFrame(1);
        break;
      case EquipType.FREE_PROP_CARD:
        this._buffName.visible = false;
        break;
      default:
        this._buffName.visible = false;
    }
  }

  set timeLimit(param1: number) {
    param1 |= 0;
    this._timeLimit.setFrame(param1);
  }

  dispose(): void {
    super.dispose();
    this.removeEventListener(Event.CHANGE, $m(this, "__infoChange"));
    if (this._buffName) {
      ObjectUtils.disposeObject(this._buffName);
    }
    this._buffName = null;
    if (this._timeLimit) {
      ObjectUtils.disposeObject(this._timeLimit);
    }
    this._timeLimit = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LotteryBuffCell, "lottery.cell.LotteryBuffCell", {
  fields(this: LotteryBuffCell) {
    this._timeLimit ??= null;
    this._buffName ??= null;
  },
  describe: "a:timeLimit:int:writeonly",
});
