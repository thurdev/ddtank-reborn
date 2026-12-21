// Gerado de `game/actions/newHand/BaseNewHandFightHelpAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseAction } from "../BaseAction";
import { GameManager } from "../../GameManager";
import { RoomInfo } from "../../../room/model/RoomInfo";
import { RoomManager } from "../../../room/RoomManager";
import { WeakGuildManager } from "../../../trainer/controller/WeakGuildManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import type { GameInfo } from "../../model/GameInfo";

export class BaseNewHandFightHelpAction extends BaseAction {
  declare _gameInfo: GameInfo;

  constructor() {
    super();
    this._gameInfo = GameManager.Instance.Current;
  }

  get isInNewHandRoom(): boolean {
    var _loc1_: RoomInfo = RoomManager.Instance.current;
    if (!this._gameInfo || !_loc1_) {
      return false;
    }
    return WeakGuildManager.Instance.switchUserGuide && this._gameInfo.livings.length == 2 && this._gameInfo.IsOneOnOne && (_loc1_.type == RoomInfo.MATCH_ROOM || _loc1_.type == RoomInfo.CHALLENGE_ROOM);
  }

  showFightTip(param1: string, param2: number = 1): void {
    param2 = +param2;
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation(param1), 0, false, param2);
  }

}
$class(BaseNewHandFightHelpAction, "game.actions.newHand.BaseNewHandFightHelpAction", {
  fields(this: BaseNewHandFightHelpAction) {
    this._gameInfo ??= null;
  },
});
