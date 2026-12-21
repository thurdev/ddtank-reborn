// Gerado de `game/view/stage/StageCurtain.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { Event } from "@ddt/flash/events/Event";

export class StageCurtain extends Sprite {
  declare _playTime: number;
  declare _duration: number;
  declare _life: number;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this.visible = false;
    this.graphics.clear();
    this.graphics.beginFill(0);
    this.graphics.drawRect(0, 0, 2000, 2000);
  }

  fadeIn(param1: number = 25): void {
    param1 >>>= 0;
    StageReferance.stage.addChild(this);
    this.visible = true;
    this.alpha = 0;
    this._duration = param1;
    this._life = 0;
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__updateFadeIn"));
  }

  fadeOut(param1: number = 25): void {
    param1 >>>= 0;
    StageReferance.stage.addChild(this);
    this.visible = true;
    this.alpha = 1;
    this._duration = param1;
    this._life = 0;
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__updateFadeOut"));
  }

  __updateFadeIn(param1: Event): void {
    if (this._life == this._duration) {
      this.dispatchEvent(new Event("fadein"));
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "__updateFadeIn"));
      this.alpha = 1;
      this.end();
    }
    var _loc2_: number = this._life / this._duration;
    this.alpha = _loc2_;
    ++this._life;
  }

  __updateFadeOut(param1: Event): void {
    if (this._life == this._duration) {
      this.dispatchEvent(new Event("fadeout"));
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "__updateFadeOut"));
      this.alpha = 0;
      this.end();
    }
    var _loc2_: number = this._life / this._duration;
    this.alpha = 1 - _loc2_;
    ++this._life;
  }

  end(): void {
    this.parent.removeChild(this);
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  play(param1: number = 25): void {
    param1 >>>= 0;
    StageReferance.stage.addChild(this);
    this.visible = true;
    this.alpha = 0;
    this._duration = param1;
    this._life = 0;
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__updatePlay"));
  }

  __updatePlay(param1: Event): void {
    if (this._life == this._duration) {
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "__updatePlay"));
      this.alpha = 0;
      this.end();
    }
    var _loc2_: number = this._life / this._duration;
    if (_loc2_ < 0.2) {
      this.alpha = _loc2_ / 0.2;
    }
    else {
      this.alpha = 1 - _loc2_ / 0.8;
    }
    ++this._life;
  }

}
$class(StageCurtain, "game.view.stage.StageCurtain", {
  fields(this: StageCurtain) {
    this._playTime ??= 0;
    this._duration ??= 0;
    this._life ??= 0;
  },
});
