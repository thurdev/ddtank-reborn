// Gerado de `ddt/data/analyze/UserBoxInfoAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { TimeBoxInfo } from "../box/TimeBoxInfo";
import { GradeBoxInfo } from "../box/GradeBoxInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class UserBoxInfoAnalyzer extends DataAnalyzer {
  declare _xml: XML;
  declare _goodsList: XMLList;
  declare timeBoxList: DictionaryData;
  declare gradeBoxList: DictionaryData;
  declare boxTemplateID: Dictionary;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    this._xml = new XML(param1);
    this._xml = this.getXML();
    if (this._xml.attribute("value").toString() == "true") {
      this.timeBoxList = new DictionaryData();
      this.gradeBoxList = new DictionaryData();
      this.boxTemplateID = new Dictionary();
      this._goodsList = this._xml.descendants("Item");
      this.parseShop();
    }
    else {
      this.message = String(this._xml.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

  parseShop(): void {
    var _loc2_: number = 0;
    var _loc3_: TimeBoxInfo = null;
    var _loc4_: GradeBoxInfo = null;
    var _loc5_: TimeBoxInfo = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._goodsList.length()) {
      _loc2_ = int(this._goodsList[_loc1_].attribute("Type"));
      switch (_loc2_) {
        case 0:
          _loc3_ = new TimeBoxInfo();
          ObjectUtils.copyPorpertiesByXML(_loc3_, this._goodsList[_loc1_]);
          this.boxTemplateID.set(_loc3_.TemplateID, _loc3_.TemplateID);
          this.timeBoxList.add(_loc3_.ID, _loc3_);
          break;
        case 1:
          _loc4_ = new GradeBoxInfo();
          ObjectUtils.copyPorpertiesByXML(_loc4_, this._goodsList[_loc1_]);
          this.boxTemplateID.set(_loc4_.TemplateID, _loc4_.TemplateID);
          this.gradeBoxList.add(_loc4_.ID, _loc4_);
          break;
        case 2:
          _loc5_ = new TimeBoxInfo();
          ObjectUtils.copyPorpertiesByXML(_loc5_, this._goodsList[_loc1_]);
          this.boxTemplateID.set(_loc5_.TemplateID, _loc5_.TemplateID);
      }
      _loc1_++;
    }
    this.onAnalyzeComplete();
  }

  getXML(): XML {
    var _loc1_: XML = new XML("<Result value=\"true\" message=\"Success!\">\r\n  <Item ID=\"1\" Type=\"0\" Level=\"20\" Condition=\"15\" TemplateID=\"1120090\"/>\r\n  <Item ID=\"2\" Type=\"0\" Level=\"20\" Condition=\"40\" TemplateID=\"1120091\"/>\r\n  <Item ID=\"3\" Type=\"0\" Level=\"20\" Condition=\"60\" TemplateID=\"1120092\"/>\r\n  <Item ID=\"4\" Type=\"0\" Level=\"20\" Condition=\"75\" TemplateID=\"1120093\"/>\r\n  <Item ID=\"6\" Type=\"1\" Level=\"4\" Condition=\"1\" TemplateID=\"1120071\"/>\r\n  <Item ID=\"7\" Type=\"1\" Level=\"5\" Condition=\"1\" TemplateID=\"1120072\"/>\r\n  <Item ID=\"8\" Type=\"1\" Level=\"8\" Condition=\"1\" TemplateID=\"1120073\"/>\r\n  <Item ID=\"9\" Type=\"1\" Level=\"10\" Condition=\"1\" TemplateID=\"1120074\"/>\r\n  <Item ID=\"10\" Type=\"1\" Level=\"11\" Condition=\"1\" TemplateID=\"1120075\"/>\r\n  <Item ID=\"11\" Type=\"1\" Level=\"12\" Condition=\"1\" TemplateID=\"1120076\"/>\r\n  <Item ID=\"12\" Type=\"1\" Level=\"15\" Condition=\"1\" TemplateID=\"1120077\"/>\r\n  <Item ID=\"13\" Type=\"1\" Level=\"20\" Condition=\"1\" TemplateID=\"1120078\"/>\r\n  <Item ID=\"14\" Type=\"1\" Level=\"4\" Condition=\"0\" TemplateID=\"1120081\"/>\r\n  <Item ID=\"15\" Type=\"1\" Level=\"5\" Condition=\"0\" TemplateID=\"1120082\"/>\r\n  <Item ID=\"16\" Type=\"1\" Level=\"8\" Condition=\"0\" TemplateID=\"1120083\"/>\r\n  <Item ID=\"17\" Type=\"1\" Level=\"10\" Condition=\"0\" TemplateID=\"1120084\"/>\r\n  <Item ID=\"18\" Type=\"1\" Level=\"11\" Condition=\"0\" TemplateID=\"1120085\"/>\r\n  <Item ID=\"19\" Type=\"1\" Level=\"12\" Condition=\"0\" TemplateID=\"1120086\"/>\r\n  <Item ID=\"20\" Type=\"1\" Level=\"15\" Condition=\"0\" TemplateID=\"1120087\"/>\r\n  <Item ID=\"21\" Type=\"1\" Level=\"20\" Condition=\"0\" TemplateID=\"1120088\"/>\r\n  <Item ID=\"14\" Type=\"2\" Level=\"4\" Condition=\"0\" TemplateID=\"112112\"/>\r\n  <Item ID=\"15\" Type=\"2\" Level=\"5\" Condition=\"0\" TemplateID=\"112113\"/>\r\n  <Item ID=\"16\" Type=\"2\" Level=\"8\" Condition=\"0\" TemplateID=\"112114\"/>\r\n  <Item ID=\"17\" Type=\"2\" Level=\"10\" Condition=\"0\" TemplateID=\"112115\"/>\r\n  <Item ID=\"18\" Type=\"2\" Level=\"11\" Condition=\"0\" TemplateID=\"112116\"/>\r\n  <Item ID=\"19\" Type=\"2\" Level=\"12\" Condition=\"0\" TemplateID=\"112117\"/>\r\n  <Item ID=\"20\" Type=\"2\" Level=\"15\" Condition=\"0\" TemplateID=\"112118\"/>\r\n <Item ID=\"21\" Type=\"2\" Level=\"20\" Condition=\"0\" TemplateID=\"112119\"/>\r\n <Item ID=\"21\" Type=\"2\" Level=\"20\" Condition=\"0\" TemplateID=\"112120\"/>\r\n</Result>");
    return _loc1_;
  }

}
$class(UserBoxInfoAnalyzer, "ddt.data.analyze.UserBoxInfoAnalyzer", {
  fields(this: UserBoxInfoAnalyzer) {
    this._xml ??= null;
    this._goodsList ??= null;
    this.timeBoxList ??= null;
    this.gradeBoxList ??= null;
    this.boxTemplateID ??= null;
  },
  describe: "v:timeBoxList:road7th.data::DictionaryData;v:gradeBoxList:road7th.data::DictionaryData;v:boxTemplateID:flash.utils::Dictionary",
});
