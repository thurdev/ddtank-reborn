// Gerado de `ddt/data/QuestionInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class QuestionInfo {
  declare ID: number;
  declare QuestionCatalogID: number;
  declare QuestionID: number;
  declare QuestionContent: string;
  declare Option1: string;
  declare Option2: string;
  declare Option3: string;
  declare Option4: string;
  declare CorrectOption: number;

  constructor() {
    $init(this);
  }

}
$class(QuestionInfo, "ddt.data.QuestionInfo", {
  fields(this: QuestionInfo) {
    this.ID ??= 0;
    this.QuestionCatalogID ??= 0;
    this.QuestionID ??= 0;
    this.QuestionContent ??= null;
    this.Option1 ??= null;
    this.Option2 ??= null;
    this.Option3 ??= null;
    this.Option4 ??= null;
    this.CorrectOption ??= 0;
  },
  describe: "v:ID:int;v:QuestionCatalogID:int;v:QuestionID:int;v:QuestionContent:String;v:Option1:String;v:Option2:String;v:Option3:String;v:Option4:String;v:CorrectOption:int",
});
