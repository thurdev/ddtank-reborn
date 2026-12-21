// Gerado de `game/objects/SkillType.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class SkillType {
  static readonly None: number = 0;
  static readonly ForbidFly: number = 1;
  static readonly ReduceDander: number = 2;
  static readonly ChangeTurnTime: number = 3;
  static readonly LimitMaxForce: number = 4;
  static readonly ReduceStrength: number = 5;
  static readonly ResolveHurt: number = 6;
  static readonly Revert: number = 7;

  constructor() {
    $init(this);
  }

}
$class(SkillType, "game.objects.SkillType");
