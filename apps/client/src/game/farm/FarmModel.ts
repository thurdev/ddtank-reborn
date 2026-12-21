// Gerado de `farm/FarmModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DictionaryData } from "../road7th/data/DictionaryData";
import { TimeManager } from "../ddt/manager/TimeManager";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { BagInfo } from "../ddt/data/BagInfo";
import { EquipType } from "../ddt/data/EquipType";
import type { FieldVO } from "./modelx/FieldVO";
import type { FoodComposeListTemplateInfo } from "./view/compose/vo/FoodComposeListTemplateInfo";
import type { SuperPetFoodPriceInfo } from "./modelx/SuperPetFoodPriceInfo";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";

export class FarmModel extends EventDispatcher {
  declare payFieldMoney: string;
  declare payAutoMoney: string;
  declare autoPayTime: Date;
  declare autoValidDate: number;
  declare vipLimitLevel: number;
  declare _stopTime: Date;
  declare _isArrange: boolean;
  declare helperArray: any[];
  declare _currentFarmerId: number;
  declare currentFarmerName: string;
  declare fieldsInfo: FieldVO[];
  declare seedingFieldInfo: FieldVO;
  declare selfFieldsInfo: FieldVO[];
  declare gainFieldId: number;
  declare payFieldIDs: any[];
  declare matureId: number;
  declare killCropId: number;
  declare isAutoId: number;
  declare batchFieldIDArray: any[];
  declare foodComposeList: FoodComposeListTemplateInfo[];
  declare _friendStateList: DictionaryData;
  declare _friendStateListStolenInfo: DictionaryData;
  declare _buyExpRemainNum: number;
  declare _priceList: SuperPetFoodPriceInfo[];

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  get payFieldDiscount(): number {
    if (this.payFieldMoney.split("|")[2]) {
      return int(parseInt(this.payFieldMoney.split("|")[2]));
    }
    return 100;
  }

  get payFieldMoneyToWeek(): number {
    return int(parseInt(this.payFieldMoney.split("|")[0].split(",")[1]));
  }

  get payFieldTimeToWeek(): number {
    return int(parseInt(this.payFieldMoney.split("|")[0].split(",")[0]));
  }

  get payFieldMoneyToMonth(): number {
    return int(parseInt(this.payFieldMoney.split("|")[1].split(",")[1]));
  }

  get payFieldTimeToMonth(): number {
    return int(parseInt(this.payFieldMoney.split("|")[1].split(",")[0]));
  }

  get payAutoMoneyToWeek(): number {
    return int(parseInt(this.payAutoMoney.split("|")[0].split(",")[1]));
  }

  get payAutoTimeToWeek(): number {
    return int(parseInt(this.payAutoMoney.split("|")[0].split(",")[0]));
  }

  get payAutoMoneyToMonth(): number {
    return int(parseInt(this.payAutoMoney.split("|")[1].split(",")[1]));
  }

  get payAutoTimeToMonth(): number {
    return int(parseInt(this.payAutoMoney.split("|")[1].split(",")[0]));
  }

  get isArrange(): boolean {
    return this._isArrange;
  }

  set isArrange(param1: boolean) {
    this._isArrange = param1;
  }

  get isHelperMay(): boolean {
    return (TimeManager.Instance.Now().time - this.autoPayTime.time) / 3600000 <= this.autoValidDate;
  }

  get stopTime(): Date {
    this._stopTime = new Date();
    var _loc1_: number = this.autoPayTime.time + this.autoValidDate * 60 * 60 * 1000;
    this._stopTime.setTime(_loc1_);
    return this._stopTime;
  }

  get currentFarmerId(): number {
    return this._currentFarmerId;
  }

  set currentFarmerId(param1: number) {
    param1 |= 0;
    this._currentFarmerId = param1;
  }

  getfieldInfoById(param1: number): FieldVO {
    param1 |= 0;
    var _loc2_: FieldVO = null;
    for (_loc2_ of $each(this.fieldsInfo)) {
      if (_loc2_.fieldID == param1) {
        return _loc2_;
      }
    }
    return null;
  }

  get friendStateList(): DictionaryData {
    if (this._friendStateList == null) {
      this._friendStateList = new DictionaryData();
    }
    return this._friendStateList;
  }

  set friendStateList(param1: DictionaryData) {
    this._friendStateList = param1;
  }

  get friendStateListStolenInfo(): DictionaryData {
    if (this._friendStateListStolenInfo == null) {
      this._friendStateListStolenInfo = new DictionaryData();
    }
    return this._friendStateListStolenInfo;
  }

  set friendStateListStolenInfo(param1: DictionaryData) {
    this._friendStateListStolenInfo = param1;
  }

  findItemInfo(param1: number, param2: number): InventoryItemInfo {
    param1 |= 0; param2 |= 0;
    var _loc5_: InventoryItemInfo = null;
    var _loc3_: InventoryItemInfo = null;
    var _loc4_: any[] = PlayerManager.Instance.Self.getBag(BagInfo.FARM).findItems(param1);
    for (_loc5_ of $each(_loc4_)) {
      if (_loc5_.TemplateID == param2) {
        _loc3_ = _loc5_;
        break;
      }
    }
    return _loc3_;
  }

  getSeedCountByID(param1: number): number {
    param1 |= 0;
    var _loc4_: InventoryItemInfo = null;
    var _loc2_: number = 0;
    var _loc3_: any[] = PlayerManager.Instance.Self.getBag(BagInfo.FARM).findItems(EquipType.SEED);
    for (_loc4_ of $each(_loc3_)) {
      if (_loc4_.TemplateID == param1) {
        _loc2_ += _loc4_.Count;
      }
    }
    return _loc2_;
  }

  get buyExpRemainNum(): number {
    return this._buyExpRemainNum;
  }

  set buyExpRemainNum(param1: number) {
    param1 |= 0;
    this._buyExpRemainNum = param1;
  }

  get priceList(): SuperPetFoodPriceInfo[] {
    return this._priceList;
  }

  set priceList(param1: SuperPetFoodPriceInfo[]) {
    this._priceList = param1;
  }

}
$class(FarmModel, "farm.FarmModel", {
  fields(this: FarmModel) {
    this.payFieldMoney ??= null;
    this.payAutoMoney ??= null;
    this.autoPayTime ??= null;
    this.autoValidDate ??= 0;
    this.vipLimitLevel ??= 0;
    this._stopTime ??= null;
    this._isArrange ??= false;
    this.helperArray ??= null;
    this._currentFarmerId ??= 0;
    this.currentFarmerName ??= null;
    this.fieldsInfo ??= null;
    this.seedingFieldInfo ??= null;
    this.selfFieldsInfo ??= null;
    this.gainFieldId ??= 0;
    this.payFieldIDs ??= null;
    this.matureId ??= 0;
    this.killCropId ??= 0;
    this.isAutoId ??= 0;
    this.batchFieldIDArray ??= null;
    this.foodComposeList ??= null;
    this._friendStateList ??= null;
    this._friendStateListStolenInfo ??= null;
    this._buyExpRemainNum ??= 0;
    this._priceList ??= null;
  },
  describe: "v:payFieldMoney:String;v:payAutoMoney:String;v:autoPayTime:Date;v:autoValidDate:int;v:vipLimitLevel:int;v:helperArray:Array;v:currentFarmerName:String;v:fieldsInfo:__AS3__.vec::Vector.<farm.modelx::FieldVO>;v:seedingFieldInfo:farm.modelx::FieldVO;v:selfFieldsInfo:__AS3__.vec::Vector.<farm.modelx::FieldVO>;v:gainFieldId:int;v:payFieldIDs:Array;v:matureId:int;v:killCropId:int;v:isAutoId:int;v:batchFieldIDArray:Array;v:foodComposeList:__AS3__.vec::Vector.<farm.view.compose.vo::FoodComposeListTemplateInfo>;a:payFieldDiscount:int:readonly;a:payFieldMoneyToWeek:int:readonly;a:payFieldTimeToWeek:int:readonly;a:payFieldMoneyToMonth:int:readonly;a:payFieldTimeToMonth:int:readonly;a:payAutoMoneyToWeek:int:readonly;a:payAutoTimeToWeek:int:readonly;a:payAutoMoneyToMonth:int:readonly;a:payAutoTimeToMonth:int:readonly;a:isArrange:Boolean:readwrite;a:isHelperMay:Boolean:readonly;a:stopTime:Date:readonly;a:currentFarmerId:int:readwrite;a:friendStateList:road7th.data::DictionaryData:readwrite;a:friendStateListStolenInfo:road7th.data::DictionaryData:readwrite;a:buyExpRemainNum:int:readwrite;a:priceList:__AS3__.vec::Vector.<farm.modelx::SuperPetFoodPriceInfo>:readwrite",
});
