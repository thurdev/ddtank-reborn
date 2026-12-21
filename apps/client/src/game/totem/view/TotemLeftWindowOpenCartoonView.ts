// Gerado de `totem/view/TotemLeftWindowOpenCartoonView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { Event } from "@ddt/flash/events/Event";
import { TweenLite } from "../../com/greensock/TweenLite";
import { TotemManager } from "../TotemManager";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TotemDataVo } from "../data/TotemDataVo";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class TotemLeftWindowOpenCartoonView extends Sprite {
  declare _pointBomb: MovieClip;
  declare _lightBomb: MovieClip;
  declare _failPointBomb: MovieClip;
  declare _failTipTxtBitmap: Bitmap;
  declare _moveLightList: MovieClip[];
  declare _openUsedNextPointInfo: TotemDataVo;
  declare _openUsedCallback: Function;
  declare _failOpenNextPointInfo: TotemDataVo;
  declare _failOpenCallback: Function;
  declare _totemPointLocationList: any[];
  declare __refreshGlowFilter: Function;
  declare __refreshTotemPoint: Function;
  declare _addTxt: FilterFrameText;
  declare _propertyTxtList: any[];
  declare _failBombCount: number;
  declare _bombCount: number;
  declare _moveTxtCount: number;
  declare _moveTxtEndCallbackTag: number;
  declare _moveLightCount: number;

  constructor(param1: any[], param2: Function, param3: Function) {
    super();
    $init(this);
    this._totemPointLocationList = param1;
    this.__refreshGlowFilter = param2;
    this.__refreshTotemPoint = param3;
    this._pointBomb = ComponentFactory.Instance.creat("asset.totem.open.pointBomb");
    this._lightBomb = ComponentFactory.Instance.creat("asset.totem.open.lightBomb");
    this._pointBomb.gotoAndStop(2);
    this._lightBomb.gotoAndStop(2);
    this._failPointBomb = ComponentFactory.Instance.creat("asset.totem.failOpen.pointBomb");
    this._failPointBomb.gotoAndStop(2);
    this._failTipTxtBitmap = ComponentFactory.Instance.creatBitmap("asset.totem.failOpen.tipTxt");
    this._addTxt = ComponentFactory.Instance.creatComponentByStylename("totem.totemOpenCartoon.moveTxt");
    this._addTxt.alpha = 0;
    this._propertyTxtList = LanguageMgr.GetTranslation("ddt.totem.sevenProperty").split(",");
  }

  failRefreshView(param1: TotemDataVo, param2: Function = null): void {
    this._failOpenNextPointInfo = param1;
    this._failOpenCallback = param2;
    this.showFailOpenCartoon();
  }

  showFailOpenCartoon(): void {
    var _loc1_: any = null;
    _loc1_ = null;
    _loc1_ = null;
    _loc1_ = null;
    _loc1_ = this._totemPointLocationList[this._failOpenNextPointInfo.Page - 1][this._failOpenNextPointInfo.Location - 1];
    this._lightBomb.gotoAndStop(1);
    this._failPointBomb.x = Number(_loc1_.x);
    this._failPointBomb.y = _loc1_.y - 25;
    this._lightBomb.x = Number(_loc1_.x);
    this._lightBomb.y = Number(_loc1_.y + 17);
    this.addChild(this._lightBomb);
    this._failTipTxtBitmap.x = _loc1_.x - 26;
    this._failTipTxtBitmap.y = _loc1_.y - 15;
    this._failBombCount = 0;
    this._lightBomb.addEventListener(Event.ENTER_FRAME, $m(this, "lightBombFrameHandler"), false, 0, true);
  }

  lightBombFrameHandler(param1: Event): void {
    ++this._failBombCount;
    if (this._failBombCount == 8) {
      this._lightBomb.removeEventListener(Event.ENTER_FRAME, $m(this, "lightBombFrameHandler"));
      this._lightBomb.gotoAndStop(2);
      this.removeChild(this._lightBomb);
      this._failPointBomb.gotoAndStop(1);
      this.addChild(this._failPointBomb);
      this._failBombCount = 0;
      this._failPointBomb.addEventListener(Event.ENTER_FRAME, $m(this, "pointBombFrameHandler"), false, 0, true);
    }
  }

  pointBombFrameHandler(param1: Event): void {
    ++this._failBombCount;
    if (this._failBombCount == 6) {
      this.addChild(this._failTipTxtBitmap);
      TweenLite.to(this._failTipTxtBitmap, 0.6, { "y": this._failTipTxtBitmap.y - 56, "onComplete": $m(this, "moveFailTxtCompleteHandler") });
    }
    else if (this._failBombCount == 14) {
      if (this._failPointBomb) {
        this._failPointBomb.removeEventListener(Event.ENTER_FRAME, $m(this, "pointBombFrameHandler"));
        this._failPointBomb.gotoAndStop(2);
        this.removeChild(this._failPointBomb);
      }
    }
  }

  moveFailTxtCompleteHandler(): void {
    if (this._failTipTxtBitmap) {
      this.removeChild(this._failTipTxtBitmap);
    }
    if (this._failOpenCallback != null) {
      this._failOpenCallback();
      this._failOpenCallback = null;
    }
    this._failOpenNextPointInfo = null;
  }

  refreshView(param1: TotemDataVo, param2: Function = null): void {
    this._openUsedNextPointInfo = param1;
    this._openUsedCallback = param2;
    this.showOpenCartoon();
  }

  showOpenCartoon(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    if (!this._openUsedNextPointInfo) {
      _loc1_ = 5;
      _loc2_ = 7;
    }
    else if (this._openUsedNextPointInfo.Location == 1) {
      if (this._openUsedNextPointInfo.Layers == 1) {
        _loc1_ = this._openUsedNextPointInfo.Page - 1;
      }
      else {
        _loc1_ = this._openUsedNextPointInfo.Page;
      }
      _loc2_ = 7;
    }
    else {
      _loc1_ = this._openUsedNextPointInfo.Page;
      _loc2_ = this._openUsedNextPointInfo.Location - 1;
    }
    this.addTotemPointCartoon(this._totemPointLocationList[_loc1_ - 1][_loc2_ - 1]);
  }

  addTotemPointCartoon(param1: any): void {
    this._pointBomb.gotoAndStop(1);
    this._lightBomb.gotoAndStop(1);
    this._pointBomb.x = Number(param1.x);
    this._pointBomb.y = param1.y - 25;
    this._lightBomb.x = Number(param1.x);
    this._lightBomb.y = Number(param1.y + 17);
    this.addChild(this._lightBomb);
    this.addChild(this._pointBomb);
    this._addTxt.x = param1.x - 26;
    this._addTxt.y = param1.y - 15;
    this._bombCount = 0;
    this._pointBomb.addEventListener(Event.ENTER_FRAME, $m(this, "bombFrameHandler"), false, 0, true);
  }

  bombFrameHandler(param1: Event): void {
    ++this._bombCount;
    if (this._bombCount == 8) {
      this._lightBomb.gotoAndStop(2);
      this.removeChild(this._lightBomb);
    }
    if (this._bombCount == 24) {
      this._pointBomb.removeEventListener(Event.ENTER_FRAME, $m(this, "bombFrameHandler"));
      this._pointBomb.gotoAndStop(2);
      this.removeChild(this._pointBomb);
      this._moveTxtEndCallbackTag = 0;
      if (this._openUsedNextPointInfo && this._openUsedNextPointInfo.Location != 1) {
        this.__refreshGlowFilter(this._openUsedNextPointInfo.Page, this._openUsedNextPointInfo);
        this.showMoveLigthCartoon();
      }
      else if (this._openUsedNextPointInfo && this._openUsedNextPointInfo.Page != 1 && this._openUsedNextPointInfo.Layers == 1 && this._openUsedNextPointInfo.Location == 1) {
        this._moveTxtEndCallbackTag = 1;
      }
      else {
        this._moveTxtEndCallbackTag = 2;
      }
      this.showMoveTxt();
    }
  }

  showMoveTxt(): void {
    var _loc1_: number = 0;
    if (this._openUsedNextPointInfo) {
      _loc1_ = this._openUsedNextPointInfo.Point - 1;
    }
    else {
      _loc1_ = 350;
    }
    var _loc2_: TotemDataVo = TotemManager.instance.getCurInfoByLevel(_loc1_);
    this._addTxt.text = this._propertyTxtList[_loc2_.Location - 1] + " +" + _loc2_.addValue;
    this._moveTxtCount = 0;
    this._addTxt.addEventListener(Event.ENTER_FRAME, $m(this, "moveTxtHandler"), false, 0, true);
    this.addChild(this._addTxt);
  }

  moveTxtHandler(param1: Event): void {
    var _loc2_: number = 0;
    ++this._moveTxtCount;
    if (this._moveTxtCount >= 0 && this._moveTxtCount <= 8) {
      this._addTxt.y -= 4;
      this._addTxt.alpha += 1 / 8;
    }
    else if (this._moveTxtCount > 8 && this._moveTxtCount <= 16) {
      this._addTxt.alpha = 1;
    }
    else if (this._moveTxtCount > 16 && this._moveTxtCount < 22) {
      this._addTxt.y -= 6;
      this._addTxt.alpha -= 1 / 5;
    }
    else if (this._moveTxtCount >= 22) {
      this._addTxt.removeEventListener(Event.ENTER_FRAME, $m(this, "moveTxtHandler"));
      this._addTxt.alpha = 0;
      if (this._moveTxtEndCallbackTag == 1) {
        this._openUsedNextPointInfo = null;
        if (this._openUsedCallback != null) {
          this._openUsedCallback.apply(null);
        }
        this._openUsedCallback = null;
      }
      else if (this._moveTxtEndCallbackTag == 2) {
        if (!this._openUsedNextPointInfo) {
          _loc2_ = 5;
        }
        else {
          _loc2_ = this._openUsedNextPointInfo.Page;
        }
        this.__refreshTotemPoint(_loc2_, this._openUsedNextPointInfo, true);
        this._openUsedNextPointInfo = null;
      }
    }
  }

  showMoveLigthCartoon(): void {
    var _loc1_: any[] = this._totemPointLocationList[this._openUsedNextPointInfo.Page - 1];
    var _loc2_: any = _loc1_[this._openUsedNextPointInfo.Location - 2];
    var _loc3_: any = _loc1_[this._openUsedNextPointInfo.Location - 1];
    var _loc4_: number = _loc3_.y - _loc2_.y;
    var _loc5_: number = _loc3_.x - _loc2_.x;
    var _loc6_: number = _loc4_ / _loc5_;
    var _loc7_: number = 0;
    if (_loc3_.x == _loc2_.x) {
      if (_loc3_.y > _loc2_.y) {
        _loc7_ = 90;
      }
      else {
        _loc7_ = -90;
      }
    }
    else if (_loc3_.x < _loc2_.x) {
      if (_loc3_.y > _loc2_.y) {
        _loc7_ = Math.atan(_loc6_) * (180 / Math.PI) + 180;
      }
      else {
        _loc7_ = Math.atan(_loc6_) * (180 / Math.PI) - 180;
      }
    }
    else {
      _loc7_ = Math.atan(_loc6_) * (180 / Math.PI);
    }
    var _loc8_: number = Math.pow(Math.pow(_loc4_, 2) + Math.pow(_loc5_, 2), 1 / 2);
    var _loc9_: number = _loc8_ % 89.2;
    var _loc10_: number = int(_loc8_ / 89.2);
    if (_loc9_ > 10) {
      _loc10_ += 1;
    }
    this._moveLightList = [];
    this.createMoveLight(_loc2_.x, _loc2_.y, _loc7_);
    if (_loc10_ >= 2) {
      this.createMoveLight((_loc8_ - 89.2) / _loc8_ * _loc5_ + _loc2_.x, (_loc8_ - 89.2) / _loc8_ * _loc4_ + _loc2_.y, _loc7_);
    }
    var _loc11_: number = 1;
    while (_loc11_ < _loc10_ - 1) {
      this.createMoveLight(89.2 * _loc11_ / _loc8_ * _loc5_ + _loc2_.x, 89.2 * _loc11_ / _loc8_ * _loc4_ + _loc2_.y, _loc7_);
      _loc11_++;
    }
    this._moveLightCount = 0;
    this._moveLightList[0].addEventListener(Event.ENTER_FRAME, $m(this, "moveLightFrameHandler"), false, 0, true);
  }

  createMoveLight(param1: number, param2: number, param3: number): void {
    param1 = +param1; param2 = +param2; param3 = +param3;
    var _loc4_: MovieClip = null;
    _loc4_ = null;
    _loc4_ = ClassUtils.CreatInstance("asset.totem.open.moveLight");
    _loc4_.gotoAndStop(1);
    _loc4_.x = param1;
    _loc4_.y = param2;
    _loc4_.rotation = param3;
    this.addChild(_loc4_);
    this._moveLightList.push(_loc4_);
  }

  moveLightFrameHandler(param1: Event): void {
    var _loc2_: MovieClip = null;
    ++this._moveLightCount;
    if (this._moveLightCount == 22) {
      this._moveLightList[0].removeEventListener(Event.ENTER_FRAME, $m(this, "moveLightFrameHandler"));
      for (_loc2_ of $each(this._moveLightList)) {
        _loc2_.gotoAndStop(2);
        if (_loc2_.parent) {
          _loc2_.parent.removeChild(_loc2_);
        }
      }
      this._moveLightList = null;
      this.__refreshTotemPoint(this._openUsedNextPointInfo.Page, this._openUsedNextPointInfo, true);
      this._openUsedNextPointInfo = null;
    }
  }

  dispose(): void {
    var _loc1_: MovieClip = null;
    if (this._moveLightList && this._moveLightList.length > 0) {
      this._moveLightList[0].removeEventListener(Event.ENTER_FRAME, $m(this, "moveLightFrameHandler"));
      for (_loc1_ of $each(this._moveLightList)) {
        _loc1_.gotoAndStop(2);
        if (_loc1_.parent) {
          _loc1_.parent.removeChild(_loc1_);
        }
      }
    }
    this._moveLightList = null;
    if (this._pointBomb) {
      this._pointBomb.removeEventListener(Event.ENTER_FRAME, $m(this, "bombFrameHandler"));
      this._pointBomb.gotoAndStop(2);
    }
    this._pointBomb = null;
    if (this._lightBomb) {
      this._lightBomb.removeEventListener(Event.ENTER_FRAME, $m(this, "lightBombFrameHandler"));
      this._lightBomb.gotoAndStop(2);
    }
    this._lightBomb = null;
    this._openUsedNextPointInfo = null;
    this._openUsedCallback = null;
    this._totemPointLocationList = null;
    this.__refreshGlowFilter = null;
    this.__refreshTotemPoint = null;
    if (this._addTxt) {
      this._addTxt.removeEventListener(Event.ENTER_FRAME, $m(this, "moveTxtHandler"));
      ObjectUtils.disposeObject(this._addTxt);
    }
    this._addTxt = null;
    if (this._failPointBomb) {
      this._failPointBomb.removeEventListener(Event.ENTER_FRAME, $m(this, "pointBombFrameHandler"));
      this._failPointBomb.gotoAndStop(2);
      if (this._failPointBomb.parent) {
        this._failPointBomb.parent.removeChild(this._failPointBomb);
      }
    }
    this._failPointBomb = null;
    if (this._failTipTxtBitmap) {
      TweenLite.killTweensOf(this._failTipTxtBitmap, true);
      if (this._failTipTxtBitmap.parent) {
        this._failTipTxtBitmap.parent.removeChild(this._failTipTxtBitmap);
      }
    }
    this._failTipTxtBitmap = null;
    this._failOpenNextPointInfo = null;
    this._failOpenCallback = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TotemLeftWindowOpenCartoonView, "totem.view.TotemLeftWindowOpenCartoonView", {
  implements: [Disposeable],
  fields(this: TotemLeftWindowOpenCartoonView) {
    this._pointBomb ??= null;
    this._lightBomb ??= null;
    this._failPointBomb ??= null;
    this._failTipTxtBitmap ??= null;
    this._moveLightList ??= null;
    this._openUsedNextPointInfo ??= null;
    this._openUsedCallback ??= null;
    this._failOpenNextPointInfo ??= null;
    this._failOpenCallback ??= null;
    this._totemPointLocationList ??= null;
    this.__refreshGlowFilter ??= null;
    this.__refreshTotemPoint ??= null;
    this._addTxt ??= null;
    this._propertyTxtList ??= null;
    this._failBombCount ??= 0;
    this._bombCount ??= 0;
    this._moveTxtCount ??= 0;
    this._moveTxtEndCallbackTag ??= 0;
    this._moveLightCount ??= 0;
  },
});
