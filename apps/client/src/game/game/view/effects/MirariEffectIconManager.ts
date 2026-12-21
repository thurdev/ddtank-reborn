// Gerado de `game/view/effects/MirariEffectIconManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, Class } from "@ddt/flash/as3";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { MirariType } from "../../objects/MirariType";
import { TiredEffectIcon } from "./TiredEffectIcon";
import { FiringEffectIcon } from "./FiringEffectIcon";
import { LockAngleEffectIcon } from "./LockAngleEffectIcon";
import { WeaknessEffectIcon } from "./WeaknessEffectIcon";
import { NoHoleEffectIcon } from "./NoHoleEffectIcon";
import { DefendEffectIcon } from "./DefendEffectIcon";
import { TargetingEffectIcon } from "./TargetingEffectIcon";
import { DisenableFlyEffectIcon } from "./DisenableFlyEffectIcon";
import { LimitMaxForceEffectIcon } from "./LimitMaxForceEffectIcon";
import { ReduceStrengthEffect } from "./ReduceStrengthEffect";
import { ResolveHurtEffectIcon } from "./ResolveHurtEffectIcon";
import { RevertEffectIcon } from "./RevertEffectIcon";
import { DefenseEffectIcon } from "./DefenseEffectIcon";
import { AttackEffectIcon } from "./AttackEffectIcon";
import { BaseMirariEffectIcon } from "./BaseMirariEffectIcon";

export class MirariEffectIconManager {
  declare _effecticons: DictionaryData;
  declare _isSetup: boolean;

  static _instance: MirariEffectIconManager = null;

  constructor(param1: SingletonEnforce) {
    $init(this);
    this.initialize();
  }

  static getInstance(): MirariEffectIconManager {
    if (MirariEffectIconManager._instance == null) {
      MirariEffectIconManager._instance = new MirariEffectIconManager(new SingletonEnforce());
    }
    return MirariEffectIconManager._instance;
  }

  initialize(): void {
    this._effecticons = new DictionaryData();
    this._isSetup = false;
  }

  release(): void {
    if (this._effecticons) {
      this._effecticons.clear();
    }
    this._effecticons = null;
  }

  get isSetup(): boolean {
    return this._isSetup;
  }

  setup(): void {
    if (this._isSetup == false) {
      this._isSetup = true;
      this._effecticons.add(MirariType.Tired, TiredEffectIcon);
      this._effecticons.add(MirariType.Firing, FiringEffectIcon);
      this._effecticons.add(MirariType.LockAngl, LockAngleEffectIcon);
      this._effecticons.add(MirariType.Weakness, WeaknessEffectIcon);
      this._effecticons.add(MirariType.NoHole, NoHoleEffectIcon);
      this._effecticons.add(MirariType.Defend, DefendEffectIcon);
      this._effecticons.add(MirariType.Targeting, TargetingEffectIcon);
      this._effecticons.add(MirariType.DisenableFly, DisenableFlyEffectIcon);
      this._effecticons.add(MirariType.LimitMaxForce, LimitMaxForceEffectIcon);
      this._effecticons.add(MirariType.ReduceStrength, ReduceStrengthEffect);
      this._effecticons.add(MirariType.ResolveHurt, ResolveHurtEffectIcon);
      this._effecticons.add(MirariType.ReversePlayer, RevertEffectIcon);
      this._effecticons.add(MirariType.Defense, DefenseEffectIcon);
      this._effecticons.add(MirariType.Attack, AttackEffectIcon);
    }
  }

  unsetup(): void {
    if (this._isSetup) {
      this.release();
      this._isSetup = false;
    }
  }

  createEffectIcon(param1: number): BaseMirariEffectIcon {
    param1 |= 0;
    if (!this._isSetup) {
      this.setup();
    }
    var _loc2_: any = $as(this._effecticons.get(param1), "Class");
    if (_loc2_ == null) {
      return null;
    }
    return $as(new _loc2_(), BaseMirariEffectIcon);
  }

}
$class(MirariEffectIconManager, "game.view.effects.MirariEffectIconManager", {
  fields(this: MirariEffectIconManager) {
    this._effecticons ??= null;
    this._isSetup ??= false;
  },
  describe: "a:isSetup:Boolean:readonly",
});

class SingletonEnforce {
  constructor() {
    $init(this);
  }

}
$class(SingletonEnforce, "game.view.effects.SingletonEnforce");
