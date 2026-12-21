// Gerado de `hamster/manager/PopupTimerManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { getTimer } from "@ddt/flash/utils/functions";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { Event } from "@ddt/flash/events/Event";

export class PopupTimerManager extends EventDispatcher {
  declare _minBetween: number;
  declare _timeBetween: number;
  declare _nextPopup: number;
  declare _paused: boolean;
  declare _speed: number;

  static readonly POPUP_COMPTELE: string = "popupComptele";
  static readonly POPUP_TIMER: string = "popupTimer";

  constructor(maxBetween: number, minBetween: number, speed: number) {
    maxBetween = +maxBetween; minBetween = +minBetween; speed = +speed;
    super();
    $init(this);
    this._timeBetween = maxBetween;
    this._minBetween = minBetween;
    this._speed = speed;
  }

  start(): void {
    this._nextPopup = getTimer() + this._timeBetween;
    this._paused = false;
    StageReferance.stage.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
  }

  pause(): void {
    this._paused = true;
  }

  resume(): void {
    this._paused = false;
  }

  quicken(speed: number = NaN): void {
    speed = +speed;
    if (isNaN(speed)) {
      this._timeBetween -= this._speed;
    }
    else {
      this._timeBetween -= speed;
    }
    if (this._timeBetween < this._minBetween) {
      this._timeBetween = this._minBetween;
    }
  }

  __enterFrame(evt: Event): void {
    if (!this._paused) {
      if (getTimer() >= this._nextPopup) {
        this.dispatchEvent(new Event(PopupTimerManager.POPUP_TIMER));
        this._nextPopup = getTimer() + this._timeBetween;
      }
    }
  }

  dispose(): void {
    StageReferance.stage.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
  }

}
$class(PopupTimerManager, "hamster.manager.PopupTimerManager", {
  fields(this: PopupTimerManager) {
    this._minBetween ??= NaN;
    this._timeBetween ??= NaN;
    this._nextPopup ??= NaN;
    this._paused ??= false;
    this._speed ??= NaN;
  },
});
