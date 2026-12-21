// Gerado de `ddt/view/bossbox/SmallBoxButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { BossBoxManager } from "../../manager/BossBoxManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TimeBoxEvent } from "./TimeBoxEvent";
import { SoundManager } from "../../manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { MovieImage } from "../../../com/pickgliss/ui/image/MovieImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { TimeTip } from "./TimeTip";
import type { Point } from "@ddt/flash/geom/Point";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class SmallBoxButton extends Sprite {
  declare _closeBox: MovieImage;
  declare _openBoxAsset: MovieImage;
  declare _openBox: Sprite;
  declare _delayText: Sprite;
  declare timeText: FilterFrameText;
  declare _timeSprite: TimeTip;
  declare _pointArray: Point[];

  static readonly showTypeWait: number = 1;
  static readonly showTypeCountDown: number = 2;
  static readonly showTypeOpenbox: number = 3;
  static readonly showTypeHide: number = 4;
  static readonly HALL_POINT: number = 0;
  static readonly PVR_ROOMLIST_POINT: number = 1;
  static readonly PVP_ROOM_POINT: number = 2;
  static readonly PVE_ROOMLIST_POINT: number = 3;
  static readonly PVE_ROOM_POINT: number = 4;
  static readonly HOTSPRING_ROOMLIST_POINT: number = 5;
  static readonly HOTSPRING_ROOM_POINT: number = 6;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this.init(param1);
    this.initEvent();
  }

  init(param1: number): void {
    param1 |= 0;
    this._getPoint();
    this._delayText = new Sprite();
    this._openBox = new Sprite();
    this._openBox.graphics.beginFill(0, 0);
    this._openBox.graphics.drawRect(-22, -8, 115, 70);
    this._openBox.graphics.endFill();
    this._closeBox = ComponentFactory.Instance.creat("bossbox.closeBox");
    this._openBoxAsset = ComponentFactory.Instance.creat("bossbox.openBox");
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.timeBox.timeBGAsset");
    this.timeText = ComponentFactory.Instance.creat("bossbox.TimeBoxStyle");
    this._delayText.addChild(_loc2_);
    this._delayText.addChild(this.timeText);
    this._timeSprite = ComponentFactory.Instance.creat("TimeBox.TimeTip");
    this._timeSprite.tipData = LanguageMgr.GetTranslation("tanl.timebox.tipMes");
    this._timeSprite.setView(this._closeBox, this._delayText);
    this._timeSprite.buttonMode = true;
    this.addChild(this._timeSprite);
    this._openBox.addChild(this._openBoxAsset);
    this.addChild(this._openBox);
    this.showType(BossBoxManager.instance.boxButtonShowType);
    this.updateTime(BossBoxManager.instance.delaySumTime);
    this.x = this._pointArray[param1].x;
    this.y = this._pointArray[param1].y;
  }

  _getPoint(): void {
    var _loc2_: Point = null;
    this._pointArray = [];
    var _loc1_: number = 0;
    while (_loc1_ < 7) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("smallBoxbutton.point" + _loc1_);
      this._pointArray.push(_loc2_);
      _loc1_++;
    }
  }

  initEvent(): void {
    this._openBox.buttonMode = true;
    this._openBox.addEventListener(MouseEvent.CLICK, $m(this, "_click"));
    this._timeSprite.addEventListener(MouseEvent.CLICK, $m(this, "_click"));
    BossBoxManager.instance.addEventListener(TimeBoxEvent.UPDATESMALLBOXBUTTONSTATE, $m(this, "_updateSmallBoxState"));
    BossBoxManager.instance.addEventListener(TimeBoxEvent.UPDATETIMECOUNT, $m(this, "_updateTimeCount"));
  }

  updateTime(param1: number): void {
    param1 |= 0;
    var _loc2_: number = param1;
    var _loc3_: number = int(_loc2_ / 60);
    var _loc4_: number = _loc2_ % 60;
    var _loc5_: string = "00:";
    if (_loc3_ < 10) {
      _loc5_ += "0" + _loc3_;
    }
    else {
      _loc5_ += _loc3_;
    }
    _loc5_ += ":";
    if (_loc4_ < 10) {
      _loc5_ += "0" + _loc4_;
    }
    else {
      _loc5_ += _loc4_;
    }
    this.timeText.text = _loc5_;
  }

  showType(param1: number): void {
    param1 |= 0;
    switch (param1) {
      case SmallBoxButton.showTypeWait:
        this._timeSprite.closeBox.visible = true;
        this._openBox.visible = false;
        this._timeSprite.delayText.visible = false;
        break;
      case SmallBoxButton.showTypeCountDown:
        this._timeSprite.closeBox.visible = true;
        this._openBox.visible = false;
        this._timeSprite.delayText.visible = true;
        break;
      case SmallBoxButton.showTypeOpenbox:
        this._timeSprite.closeBox.visible = false;
        this._openBox.visible = true;
        this._timeSprite.delayText.visible = false;
        break;
      case SmallBoxButton.showTypeHide:
        this.visible = false;
    }
  }

  _click(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    BossBoxManager.instance.showTimeBox();
  }

  _updateSmallBoxState(param1: TimeBoxEvent): void {
    this.showType(param1.boxButtonShowType);
  }

  _updateTimeCount(param1: TimeBoxEvent): void {
    this.updateTime(param1.delaySumTime);
  }

  removeEvent(): void {
    this._openBox.removeEventListener(MouseEvent.CLICK, $m(this, "_click"));
    this._timeSprite.removeEventListener(MouseEvent.CLICK, $m(this, "_click"));
    BossBoxManager.instance.removeEventListener(TimeBoxEvent.UPDATESMALLBOXBUTTONSTATE, $m(this, "_updateSmallBoxState"));
    BossBoxManager.instance.removeEventListener(TimeBoxEvent.UPDATETIMECOUNT, $m(this, "_updateTimeCount"));
  }

  dispose(): void {
    this.removeEvent();
    if (this._closeBox) {
      ObjectUtils.disposeObject(this._closeBox);
    }
    this._closeBox = null;
    if (this._openBoxAsset) {
      ObjectUtils.disposeObject(this._openBoxAsset);
    }
    this._openBoxAsset = null;
    if (this._openBox) {
      ObjectUtils.disposeObject(this._openBox);
    }
    this._openBox = null;
    if (this._delayText) {
      ObjectUtils.disposeObject(this._delayText);
    }
    this._delayText = null;
    if (this.timeText) {
      ObjectUtils.disposeObject(this.timeText);
    }
    this.timeText = null;
    if (this._timeSprite) {
      ObjectUtils.disposeObject(this._timeSprite);
    }
    this._timeSprite = null;
    this._pointArray = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(SmallBoxButton, "ddt.view.bossbox.SmallBoxButton", {
  implements: [Disposeable],
  fields(this: SmallBoxButton) {
    this._closeBox ??= null;
    this._openBoxAsset ??= null;
    this._openBox ??= null;
    this._delayText ??= null;
    this.timeText ??= null;
    this._timeSprite ??= null;
    this._pointArray ??= null;
  },
});
