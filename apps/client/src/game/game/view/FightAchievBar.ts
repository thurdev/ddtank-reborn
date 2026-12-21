// Gerado de `game/view/FightAchievBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { AchieveAnimation } from "./AchieveAnimation";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { getTimer } from "@ddt/flash/utils/functions";

export class FightAchievBar extends Sprite {
  declare _animates: AchieveAnimation[];
  declare _displays: AchieveAnimation[];
  declare _started: boolean;

  constructor() {
    super();
    $init(this);
  }

  dispose(): void {
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__onFrame"));
  }

  addAnimate(param1: AchieveAnimation): void {
    this._animates.push(param1);
    if (param1.interval <= 0) {
      this.playAnimate(param1);
    }
    if (!this._started) {
      this.addEventListener(Event.ENTER_FRAME, $m(this, "__onFrame"));
      this._started = true;
    }
  }

  playAnimate(param1: AchieveAnimation): void {
    var _loc2_: AchieveAnimation = null;
    param1.play();
    this.addChild(param1);
    param1.addEventListener(Event.COMPLETE, $m(this, "__animateComplete"));
    this._displays.unshift(param1);
    if (this._displays.length > 4) {
      _loc2_ = this._displays.pop();
      this.removeAnimate(_loc2_);
      ObjectUtils.disposeObject(_loc2_);
    }
    this.drawLayer();
  }

  __animateComplete(param1: Event): void {
    var _loc2_: AchieveAnimation = $as(param1.currentTarget, AchieveAnimation);
    _loc2_.removeEventListener(Event.COMPLETE, $m(this, "__animateComplete"));
    this.removeAnimate(_loc2_);
    ObjectUtils.disposeObject(_loc2_);
  }

  __onFrame(param1: Event): void {
    var _loc3_: AchieveAnimation = null;
    var _loc2_: number = getTimer();
    for (_loc3_ of $each(this._animates)) {
      if (!_loc3_.show && _loc3_.delay >= _loc2_) {
        this.playAnimate(_loc3_);
      }
    }
  }

  removeAnimate(param1: AchieveAnimation): void {
    var _loc2_: number = this._animates.indexOf(param1);
    if (_loc2_ >= 0) {
      this._animates.splice(_loc2_, 1);
    }
    if (param1.show) {
      _loc2_ = this._displays.indexOf(param1);
      if (_loc2_ >= 0) {
        this._displays.splice(_loc2_, 1);
      }
    }
    if (this._animates.length <= 0) {
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "__onFrame"));
      this._started = false;
    }
  }

  rePlayAnimate(param1: AchieveAnimation): void {
  }

  getAnimate(param1: number): AchieveAnimation {
    param1 |= 0;
    var _loc2_: AchieveAnimation = null;
    for (_loc2_ of $each(this._animates)) {
      if (_loc2_.id == param1) {
        return _loc2_;
      }
    }
    return null;
  }

  drawLayer(): void {
    var _loc1_: number = this._displays.length;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_) {
      if (_loc2_ == 0) {
        this._displays[_loc2_].y = -this._displays[_loc2_].height;
      }
      else {
        this._displays[_loc2_].y = this._displays[_loc2_ - 1].y - this._displays[_loc2_].height - 4;
      }
      _loc2_++;
    }
  }

}
$class(FightAchievBar, "game.view.FightAchievBar", {
  implements: [Disposeable],
  fields(this: FightAchievBar) {
    this._animates ??= null;
    this._displays ??= null;
    this._started = false;
    this._animates = [];
    this._displays = [];
  },
});
