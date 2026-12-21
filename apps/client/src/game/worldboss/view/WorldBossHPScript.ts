// Gerado de `worldboss/view/WorldBossHPScript.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { WorldBossManager } from "../WorldBossManager";
import { Event } from "@ddt/flash/events/Event";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { WorldBossCutHpMC } from "./WorldBossCutHpMC";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { TextField } from "@ddt/flash/text/TextField";

export class WorldBossHPScript extends Sprite {
  declare _bloodStrip: MovieClip;
  declare _bloodWidth: number;
  declare _hp_text: TextField;
  declare _bossName_text: TextField;
  declare _scale: number;
  declare _iscuting: boolean;
  declare speed: number;

  constructor() {
    super();
    $init(this);
    this.init();
    this.addEvent();
  }

  init(): void {
    this._bloodStrip = ComponentFactory.Instance.creat("tank.worldboss.hpscript-" + WorldBossManager.Instance.BossResourceId);
    this.addChild(this._bloodStrip);
    this._bossName_text = this._bloodStrip["boss_name"]["value_text"];
    this._bossName_text.text = WorldBossManager.Instance.bossInfo.name;
    this._hp_text = this._bloodStrip["boss_hp"]["value_text"];
    this.refreshBlood();
  }

  refreshBossName(): void {
    this._bossName_text.text = WorldBossManager.Instance.bossInfo.name;
  }

  refreshBlood(): void {
    this.showBloodText();
    this._bloodStrip["red2_hp"].stop();
    this._scale = this._bloodStrip["red_hp"]["red_mask"].width / WorldBossManager.Instance.bossInfo.total_Blood;
    this._bloodStrip["red_hp"]["red_mask"].x = -1 * this._scale * (WorldBossManager.Instance.bossInfo.total_Blood - WorldBossManager.Instance.bossInfo.current_Blood) - 1;
    this._bloodStrip["red2_hp"]["red2_mask"].x = this._bloodStrip["red_hp"]["red_mask"].x;
  }

  addEvent(): void {
    WorldBossManager.Instance.bossInfo.addEventListener(Event.CHANGE, $m(this, "updateBloodStrip"));
  }

  showBloodText(): void {
    if (WorldBossManager.Instance.isAutoBlood) {
      this._hp_text.text = "?????";
    }
    else {
      this._hp_text.text = WorldBossManager.Instance.bossInfo.current_Blood + "/" + WorldBossManager.Instance.bossInfo.total_Blood;
    }
  }

  updateBloodStrip(param1: Event): void {
    this.refreshBlood();
    this.playCutHpMC(WorldBossManager.Instance.bossInfo.total_Blood - WorldBossManager.Instance.bossInfo.current_Blood);
    if (StateManager.currentStateType == StateType.WORLDBOSS_ROOM) {
      this.__showCutHp();
    }
  }

  playCutHpMC(param1: number): void {
    param1 = +param1;
    this._bloodStrip["red_hp"]["red_mask"].x = -1 * this._scale * param1 - 1;
    if (!this._iscuting) {
      this._iscuting = true;
      this.addEventListener(Event.ENTER_FRAME, $m(this, "cutHpred2"));
    }
  }

  cutHpred2(param1: Event): void {
    if (!this._bloodStrip || !this._bloodStrip["red_hp"]["red_mask"] || !this._bloodStrip["red2_hp"]["red2_mask"]) {
      return;
    }
    if (this._bloodStrip["red_hp"]["red_mask"].x >= this._bloodStrip["red2_hp"]["red2_mask"].x) {
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "cutHpred2"));
      this._bloodStrip["red2_hp"]["red2_mask"].x = this._bloodStrip["red_hp"]["red_mask"].x;
      this._iscuting = false;
    }
    else {
      this._bloodStrip["red2_hp"]["red2_mask"].x -= this.speed;
    }
  }

  __showCutHp(): void {
    var _loc1_: WorldBossCutHpMC = new WorldBossCutHpMC(WorldBossManager.Instance.bossInfo.cutValue);
    PositionUtils.setPos(_loc1_, "worldboss.numMC.pos");
    this.addChildAt(_loc1_, 0);
  }

  offset(param1: number = 30): number {
    param1 |= 0;
    var _loc2_: number = int(Math.random() * 10);
    if (_loc2_ % 2 == 0) {
      return -int(Math.random() * param1);
    }
    return int(Math.random() * param1);
  }

  dispose(): void {
    WorldBossManager.Instance.bossInfo.removeEventListener(Event.CHANGE, $m(this, "updateBloodStrip"));
    if (this._bloodStrip) {
      this.removeChild(this._bloodStrip);
    }
    this._bloodStrip = null;
    this._bossName_text = null;
    this._hp_text = null;
  }

}
$class(WorldBossHPScript, "worldboss.view.WorldBossHPScript", {
  implements: [Disposeable],
  fields(this: WorldBossHPScript) {
    this._bloodStrip ??= null;
    this._bloodWidth ??= 0;
    this._hp_text ??= null;
    this._bossName_text ??= null;
    this._scale ??= NaN;
    this._iscuting ??= false;
    this.speed = 1.0;
  },
});
