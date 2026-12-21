// Gerado de `road7th/game/object/TombView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PhysicalObj } from "../../../phy/object/PhysicalObj";

export class TombView extends PhysicalObj {
  constructor(id: number, layerType: number = 1, mass: number = 1, gravityFactor: number = 1, windFactor: number = 1, airResitFactor: number = 1) {
    id |= 0; layerType |= 0; mass = +mass; gravityFactor = +gravityFactor; windFactor = +windFactor; airResitFactor = +airResitFactor;
    super(id, layerType, mass, gravityFactor, windFactor, airResitFactor);
  }

}
$class(TombView, "road7th.game.object.TombView");
