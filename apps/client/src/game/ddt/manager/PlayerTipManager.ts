// Gerado de `ddt/manager/PlayerTipManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { PlayerTip } from "../view/tips/PlayerTip";
import { PlayerManager } from "./PlayerManager";
import type { BasePlayer } from "../data/player/BasePlayer";

export class PlayerTipManager {
  static _view: PlayerTip = null;
  static _yOffset: number = 0;

  constructor() {
    $init(this);
  }

  static show(param1: BasePlayer, param2: number = -1): void {
    param2 |= 0;
    if (param1 == null) {
      return;
    }
    if (param1.ID == PlayerManager.Instance.Self.ID) {
      PlayerTipManager.instance.setSelfDisable(true);
    }
    else {
      PlayerTipManager.instance.setSelfDisable(false);
      if (PlayerManager.Instance.Self.IsMarried) {
        PlayerTipManager.instance.proposeEnable(false);
      }
    }
    PlayerTipManager.instance.playerInfo = param1;
    PlayerTipManager.instance.show(param2);
  }

  static get instance(): PlayerTip {
    if (PlayerTipManager._view == null) {
      PlayerTipManager._view = new PlayerTip();
    }
    return PlayerTipManager._view;
  }

  static hide(): void {
    PlayerTipManager.instance.hide();
  }

}
$class(PlayerTipManager, "ddt.manager.PlayerTipManager");
