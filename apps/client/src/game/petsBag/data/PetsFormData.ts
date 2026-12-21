// Gerado de `petsBag/data/PetsFormData.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class PetsFormData {
  declare TemplateID: number;
  declare Name: string;
  declare Appearance: string;
  declare Resource: string;
  declare HeathUp: number;
  declare DamageReduce: number;
  declare State: number;
  declare ShowBtn: number;

  constructor() {
    $init(this);
  }

}
$class(PetsFormData, "petsBag.data.PetsFormData", {
  fields(this: PetsFormData) {
    this.TemplateID ??= 0;
    this.Name ??= null;
    this.Appearance ??= null;
    this.Resource ??= null;
    this.HeathUp ??= 0;
    this.DamageReduce ??= 0;
    this.State ??= 0;
    this.ShowBtn = 3;
  },
  describe: "v:TemplateID:int;v:Name:String;v:Appearance:String;v:Resource:String;v:HeathUp:int;v:DamageReduce:int;v:State:int;v:ShowBtn:int",
});
