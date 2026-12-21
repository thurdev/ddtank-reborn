// Gerado de `game/view/control/FightControlBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $keys, $m } from "@ddt/flash/as3";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { LiveState } from "./LiveState";
import { SoulState } from "./SoulState";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { LocalPlayer } from "../../model/LocalPlayer";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { ControlState } from "./ControlState";
import type { LivingEvent } from "../../../ddt/events/LivingEvent";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class FightControlBar {
  declare _statePool: any;
  declare _self: LocalPlayer;
  declare _state: number;
  declare _container: DisplayObjectContainer;
  declare _current: ControlState;
  declare _next: ControlState;

  static readonly LIVE: number = 0;
  static readonly SOUL: number = 1;

  constructor(param1: LocalPlayer, param2: DisplayObjectContainer) {
    $init(this);
    this._self = param1;
    this._container = param2;
    this.configUI();
    this.addEvent();
  }

  static getFightControlState(param1: number, param2: LocalPlayer): ControlState {
    param1 |= 0;
    switch (param1) {
      case FightControlBar.LIVE:
        return new LiveState(param2);
      case FightControlBar.SOUL:
        return new SoulState(param2);
      default:
        return null;
    }
  }

  configUI(): void {
  }

  addEvent(): void {
  }

  __die(param1: LivingEvent): void {
    this.setState(FightControlBar.SOUL);
  }

  removeEvent(): void {
  }

  setState(param1: number): ControlState {
    param1 |= 0;
    var _loc2_: ControlState = null;
    if (!this.hasState(param1)) {
      _loc2_ = FightControlBar.getFightControlState(param1, this._self);
      $dset(this._statePool, String(param1), this._next = _loc2_);
    }
    else {
      this._next = this._statePool[String(param1)];
    }
    if (this._current != null) {
      this._current.leaving($m(this, "leavingComplete"));
    }
    else {
      this.enterNext(this._next);
    }
    return this._current;
  }

  hasState(param1: number): boolean {
    param1 |= 0;
    return this._statePool.hasOwnProperty(String(param1));
  }

  enterNext(param1: ControlState): void {
    this._current = param1;
    this._current.enter(this._container);
    this._next = null;
  }

  __stateClicked(param1: MouseEvent): void {
    this.setState(FightControlBar.SOUL);
  }

  leavingComplete(): void {
    this.enterNext(this._next);
  }

  enterComplete(): void {
  }

  dispose(): void {
    var _loc1_: any = null;
    this.removeEvent();
    for (_loc1_ of $keys(this._statePool)) {
      ObjectUtils.disposeObject(this._statePool[_loc1_]);
      delete this._statePool[_loc1_];
    }
  }

}
$class(FightControlBar, "game.view.control.FightControlBar", {
  implements: [Disposeable],
  fields(this: FightControlBar) {
    this._statePool ??= null;
    this._self ??= null;
    this._state ??= 0;
    this._container ??= null;
    this._current ??= null;
    this._next ??= null;
    this._statePool = new Object();
  },
});
