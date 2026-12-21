// Gerado de `church/view/churchFire/ChurchFireEffectPlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, $pre, Class } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Timer } from "@ddt/flash/utils/Timer";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";

export class ChurchFireEffectPlayer extends Sprite {
  declare _fireTemplateID: number;
  declare _fireMovie: MovieClip;
  declare _playerFramesCount: number;
  declare _playerTimer: Timer;
  declare owerID: number;

  static readonly FIER_TIMER: number = 3500;

  constructor(param1: number) {
    param1 |= 0;
    var $pre__fireTemplateID: number = 0;
    $pre__fireTemplateID = param1;
    super(...$pre(new.target, { "_fireTemplateID": $pre__fireTemplateID }, []) as []);
    $init(this);
    this.addFire();
  }

  addFire(): void {
    var _loc1_: string = "";
    switch (this._fireTemplateID) {
      case 21002:
        _loc1_ = "tank.church.fireAcect.FireItemAccect02";
        break;
      case 21006:
        _loc1_ = "tank.church.fireAcect.FireItemAccect06";
    }
    if (!_loc1_ || _loc1_ == "" || _loc1_.length <= 0) {
      return;
    }
    var _loc2_: any = $as(ClassUtils.uiSourceDomain.getDefinition(_loc1_), "Class");
    if (_loc2_) {
      this._fireMovie = $as(new _loc2_(), MovieClip);
      if (this._fireMovie) {
        this.addChild(this._fireMovie);
      }
    }
  }

  firePlayer(param1: boolean = true): void {
    if (param1) {
      SoundManager.instance.play("117");
    }
    if (this._fireMovie) {
      this._fireMovie.gotoAndPlay(1);
      this._fireMovie.addEventListener(Event.ENTER_FRAME, $m(this, "enterFrameHander"));
      this._playerFramesCount = 0;
      this._playerTimer = new Timer(ChurchFireEffectPlayer.FIER_TIMER, 0);
      this._playerTimer.start();
      this._playerTimer.addEventListener(TimerEvent.TIMER, $m(this, "timerHander"));
    }
    else {
      this.removeFire();
    }
  }

  removeFire(): void {
    if (this._fireMovie) {
      if (this._fireMovie.parent) {
        this._fireMovie.parent.removeChild(this._fireMovie);
      }
      this._fireMovie.removeEventListener(Event.ENTER_FRAME, $m(this, "enterFrameHander"));
      this._fireMovie = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  timerHander(param1: TimerEvent): void {
    if (this._playerTimer) {
      this._playerTimer.removeEventListener(TimerEvent.TIMER, $m(this, "timerHander"));
      this._playerTimer.stop();
      this._playerTimer = null;
    }
    this.removeFire();
  }

  enterFrameHander(param1: Event): void {
    ++this._playerFramesCount;
    if (this._playerFramesCount >= this._fireMovie.totalFrames) {
      this.removeFire();
    }
  }

  dispose(): void {
    if (this._fireMovie) {
      this._fireMovie.removeEventListener(Event.ENTER_FRAME, $m(this, "enterFrameHander"));
    }
    this._fireMovie = null;
    if (this._playerTimer) {
      this._playerTimer.removeEventListener(TimerEvent.TIMER, $m(this, "timerHander"));
      this._playerTimer.stop();
    }
    this._playerTimer = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ChurchFireEffectPlayer, "church.view.churchFire.ChurchFireEffectPlayer", {
  fields(this: ChurchFireEffectPlayer) {
    this._fireTemplateID ??= 0;
    this._fireMovie ??= null;
    this._playerFramesCount = 0;
    this._playerTimer ??= null;
    this.owerID ??= 0;
  },
  describe: "v:owerID:int",
});
