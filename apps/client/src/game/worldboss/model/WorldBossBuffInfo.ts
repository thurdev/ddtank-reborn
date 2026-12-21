// Gerado de `worldboss/model/WorldBossBuffInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class WorldBossBuffInfo {
  declare ID: number;
  declare name: string;
  declare price: number;
  declare decription: string;
  declare costID: number;

  constructor() {
    $init(this);
  }

}
$class(WorldBossBuffInfo, "worldboss.model.WorldBossBuffInfo", {
  fields(this: WorldBossBuffInfo) {
    this.ID ??= 0;
    this.name ??= null;
    this.price ??= 0;
    this.decription ??= null;
    this.costID ??= 0;
  },
  describe: "v:ID:int;v:name:String;v:price:int;v:decription:String;v:costID:int",
});
