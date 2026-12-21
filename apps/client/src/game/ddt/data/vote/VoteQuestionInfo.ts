// Gerado de `ddt/data/vote/VoteQuestionInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";

export class VoteQuestionInfo {
  declare questionID: string;
  declare question: string;
  declare nextQuestionID: string;
  declare multiple: boolean;
  declare answer: Dictionary;
  declare answerLength: number;

  constructor() {
    $init(this);
    this.answer = new Dictionary();
  }

}
$class(VoteQuestionInfo, "ddt.data.vote.VoteQuestionInfo", {
  fields(this: VoteQuestionInfo) {
    this.questionID ??= null;
    this.question ??= null;
    this.nextQuestionID ??= null;
    this.multiple ??= false;
    this.answer ??= null;
    this.answerLength ??= 0;
  },
  describe: "v:questionID:String;v:question:String;v:nextQuestionID:String;v:multiple:Boolean;v:answer:flash.utils::Dictionary;v:answerLength:int",
});
