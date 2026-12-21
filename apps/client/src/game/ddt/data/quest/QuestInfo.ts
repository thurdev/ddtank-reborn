// Gerado de `ddt/data/quest/QuestInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, XML, XMLList, int, uint } from "@ddt/flash/as3";
import { QuestCondition } from "./QuestCondition";
import { QuestItemReward } from "./QuestItemReward";
import { DateUtils } from "../../../road7th/utils/DateUtils";
import { StringUtils } from "../../../com/pickgliss/utils/StringUtils";
import { TaskManager } from "../../manager/TaskManager";
import { ItemManager } from "../../manager/ItemManager";
import { PlayerManager } from "../../manager/PlayerManager";
import { TimeManager } from "../../manager/TimeManager";
import { PathManager } from "../../manager/PathManager";
import { BagInfo } from "../BagInfo";
import { ConsortionModelControl } from "../../../consortion/ConsortionModelControl";
import { LanguageMgr } from "../../manager/LanguageMgr";
import type { QuestDataInfo } from "./QuestDataInfo";
import type { SelfInfo } from "../player/SelfInfo";
import type { InventoryItemInfo } from "../goods/InventoryItemInfo";

export class QuestInfo {
  declare QuestID: number;
  declare data: QuestDataInfo;
  declare Detail: string;
  declare Objective: string;
  declare otherCondition: number;
  declare Level: number;
  declare NeedMinLevel: number;
  declare NeedMaxLevel: number;
  declare required: boolean;
  declare Type: number;
  declare PreQuestID: string;
  declare NextQuestID: string;
  declare CanRepeat: boolean;
  declare RepeatInterval: number;
  declare RepeatMax: number;
  declare Title: string;
  declare disabled: boolean;
  declare optionalConditionNeed: number;
  declare _conditions: any[];
  declare _itemRewards: any[];
  declare StrengthenLevel: number;
  declare FinishCount: number;
  declare ReqItemID: number;
  declare ReqKillLevel: number;
  declare ReqBeCaption: boolean;
  declare ReqMap: number;
  declare ReqFightMode: number;
  declare ReqTimeMode: number;
  declare RewardGold: number;
  declare RewardMoney: number;
  declare RewardGP: number;
  declare RewardMedal: number;
  declare RewardOffer: number;
  declare RewardRiches: number;
  declare RewardGiftToken: number;
  declare RewardBuffID: number;
  declare RewardBuffDate: number;
  declare Rank: string;
  declare MapID: number;
  declare AutoEquip: boolean;
  declare StarLev: number;
  declare TimeLimit: boolean;
  declare StartDate: Date;
  declare EndDate: Date;
  declare BuffID: number;
  declare BuffValidDate: number;

  constructor() {
    $init(this);
  }

  static createFromXML(param1: XML): QuestInfo {
    var _loc7_: XML = null;
    var _loc8_: QuestCondition = null;
    var _loc9_: XML = null;
    var _loc10_: QuestItemReward = null;
    var _loc2_: QuestInfo = new QuestInfo();
    _loc2_.QuestID = int(param1.attribute("ID"));
    _loc2_.Type = int(param1.attribute("QuestID"));
    _loc2_.Detail = String(param1.attribute("Detail"));
    _loc2_.Title = String(param1.attribute("Title"));
    _loc2_.Objective = String(param1.attribute("Objective"));
    _loc2_.StarLev = int(param1.attribute("StarLev"));
    _loc2_.NeedMinLevel = int(param1.attribute("NeedMinLevel"));
    _loc2_.NeedMaxLevel = int(param1.attribute("NeedMaxLevel"));
    _loc2_.PreQuestID = String(param1.attribute("PreQuestID"));
    _loc2_.NextQuestID = String(param1.attribute("NextQuestID"));
    _loc2_.CanRepeat = param1.attribute("CanRepeat").toString() == "true" ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    _loc2_.RepeatInterval = int(param1.attribute("RepeatInterval"));
    _loc2_.RepeatMax = int(param1.attribute("RepeatMax"));
    _loc2_.RewardGold = int(param1.attribute("RewardGold"));
    _loc2_.RewardGP = int(param1.attribute("RewardGP"));
    _loc2_.RewardMoney = int(param1.attribute("RewardMoney"));
    _loc2_.RewardMedal = int(param1.attribute("RewardMedal"));
    _loc2_.Rank = String(param1.attribute("Rank"));
    _loc2_.RewardOffer = int(param1.attribute("RewardOffer"));
    _loc2_.RewardRiches = int(param1.attribute("RewardRiches"));
    _loc2_.RewardGiftToken = int(param1.attribute("RewardGiftToken"));
    _loc2_.TimeLimit = /^(true|1)$/i.test(String(param1.attribute("TimeMode")));
    _loc2_.RewardBuffID = int(param1.attribute("RewardBuffID"));
    _loc2_.RewardBuffDate = int(param1.attribute("RewardBuffDate"));
    _loc2_.otherCondition = int(param1.attribute("IsOther"));
    _loc2_.StartDate = DateUtils.decodeDated(String(param1.attribute("StartDate")));
    _loc2_.EndDate = DateUtils.decodeDated(String(param1.attribute("EndDate")));
    _loc2_.MapID = int(param1.attribute("MapID"));
    _loc2_.AutoEquip = StringUtils.converBoolean(String(param1.attribute("AutoEquip")));
    _loc2_.optionalConditionNeed = uint(param1.attribute("NotMustCount"));
    var _loc3_: XMLList = param1.descendants("Item_Condiction");
    var _loc4_: number = 0;
    for (; _loc4_ < _loc3_.length(); _loc2_.addCondition(_loc8_), _loc4_++) {
      _loc7_ = _loc3_[_loc4_];
      _loc8_ = new QuestCondition(_loc2_.QuestID, int(_loc7_.attribute("CondictionID")), int(_loc7_.attribute("CondictionType")), String(_loc7_.attribute("CondictionTitle")), int(_loc7_.attribute("Para1")), int(_loc7_.attribute("Para2")));
      if (_loc7_.attribute("isOpitional").toString() == "true") {
        _loc8_.isOpitional = true;
      }
      else {
        _loc8_.isOpitional = false;
      }
      loop2:
      switch (_loc8_.type) {
        case 1:
          TaskManager.addGradeListener();
          continue;
        case 2:
        case 14:
        case 15:
          TaskManager.addItemListener(_loc8_.param);
          continue;
        case 18:
          continue;
        case 20:
          switch (_loc8_.param) {
            case 1:
              if (!_loc2_.isTimeOut()) {
                TaskManager.addDesktopListener(_loc8_);
              }
              break loop2;
            case 2:
              TaskManager.addAnnexListener(_loc8_);
              break loop2;
            case 3:
              TaskManager.addFriendListener(_loc8_);
              break loop2;
            case 4:
          }
      }
    }
    var _loc5_: XMLList = param1.descendants("Item_Good");
    var _loc6_: number = 0;
    while (_loc6_ < _loc5_.length()) {
      _loc9_ = _loc5_[_loc6_];
      _loc10_ = new QuestItemReward(int(_loc9_.attribute("RewardItemID")), int(_loc9_.attribute("RewardItemCount")), String(_loc9_.attribute("IsSelect")), String(_loc9_.attribute("IsBind")));
      _loc10_.time = int(_loc9_.attribute("RewardItemValid"));
      _loc10_.AttackCompose = int(_loc9_.attribute("AttackCompose"));
      _loc10_.DefendCompose = int(_loc9_.attribute("DefendCompose"));
      _loc10_.AgilityCompose = int(_loc9_.attribute("AgilityCompose"));
      _loc10_.LuckCompose = int(_loc9_.attribute("LuckCompose"));
      _loc10_.StrengthenLevel = int(_loc9_.attribute("StrengthenLevel"));
      _loc10_.IsCount = /^(true|1)$/i.test(String(_loc9_.attribute("IsCount")));
      _loc2_.addReward(_loc10_);
      _loc6_++;
    }
    return _loc2_;
  }

  get RewardItemCount(): number {
    return int(this._itemRewards[0].count);
  }

  get RewardItemValidate(): number {
    return int(this._itemRewards[0].count);
  }

  get itemRewards(): any[] {
    return this._itemRewards;
  }

  get Id(): number {
    return this.QuestID;
  }

  get hadChecked(): boolean {
    if (this.data && this.data.hadChecked) {
      return true;
    }
    return false;
  }

  set hadChecked(param1: boolean) {
    if (this.data) {
      this.data.hadChecked = param1;
    }
  }

  BuffName(): string {
    return ItemManager.Instance.getTemplateById(this.BuffID).Name;
  }

  addCondition(param1: QuestCondition): void {
    if (!this._conditions) {
      this._conditions = new Array();
    }
    this._conditions.push(param1);
  }

  addReward(param1: QuestItemReward): void {
    if (!this._itemRewards) {
      this._itemRewards = new Array();
    }
    this._itemRewards.push(param1);
  }

  texpTaskIsTimeOut(): boolean {
    if (this.Type > 100 && PlayerManager.Instance.Self.texpTaskDate) {
      return TimeManager.Instance.Now().getDate() != PlayerManager.Instance.Self.texpTaskDate.getDate();
    }
    return false;
  }

  isTimeOut(): boolean {
    if (this.Id == 538 && PathManager.solveClientDownloadPath() == "") {
      return true;
    }
    var _loc1_: Date = TimeManager.Instance.Now();
    var _loc2_: Date = new Date(1990, 1, 1, _loc1_.getHours(), _loc1_.getMinutes(), _loc1_.getSeconds());
    var _loc3_: Date = new Date(1990, 1, 1, this.StartDate.getHours(), this.StartDate.getMinutes(), this.StartDate.getSeconds());
    var _loc4_: Date = new Date(1990, 1, 1, this.EndDate.getHours(), this.EndDate.getMinutes(), this.EndDate.getSeconds());
    if (_loc1_.time > this.EndDate.time || _loc1_.time < this.StartDate.time) {
      return true;
    }
    if (_loc2_.time > _loc4_.time || _loc2_.time < _loc3_.time) {
      return true;
    }
    return false;
  }

  get id(): number {
    return this.QuestID;
  }

  get Condition(): number {
    return int(this._conditions[0].type);
  }

  get RewardItemID(): number {
    return int(this._itemRewards[0].itemID);
  }

  get RewardItemValidateTime(): number {
    return int(this._itemRewards[0].time);
  }

  isAvailableFor(param1: SelfInfo): boolean {
    return false;
  }

  get isAvailable(): boolean {
    if (!this.isAchieved) {
      return true;
    }
    if (!this.CanRepeat) {
      return false;
    }
    if (TimeManager.Instance.TotalDaysToNow2(this.data.CompleteDate) < this.RepeatInterval) {
      if (this.data.repeatLeft < 1 && !this.data.isExist) {
        return false;
      }
    }
    return true;
  }

  get isAchieved(): boolean {
    if (!this.data || !this.data.isAchieved) {
      return false;
    }
    return true;
  }

  getProgressById(param1: number): number {
    param1 >>>= 0;
    var _loc2_: SelfInfo = null;
    var _loc3_: QuestCondition = null;
    var _loc5_: InventoryItemInfo = null;
    var _loc6_: any[] = null;
    var _loc7_: any[] = null;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc10_: InventoryItemInfo = null;
    var _loc11_: InventoryItemInfo = null;
    _loc2_ = PlayerManager.Instance.Self;
    _loc3_ = this.getConditionById(param1);
    var _loc4_: number = 0;
    if (this.data == null || this.data.progress[param1] == null) {
      _loc4_ = 0;
    }
    else {
      _loc4_ = int(_loc3_.target - this.data.progress[param1]);
    }
    switch (_loc3_.type) {
      case 1:
        _loc4_ = _loc2_.Grade;
        break;
      case 2:
        _loc4_ = 0;
        _loc5_ = _loc2_.getBag(BagInfo.EQUIPBAG).findEquipedItemByTemplateId(_loc3_.param, false);
        if (_loc5_ && _loc5_.Place <= 30) {
          _loc4_ = 1;
        }
        break;
      case 9:
        _loc4_ = 0;
        _loc6_ = _loc2_.getBag(BagInfo.EQUIPBAG).findItemsForEach(_loc3_.param);
        _loc7_ = _loc2_.getBag(BagInfo.STOREBAG).findItemsForEach(_loc3_.param);
        for (_loc10_ of $each(_loc6_)) {
          if (_loc10_.StrengthenLevel >= _loc3_.target) {
            _loc4_ = _loc3_.target;
            break;
          }
        }
        for (_loc11_ of $each(_loc7_)) {
          if (_loc11_.StrengthenLevel >= _loc3_.target) {
            _loc4_ = _loc3_.target;
            break;
          }
        }
        break;
      case 14:
      case 15:
        _loc8_ = _loc2_.getBag(BagInfo.EQUIPBAG).getItemCountByTemplateId(_loc3_.param, false);
        _loc9_ = _loc2_.getBag(BagInfo.PROPBAG).getItemCountByTemplateId(_loc3_.param, false);
        _loc4_ = _loc8_ + _loc9_;
        break;
      case 16:
        _loc4_ = 1;
        break;
      case 17:
        _loc4_ = !!_loc2_.IsMarried ? int(int(1)) : int(int(0));
        break;
      case 18:
        switch (_loc3_.param) {
          case 0:
            if (ConsortionModelControl.Instance.model.memberList.length > 0) {
              _loc4_ = ConsortionModelControl.Instance.model.memberList.length;
            }
            break;
          case 1:
            if (PlayerManager.Instance.Self.UseOffer) {
              _loc4_ = PlayerManager.Instance.Self.UseOffer;
            }
            break;
          case 2:
            if (PlayerManager.Instance.Self.consortiaInfo.SmithLevel) {
              _loc4_ = PlayerManager.Instance.Self.consortiaInfo.SmithLevel;
            }
            break;
          case 3:
            if (PlayerManager.Instance.Self.consortiaInfo.ShopLevel) {
              _loc4_ = PlayerManager.Instance.Self.consortiaInfo.ShopLevel;
            }
            break;
          case 4:
            if (PlayerManager.Instance.Self.consortiaInfo.StoreLevel) {
              _loc4_ = PlayerManager.Instance.Self.consortiaInfo.StoreLevel;
            }
        }
        break;
      case 20:
        if (_loc3_.param == 3) {
          _loc4_ = PlayerManager.Instance.friendList.length;
          break;
        }
        break;
      case 21:
        _loc4_ = _loc3_.target - 1;
        if (this.data && this.data.progress[param1] < _loc3_.target && this.data.progress[param1] >= 0) {
          _loc4_ = _loc3_.target;
        }
        break;
      default:
        if (this.data == null || this.data.progress[param1] == null) {
          _loc4_ = 0;
        }
        else {
          _loc4_ = int(_loc3_.target - this.data.progress[param1]);
        }
    }
    if (_loc4_ > _loc3_.target) {
      return 0;
    }
    return uint(_loc3_.target - _loc4_);
  }

  get progress(): any[] {
    var _loc1_: SelfInfo = PlayerManager.Instance.Self;
    var _loc2_: any[] = new Array();
    var _loc3_: number = 0;
    while (this._conditions[_loc3_]) {
      _loc2_[_loc3_] = this.getProgressById(_loc3_);
      _loc3_++;
    }
    return _loc2_;
  }

  get conditionStatus(): any[] {
    var _loc3_: number = 0;
    var _loc1_: any[] = new Array();
    var _loc2_: number = 0;
    while (this._conditions[_loc2_]) {
      _loc3_ = int(this.progress[_loc2_]);
      if (_loc3_ <= 0) {
        _loc1_[_loc2_] = LanguageMgr.GetTranslation("tank.view.task.TaskCatalogContentView.over");
      }
      else if (this._conditions[_loc2_].type == 9 || this._conditions[_loc2_].type == 12 || this._conditions[_loc2_].type == 17 || this._conditions[_loc2_].type == 21) {
        _loc1_[_loc2_] = LanguageMgr.GetTranslation("tank.view.task.Taskstatus.onProgress");
      }
      else if (this._conditions[_loc2_].type == 20 && this._conditions[_loc2_].param == 2) {
        _loc1_[_loc2_] = LanguageMgr.GetTranslation("tank.view.task.Taskstatus.onProgress");
      }
      else {
        _loc1_[_loc2_] = "(" + String(this._conditions[_loc2_].target - _loc3_) + "/" + String(this._conditions[_loc2_].target) + ")";
      }
      _loc2_++;
    }
    return _loc1_;
  }

  get conditionDescription(): any[] {
    var _loc3_: number = 0;
    var _loc1_: any[] = new Array();
    var _loc2_: number = 0;
    while (this._conditions[_loc2_]) {
      _loc3_ = int(this.progress[_loc2_]);
      if (_loc3_ <= 0) {
        _loc1_[_loc2_] = this._conditions[_loc2_].description + LanguageMgr.GetTranslation("tank.view.task.TaskCatalogContentView.over");
      }
      else if (this._conditions[_loc2_].type == 9 || this._conditions[_loc2_].type == 12 || this._conditions[_loc2_].type == 21) {
        _loc1_[_loc2_] = this._conditions[_loc2_].description + LanguageMgr.GetTranslation("tank.view.task.Taskstatus.onProgress");
      }
      else if (this._conditions[_loc2_].type == 20 && this._conditions[_loc2_].param == 2) {
        _loc1_[_loc2_] = this._conditions[_loc2_].description + LanguageMgr.GetTranslation("tank.view.task.Taskstatus.onProgress");
      }
      else {
        _loc1_[_loc2_] = this._conditions[_loc2_].description + "(" + String(this._conditions[_loc2_].target - _loc3_) + "/" + String(this._conditions[_loc2_].target) + ")";
      }
      _loc2_++;
    }
    return _loc1_;
  }

  get isCompleted(): boolean {
    var _loc1_: QuestCondition = null;
    if (this.Type == 4) {
      if (!PlayerManager.Instance.Self.IsVIP) {
        return false;
      }
      if (this.id == 306 && PlayerManager.Instance.Self.typeVIP < 2) {
        return false;
      }
    }
    if (!this.CanRepeat && this.isAchieved) {
      return false;
    }
    var _loc2_: number = this.optionalConditionNeed;
    var _loc3_: number = 0;
    while (_loc1_ = this.getConditionById(_loc3_)) {
      if (!_loc1_) {
        break;
      }
      if (this.progress[_loc3_] > 0) {
        if (!_loc1_.isOpitional) {
          return false;
        }
      }
      else {
        _loc2_--;
      }
      _loc3_++;
    }
    if (_loc2_ > 0) {
      return false;
    }
    return true;
  }

  getConditionById(param1: number): QuestCondition {
    param1 >>>= 0;
    return $as(this._conditions[param1], QuestCondition);
  }

  get questProgressNum(): number {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    while (this._conditions[_loc3_]) {
      _loc1_ = int(_loc1_ + this.progress[_loc3_]);
      _loc2_ = int(_loc2_ + this._conditions[_loc3_].target);
      _loc3_++;
    }
    return _loc1_ / _loc2_;
  }

  get canViewWithProgress(): boolean {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc1_: boolean = true;
    var _loc4_: number = 0;
    while (this._conditions[_loc4_]) {
      _loc2_ = int(_loc2_ + this.progress[_loc4_]);
      _loc3_ = int(_loc3_ + this._conditions[_loc4_].target);
      _loc4_++;
    }
    if (_loc2_ == _loc3_) {
      _loc1_ = false;
    }
    if (!this.isCompleted) {
      _loc4_ = 0;
      while (this._conditions[_loc4_]) {
        if (this._conditions[_loc4_].type == 9 || this._conditions[_loc4_].type == 12 || this._conditions[_loc4_].type == 17 || this._conditions[_loc4_].type == 21) {
          _loc1_ = false;
        }
        if (this._conditions[_loc4_].type == 20 && this._conditions[_loc4_].param == 2) {
          _loc1_ = false;
        }
        _loc4_++;
      }
    }
    return _loc1_;
  }

}
$class(QuestInfo, "ddt.data.quest.QuestInfo", {
  fields(this: QuestInfo) {
    this.QuestID ??= 0;
    this.data ??= null;
    this.Detail ??= null;
    this.Objective ??= null;
    this.otherCondition ??= 0;
    this.Level ??= 0;
    this.NeedMinLevel ??= 0;
    this.NeedMaxLevel ??= 0;
    this.required = false;
    this.Type ??= 0;
    this.PreQuestID ??= null;
    this.NextQuestID ??= null;
    this.CanRepeat ??= false;
    this.RepeatInterval ??= 0;
    this.RepeatMax ??= 0;
    this.Title ??= null;
    this.disabled = false;
    this.optionalConditionNeed = 0;
    this._conditions ??= null;
    this._itemRewards ??= null;
    this.StrengthenLevel ??= 0;
    this.FinishCount ??= 0;
    this.ReqItemID ??= 0;
    this.ReqKillLevel ??= 0;
    this.ReqBeCaption ??= false;
    this.ReqMap ??= 0;
    this.ReqFightMode ??= 0;
    this.ReqTimeMode ??= 0;
    this.RewardGold ??= 0;
    this.RewardMoney ??= 0;
    this.RewardGP ??= 0;
    this.RewardMedal ??= 0;
    this.RewardOffer ??= 0;
    this.RewardRiches ??= 0;
    this.RewardGiftToken ??= 0;
    this.RewardBuffID ??= 0;
    this.RewardBuffDate ??= 0;
    this.Rank ??= null;
    this.MapID ??= 0;
    this.AutoEquip ??= false;
    this.StarLev ??= 0;
    this.TimeLimit ??= false;
    this.StartDate ??= null;
    this.EndDate ??= null;
    this.BuffID ??= 0;
    this.BuffValidDate ??= 0;
  },
  describe: "v:QuestID:int;v:data:ddt.data.quest::QuestDataInfo;v:Detail:String;v:Objective:String;v:otherCondition:int;v:Level:int;v:NeedMinLevel:int;v:NeedMaxLevel:int;v:required:Boolean;v:Type:int;v:PreQuestID:String;v:NextQuestID:String;v:CanRepeat:Boolean;v:RepeatInterval:int;v:RepeatMax:int;v:Title:String;v:disabled:Boolean;v:optionalConditionNeed:uint;v:_conditions:Array;v:StrengthenLevel:int;v:FinishCount:int;v:ReqItemID:int;v:ReqKillLevel:int;v:ReqBeCaption:Boolean;v:ReqMap:int;v:ReqFightMode:int;v:ReqTimeMode:int;v:RewardGold:int;v:RewardMoney:int;v:RewardGP:int;v:RewardMedal:int;v:RewardOffer:int;v:RewardRiches:int;v:RewardGiftToken:int;v:RewardBuffID:int;v:RewardBuffDate:int;v:Rank:String;v:MapID:int;v:AutoEquip:Boolean;v:StarLev:int;v:TimeLimit:Boolean;v:StartDate:Date;v:EndDate:Date;v:BuffID:int;v:BuffValidDate:int;a:RewardItemCount:int:readonly;a:RewardItemValidate:int:readonly;a:itemRewards:Array:readonly;a:Id:int:readonly;a:hadChecked:Boolean:readwrite;a:id:int:readonly;a:Condition:int:readonly;a:RewardItemID:int:readonly;a:RewardItemValidateTime:int:readonly;a:isAvailable:Boolean:readonly;a:isAchieved:Boolean:readonly;a:progress:Array:readonly;a:conditionStatus:Array:readonly;a:conditionDescription:Array:readonly;a:isCompleted:Boolean:readonly;a:questProgressNum:Number:readonly;a:canViewWithProgress:Boolean:readonly",
});
