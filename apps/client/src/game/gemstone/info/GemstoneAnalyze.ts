// Gerado de `gemstone/info/GemstoneAnalyze.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { GemstoneStaticInfo } from "./GemstoneStaticInfo";

export class GemstoneAnalyze extends DataAnalyzer {
  declare gInfoList: GemstoneStaticInfo[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc5_: GemstoneStaticInfo = null;
    this.gInfoList = [];
    var _loc2_: XML = new XML(param1);
    var _loc3_: number = _loc2_.child("item").length();
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      _loc5_ = new GemstoneStaticInfo();
      _loc5_.fightSpiritIcon = String(_loc2_.child("item").attribute("FightSpiritID"));
      _loc5_.fightSpiritIcon = String(_loc2_.child("item").attribute("FightSpiritIcon"));
      _loc5_.agility = int(_loc2_.child("item").attribute("agility"));
      _loc5_.level = int(_loc2_.child("item").attribute("level"));
      _loc5_.luck = int(_loc2_.child("item").attribute("luck"));
      _loc5_.Exp = int(_loc2_.child("item").attribute("Exp"));
      _loc5_.attack = int(_loc2_.child("item").attribute("attack"));
      _loc5_.defence = int(_loc2_.child("item").attribute("defence"));
      this.gInfoList.push(_loc5_);
      _loc4_++;
    }
  }

}
$class(GemstoneAnalyze, "gemstone.info.GemstoneAnalyze", {
  fields(this: GemstoneAnalyze) {
    this.gInfoList ??= null;
  },
  describe: "v:gInfoList:__AS3__.vec::Vector.<gemstone.info::GemstoneStaticInfo>",
});
