// Gerado de `auctionHouse/analyze/AuctionAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { AuctionGoodsInfo } from "../../ddt/data/auctionHouse/AuctionGoodsInfo";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ItemManager } from "../../ddt/manager/ItemManager";

export class AuctionAnalyzer extends DataAnalyzer {
  declare list: AuctionGoodsInfo[];
  declare total: number;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc4_: number = 0;
    var _loc5_: AuctionGoodsInfo = null;
    var _loc6_: XMLList = null;
    var _loc7_: InventoryItemInfo = null;
    this.list = [];
    var _loc2_: XML = new XML(param1);
    var _loc3_: XMLList = _loc2_.child("Item");
    this.total = int(_loc2_.attribute("total"));
    if (_loc2_.attribute("value").toString() == "true") {
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new AuctionGoodsInfo();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        _loc6_ = _loc3_[_loc4_].child("Item");
        if (_loc6_.length() > 0) {
          _loc7_ = new InventoryItemInfo();
          ObjectUtils.copyPorpertiesByXML(_loc7_, _loc6_[0]);
          ItemManager.fill(_loc7_);
          _loc5_.BagItemInfo = _loc7_;
          this.list.push(_loc5_);
        }
        _loc4_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc2_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

}
$class(AuctionAnalyzer, "auctionHouse.analyze.AuctionAnalyzer", {
  fields(this: AuctionAnalyzer) {
    this.list ??= null;
    this.total ??= 0;
  },
  describe: "v:list:__AS3__.vec::Vector.<ddt.data.auctionHouse::AuctionGoodsInfo>;v:total:int",
});
