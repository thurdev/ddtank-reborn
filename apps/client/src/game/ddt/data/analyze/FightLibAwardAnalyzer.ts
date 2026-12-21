// Gerado de `ddt/data/analyze/FightLibAwardAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $toXML, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { FightLibAwardInfo } from "../fightLib/FightLibAwardInfo";
import { FightLibInfo } from "../fightLib/FightLibInfo";

export class FightLibAwardAnalyzer extends DataAnalyzer {
  declare list: any[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc4_: XML = null;
    var _loc5_: any = null;
    var _loc2_: any[] = [];
    var _loc3_: XMLList = $toXML(param1).child("Item");
    for (_loc4_ of $each(_loc3_)) {
      _loc5_ = new Object();
      _loc5_.id = int(_loc4_.attribute("ID"));
      _loc5_.diff = int(_loc4_.attribute("Easy"));
      _loc5_.itemID = int(_loc4_.attribute("AwardItem"));
      _loc5_.count = int(_loc4_.attribute("Count"));
      _loc2_.push(_loc5_);
    }
    this.sortItems(_loc2_);
    this.onAnalyzeComplete();
  }

  sortItems(param1: any[]): void {
    var _loc2_: any = null;
    for (_loc2_ of $each(param1)) {
      this.pushInListByIDAndDiff({ "id": _loc2_.itemID, "count": _loc2_.count }, _loc2_.id, _loc2_.diff);
    }
  }

  pushInListByIDAndDiff(param1: any, param2: number, param3: number): void {
    param2 |= 0; param3 |= 0;
    var _loc4_: FightLibAwardInfo = this.findAwardInfoByID(param2);
    switch (param3) {
      case FightLibInfo.EASY:
        _loc4_.easyAward.push(param1);
        break;
      case FightLibInfo.NORMAL:
        _loc4_.normalAward.push(param1);
        break;
      case FightLibInfo.DIFFICULT:
        _loc4_.difficultAward.push(param1);
    }
  }

  findAwardInfoByID(param1: number): FightLibAwardInfo {
    param1 |= 0;
    var _loc2_: FightLibAwardInfo = null;
    var _loc3_: number = this.list.length;
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      if (this.list[_loc4_].id == param1) {
        _loc2_ = this.list[_loc4_];
        return _loc2_;
      }
      _loc4_++;
    }
    if (_loc2_ == null) {
      _loc2_ = new FightLibAwardInfo();
      _loc2_.id = param1;
      this.list.push(_loc2_);
    }
    return _loc2_;
  }

}
$class(FightLibAwardAnalyzer, "ddt.data.analyze.FightLibAwardAnalyzer", {
  fields(this: FightLibAwardAnalyzer) {
    this.list ??= null;
    this.list = [];
  },
  describe: "v:list:Array",
});
