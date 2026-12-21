// Gerado de `ddt/manager/SkillManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { SkillType } from "../../game/objects/SkillType";
import { ReduceStrengthEffect } from "../../game/view/effects/ReduceStrengthEffect";
import { GameManager } from "../../game/GameManager";
import { MirariEffectIconManager } from "../../game/view/effects/MirariEffectIconManager";
import { MirariType } from "../../game/objects/MirariType";
import { LimitMaxForceEffectIcon } from "../../game/view/effects/LimitMaxForceEffectIcon";
import { Player } from "../../game/model/Player";
import type { Living } from "../../game/model/Living";
import type { BaseMirariEffectIcon } from "../../game/view/effects/BaseMirariEffectIcon";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class SkillManager {
  constructor() {
    $init(this);
  }

  static solveWeaponSkillMovieName(param1: number): string {
    param1 |= 0;
    return SkillManager.solveSkillMovieName(param1);
  }

  static solveSkillMovieName(param1: number): string {
    param1 |= 0;
    return "tank.resource.skill.weapon" + param1;
  }

  static createWeaponSkillMovieAsset(param1: number): MovieClip {
    param1 |= 0;
    return SkillManager.createSkillMovieAsset(param1);
  }

  static createSkillMovieAsset(param1: number): MovieClip {
    param1 |= 0;
    return $as(ClassUtils.CreatInstance(SkillManager.solveSkillMovieName(param1)), MovieClip);
  }

  static applySkillToLiving(param1: number, param2: number, ...rest: any[]): void {
    param1 |= 0; param2 |= 0;
    switch (param1) {
      case SkillType.ForbidFly:
        SkillManager.applyForbidFly(param2);
        break;
      case SkillType.ReduceDander:
        SkillManager.applyReduceDander(param2, rest[0]);
        break;
      case SkillType.ChangeTurnTime:
        SkillManager.applyChangeTurnTime(param2, rest[0], rest[1]);
        break;
      case SkillType.LimitMaxForce:
        SkillManager.applyLimitMaxForce(param2, rest[0]);
        break;
      case SkillType.ReduceStrength:
        SkillManager.applyReduceStrength(param2, rest[0]);
        break;
      case SkillType.ResolveHurt:
        SkillManager.applyResolveHurt(param2, rest[0]);
        break;
      case SkillType.Revert:
        SkillManager.applyRevert(param2, rest[0]);
    }
  }

  static removeSkillFromLiving(param1: number, param2: number, ...rest: any[]): void {
    param1 |= 0; param2 |= 0;
    switch (param1) {
      case SkillType.ResolveHurt:
        SkillManager.removeResolveHurt(param2, rest[0]);
    }
  }

  static applyReduceStrength(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: ReduceStrengthEffect = null;
    var _loc3_: Living = GameManager.Instance.Current.findLiving(param1);
    if (_loc3_.isPlayer() && _loc3_.isLiving) {
      _loc4_ = $as(MirariEffectIconManager.getInstance().createEffectIcon(MirariType.ReduceStrength), ReduceStrengthEffect);
      _loc4_.strength = param2;
      if (_loc4_ != null) {}
    }
  }

  static applyLimitMaxForce(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: LimitMaxForceEffectIcon = null;
    var _loc3_: Living = GameManager.Instance.Current.findLiving(param1);
    if (_loc3_.isPlayer() && _loc3_.isLiving) {
      _loc4_ = $as(MirariEffectIconManager.getInstance().createEffectIcon(MirariType.LimitMaxForce), LimitMaxForceEffectIcon);
      _loc4_.force = param2;
      if (_loc4_ != null) {}
    }
  }

  static applyChangeTurnTime(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc5_: Player = null;
    var _loc4_: Living = GameManager.Instance.Current.findLiving(param1);
    if (_loc4_.isPlayer() && _loc4_.isLiving) {
      _loc5_ = $as(_loc4_, Player);
    }
  }

  static applyReduceDander(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: Player = null;
    var _loc3_: Living = GameManager.Instance.Current.findLiving(param1);
    if (_loc3_.isPlayer() && _loc3_.isLiving) {
      _loc4_ = $as(_loc3_, Player);
      _loc4_.dander = param2;
    }
  }

  static applyForbidFly(param1: number): void {
    param1 |= 0;
    var _loc2_: Living = GameManager.Instance.Current.findLiving(param1);
    var _loc3_: BaseMirariEffectIcon = MirariEffectIconManager.getInstance().createEffectIcon(MirariType.DisenableFly);
    if (_loc3_ != null && _loc2_.isLiving) {}
  }

  static applyResolveHurt(param1: number, param2: PackageIn): void {
    param1 |= 0;
    var _loc3_: Living = GameManager.Instance.Current.findLiving(param1);
    if (_loc3_.isLiving) {
      _loc3_.applySkill(SkillType.ResolveHurt, param2);
    }
  }

  static removeResolveHurt(param1: number, param2: PackageIn): void {
    param1 |= 0;
    var _loc4_: Player = null;
    var _loc3_: Living = GameManager.Instance.Current.findLiving(param1);
    if (_loc3_ && _loc3_.isPlayer() && _loc3_.isLiving) {
      _loc4_ = (_loc3_ as Player);
      _loc4_.removeSkillMovie(2);
      _loc4_.removeMirariEffect(MirariEffectIconManager.getInstance().createEffectIcon(MirariType.ResolveHurt));
    }
    var _loc5_: number = param2.readInt();
    var _loc6_: number = 0;
    while (_loc6_ < _loc5_) {
      _loc3_ = GameManager.Instance.Current.findLiving(param2.readInt());
      if (_loc3_.isPlayer() && _loc3_.isLiving) {
        _loc4_ = (_loc3_ as Player);
        _loc4_.removeSkillMovie(2);
        _loc4_.removeMirariEffect(MirariEffectIconManager.getInstance().createEffectIcon(MirariType.ResolveHurt));
      }
      _loc6_++;
    }
  }

  static applyRevert(param1: number, param2: PackageIn): void {
    param1 |= 0;
    var _loc3_: Living = GameManager.Instance.Current.findLiving(param1);
    if (_loc3_.isLiving) {
      _loc3_.applySkill(SkillType.Revert, param2);
    }
  }

}
$class(SkillManager, "ddt.manager.SkillManager");
