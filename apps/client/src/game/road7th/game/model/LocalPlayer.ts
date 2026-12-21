// Gerado de `road7th/game/model/LocalPlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { Living } from "./Living";
import { WeaponInfo } from "./WeaponInfo";
import { StepManager } from "../../manager/StepManager";
import { LivingEvent } from "../../events/LivingEvent";
import type { Point } from "@ddt/flash/geom/Point";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class LocalPlayer extends Living {
  declare weaponName: string;
  declare hat: number;
  declare _powerRatio: number;
  declare shootCount: number;
  declare _shootOverCount: number;
  declare _currentWeapInfo: WeaponInfo;

  constructor(id: number, team: number, maxBlood: number) {
    id |= 0; team |= 0; maxBlood |= 0;
    super(id, team, maxBlood);
  }

  get powerRatio(): number {
    return this._powerRatio / 100;
  }

  set powerRatio(value: number) {
    value = +value;
    this._powerRatio = int(value);
  }

  get isSelf(): boolean {
    return true;
  }

  get skill(): number {
    return 0;
  }

  set pos(val: Point) {
    if ((this._pos.x != val.x || this._pos.y != val.y) && this.energy != 0) {
      this._pos = val;
      if (StepManager.Instance.nowStep == StepManager.Instance.STEPI || StepManager.Instance.nowStep == StepManager.Instance.STEPII) {
        this.energy -= 1;
      }
      else {
        this.energy -= 10;
      }
      this.dispatchEvent(new LivingEvent(LivingEvent.PosChanged));
    }
  }

  get isSpecialSkill(): boolean {
    return false;
  }

  get shootOverCount(): number {
    return this._shootOverCount;
  }

  set shootOverCount(val: number) {
    val |= 0;
    this._shootOverCount = val;
  }

  beginShoot(): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.BeginShoot));
  }

  sendShootAction(force: number): void {
    force = +force;
    this.dispatchEvent(new LivingEvent(LivingEvent.SendShootAction, 0, 0, force));
  }

  get currentWeapInfo(): WeaponInfo {
    if (!this._currentWeapInfo) {
      this._currentWeapInfo = new WeaponInfo();
    }
    return this._currentWeapInfo;
  }

  dress(bitmap: BitmapData, layer: string): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.Dress, 0, 0, bitmap, layer));
  }

  get pos(): any { return super.pos; }
}
$class(LocalPlayer, "road7th.game.model.LocalPlayer", {
  fields(this: LocalPlayer) {
    this.weaponName ??= null;
    this.hat ??= 0;
    this._powerRatio = 100;
    this.shootCount ??= 0;
    this._shootOverCount ??= 0;
    this._currentWeapInfo ??= null;
  },
  describe: "v:weaponName:String;v:hat:int;v:shootCount:int;a:powerRatio:Number:readwrite;a:isSelf:Boolean:readonly;a:skill:int:readonly;a:pos:flash.geom::Point:writeonly;a:isSpecialSkill:Boolean:readonly;a:shootOverCount:int:readwrite;a:currentWeapInfo:road7th.game.model::WeaponInfo:readonly",
});
