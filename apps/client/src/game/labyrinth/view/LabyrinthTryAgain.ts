// Gerado de `labyrinth/view/LabyrinthTryAgain.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { TryAgain } from "../../game/TryAgain";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import type { MissionAgainInfo } from "../../game/model/MissionAgainInfo";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class LabyrinthTryAgain extends TryAgain {
  constructor(param1: MissionAgainInfo, param2: boolean = true) {
    super(param1, param2);
  }

  __tryagainClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (this.checkMoneys(this._info.value)) {
      return;
    }
    this.tryagain(false);
  }

  checkMoneys(param1: number): boolean {
    param1 |= 0;
    if (PlayerManager.Instance.Self.Money < param1) {
      LeavePageManager.showFillFrame();
      return true;
    }
    return false;
  }

}
$class(LabyrinthTryAgain, "labyrinth.view.LabyrinthTryAgain");
