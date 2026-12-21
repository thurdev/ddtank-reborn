// Gerado de `lightRoad/info/LightGiftInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class LightGiftInfo {
  declare ID: number;
  declare Type: number;
  declare Activation: boolean;
  declare GetType: number;
  declare TemplateID: number;
  declare Count: number;
  declare Space: number;
  declare Quality: number;
  declare GetFrom: string;
  declare SondNode: string;
  declare ValidDate: number;

  constructor() {
    $init(this);
  }

}
$class(LightGiftInfo, "lightRoad.info.LightGiftInfo", {
  fields(this: LightGiftInfo) {
    this.ID = 0;
    this.Type = 0;
    this.Activation = false;
    this.GetType = 0;
    this.TemplateID = 0;
    this.Count = 10;
    this.Space = 0;
    this.Quality ??= 0;
    this.GetFrom = "";
    this.SondNode = "";
    this.ValidDate = 0;
  },
  describe: "v:ID:int;v:Type:int;v:Activation:Boolean;v:GetType:int;v:TemplateID:int;v:Count:int;v:Space:int;v:Quality:int;v:GetFrom:String;v:SondNode:String;v:ValidDate:int",
});
