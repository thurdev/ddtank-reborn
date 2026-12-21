// Gerado de `game/actions/newHand/NewHandFightHelpIIAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, int } from "@ddt/flash/as3";
import { BaseNewHandFightHelpAction } from "./BaseNewHandFightHelpAction";
import { Player } from "../../model/Player";
import { GameManager } from "../../GameManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { Step } from "../../../trainer/data/Step";
import type { LocalPlayer } from "../../model/LocalPlayer";
import type { BaseAction } from "../BaseAction";
import type { Living } from "../../model/Living";

export class NewHandFightHelpIIAction extends BaseNewHandFightHelpAction {
  declare _player: LocalPlayer;
  declare _diffBlood: number;

  constructor(param1: LocalPlayer, param2: number) {
    param2 = +param2;
    super();
    this._player = param1;
    this._diffBlood = int(param2);
  }

  prepare(): void {
    super.prepare();
    if (!this.isInNewHandRoom) {
      this._isFinished = true;
      return;
    }
    if (!(this._gameInfo.currentLiving == this._player && this._player.isLiving)) {
      this._isFinished = true;
    }
  }

  connect(param1: BaseAction): boolean {
    var _loc2_: NewHandFightHelpIIAction = $as(param1, NewHandFightHelpIIAction);
    if (_loc2_) {
      return true;
    }
    return false;
  }

  executeAtOnce(): void {
    super.executeAtOnce();
    if (!this._player.isLiving && !this.isInNewHandRoom) {
      return;
    }
    if (this.checkSelfBlood()) {
      return;
    }
  }

  execute(): void {
    super.execute();
    this._player = null;
    this._gameInfo = null;
  }

  getNewHandEnemy(): Player {
    var _loc1_: Living = null;
    for (_loc1_ of $each(GameManager.Instance.Current.livings)) {
      if (_loc1_.isPlayer() && _loc1_.isLiving && _loc1_ != this._player) {
        return $as(_loc1_, Player);
      }
    }
    return null;
  }

  checkBeEnemyHurt(): boolean {
    if (this._player.isAttacking) {
      return false;
    }
    if (!this._player.lockFly && this._diffBlood < 0) {
      ++this._player.NewHandBeEnemyHurtCounter;
      if (this._player.NewHandBeEnemyHurtCounter % 2 == 0) {
        this.showFightTip("tank.trainer.fightAction.newHandTip5");
        return true;
      }
    }
    else {
      this._player.NewHandBeEnemyHurtCounter = 0;
    }
    return false;
  }

  checkSelfBlood(): boolean {
    var _loc1_: Player = this.getNewHandEnemy();
    if (!_loc1_ || !_loc1_.isLiving) {
      return true;
    }
    if (this._player.blood / this._player.maxBlood < 0.2 && this.getPropNum() > 0 && this._player.NewHandBloodCounter < 1) {
      ++this._player.NewHandBloodCounter;
      this.showFightTip("tank.trainer.fightAction.newHandTip6");
      return true;
    }
    return false;
  }

  getPropNum(): number {
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.FROZE_PROP_OPEN)) {
      return 8;
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.HIDE_PROP_OPEN)) {
      return 7;
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.POWER_PROP_OPEN)) {
      return 4;
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GUILD_PROP_OPEN)) {
      return 3;
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.HP_PROP_OPEN)) {
      return 2;
    }
    return 0;
  }

}
$class(NewHandFightHelpIIAction, "game.actions.newHand.NewHandFightHelpIIAction", {
  fields(this: NewHandFightHelpIIAction) {
    this._player ??= null;
    this._diffBlood ??= 0;
  },
});
