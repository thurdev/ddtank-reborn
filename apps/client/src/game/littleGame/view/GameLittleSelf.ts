// Gerado de `littleGame/view/GameLittleSelf.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, $pre } from "@ddt/flash/as3";
import { GameLittlePlayer } from "./GameLittlePlayer";
import { LittleGameCharacter } from "../character/LittleGameCharacter";
import { LittleGameManager } from "../LittleGameManager";
import { LittleLivingEvent } from "../events/LittleLivingEvent";
import { LittleGameEvent } from "../events/LittleGameEvent";
import { ScoreShape } from "./ScoreShape";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { TweenLite } from "../../com/greensock/TweenLite";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { LittleSelf } from "../model/LittleSelf";
import type { Event } from "@ddt/flash/events/Event";

export class GameLittleSelf extends GameLittlePlayer {
  declare _self: LittleSelf;

  constructor(self: LittleSelf) {
    var $pre__self: LittleSelf = null;
    $pre__self = self;
    super(...$pre(new.target, { "_self": $pre__self }, [self]) as [any]);
  }

  createBody(): void {
    super.createBody();
    if (this._body) {
      (this._body as LittleGameCharacter).soundEnabled = LittleGameManager.Instance.Current.soundEnabled;
    }
  }

  addEvent(): void {
    super.addEvent();
    this._self.addEventListener(LittleLivingEvent.GetScore, $m(this, "__getScore"));
    LittleGameManager.Instance.Current.addEventListener(LittleGameEvent.SoundEnabledChanged, $m(this, "__soundChanged"));
  }

  __soundChanged(event: Event): void {
    if (this._body) {
      (this._body as LittleGameCharacter).soundEnabled = LittleGameManager.Instance.Current.soundEnabled;
    }
  }

  removeEvent(): void {
    super.removeEvent();
    this._self.removeEventListener(LittleLivingEvent.GetScore, $m(this, "__getScore"));
    LittleGameManager.Instance.Current.removeEventListener(LittleGameEvent.SoundEnabledChanged, $m(this, "__soundChanged"));
  }

  dispose(): void {
    super.dispose();
    this._self = null;
  }

  __getScore(event: LittleLivingEvent): void {
    var shape: ScoreShape = null;
    shape = null;
    SoundManager.instance.play("165");
    shape = new ScoreShape();
    shape.setScore(event.paras[0]);
    shape.x = -shape.width >> 1;
    shape.y = -180;
    this.addChild(shape);
    TweenLite.to(shape, 0.3, { "delay": 1, "alpha": 0, "y": -320, "onComplete": $m(ObjectUtils, "disposeObject"), "onCompleteParams": [shape] });
  }

}
$class(GameLittleSelf, "littleGame.view.GameLittleSelf", {
  fields(this: GameLittleSelf) {
    this._self ??= null;
  },
});
