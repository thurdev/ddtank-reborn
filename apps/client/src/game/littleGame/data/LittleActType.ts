// Gerado de `littleGame/data/LittleActType.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class LittleActType {
  static readonly LivingMove: string = "livingmove";
  static readonly SelfMove: string = "livingmove";
  static readonly LivingInhale: string = "livingInhale";
  static readonly LivingStand: string = "livingStand";
  static readonly LivingUnInhale: string = "livingUnInhale";
  static readonly AddObject: string = "addObject";
  static readonly RemoveObject: string = "removeObject";
  static readonly LivingDie: string = "livingDie";

  constructor() {
    $init(this);
  }

}
$class(LittleActType, "littleGame.data.LittleActType");
