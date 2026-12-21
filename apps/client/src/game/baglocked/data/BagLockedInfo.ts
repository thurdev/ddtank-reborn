// Gerado de `baglocked/data/BagLockedInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class BagLockedInfo {
  declare psw: string;
  declare newPwd: string;
  declare questionOne: string;
  declare answerOne: string;
  declare questionTwo: string;
  declare answerTwo: string;
  declare isSelectCustomQuestion1: boolean;
  declare isSelectCustomQuestion2: boolean;
  declare isSelectQuestion1: boolean;
  declare isSelectQuestion2: boolean;

  constructor() {
    $init(this);
  }

}
$class(BagLockedInfo, "baglocked.data.BagLockedInfo", {
  fields(this: BagLockedInfo) {
    this.psw = "";
    this.newPwd = "";
    this.questionOne = "";
    this.answerOne = "";
    this.questionTwo = "";
    this.answerTwo = "";
    this.isSelectCustomQuestion1 ??= false;
    this.isSelectCustomQuestion2 ??= false;
    this.isSelectQuestion1 ??= false;
    this.isSelectQuestion2 ??= false;
  },
  describe: "v:psw:String;v:newPwd:String;v:questionOne:String;v:answerOne:String;v:questionTwo:String;v:answerTwo:String;v:isSelectCustomQuestion1:Boolean;v:isSelectCustomQuestion2:Boolean;v:isSelectQuestion1:Boolean;v:isSelectQuestion2:Boolean",
});
