// Gerado de `road7th/manager/PlayerManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { SelfInfo } from "../game/model/SelfInfo";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class PlayerManager extends EventDispatcher {
  declare _self: SelfInfo;

  static _instance: PlayerManager = null;

  constructor(target: IEventDispatcher = null) {
    super(target);
    $init(this);
    this._self = new SelfInfo();
  }

  static get Instance(): PlayerManager {
    var _loc1_: any = PlayerManager._instance || new PlayerManager();
    PlayerManager._instance = PlayerManager._instance || new PlayerManager();
    return _loc1_;
  }

  get Self(): SelfInfo {
    return this._self;
  }

}
$class(PlayerManager, "road7th.manager.PlayerManager", {
  fields(this: PlayerManager) {
    this._self ??= null;
  },
  describe: "a:Self:road7th.game.model::SelfInfo:readonly",
});
