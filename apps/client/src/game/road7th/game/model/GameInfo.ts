// Gerado de `road7th/game/model/GameInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { GameEvent } from "../../events/GameEvent";
import type { MapInfo } from "./MapInfo";
import type { LocalPlayer } from "./LocalPlayer";
import type { Living } from "./Living";
import type { Box } from "./Box";

export class GameInfo extends EventDispatcher {
  declare _map: MapInfo;
  declare _self: LocalPlayer;
  declare _livings: Dictionary;
  declare _boxs: Dictionary;
  declare _currentLiving: Living;
  declare _state: number;

  constructor(self: LocalPlayer, map: MapInfo) {
    super();
    $init(this);
    this._self = self;
    this._map = map;
    this._livings.set(this._self.LivingID, this._self);
  }

  get livings(): Dictionary {
    return this._livings;
  }

  get map(): MapInfo {
    return this._map;
  }

  addBox(box: Box): void {
    this._boxs.set(box.name, box);
    this.dispatchEvent(new GameEvent(GameEvent.AddBox, 0, 0, box));
  }

  getbox(str: string): Box {
    return this._boxs.get(str);
  }

  removeBox(str: string): void {
    this._boxs.delete(str);
    this.dispatchEvent(new GameEvent(GameEvent.RemoveBox, 0, 0, str));
  }

  addLiving(living: Living): void {
    this._livings.set(living.LivingID, living);
    this.dispatchEvent(new GameEvent(GameEvent.AddLiving, 0, 0, living));
  }

  removeLiving(living: Living): void {
    this._livings.delete(living.LivingID);
    this.dispatchEvent(new GameEvent(GameEvent.RemoveLiving, 0, 0, living));
  }

  get selfGamePlayer(): LocalPlayer {
    return this._self;
  }

  dispose(): void {
  }

  get currentLiving(): Living {
    return this._currentLiving;
  }

  set currentLiving(val: Living) {
    if (this._currentLiving == val) {
      return;
    }
    this._currentLiving = val;
    this.dispatchEvent(new GameEvent(GameEvent.CurrentChanged));
  }

  get state(): number {
    return this._state;
  }

  set state(val: number) {
    val |= 0;
    if (this._state == val) {
      return;
    }
    this._state = val;
    this.dispatchEvent(new GameEvent(GameEvent.StateChanged, 0));
  }

  gameOver(): void {
    this.dispatchEvent(new GameEvent(GameEvent.GameOver, 0));
  }

}
$class(GameInfo, "road7th.game.model.GameInfo", {
  implements: [Disposeable],
  fields(this: GameInfo) {
    this._map ??= null;
    this._self ??= null;
    this._livings = new Dictionary();
    this._boxs = new Dictionary();
    this._currentLiving ??= null;
    this._state = 0;
  },
  describe: "a:livings:flash.utils::Dictionary:readonly;a:map:road7th.game.model::MapInfo:readonly;a:selfGamePlayer:road7th.game.model::LocalPlayer:readonly;a:currentLiving:road7th.game.model::Living:readwrite;a:state:int:readwrite",
});
