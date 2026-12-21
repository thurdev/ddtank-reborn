// Gerado de `ddt/data/analyze/VoteInfoAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { VoteQuestionInfo } from "../vote/VoteQuestionInfo";

export class VoteInfoAnalyzer extends DataAnalyzer {
  declare firstQuestionID: string;
  declare completeMessage: string;
  declare questionLength: number;
  declare list: Dictionary;
  declare voteId: string;
  declare award: string;

  constructor(param1: Function) {
    super(param1);
  }

  get awardArr(): any[] {
    return this.award.split(",");
  }

  analyze(param1: any): void {
    var _loc5_: VoteQuestionInfo = null;
    var _loc6_: XMLList = null;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: string = null;
    this.list = new Dictionary();
    var _loc2_: XML = new XML(param1);
    this.voteId = String(_loc2_.attribute("voteId"));
    this.firstQuestionID = String(_loc2_.attribute("firstQuestionID"));
    this.completeMessage = String(_loc2_.attribute("completeMessage"));
    this.award = String(_loc2_.attribute("award"));
    var _loc3_: XMLList = _loc2_.descendants("item");
    this.questionLength = _loc3_.length();
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_.length()) {
      _loc5_ = new VoteQuestionInfo();
      _loc5_.questionID = String(_loc3_[_loc4_].attribute("id"));
      _loc5_.multiple = _loc3_[_loc4_].attribute("multiple").toString() == "true" ? Boolean(Boolean(true)) : Boolean(Boolean(false));
      _loc5_.question = String(_loc3_[_loc4_].attribute("question"));
      _loc5_.nextQuestionID = String(_loc3_[_loc4_].attribute("nextQuestionID"));
      _loc6_ = _loc3_[_loc4_].descendants("answer");
      _loc5_.answerLength = _loc6_.length();
      _loc7_ = 0;
      while (_loc7_ < _loc6_.length()) {
        _loc8_ = int(_loc6_[_loc7_].attribute("id"));
        _loc9_ = String(_loc6_[_loc7_].attribute("value"));
        _loc5_.answer.set(_loc8_, _loc9_);
        _loc7_++;
      }
      this.list.set(_loc5_.questionID, _loc5_);
      _loc4_++;
    }
    this.onAnalyzeComplete();
  }

}
$class(VoteInfoAnalyzer, "ddt.data.analyze.VoteInfoAnalyzer", {
  fields(this: VoteInfoAnalyzer) {
    this.firstQuestionID ??= null;
    this.completeMessage ??= null;
    this.questionLength ??= 0;
    this.list ??= null;
    this.voteId ??= null;
    this.award ??= null;
  },
  describe: "v:firstQuestionID:String;v:completeMessage:String;v:questionLength:int;v:list:flash.utils::Dictionary;v:voteId:String;a:awardArr:Array:readonly",
});
