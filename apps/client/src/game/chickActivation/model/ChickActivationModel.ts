// Gerado de `chickActivation/model/ChickActivationModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { TimeManager } from "../../ddt/manager/TimeManager";
import { ChickActivationEvent } from "../event/ChickActivationEvent";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { ChickActivationInfo } from "../data/ChickActivationInfo";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class ChickActivationModel extends EventDispatcher {
  declare isOpen: boolean;
  declare _itemInfoList: any[];
  declare qualityDic: Dictionary;
  declare isKeyOpened: number;
  declare keyIndex: number;
  declare keyOpenedTime: Date;
  declare keyOpenedType: number;
  declare gainArr: any[];

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  getInventoryItemInfo(param1: ChickActivationInfo): InventoryItemInfo {
    var _loc2_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(param1.TemplateID);
    var _loc3_: InventoryItemInfo = new InventoryItemInfo();
    ObjectUtils.copyProperties(_loc3_, _loc2_);
    _loc3_.LuckCompose = param1.TemplateID;
    _loc3_.ValidDate = param1.ValidDate;
    _loc3_.Count = param1.Count;
    _loc3_.IsBinds = param1.IsBind;
    _loc3_.StrengthenLevel = param1.StrengthLevel;
    _loc3_.AttackCompose = param1.AttackCompose;
    _loc3_.DefendCompose = param1.DefendCompose;
    _loc3_.AgilityCompose = param1.AgilityCompose;
    _loc3_.LuckCompose = param1.LuckCompose;
    return _loc3_;
  }

  findQualityValue(param1: string): number {
    var _loc2_: number = 0;
    if (this.qualityDic.hasOwnProperty(param1)) {
      _loc2_ = int(this.qualityDic.get(param1));
    }
    return _loc2_;
  }

  getRemainingDay(): number {
    var _loc1_: number = 24 * 60 * 60 * 1000;
    var _loc2_: number = 0;
    if (this.isKeyOpened && this.keyOpenedTime) {
      _loc2_ = int(Math.ceil((60 * _loc1_ - (TimeManager.Instance.Now().time - this.keyOpenedTime.time)) / _loc1_));
      if (_loc2_ > 60) {
        _loc2_ = 60;
      }
    }
    return _loc2_;
  }

  getGainLevel(param1: number): boolean {
    param1 |= 0;
    return (this.gainArr[11] & 1 << param1 - 1) > 0;
  }

  get itemInfoList(): any[] {
    return this._itemInfoList;
  }

  set itemInfoList(param1: any[]) {
    this._itemInfoList = param1;
  }

  dataChange(param1: string, param2: any = null): void {
    this.dispatchEvent(new ChickActivationEvent(param1, param2));
  }

}
$class(ChickActivationModel, "chickActivation.model.ChickActivationModel", {
  fields(this: ChickActivationModel) {
    this.isOpen = true;
    this._itemInfoList ??= null;
    this.qualityDic ??= null;
    this.isKeyOpened ??= 0;
    this.keyIndex ??= 0;
    this.keyOpenedTime ??= null;
    this.keyOpenedType ??= 0;
    this.gainArr ??= null;
    this.gainArr = [];
  },
  describe: "v:isOpen:Boolean;v:qualityDic:flash.utils::Dictionary;v:isKeyOpened:int;v:keyIndex:int;v:keyOpenedTime:Date;v:keyOpenedType:int;v:gainArr:Array;a:itemInfoList:Array:readwrite",
});
