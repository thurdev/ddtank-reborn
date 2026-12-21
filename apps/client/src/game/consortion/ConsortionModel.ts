// Gerado de `consortion/ConsortionModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $vector, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DictionaryData } from "../road7th/data/DictionaryData";
import { ConsortionEvent } from "./event/ConsortionEvent";
import { PlayerState } from "../ddt/data/player/PlayerState";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import type { ConsortiaInfo } from "../ddt/data/ConsortiaInfo";
import type { ConsortiaApplyInfo } from "./data/ConsortiaApplyInfo";
import type { ConsortiaInventData } from "./data/ConsortiaInventData";
import type { ConsortiaEventInfo } from "../ddt/data/ConsortiaEventInfo";
import type { ConsortiaAssetLevelOffer } from "./data/ConsortiaAssetLevelOffer";
import type { ConsortiaDutyInfo } from "./data/ConsortiaDutyInfo";
import type { ConsortionPollInfo } from "./data/ConsortionPollInfo";
import type { ConsortionSkillInfo } from "./data/ConsortionSkillInfo";
import type { ConsortiaLevelInfo } from "./data/ConsortiaLevelInfo";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { ConsortiaPlayerInfo } from "../ddt/data/player/ConsortiaPlayerInfo";

export class ConsortionModel extends EventDispatcher {
  declare systemDate: string;
  declare _memberList: DictionaryData;
  declare _consortionList: ConsortiaInfo[];
  declare consortionsListTotalCount: number;
  declare _myApplyList: ConsortiaApplyInfo[];
  declare applyListTotalCount: number;
  declare _inventList: ConsortiaInventData[];
  declare inventListTotalCount: number;
  declare _eventList: ConsortiaEventInfo[];
  declare _useConditionList: ConsortiaAssetLevelOffer[];
  declare _dutyList: ConsortiaDutyInfo[];
  declare _pollList: ConsortionPollInfo[];
  declare _skillInfoList: ConsortionSkillInfo[];
  declare _levelUpData: ConsortiaLevelInfo[];

  static readonly CONSORTION_MAX_LEVEL: number = 10;
  static readonly SHOP_MAX_LEVEL: number = 5;
  static readonly STORE_MAX_LEVEL: number = 10;
  static readonly BANK_MAX_LEVEL: number = 10;
  static readonly SKILL_MAX_LEVEL: number = 10;
  static readonly LEVEL: number = 0;
  static readonly SHOP: number = 1;
  static readonly STORE: number = 2;
  static readonly BANK: number = 3;
  static readonly SKILL: number = 4;
  static readonly CONSORTION_SKILL: number = 1;
  static readonly PERSONAL_SKILL: number = 2;
  static readonly CLUB: string = "consortiaClub";
  static readonly SELF_CONSORTIA: string = "selfConsortia";
  static readonly ConsortionListEachPageNum: number = 6;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  get memberList(): DictionaryData {
    if (this._memberList == null) {
      this._memberList = new DictionaryData();
    }
    return this._memberList;
  }

  set memberList(param1: DictionaryData) {
    if (this._memberList == param1) {
      return;
    }
    this._memberList = param1;
    this.dispatchEvent(new ConsortionEvent(ConsortionEvent.MEMBERLIST_COMPLETE));
  }

  addMember(param1: ConsortiaPlayerInfo): void {
    this._memberList.add(param1.ID, param1);
    this.dispatchEvent(new ConsortionEvent(ConsortionEvent.MEMBER_ADD, param1));
  }

  removeMember(param1: ConsortiaPlayerInfo): void {
    this._memberList.remove(param1.ID);
    this.dispatchEvent(new ConsortionEvent(ConsortionEvent.MEMBER_REMOVE, param1));
  }

  updataMember(param1: ConsortiaPlayerInfo): void {
    this._memberList.add(param1.ID, param1);
    this.dispatchEvent(new ConsortionEvent(ConsortionEvent.MEMBER_UPDATA, param1));
  }

  get onlineConsortiaMemberList(): any[] {
    var _loc2_: ConsortiaPlayerInfo = null;
    var _loc1_: any[] = [];
    for (_loc2_ of $each(this.memberList)) {
      if (_loc2_.playerState.StateID != PlayerState.OFFLINE) {
        _loc1_.push(_loc2_);
      }
    }
    return _loc1_;
  }

  getConsortiaMemberInfo(param1: number): ConsortiaPlayerInfo {
    param1 |= 0;
    var _loc2_: ConsortiaPlayerInfo = null;
    for (_loc2_ of $each(this.memberList)) {
      if (_loc2_.ID == param1) {
        return _loc2_;
      }
    }
    return null;
  }

  get offlineConsortiaMemberList(): any[] {
    var _loc2_: ConsortiaPlayerInfo = null;
    var _loc1_: any[] = [];
    for (_loc2_ of $each(this.memberList)) {
      if (_loc2_.playerState.StateID == PlayerState.OFFLINE) {
        _loc1_.push(_loc2_);
      }
    }
    return _loc1_;
  }

  consortiaPlayerStateChange(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: PlayerState = null;
    var _loc3_: ConsortiaPlayerInfo = this.getConsortiaMemberInfo(param1);
    if (_loc3_ == null) {
      return;
    }
    if (_loc3_) {
      _loc4_ = new PlayerState(param2);
      _loc3_.playerState = _loc4_;
      this.updataMember(_loc3_);
    }
  }

  set consortionList(param1: ConsortiaInfo[]) {
    if (this._consortionList == param1) {
      return;
    }
    this._consortionList = param1;
    this.dispatchEvent(new ConsortionEvent(ConsortionEvent.CONSORTIONLIST_IS_CHANGE));
  }

  get consortionList(): ConsortiaInfo[] {
    return this._consortionList;
  }

  set myApplyList(param1: ConsortiaApplyInfo[]) {
    if (this._myApplyList == param1) {
      return;
    }
    this._myApplyList = param1;
    this.dispatchEvent(new ConsortionEvent(ConsortionEvent.MY_APPLY_LIST_IS_CHANGE));
  }

  get myApplyList(): ConsortiaApplyInfo[] {
    return this._myApplyList;
  }

  getapplyListWithPage(param1: number, param2: number = 10): ConsortiaApplyInfo[] {
    param1 |= 0; param2 |= 0;
    param1 = param1 < 0 ? int(int(1)) : (param1 > Math.ceil(this._myApplyList.length / param2) ? int(int(Math.ceil(this._myApplyList.length / param2))) : int(int(param1)));
    return this.myApplyList.slice((param1 - 1) * param2, param1 * param2);
  }

  deleteOneApplyRecord(param1: number): void {
    param1 |= 0;
    var _loc2_: number = this.myApplyList.length;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      if (this.myApplyList[_loc3_].ID == param1) {
        this.myApplyList.splice(_loc3_, 1);
        this.dispatchEvent(new ConsortionEvent(ConsortionEvent.MY_APPLY_LIST_IS_CHANGE));
        break;
      }
      _loc3_++;
    }
  }

  set inventList(param1: ConsortiaInventData[]) {
    if (this._inventList == param1) {
      return;
    }
    this._inventList = param1;
    this.dispatchEvent(new ConsortionEvent(ConsortionEvent.INVENT_LIST_IS_CHANGE));
  }

  get inventList(): ConsortiaInventData[] {
    return this._inventList;
  }

  get eventList(): ConsortiaEventInfo[] {
    return this._eventList;
  }

  set eventList(param1: ConsortiaEventInfo[]) {
    if (this._eventList == param1) {
      return;
    }
    this._eventList = param1;
    this.dispatchEvent(new ConsortionEvent(ConsortionEvent.EVENT_LIST_CHANGE));
  }

  get useConditionList(): ConsortiaAssetLevelOffer[] {
    return this._useConditionList;
  }

  set useConditionList(param1: ConsortiaAssetLevelOffer[]) {
    if (this._useConditionList == param1) {
      return;
    }
    this._useConditionList = param1;
    this.dispatchEvent(new ConsortionEvent(ConsortionEvent.USE_CONDITION_CHANGE));
  }

  get dutyList(): ConsortiaDutyInfo[] {
    return this._dutyList;
  }

  set dutyList(param1: ConsortiaDutyInfo[]) {
    if (this._dutyList == param1) {
      return;
    }
    this._dutyList = param1;
    this.dispatchEvent(new ConsortionEvent(ConsortionEvent.DUTY_LIST_CHANGE));
  }

  changeDutyListName(param1: number, param2: string): void {
    param1 |= 0;
    var _loc3_: number = 0;
    while (_loc3_ < this._dutyList.length) {
      if (this._dutyList[_loc3_].DutyID == param1) {
        this._dutyList[_loc3_].DutyName = param2;
        break;
      }
      _loc3_++;
    }
  }

  get pollList(): ConsortionPollInfo[] {
    return this._pollList;
  }

  set pollList(param1: ConsortionPollInfo[]) {
    if (this._pollList == param1) {
      return;
    }
    this._pollList = param1;
    this.dispatchEvent(new ConsortionEvent(ConsortionEvent.POLL_LIST_CHANGE));
  }

  get skillInfoList(): ConsortionSkillInfo[] {
    return this._skillInfoList;
  }

  set skillInfoList(param1: ConsortionSkillInfo[]) {
    if (this._skillInfoList == param1) {
      return;
    }
    this._skillInfoList = param1;
    this.dispatchEvent(new ConsortionEvent(ConsortionEvent.SKILL_LIST_CHANGE));
  }

  getskillInfoWithTypeAndLevel(param1: number, param2: number): ConsortionSkillInfo[] {
    param1 |= 0; param2 |= 0;
    var _loc3_: ConsortionSkillInfo[] = [];
    var _loc4_: number = this.skillInfoList.length;
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      if (this.skillInfoList[_loc5_].type == param1 && this.skillInfoList[_loc5_].level == param2) {
        _loc3_.push(this.skillInfoList[_loc5_]);
      }
      _loc5_++;
    }
    return _loc3_;
  }

  getSkillInfoByID(param1: number): ConsortionSkillInfo {
    param1 |= 0;
    var _loc2_: ConsortionSkillInfo = null;
    var _loc3_: number = 0;
    while (_loc3_ < this.skillInfoList.length) {
      if (this.skillInfoList[_loc3_].id == param1) {
        _loc2_ = this.skillInfoList[_loc3_];
      }
      _loc3_++;
    }
    return _loc2_;
  }

  updateSkillInfo(param1: number, param2: boolean, param3: Date, param4: number): void {
    param1 |= 0; param4 |= 0;
    var _loc5_: number = this.skillInfoList.length;
    var _loc6_: number = 0;
    while (_loc6_ < _loc5_) {
      if (this.skillInfoList[_loc6_].id == param1) {
        this.skillInfoList[_loc6_].isOpen = param2;
        this.skillInfoList[_loc6_].beginDate = param3;
        this.skillInfoList[_loc6_].validDate = param4;
        break;
      }
      _loc6_++;
    }
  }

  hasSomeGroupSkill(param1: number, param2: number): boolean {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = this.skillInfoList.length;
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      if (this.skillInfoList[_loc4_].group == param1 && this.skillInfoList[_loc4_].isOpen && this.skillInfoList[_loc4_].id != param2) {
        return true;
      }
      _loc4_++;
    }
    return false;
  }

  set levelUpData(param1: ConsortiaLevelInfo[]) {
    if (this._levelUpData == param1) {
      return;
    }
    this._levelUpData = param1;
    this.dispatchEvent(new ConsortionEvent(ConsortionEvent.LEVEL_UP_RULE_CHANGE));
  }

  get levelUpData(): ConsortiaLevelInfo[] {
    return this._levelUpData;
  }

  getLevelData(param1: number): ConsortiaLevelInfo {
    param1 |= 0;
    if (this.levelUpData == null) {
      return null;
    }
    var _loc2_: number = 0;
    while (_loc2_ < this.levelUpData.length) {
      if (this.levelUpData[_loc2_]["Level"] == param1) {
        return this.levelUpData[_loc2_];
      }
      _loc2_++;
    }
    return null;
  }

  getLevelString(param1: number, param2: number): string[] {
    param1 |= 0; param2 |= 0;
    var _loc3_: string[] = $vector(4, null);
    switch (param1) {
      case ConsortionModel.LEVEL:
        if (param2 >= ConsortionModel.CONSORTION_MAX_LEVEL) {
          _loc3_[0] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.explainTxt", this.getLevelData(param2).Count);
          _loc3_[1] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.null");
          _loc3_[3] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.null");
        }
        else {
          _loc3_[0] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.upgrade", this.getLevelData(param2).Count);
          _loc3_[1] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.nextLevel", param2 + 1, this.getLevelData(param2 + 1).Count);
          _loc3_[3] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.consumeTxt", String(this.getLevelData(param2 + 1).Riches), this.checkRiches(this.getLevelData(param2 + 1).Riches), this.getLevelData(param2 + 1).NeedGold) + this.checkGold(this.getLevelData(param2 + 1).NeedGold);
        }
        _loc3_[2] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.null");
        break;
      case ConsortionModel.SHOP:
        if (param2 >= ConsortionModel.SHOP_MAX_LEVEL) {
          _loc3_[0] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.consortiaShopLevel");
          _loc3_[1] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.null");
          _loc3_[2] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.null");
          _loc3_[3] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.null");
        }
        else {
          _loc3_[0] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.CONSORTIASHOPGRADE.explainTxt");
          _loc3_[1] = LanguageMgr.GetTranslation("tank.consortia.consortiashop.ConsortiaShopView.titleText") + (param2 + 1) + LanguageMgr.GetTranslation("grade");
          _loc3_[2] = LanguageMgr.GetTranslation("consortia.upgrade") + (param2 + 1) * 2 + LanguageMgr.GetTranslation("grade");
          if (this.getLevelData(param2 + 1)) {
            _loc3_[3] = this.getLevelData(param2 + 1).ShopRiches + LanguageMgr.GetTranslation("consortia.Money") + this.checkRiches(this.getLevelData(param2 + 1).ShopRiches);
          }
        }
        break;
      case ConsortionModel.STORE:
        if (param2 >= ConsortionModel.STORE_MAX_LEVEL) {
          _loc3_[0] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.store");
          _loc3_[1] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.null");
          _loc3_[2] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.null");
          _loc3_[3] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.null");
        }
        else {
          _loc3_[0] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.success") + param2 * 10 + "%";
          _loc3_[1] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.storeSuccess", param2 + 1, (param2 + 1) * 10 + "%");
          _loc3_[2] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.appealTxt", param2 + 1);
          if (this.getLevelData(param2 + 1)) {
            _loc3_[3] = this.getLevelData(param2 + 1).SmithRiches + LanguageMgr.GetTranslation("consortia.Money") + this.checkRiches(this.getLevelData(param2 + 1).SmithRiches);
          }
        }
        break;
      case ConsortionModel.BANK:
        if (param2 >= ConsortionModel.BANK_MAX_LEVEL) {
          _loc3_[0] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.bank");
          _loc3_[1] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.null");
          _loc3_[2] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.null");
          _loc3_[3] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.null");
        }
        else {
          _loc3_[0] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.contentUpgrade", param2 * 10);
          _loc3_[1] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.contentSmith", param2 + 1, (param2 + 1) * 10);
          _loc3_[2] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.appealTxt", param2 + 1);
          if (this.getLevelData(param2 + 1)) {
            _loc3_[3] = this.getLevelData(param2 + 1).StoreRiches + LanguageMgr.GetTranslation("consortia.Money") + this.checkRiches(this.getLevelData(param2 + 1).StoreRiches);
          }
        }
        break;
      case ConsortionModel.SKILL:
        if (param2 >= ConsortionModel.SKILL_MAX_LEVEL) {
          _loc3_[0] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.skill");
          _loc3_[1] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.null");
          _loc3_[2] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.null");
          _loc3_[3] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.null");
        }
        else {
          _loc3_[0] = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.skill.explainTxt");
          _loc3_[1] = LanguageMgr.GetTranslation("tank.consortia.consortiashop.ConsortiaShopView.skill", param2 + 1);
          _loc3_[2] = LanguageMgr.GetTranslation("consortia.upgrade") + (param2 + 1) + LanguageMgr.GetTranslation("grade");
          if (this.getLevelData(param2 + 1)) {
            _loc3_[3] = this.getLevelData(param2 + 1).BufferRiches + LanguageMgr.GetTranslation("consortia.Money") + this.checkRiches(this.getLevelData(param2 + 1).BufferRiches);
          }
        }
    }
    return _loc3_;
  }

  checkConsortiaRichesForUpGrade(param1: number): boolean {
    param1 |= 0;
    var _loc2_: number = PlayerManager.Instance.Self.consortiaInfo.Riches;
    switch (param1) {
      case 0:
        if (PlayerManager.Instance.Self.consortiaInfo.Level < ConsortionModel.CONSORTION_MAX_LEVEL) {
          if (_loc2_ < this.getLevelData(PlayerManager.Instance.Self.consortiaInfo.Level + 1).Riches) {
            return false;
          }
        }
        break;
      case 2:
        if (PlayerManager.Instance.Self.consortiaInfo.ShopLevel < ConsortionModel.SHOP_MAX_LEVEL) {
          if (_loc2_ < this.getLevelData(PlayerManager.Instance.Self.consortiaInfo.ShopLevel + 1).ShopRiches) {
            return false;
          }
        }
        break;
      case 3:
        if (PlayerManager.Instance.Self.consortiaInfo.StoreLevel < ConsortionModel.BANK_MAX_LEVEL) {
          if (_loc2_ < this.getLevelData(PlayerManager.Instance.Self.consortiaInfo.StoreLevel + 1).StoreRiches) {
            return false;
          }
        }
        break;
      case 1:
        if (PlayerManager.Instance.Self.consortiaInfo.SmithLevel < ConsortionModel.STORE_MAX_LEVEL) {
          if (_loc2_ < this.getLevelData(PlayerManager.Instance.Self.consortiaInfo.SmithLevel + 1).SmithRiches) {
            return false;
          }
        }
        break;
      case 4:
        if (PlayerManager.Instance.Self.consortiaInfo.BufferLevel < ConsortionModel.SKILL_MAX_LEVEL) {
          if (_loc2_ < this.getLevelData(PlayerManager.Instance.Self.consortiaInfo.BufferLevel + 1).BufferRiches) {
            return false;
          }
        }
    }
    return true;
  }

  checkRiches(param1: number): string {
    param1 |= 0;
    var _loc2_: string = "";
    if (PlayerManager.Instance.Self.consortiaInfo.Riches < param1) {
      _loc2_ = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.condition");
    }
    return _loc2_;
  }

  checkGold(param1: number): string {
    param1 |= 0;
    var _loc2_: string = "";
    if (PlayerManager.Instance.Self.Gold < param1) {
      _loc2_ = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.condition");
    }
    return _loc2_;
  }

}
$class(ConsortionModel, "consortion.ConsortionModel", {
  fields(this: ConsortionModel) {
    this.systemDate ??= null;
    this._memberList ??= null;
    this._consortionList ??= null;
    this.consortionsListTotalCount ??= 0;
    this._myApplyList ??= null;
    this.applyListTotalCount ??= 0;
    this._inventList ??= null;
    this.inventListTotalCount ??= 0;
    this._eventList ??= null;
    this._useConditionList ??= null;
    this._dutyList ??= null;
    this._pollList ??= null;
    this._skillInfoList ??= null;
    this._levelUpData ??= null;
  },
  describe: "v:systemDate:String;v:consortionsListTotalCount:int;v:applyListTotalCount:int;v:inventListTotalCount:int;a:memberList:road7th.data::DictionaryData:readwrite;a:onlineConsortiaMemberList:Array:readonly;a:offlineConsortiaMemberList:Array:readonly;a:consortionList:__AS3__.vec::Vector.<ddt.data::ConsortiaInfo>:readwrite;a:myApplyList:__AS3__.vec::Vector.<consortion.data::ConsortiaApplyInfo>:readwrite;a:inventList:__AS3__.vec::Vector.<consortion.data::ConsortiaInventData>:readwrite;a:eventList:__AS3__.vec::Vector.<ddt.data::ConsortiaEventInfo>:readwrite;a:useConditionList:__AS3__.vec::Vector.<consortion.data::ConsortiaAssetLevelOffer>:readwrite;a:dutyList:__AS3__.vec::Vector.<consortion.data::ConsortiaDutyInfo>:readwrite;a:pollList:__AS3__.vec::Vector.<consortion.data::ConsortionPollInfo>:readwrite;a:skillInfoList:__AS3__.vec::Vector.<consortion.data::ConsortionSkillInfo>:readwrite;a:levelUpData:__AS3__.vec::Vector.<consortion.data::ConsortiaLevelInfo>:readwrite",
});
