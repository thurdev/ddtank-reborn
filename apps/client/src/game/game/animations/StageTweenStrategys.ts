// Gerado de `game/animations/StageTweenStrategys.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class StageTweenStrategys {
  constructor() {
    $init(this);
  }

  static getTweenClassNameByShortName(param1: string): string {
    switch (param1) {
      case "default":
        return "game.animations.StrDefaultTween";
      case "directly":
        return "game.animations.StrDirectlyTween";
      case "lowSpeedLinear":
        return "game.animations.StrLinearTween";
      case "highSpeedLinear":
        return "game.animations.StrHighSpeedLinearTween";
      case "shockingLinear":
        return "game.animations.StrShockingLinearTween";
      case "stay":
        return "game.animations.StrStayTween";
      default:
        return "game.animations.StrDefaultTween";
    }
  }

}
$class(StageTweenStrategys, "game.animations.StageTweenStrategys");
