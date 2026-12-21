// Gerado de `newTitle/model/NewTitleModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class NewTitleModel {
  declare id: number;
  declare Order: number;
  declare Show: string;
  declare Name: string;
  declare Pic: string;
  declare Att: string;
  declare Def: string;
  declare Agi: string;
  declare Luck: string;
  declare Desc: string;
  declare Valid: number;
  declare Icon: Bitmap;

  constructor() {
    $init(this);
  }

  set ID(value: string) {
    this.id = int(value);
  }

  set OrderNum(value: string) {
    this.Order = int(value);
  }

}
$class(NewTitleModel, "newTitle.model.NewTitleModel", {
  fields(this: NewTitleModel) {
    this.id ??= 0;
    this.Order ??= 0;
    this.Show ??= null;
    this.Name ??= null;
    this.Pic ??= null;
    this.Att = "0";
    this.Def = "0";
    this.Agi = "0";
    this.Luck = "0";
    this.Desc = "Nenhum";
    this.Valid ??= 0;
    this.Icon = null;
  },
  describe: "v:id:int;v:Order:int;v:Show:String;v:Name:String;v:Pic:String;v:Att:String;v:Def:String;v:Agi:String;v:Luck:String;v:Desc:String;v:Valid:int;v:Icon:flash.display::Bitmap;a:ID:String:writeonly;a:OrderNum:String:writeonly",
});
