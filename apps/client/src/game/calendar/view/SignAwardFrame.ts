// Gerado de `calendar/view/SignAwardFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { SignAwardCell } from "./SignAwardCell";
import type { Point } from "@ddt/flash/geom/Point";
import type { DaylyGiveInfo } from "../../ddt/data/DaylyGiveInfo";

export class SignAwardFrame extends BaseAlerFrame {
  declare _back: DisplayObject;
  declare _awardCells: SignAwardCell[];
  declare _awards: any[];
  declare _signCount: number;

  constructor() {
    super();
    this.configUI();
  }

  __response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
    ObjectUtils.disposeObject(this);
  }

  show(param1: number, param2: any[]): void {
    param1 |= 0;
    var _loc4_: number = 0;
    var _loc7_: SignAwardCell = null;
    var _loc3_: Point = null;
    _loc4_ = 0;
    var _loc5_: number = 0;
    var _loc6_: DaylyGiveInfo = null;
    _loc7_ = null;
    this._signCount = param1;
    this._awards = param2;
    _loc3_ = ComponentFactory.Instance.creatCustomObject("Calendar.SignAward.TopLeft");
    _loc4_ = 0;
    _loc5_ = 0;
    for (_loc6_ of $each(this._awards)) {
      _loc7_ = ComponentFactory.Instance.creatCustomObject("SignAwardCell");
      this._awardCells.push(_loc7_);
      _loc7_.info = ItemManager.Instance.getTemplateById(_loc6_.TemplateID);
      _loc7_.setCount(_loc6_.Count);
      if (_loc5_ % 2 == 0) {
        _loc7_.x = _loc3_.x;
        _loc7_.y = _loc3_.y + _loc4_ * 60;
      }
      else {
        _loc7_.x = _loc3_.x + 132;
        _loc7_.y = _loc3_.y + _loc4_ * 60;
        _loc4_++;
      }
      this.addToContent(_loc7_);
      _loc5_++;
    }
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
  }

  configUI(): void {
    this.info = new AlertInfo(LanguageMgr.GetTranslation("tank.calendar.sign.title"), LanguageMgr.GetTranslation("ok"), "", true, false);
    this._back = ComponentFactory.Instance.creatComponentByStylename("Calendar.SignAward.Back");
    this.addToContent(this._back);
  }

  dispose(): void {
    while (this._awardCells.length > 0) {
      ObjectUtils.disposeObject(this._awardCells.shift());
    }
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    super.dispose();
  }

}
$class(SignAwardFrame, "calendar.view.SignAwardFrame", {
  fields(this: SignAwardFrame) {
    this._back ??= null;
    this._awardCells ??= null;
    this._awards ??= null;
    this._signCount ??= 0;
    this._awardCells = [];
  },
});
