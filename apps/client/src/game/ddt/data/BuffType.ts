// Gerado de `ddt/data/BuffType.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { FightBuffInfo } from "./FightBuffInfo";

export class BuffType {
  static readonly PET_BUFF: number = 5;
  static readonly Container: number = 2;
  static readonly Local: number = 1;
  static readonly Turn: number = 0;
  static readonly LockState: number = 1000;
  static readonly Tired: number = 1;
  static readonly Firing: number = 2;
  static readonly LockAngel: number = 3;
  static readonly Weakness: number = 4;
  static readonly NoHole: number = 5;
  static readonly Defend: number = 6;
  static readonly Targeting: number = 7;
  static readonly DisenableFly: number = 8;
  static readonly LimitMaxForce: number = 9;
  static readonly ResolveHurt: number = 10;
  static readonly CustomAddGuard: number = 11;
  static readonly AddDamage: number = 12;
  static readonly TurnAddDander: number = 13;
  static readonly AddCritical: number = 14;
  static readonly ExemptEnergy: number = 15;
  static readonly AddDander: number = 16;
  static readonly AddProperty: number = 17;
  static readonly AddMaxBlood: number = 18;
  static readonly ReduceDamage: number = 19;
  static readonly AddPercentDamage: number = 20;
  static readonly SetDefaultDander: number = 21;
  static readonly ReduceContinueDamage: number = 22;
  static readonly DoNotMove: number = 23;
  static readonly AddPercentDefance: number = 24;
  static readonly ReducePoisoning: number = 25;
  static readonly AddBloodGunCount: number = 26;
  static readonly ResistAttack: number = 27;
  static readonly SACRED_BLESSING: number = 31;
  static readonly SACRED_SHIELD: number = 32;
  static readonly ConsortionAddBloodGunCount: number = 101;
  static readonly ConsortionAddDamage: number = 102;
  static readonly ConsortionAddCritical: number = 103;
  static readonly ConsortionAddMaxBlood: number = 104;
  static readonly ConsortionAddProperty: number = 105;
  static readonly ConsortionReduceEnergyUse: number = 106;
  static readonly ConsortionAddEnergy: number = 107;
  static readonly ConsortionAddEffectTurn: number = 108;
  static readonly ConsortionAddOfferRate: number = 109;
  static readonly ConsortionAddPercentGoldOrGP: number = 110;
  static readonly ConsortionAddSpellCount: number = 111;
  static readonly ConsortionReduceDander: number = 112;
  static readonly WorldBossHP: number = 400;
  static readonly WorldBossHP_MoneyBuff: number = 402;
  static readonly WorldBossAttrack: number = 401;
  static readonly WorldBossAttrack_MoneyBuff: number = 403;
  static readonly WorldBossMetalSlug: number = 404;
  static readonly WorldBossAncientBlessings: number = 405;

  constructor() {
    $init(this);
  }

  static isContainerBuff(param1: FightBuffInfo): boolean {
    return param1 && param1.type == BuffType.Container;
  }

  static isPayBuff(param1: FightBuffInfo): boolean {
    return param1.id >= 50 && param1.id <= 79;
  }

  static isLuckyBuff(param1: number): boolean {
    param1 |= 0;
    return param1 >= 40 && param1 <= 49;
  }

  static isLocalBuffByID(param1: number): boolean {
    param1 |= 0;
    if (param1 >= 211 && param1 <= 290 || BuffType.isLuckyBuff(param1)) {
      return true;
    }
    switch (param1) {
      case BuffType.CustomAddGuard:
      case BuffType.AddDamage:
      case BuffType.TurnAddDander:
      case BuffType.AddCritical:
      case BuffType.ExemptEnergy:
      case BuffType.AddDander:
      case BuffType.AddProperty:
      case BuffType.AddMaxBlood:
      case BuffType.ReduceDamage:
      case BuffType.AddPercentDamage:
      case BuffType.SetDefaultDander:
      case BuffType.ReduceContinueDamage:
      case BuffType.DoNotMove:
      case BuffType.AddPercentDefance:
      case BuffType.ReducePoisoning:
      case BuffType.AddBloodGunCount:
      case BuffType.SACRED_BLESSING:
      case BuffType.SACRED_SHIELD:
      case BuffType.ResistAttack:
      case BuffType.ConsortionAddBloodGunCount:
      case BuffType.ConsortionAddDamage:
      case BuffType.ConsortionAddCritical:
      case BuffType.ConsortionAddMaxBlood:
      case BuffType.ConsortionAddProperty:
      case BuffType.ConsortionReduceEnergyUse:
      case BuffType.ConsortionAddEnergy:
      case BuffType.ConsortionAddEffectTurn:
      case BuffType.ConsortionAddOfferRate:
      case BuffType.ConsortionAddPercentGoldOrGP:
      case BuffType.ConsortionAddSpellCount:
      case BuffType.ConsortionReduceDander:
      case BuffType.WorldBossHP:
      case BuffType.WorldBossHP_MoneyBuff:
      case BuffType.WorldBossAttrack:
      case BuffType.WorldBossAttrack_MoneyBuff:
      case BuffType.WorldBossMetalSlug:
      case BuffType.WorldBossAncientBlessings:
        return true;
        return true;
      default:
        return false;
    }
  }

}
$class(BuffType, "ddt.data.BuffType");
