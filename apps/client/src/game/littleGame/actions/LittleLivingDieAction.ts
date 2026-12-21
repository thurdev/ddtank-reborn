// Gerado de `littleGame/actions/LittleLivingDieAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $pre } from "@ddt/flash/as3";
import { LittleAction } from "./LittleAction";
import type { Scenario } from "../model/Scenario";
import type { LittleLiving } from "../model/LittleLiving";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class LittleLivingDieAction extends LittleAction {
  declare _lifeTime: number;
  declare _life: number;
  declare _scene: Scenario;

  constructor(scene: Scenario = null, living: LittleLiving = null, life: number = 6) {
    life |= 0;
    var $pre__life: number = 0;
    $pre__life = life;
    var $pre__scene: Scenario = null;
    $pre__scene = scene;
    super(...$pre(new.target, { "_life": $pre__life, "_scene": $pre__scene }, []) as []);
    this._living = living;
    if (this._living) {
      this._living.dieing = true;
    }
  }

  connect(action: LittleAction): boolean {
    return true;
  }

  parsePackege(scene: Scenario, pkg: PackageIn = null): void {
    this._scene = scene;
    var id: number = pkg.readInt();
    var living: LittleLiving = this._scene.findLiving(id);
    if (living && !living.dieing) {
      this._living = living;
      this._living.stand();
      this._living.dieing = true;
      this._living.act(this);
    }
  }

  prepare(): void {
    this._living.dieing = true;
    this._life = this._living.dieLife;
    this._living.doAction("die");
  }

  execute(): void {
    if (this._lifeTime >= this._life) {
      this._living.dieing = false;
      this._scene.removeLiving(this._living);
      this.finish();
    }
    ++this._lifeTime;
  }

}
$class(LittleLivingDieAction, "littleGame.actions.LittleLivingDieAction", {
  fields(this: LittleLivingDieAction) {
    this._lifeTime ??= 0;
    this._life ??= 0;
    this._scene ??= null;
  },
});
