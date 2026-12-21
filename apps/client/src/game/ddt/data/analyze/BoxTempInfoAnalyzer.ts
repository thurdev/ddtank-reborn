// Gerado de `ddt/data/analyze/BoxTempInfoAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, XML, XMLList, int, uint } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { BoxGoodsTempInfo } from "../box/BoxGoodsTempInfo";
import { getTimer } from "@ddt/flash/utils/functions";
import { BossBoxManager } from "../../manager/BossBoxManager";
import { EquipType } from "../EquipType";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";

export class BoxTempInfoAnalyzer extends DataAnalyzer {
  declare inventoryItemList: DictionaryData;
  declare _boxTemplateID: Dictionary;
  declare caddyBoxGoodsInfo: BoxGoodsTempInfo[];
  declare caddyTempIDList: DictionaryData;
  declare beadTempInfoList: DictionaryData;
  declare exploitTemplateIDs: Dictionary;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc5_: BoxGoodsTempInfo = null;
    var _loc6_: number = 0;
    var _loc7_: string = null;
    var _loc8_: number = 0;
    var _loc9_: BoxGoodsTempInfo = null;
    var _loc10_: BoxGoodsTempInfo = null;
    var _loc11_: any[] = null;
    var _loc2_: number = uint(getTimer());
    var _loc3_: XML = new XML(param1);
    var _loc4_: XMLList = _loc3_.descendants("Item");
    this.inventoryItemList = new DictionaryData();
    this.caddyTempIDList = new DictionaryData();
    this.beadTempInfoList = new DictionaryData();
    this.caddyBoxGoodsInfo = [];
    this._boxTemplateID = BossBoxManager.instance.boxTemplateID;
    this.exploitTemplateIDs = BossBoxManager.instance.exploitTemplateIDs;
    this.initDictionaryData();
    if (_loc3_.attribute("value").toString() == "true") {
      _loc6_ = 0;
      while (_loc6_ < _loc4_.length()) {
        _loc7_ = String(_loc4_[_loc6_].attribute("ID"));
        _loc8_ = int(_loc4_[_loc6_].attribute("TemplateId"));
        if (int(_loc7_) == EquipType.CADDY) {
          _loc9_ = new BoxGoodsTempInfo();
          ObjectUtils.copyPorpertiesByXML(_loc9_, _loc4_[_loc6_]);
          this.caddyBoxGoodsInfo.push(_loc9_);
          this.caddyTempIDList.add(_loc9_.TemplateId, _loc9_);
        }
        else if (int(_loc7_) == EquipType.BEAD_ATTACK || int(_loc7_) == EquipType.BEAD_DEFENSE || int(_loc7_) == EquipType.BEAD_ATTRIBUTE) {
          _loc10_ = new BoxGoodsTempInfo();
          ObjectUtils.copyPorpertiesByXML(_loc10_, _loc4_[_loc6_]);
          this.beadTempInfoList.get(_loc7_).push(_loc10_);
        }
        if (this._boxTemplateID.get(_loc7_)) {
          _loc5_ = new BoxGoodsTempInfo();
          _loc11_ = new Array();
          ObjectUtils.copyPorpertiesByXML(_loc5_, _loc4_[_loc6_]);
          this.inventoryItemList.get(_loc7_).push(_loc5_);
        }
        if (this.exploitTemplateIDs.get(_loc7_)) {
          _loc5_ = new BoxGoodsTempInfo();
          ObjectUtils.copyPorpertiesByXML(_loc5_, _loc4_[_loc6_]);
          this.exploitTemplateIDs.get(_loc7_).push(_loc5_);
        }
        _loc6_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc3_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

  initDictionaryData(): void {
    var _loc1_: string = null;
    var _loc2_: any[] = null;
    for (_loc1_ of $each(this._boxTemplateID)) {
      _loc2_ = new Array();
      this.inventoryItemList.add(_loc1_, _loc2_);
    }
    this.beadTempInfoList.add(EquipType.BEAD_ATTACK, []);
    this.beadTempInfoList.add(EquipType.BEAD_DEFENSE, []);
    this.beadTempInfoList.add(EquipType.BEAD_ATTRIBUTE, []);
  }

}
$class(BoxTempInfoAnalyzer, "ddt.data.analyze.BoxTempInfoAnalyzer", {
  fields(this: BoxTempInfoAnalyzer) {
    this.inventoryItemList ??= null;
    this._boxTemplateID ??= null;
    this.caddyBoxGoodsInfo ??= null;
    this.caddyTempIDList ??= null;
    this.beadTempInfoList ??= null;
    this.exploitTemplateIDs ??= null;
  },
  describe: "v:inventoryItemList:road7th.data::DictionaryData;v:caddyBoxGoodsInfo:__AS3__.vec::Vector.<ddt.data.box::BoxGoodsTempInfo>;v:caddyTempIDList:road7th.data::DictionaryData;v:beadTempInfoList:road7th.data::DictionaryData;v:exploitTemplateIDs:flash.utils::Dictionary",
});
