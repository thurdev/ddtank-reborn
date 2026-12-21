// Gerado de `consortion/data/ConsortionSkillInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { TimeManager } from "../../ddt/manager/TimeManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";

export class ConsortionSkillInfo {
  declare id: number;
  declare type: number;
  declare descript: string;
  declare value: number;
  declare level: number;
  declare riches: number;
  declare name: string;
  declare pic: number;
  declare group: number;
  declare metal: number;
  declare isOpen: boolean;
  declare beginDate: Date;
  declare validDate: number;

  constructor() {
    $init(this);
  }

  get validity(): string {
    var _loc1_: number = int(TimeManager.Instance.TotalDaysToNow(this.beginDate));
    var _loc2_: number = this.validDate - _loc1_;
    if (_loc2_ <= 1) {
      _loc2_ = int(this.validDate * 24 - TimeManager.Instance.TotalHoursToNow(this.beginDate));
      if (_loc2_ < 1) {
        return int(this.validDate * 24 * 60 - TimeManager.Instance.TotalMinuteToNow(this.beginDate)) + LanguageMgr.GetTranslation("minute");
      }
      return int(this.validDate * 24 - TimeManager.Instance.TotalHoursToNow(this.beginDate)) + LanguageMgr.GetTranslation("hours");
    }
    return _loc2_ + LanguageMgr.GetTranslation("shop.ShopIIShoppingCarItem.day");
  }

}
$class(ConsortionSkillInfo, "consortion.data.ConsortionSkillInfo", {
  fields(this: ConsortionSkillInfo) {
    this.id ??= 0;
    this.type ??= 0;
    this.descript ??= null;
    this.value ??= 0;
    this.level ??= 0;
    this.riches ??= 0;
    this.name ??= null;
    this.pic ??= 0;
    this.group ??= 0;
    this.metal ??= 0;
    this.isOpen ??= false;
    this.beginDate ??= null;
    this.validDate ??= 0;
  },
  describe: "v:id:int;v:type:int;v:descript:String;v:value:int;v:level:int;v:riches:int;v:name:String;v:pic:int;v:group:int;v:metal:int;v:isOpen:Boolean;v:beginDate:Date;v:validDate:int;a:validity:String:readonly",
});
