// Gerado de `ddt/data/player/SelfInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $keys, $m, int } from "@ddt/flash/as3";
import { PlayerInfo } from "./PlayerInfo";
import { Timer } from "@ddt/flash/utils/Timer";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { BagInfo } from "../BagInfo";
import { ConsortiaInfo } from "../ConsortiaInfo";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { BagEvent } from "../../events/BagEvent";
import { GoodUtils } from "../../utils/GoodUtils";
import { PVEMapPermissionManager } from "../../manager/PVEMapPermissionManager";
import { EquipType } from "../EquipType";
import { MessageTipManager } from "../../manager/MessageTipManager";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { AddPricePanel } from "../../view/goods/AddPricePanel";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ChatData } from "../../view/chat/ChatData";
import { BuffControl } from "../../view/buff/BuffControl";
import { TimeManager } from "../../manager/TimeManager";
import { ChatInputView } from "../../view/chat/ChatInputView";
import { ChatManager } from "../../manager/ChatManager";
import { PlayerManager } from "../../manager/PlayerManager";
import { SocketManager } from "../../manager/SocketManager";
import { PathManager } from "../../manager/PathManager";
import { ExternalInterfaceManager } from "../../manager/ExternalInterfaceManager";
import { ServerManager } from "../../manager/ServerManager";
import { Base64 } from "../../../com/hurlant/util/Base64";
import { WeakGuildManager } from "../../../trainer/controller/WeakGuildManager";
import { Step } from "../../../trainer/data/Step";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";
import type { InventoryItemInfo } from "../goods/InventoryItemInfo";
import type { BuffInfo } from "../BuffInfo";
import type { DictionaryEvent } from "../../../road7th/data/DictionaryEvent";

export class SelfInfo extends PlayerInfo {
  declare CivilPlayerList: any[];
  declare _timer: Timer;
  declare _questionOne: string;
  declare _questionTwo: string;
  declare _leftTimes: number;
  declare hasPopUPVipWeeklyAwards: boolean;
  declare IsNovice: boolean;
  declare rid: string;
  declare _hasPopupLeagueNotice: boolean;
  declare baiduEnterCode: string;
  declare _marryInfoID: number;
  declare _civilIntroduction: string;
  declare _isPublishEquit: boolean;
  declare _bagPwdState: boolean;
  declare _bagLocked: boolean;
  declare _shouldPassword: boolean;
  declare _isFirst: number;
  declare IsBanChat: boolean;
  declare _props: DictionaryData;
  declare FirstLoaded: boolean;
  declare _questList: any[];
  declare PropBag: BagInfo;
  declare FightBag: BagInfo;
  declare TempBag: BagInfo;
  declare ConsortiaBag: BagInfo;
  declare CaddyBag: BagInfo;
  declare farmBag: BagInfo;
  declare vegetableBag: BagInfo;
  declare BankBag: BagInfo;
  declare _overtimeList: any[];
  declare sendedGrade: any[];
  declare StoreBag: BagInfo;
  declare _weaklessGuildProgress: ByteArray;
  declare _canTakeVipReward: boolean;
  declare _VIPExpireDay: any;
  declare LastDate: any;
  declare isOldPlayerHasValidEquitAtLogin: boolean;
  declare _vipNextLevelDaysNeeded: number;
  declare systemDate: any;
  declare _consortiaInfo: ConsortiaInfo;
  declare _gold: number;
  declare _money: number;
  declare _gift: number;
  declare _medal: number;
  declare _isFarmHelper: boolean;
  declare _petScore: number;
  declare _myHonor: number;

  static readonly PET: string = "Pets";
  static readonly buffScanTime: number = 60;

  constructor() {
    super();
    this.PropBag = new BagInfo(BagInfo.PROPBAG, 48);
    this.FightBag = new BagInfo(BagInfo.FIGHTBAG, 48);
    this.TempBag = new BagInfo(BagInfo.TEMPBAG, 48);
    this.ConsortiaBag = new BagInfo(BagInfo.CONSORTIA, 100);
    this.StoreBag = new BagInfo(BagInfo.STOREBAG, 11);
    this.CaddyBag = new BagInfo(BagInfo.CADDYBAG, 99);
    this.BankBag = new BagInfo(BagInfo.BANKBAG, 100);
    this.farmBag = new BagInfo(BagInfo.FARM, 100);
    this.vegetableBag = new BagInfo(BagInfo.VEGETABLE, 100);
    this._isSelf = true;
  }

  set NickName(param1: string) {
    super.NickName = param1;
  }

  set MarryInfoID(param1: number) {
    param1 |= 0;
    this._marryInfoID = param1;
    this.onPropertiesChanged("MarryInfoID");
  }

  get MarryInfoID(): number {
    return this._marryInfoID;
  }

  set Introduction(param1: string) {
    this._civilIntroduction = param1;
    this.onPropertiesChanged("Introduction");
  }

  get Introduction(): string {
    if (this._civilIntroduction == null) {
      this._civilIntroduction = "";
    }
    return this._civilIntroduction;
  }

  set IsPublishEquit(param1: boolean) {
    this._isPublishEquit = param1;
    this.onPropertiesChanged("IsPublishEquit");
  }

  get IsPublishEquit(): boolean {
    return this._isPublishEquit;
  }

  set bagPwdState(param1: boolean) {
    this._bagPwdState = param1;
  }

  get bagPwdState(): boolean {
    return this._bagPwdState;
  }

  set bagLocked(param1: boolean) {
    this._bagLocked = param1;
    this.onPropertiesChanged("bagLocked");
  }

  get bagLocked(): boolean {
    if (!this._bagPwdState) {
      return false;
    }
    return this._bagLocked;
  }

  get shouldPassword(): boolean {
    return this._shouldPassword;
  }

  set IsFirst(param1: number) {
    param1 |= 0;
    this._isFirst = param1;
  }

  get IsFirst(): number {
    return this._isFirst;
  }

  set shouldPassword(param1: boolean) {
    this._shouldPassword = param1;
  }

  onReceiveTypes(param1: string): void {
    this.dispatchEvent(new BagEvent(param1, new Dictionary()));
  }

  resetProps(): void {
    this._props = new DictionaryData();
  }

  findOvertimeItems(param1: number = 0): any[] {
    param1 = +param1;
    return this.getOverdueItems();
  }

  getOverdueItems(): any[] {
    var _loc1_: any[] = [];
    var _loc2_: any[] = [];
    var _loc3_: any[] = GoodUtils.getOverdueItemsFrom(this.PropBag.items);
    var _loc4_: any[] = GoodUtils.getOverdueItemsFrom(this.FightBag.items);
    var _loc5_: any[] = GoodUtils.getOverdueItemsFrom(this.Bag.items);
    var _loc6_: any[] = GoodUtils.getOverdueItemsFrom(this.ConsortiaBag.items);
    _loc1_ = _loc1_.concat(_loc3_[0], _loc4_[0], [], _loc5_[0]);
    _loc2_ = _loc2_.concat(_loc3_[1], _loc4_[1], [], _loc5_[1]);
    return [_loc1_, _loc2_];
  }

  findItemCount(param1: number): number {
    param1 |= 0;
    return this.Bag.getItemCountByTemplateId(param1);
  }

  loadPlayerItem(): void {
  }

  loadRelatedPlayersInfo(): void {
    if (this.FirstLoaded) {
      return;
    }
    this.FirstLoaded = true;
  }

  loadBodyThingComplete(param1: DictionaryData, param2: DictionaryData): void {
    var _loc3_: InventoryItemInfo = null;
    var _loc4_: BuffInfo = null;
    for (_loc3_ of $each(param1)) {
      this.Bag.addItem(_loc3_);
    }
    for (_loc4_ of $each(param2)) {
      super.addBuff(_loc4_);
    }
  }

  getPveMapPermission(param1: number, param2: number): boolean {
    param1 |= 0; param2 |= 0;
    return PVEMapPermissionManager.Instance.getPermission(param1, param2, this.PvePermission);
  }

  canEquip(param1: InventoryItemInfo): boolean {
    if (!EquipType.canEquip(param1)) {
      if (!isNaN(param1.CategoryID)) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.data.player.SelfInfo.this"));
      }
    }
    else if (param1.getRemainDate() <= 0) {
      AddPricePanel.Instance.setInfo(param1, true);
      AddPricePanel.Instance.show();
    }
    else if (param1.NeedSex != 0 && param1.NeedSex != (!!this.Sex ? 1 : 2)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.data.player.SelfInfo.object"));
    }
    else {
      if (param1.CategoryID == EquipType.HEALSTONE) {
        if (this.Grade >= int(param1.Property1)) {
          return true;
        }
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.HealStone.ErrorGrade", param1.Property1));
        return false;
      }
      if (param1.NeedLevel <= this.Grade) {
        return true;
      }
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.data.player.SelfInfo.need"));
    }
    return false;
  }

  addBuff(param1: BuffInfo): void {
    super.addBuff(param1);
    if (!this._timer) {
      this._timer = new Timer(1000 * 60);
      this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__refreshSelfInfo"));
      this._timer.start();
    }
  }

  __refreshSelfInfo(param1: TimerEvent): void {
    this.refreshBuff();
  }

  refreshBuff(): void {
    var _loc1_: BuffInfo = null;
    var _loc2_: ChatData = null;
    for (_loc1_ of $each(this._buffInfo)) {
      if (!BuffControl.isPayBuff(_loc1_)) {
        if (_loc1_.ValidDate - Math.floor((TimeManager.Instance.Now().time - _loc1_.BeginData.time) / (1000 * 60)) - 1 == SelfInfo.buffScanTime) {
          _loc2_ = new ChatData();
          _loc2_.channel = ChatInputView.SYS_TIP;
          _loc2_.msg = LanguageMgr.GetTranslation("tank.view.buffInfo.outDate", _loc1_.buffName, SelfInfo.buffScanTime);
          ChatManager.Instance.chat(_loc2_);
        }
      }
    }
  }

  achievedQuest(param1: number): boolean {
    param1 |= 0;
    if (this._questList && this._questList[param1]) {
      return true;
    }
    return false;
  }

  unlockAllBag(): void {
    this.Bag.unLockAll();
    this.PropBag.unLockAll();
  }

  getBag(param1: number): BagInfo {
    param1 |= 0;
    switch (param1) {
      case BagInfo.EQUIPBAG:
        return this.Bag;
      case BagInfo.PROPBAG:
        return this.PropBag;
      case BagInfo.FIGHTBAG:
        return this.FightBag;
      case BagInfo.TEMPBAG:
        return this.TempBag;
      case BagInfo.CONSORTIA:
        return this.ConsortiaBag;
      case BagInfo.STOREBAG:
        return this.StoreBag;
      case BagInfo.CADDYBAG:
        return this.CaddyBag;
      case BagInfo.FARM:
        return this.farmBag;
      case BagInfo.VEGETABLE:
        return this.vegetableBag;
      case BagInfo.BANKBAG:
        return this.BankBag;
      default:
        return null;
    }
  }

  get questionOne(): string {
    return this._questionOne;
  }

  set questionOne(param1: string) {
    this._questionOne = param1;
  }

  get questionTwo(): string {
    return this._questionTwo;
  }

  set questionTwo(param1: string) {
    this._questionTwo = param1;
  }

  get leftTimes(): number {
    return this._leftTimes;
  }

  set leftTimes(param1: number) {
    param1 |= 0;
    this._leftTimes = param1;
  }

  getMedalNum(): number {
    var _loc1_: number = this.PropBag.getItemCountByTemplateId(EquipType.MEDAL);
    var _loc2_: number = this.ConsortiaBag.getItemCountByTemplateId(EquipType.MEDAL);
    var _loc3_: number = this.BankBag.getItemCountByTemplateId(EquipType.MEDAL);
    return _loc1_ + _loc2_ + _loc3_;
  }

  get OvertimeListByBody(): any[] {
    return PlayerManager.Instance.Self.Bag.findOvertimeItemsByBody();
  }

  sendOverTimeListByBody(): void {
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: any = undefined;
    var _loc1_: any[] = PlayerManager.Instance.Self.Bag.findOvertimeItemsByBodyII();
    for (_loc2_ of $each(_loc1_)) {
      if (_loc2_.CategoryID == 50 || _loc2_.CategoryID == 51 || _loc2_.CategoryID == 52) {
        if (PlayerManager.Instance.Self.pets.length > 0) {
          for (_loc3_ of $keys(PlayerManager.Instance.Self.pets)) {
            SocketManager.Instance.out.delPetEquip(PlayerManager.Instance.Self.pets.get(_loc3_).Place, _loc2_.Place);
          }
        }
        return;
      }
      if (_loc2_.BagType > 51) {
        SocketManager.Instance.out.sendErrorMsg("BagType sendOverTimeListByBody:" + _loc2_.BagType);
      }
      SocketManager.Instance.out.sendItemOverDue(_loc2_.BagType, _loc2_.Place);
    }
  }

  set Grade(param1: number) {
    param1 |= 0;
    super.Grade = param1;
    if (this.IsUpGrade && PathManager.solveExternalInterfaceEnabel() && this.sendedGrade.indexOf(param1) == -1) {
      ExternalInterfaceManager.sendToAgent(2, this.ID, this.NickName, ServerManager.Instance.zoneName, this.Grade);
      this.sendedGrade.push(this.Grade);
    }
  }

  get weaklessGuildProgress(): ByteArray {
    return this._weaklessGuildProgress;
  }

  set weaklessGuildProgress(param1: ByteArray) {
    this._weaklessGuildProgress = param1;
  }

  set weaklessGuildProgressStr(param1: string) {
    this.weaklessGuildProgress = Base64.decodeToByteArray(param1);
  }

  IsWeakGuildFinish(param1: number): boolean {
    param1 |= 0;
    if (!WeakGuildManager.Instance.switchUserGuide && param1 != Step.GHOST_FIRST && param1 != Step.GHOSTPROP_FIRST) {
      return true;
    }
    if (!this._weaklessGuildProgress || param1 > this._weaklessGuildProgress.length * 8 || param1 < 1) {
      return false;
    }
    if (this.bit(Step.OLD_PLAYER) && param1 != Step.GHOST_FIRST && param1 != Step.GHOSTPROP_FIRST) {
      return true;
    }
    return this.bit(param1);
  }

  bit(param1: number): boolean {
    param1 |= 0;
    param1--;
    var _loc2_: number = int(param1 / 8);
    var _loc3_: number = param1 % 8;
    var _loc4_: number = this._weaklessGuildProgress.$get(_loc2_) & 1 << _loc3_;
    return _loc4_ != 0;
  }

  get canTakeVipReward(): boolean {
    return this._canTakeVipReward;
  }

  set canTakeVipReward(param1: boolean) {
    this._canTakeVipReward = param1;
    this.onPropertiesChanged("canTakeVipReward");
  }

  get VIPExpireDay(): any {
    return this._VIPExpireDay;
  }

  set VIPExpireDay(param1: any) {
    this._VIPExpireDay = param1;
    this.onPropertiesChanged("VipExpireDay");
  }

  set VIPNextLevelDaysNeeded(param1: number) {
    param1 |= 0;
    this._vipNextLevelDaysNeeded = param1;
    this.onPropertiesChanged("VIPNextLevelDaysNeeded");
  }

  get VIPNextLevelDaysNeeded(): number {
    return this._vipNextLevelDaysNeeded;
  }

  get VIPLeftDays(): number {
    return int(this.VipLeftHours / 24);
  }

  get VipLeftHours(): number {
    return int((this.VIPExpireDay.valueOf() - this.systemDate.valueOf()) / 3600000);
  }

  get isSameDay(): boolean {
    if (this.LastDate.fullYear == this.systemDate.fullYear && this.LastDate.month == this.systemDate.month && this.LastDate.date == this.systemDate.date) {
      return true;
    }
    return false;
  }

  set consortiaInfo(param1: ConsortiaInfo) {
    if (this._consortiaInfo == param1) {
      return;
    }
    this.consortiaInfo.beginChanges();
    ObjectUtils.copyProperties(this.consortiaInfo, param1);
    this.consortiaInfo.commitChanges();
    this.onPropertiesChanged("consortiaInfo");
  }

  get consortiaInfo(): ConsortiaInfo {
    if (this._consortiaInfo == null) {
      this._consortiaInfo = new ConsortiaInfo();
    }
    return this._consortiaInfo;
  }

  get Gold(): number {
    return this._gold;
  }

  set Gold(param1: number) {
    param1 = +param1;
    if (this._gold == param1) {
      return;
    }
    this._gold = param1;
    this.onPropertiesChanged(PlayerInfo.GOLD);
  }

  get Money(): number {
    return this._money;
  }

  set Money(param1: number) {
    param1 = +param1;
    if (this._money == param1) {
      return;
    }
    this._money = param1;
    this.onPropertiesChanged(PlayerInfo.MONEY);
  }

  get Gift(): number {
    return this._gift;
  }

  get petScore(): number {
    return this._petScore;
  }

  set myHonor(param1: number) {
    param1 |= 0;
    this._myHonor = param1;
    this.onPropertiesChanged("myHonor");
  }

  get myHonor(): number {
    return this._myHonor;
  }

  set petScore(param1: number) {
    param1 = +param1;
    if (this._petScore == param1) {
      return;
    }
    this._petScore = param1;
    this.onPropertiesChanged(PlayerInfo.PETSCORE);
  }

  set Gift(param1: number) {
    param1 = +param1;
    if (this._gift == param1) {
      return;
    }
    this._gift = param1;
    this.onPropertiesChanged(PlayerInfo.GIFT);
  }

  get medal(): number {
    return this._medal;
  }

  set medal(param1: number) {
    param1 = +param1;
    if (this._medal == param1) {
      return;
    }
    this._medal = param1;
    this.onPropertiesChanged(PlayerInfo.MEDAL);
  }

  get isFarmHelper(): boolean {
    return this._isFarmHelper;
  }

  set isFarmHelper(param1: boolean) {
    this._isFarmHelper = param1;
  }

  get pets(): DictionaryData {
    if (this._pets == null) {
      this._pets = new DictionaryData();
      this._pets.addEventListener("add", $m(this, "__petsDataChanged"));
      this._pets.addEventListener("remove", $m(this, "__petsDataChanged"));
    }
    return this._pets;
  }

  __petsDataChanged(param1: DictionaryEvent): void {
    this.onPropertiesChanged(SelfInfo.PET);
  }

  isNewOnceFinish(param1: number): boolean {
    param1 |= 0;
    return this.bit(param1);
  }

  get NickName(): any { return super.NickName; }
  get Grade(): any { return super.Grade; }
}
$class(SelfInfo, "ddt.data.player.SelfInfo", {
  fields(this: SelfInfo) {
    this.CivilPlayerList ??= null;
    this._timer ??= null;
    this._questionOne ??= null;
    this._questionTwo ??= null;
    this._leftTimes = 5;
    this.hasPopUPVipWeeklyAwards ??= false;
    this.IsNovice ??= false;
    this.rid ??= null;
    this._hasPopupLeagueNotice ??= false;
    this.baiduEnterCode ??= null;
    this._marryInfoID ??= 0;
    this._civilIntroduction ??= null;
    this._isPublishEquit ??= false;
    this._bagPwdState ??= false;
    this._bagLocked ??= false;
    this._shouldPassword ??= false;
    this._isFirst ??= 0;
    this.IsBanChat ??= false;
    this._props ??= null;
    this.FirstLoaded = false;
    this._questList ??= null;
    this.PropBag ??= null;
    this.FightBag ??= null;
    this.TempBag ??= null;
    this.ConsortiaBag ??= null;
    this.CaddyBag ??= null;
    this.farmBag ??= null;
    this.vegetableBag ??= null;
    this.BankBag ??= null;
    this._overtimeList ??= null;
    this.sendedGrade ??= null;
    this.StoreBag ??= null;
    this._weaklessGuildProgress ??= null;
    this._canTakeVipReward ??= false;
    this._VIPExpireDay ??= null;
    this.LastDate ??= null;
    this.isOldPlayerHasValidEquitAtLogin ??= false;
    this._vipNextLevelDaysNeeded ??= 0;
    this.systemDate ??= null;
    this._consortiaInfo ??= null;
    this._gold ??= NaN;
    this._money ??= NaN;
    this._gift ??= NaN;
    this._medal ??= NaN;
    this._isFarmHelper ??= false;
    this._petScore = 0;
    this._myHonor ??= 0;
    this.CivilPlayerList = new Array();
    this.sendedGrade = [];
  },
  describe: "v:CivilPlayerList:Array;v:hasPopUPVipWeeklyAwards:Boolean;v:IsNovice:Boolean;v:rid:String;v:_hasPopupLeagueNotice:Boolean;v:baiduEnterCode:String;v:IsBanChat:Boolean;v:_props:road7th.data::DictionaryData;v:PropBag:ddt.data::BagInfo;v:FightBag:ddt.data::BagInfo;v:TempBag:ddt.data::BagInfo;v:ConsortiaBag:ddt.data::BagInfo;v:CaddyBag:ddt.data::BagInfo;v:farmBag:ddt.data::BagInfo;v:vegetableBag:ddt.data::BagInfo;v:BankBag:ddt.data::BagInfo;v:StoreBag:ddt.data::BagInfo;v:_canTakeVipReward:Boolean;v:LastDate:Object;v:isOldPlayerHasValidEquitAtLogin:Boolean;v:systemDate:Object;a:NickName:String:writeonly;a:MarryInfoID:int:readwrite;a:Introduction:String:readwrite;a:IsPublishEquit:Boolean:readwrite;a:bagPwdState:Boolean:readwrite;a:bagLocked:Boolean:readwrite;a:shouldPassword:Boolean:readwrite;a:IsFirst:int:readwrite;a:questionOne:String:readwrite;a:questionTwo:String:readwrite;a:leftTimes:int:readwrite;a:OvertimeListByBody:Array:readonly;a:Grade:int:writeonly;a:weaklessGuildProgress:flash.utils::ByteArray:readwrite;a:weaklessGuildProgressStr:String:writeonly;a:canTakeVipReward:Boolean:readwrite;a:VIPExpireDay:Object:readwrite;a:VIPNextLevelDaysNeeded:int:readwrite;a:VIPLeftDays:int:readonly;a:VipLeftHours:int:readonly;a:isSameDay:Boolean:readonly;a:consortiaInfo:ddt.data::ConsortiaInfo:readwrite;a:Gold:Number:readwrite;a:Money:Number:readwrite;a:Gift:Number:readwrite;a:petScore:Number:readwrite;a:myHonor:int:readwrite;a:medal:Number:readwrite;a:isFarmHelper:Boolean:readwrite;a:pets:road7th.data::DictionaryData:readonly",
});

class DateGeter {
  static date: Date = null;

  constructor() {
    $init(this);
  }

}
$class(DateGeter, "ddt.data.player.DateGeter");
