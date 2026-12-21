// Gerado de `ddt/data/effort/EffortInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { INotSameHeightListCellData } from "../../../com/pickgliss/ui/controls/cell/INotSameHeightListCellData";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { EffortEvent } from "../../events/EffortEvent";
import type { EffortCompleteStateInfo } from "./EffortCompleteStateInfo";
import type { EffortQualificationInfo } from "./EffortQualificationInfo";
import type { EffortRewardInfo } from "./EffortRewardInfo";

export class EffortInfo extends EventDispatcher {
  declare ID: number;
  declare PlaceID: number;
  declare Title: string;
  declare Detail: string;
  declare NeedMinLevel: number;
  declare NeedMaxLevel: number;
  declare PreAchievementID: string;
  declare IsOther: boolean;
  declare AchievementType: number;
  declare CanHide: boolean;
  declare StartDate: Date;
  declare EndDate: Date;
  declare AchievementPoint: number;
  declare EffortQualificationList: DictionaryData;
  declare effortRewardArray: any[];
  declare effortCompleteState: EffortCompleteStateInfo;
  declare isAddToList: boolean;
  declare picId: number;
  declare completedDate: Date;
  declare isSelect: boolean;
  declare maxHeight: number;
  declare minHeight: number;

  constructor() {
    super();
    $init(this);
  }

  set CompleteStateInfo(param1: EffortCompleteStateInfo) {
    this.effortCompleteState = param1;
  }

  get CompleteStateInfo(): EffortCompleteStateInfo {
    return this.effortCompleteState;
  }

  update(): void {
    this.dispatchEvent(new EffortEvent(EffortEvent.CHANGED));
  }

  testIsComplete(): void {
  }

  addEffortQualification(param1: EffortQualificationInfo): void {
    if (!this.EffortQualificationList) {
      this.EffortQualificationList = new DictionaryData();
    }
    this.EffortQualificationList.set(param1.CondictionType, param1);
    this.update();
  }

  addEffortReward(param1: EffortRewardInfo): void {
    if (!this.effortRewardArray) {
      this.effortRewardArray = [];
    }
    this.effortRewardArray.push(param1);
  }

  getCellHeight(): number {
    if (this.isSelect) {
      return this.maxHeight;
    }
    return this.minHeight;
  }

}
$class(EffortInfo, "ddt.data.effort.EffortInfo", {
  implements: [INotSameHeightListCellData],
  fields(this: EffortInfo) {
    this.ID ??= 0;
    this.PlaceID ??= 0;
    this.Title ??= null;
    this.Detail ??= null;
    this.NeedMinLevel ??= 0;
    this.NeedMaxLevel ??= 0;
    this.PreAchievementID ??= null;
    this.IsOther ??= false;
    this.AchievementType ??= 0;
    this.CanHide ??= false;
    this.StartDate ??= null;
    this.EndDate ??= null;
    this.AchievementPoint ??= 0;
    this.EffortQualificationList ??= null;
    this.effortRewardArray ??= null;
    this.effortCompleteState ??= null;
    this.isAddToList ??= false;
    this.picId ??= 0;
    this.completedDate ??= null;
    this.isSelect ??= false;
    this.maxHeight = 90;
    this.minHeight = 90;
  },
  describe: "v:ID:int;v:PlaceID:int;v:Title:String;v:Detail:String;v:NeedMinLevel:int;v:NeedMaxLevel:int;v:PreAchievementID:String;v:IsOther:Boolean;v:AchievementType:int;v:CanHide:Boolean;v:StartDate:Date;v:EndDate:Date;v:AchievementPoint:int;v:EffortQualificationList:road7th.data::DictionaryData;v:effortRewardArray:Array;v:isAddToList:Boolean;v:picId:int;v:completedDate:Date;v:isSelect:Boolean;v:maxHeight:int;v:minHeight:int;a:CompleteStateInfo:ddt.data.effort::EffortCompleteStateInfo:readwrite",
});
