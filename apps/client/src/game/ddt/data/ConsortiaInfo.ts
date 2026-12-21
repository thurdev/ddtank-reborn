// Gerado de `ddt/data/ConsortiaInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { PlayerPropertyEvent } from "../events/PlayerPropertyEvent";
import { DateUtils } from "../../road7th/utils/DateUtils";

export class ConsortiaInfo extends EventDispatcher {
  declare ConsortiaID: number;
  declare _consortiaName: string;
  declare _badgeID: number;
  declare _badgeBuyTime: string;
  declare _validDate: number;
  declare _IsVoting: boolean;
  declare VoteRemainDay: number;
  declare CreatorID: number;
  declare CreatorName: string;
  declare ChairmanID: number;
  declare _chairmanName: string;
  declare MaxCount: number;
  declare CelebCount: number;
  declare BuildDate: string;
  declare IP: string;
  declare Port: number;
  declare _count: number;
  declare Repute: number;
  declare IsApply: boolean;
  declare State: number;
  declare DeductDate: string;
  declare Honor: number;
  declare LastDayRiches: number;
  declare OpenApply: boolean;
  declare FightPower: number;
  declare ChairmanTypeVIP: number;
  declare ChairmanVIPLevel: number;
  declare _PollOpen: boolean;
  declare CharmGP: number;
  declare _Level: number;
  declare _storeLevel: number;
  declare _SmithLevel: number;
  declare _ShopLevel: number;
  declare _bufferLevel: number;
  declare _riches: number;
  declare _description: string;
  declare _placard: string;
  declare BadgeType: number;
  declare BadgeName: string;
  declare _changeCount: number;
  declare _changedPropeties: Dictionary;

  static readonly LEVEL: string = "level";
  static readonly STORE_LEVEL: string = "storeLevel";
  static readonly SHOP_LEVEL: string = "shopLevel";
  static readonly BANK_LEVEL: string = "bankLevel";
  static readonly RICHES: string = "riches";
  static readonly DESCRIPTION: string = "description";
  static readonly PLACARD: string = "placard";
  static readonly CHAIRMANNAME: string = "chairmanName";
  static readonly CONSORTIANAME: string = "consortiaName";
  static readonly BADGE_ID: string = "badgeID";
  static readonly BADGE_DATE: string = "badgedate";
  static readonly COUNT: string = "count";
  static readonly POLLOPEN: string = "pollOpen";
  static readonly SKILL_LEVEL: string = "skillLevel";
  static readonly IS_VOTING: string = "isVoting";

  constructor() {
    super();
    $init(this);
  }

  get ValidDate(): number {
    return this._validDate;
  }

  set ValidDate(param1: number) {
    param1 |= 0;
    this._validDate = param1;
  }

  get BadgeBuyTime(): string {
    return this._badgeBuyTime;
  }

  set BadgeBuyTime(param1: string) {
    this._badgeBuyTime = param1;
    this.onPropertiesChanged(ConsortiaInfo.BADGE_DATE);
  }

  get BadgeID(): number {
    return this._badgeID;
  }

  set BadgeID(param1: number) {
    param1 |= 0;
    this._badgeID = param1;
    this.onPropertiesChanged(ConsortiaInfo.BADGE_ID);
  }

  get ConsortiaName(): string {
    return this._consortiaName;
  }

  set ConsortiaName(param1: string) {
    if (this._consortiaName == param1) {
      return;
    }
    this._consortiaName = param1;
    this.onPropertiesChanged(ConsortiaInfo.CONSORTIANAME);
  }

  get IsVoting(): boolean {
    return this._IsVoting;
  }

  set IsVoting(param1: boolean) {
    this._IsVoting = param1;
    this.onPropertiesChanged(ConsortiaInfo.IS_VOTING);
  }

  get ChairmanName(): string {
    return this._chairmanName;
  }

  set ChairmanName(param1: string) {
    if (this._chairmanName == param1) {
      return;
    }
    this._chairmanName = param1;
    this.onPropertiesChanged(ConsortiaInfo.CHAIRMANNAME);
  }

  get Count(): number {
    return this._count;
  }

  set Count(param1: number) {
    param1 |= 0;
    if (this._count == param1) {
      return;
    }
    this._count = param1;
    this.onPropertiesChanged(ConsortiaInfo.COUNT);
  }

  get PollOpen(): boolean {
    return this._PollOpen;
  }

  get ChairmanIsVIP(): boolean {
    return this.ChairmanTypeVIP > 0;
  }

  set PollOpen(param1: boolean) {
    if (this._PollOpen == param1) {
      return;
    }
    this._PollOpen = param1;
    this.onPropertiesChanged(ConsortiaInfo.POLLOPEN);
  }

  get Level(): number {
    return this._Level;
  }

  set Level(param1: number) {
    param1 |= 0;
    this._Level = param1;
    this.onPropertiesChanged(ConsortiaInfo.LEVEL);
  }

  set StoreLevel(param1: number) {
    param1 |= 0;
    this._storeLevel = param1;
    this.onPropertiesChanged(ConsortiaInfo.BANK_LEVEL);
  }

  get StoreLevel(): number {
    return this._storeLevel;
  }

  get SmithLevel(): number {
    return this._SmithLevel;
  }

  set SmithLevel(param1: number) {
    param1 |= 0;
    this._SmithLevel = param1;
    this.onPropertiesChanged(ConsortiaInfo.STORE_LEVEL);
  }

  get ShopLevel(): number {
    return this._ShopLevel;
  }

  set ShopLevel(param1: number) {
    param1 |= 0;
    this._ShopLevel = param1;
    this.onPropertiesChanged(ConsortiaInfo.SHOP_LEVEL);
  }

  get BufferLevel(): number {
    return this._bufferLevel;
  }

  set BufferLevel(param1: number) {
    param1 |= 0;
    this._bufferLevel = param1;
    this.onPropertiesChanged(ConsortiaInfo.SKILL_LEVEL);
  }

  set Riches(param1: number) {
    param1 |= 0;
    this._riches = param1;
    this.onPropertiesChanged(ConsortiaInfo.RICHES);
  }

  get Riches(): number {
    return this._riches;
  }

  get Description(): string {
    return this._description;
  }

  set Description(param1: string) {
    if (this._description == param1) {
      return;
    }
    this._description = param1;
    this.onPropertiesChanged(ConsortiaInfo.DESCRIPTION);
  }

  get Placard(): string {
    return this._placard;
  }

  set Placard(param1: string) {
    if (this._placard == param1) {
      return;
    }
    this._placard = param1;
    this.onPropertiesChanged(ConsortiaInfo.PLACARD);
  }

  beginChanges(): void {
    ++this._changeCount;
  }

  commitChanges(): void {
    --this._changeCount;
    if (this._changeCount <= 0) {
      this._changeCount = 0;
      this.updateProperties();
    }
  }

  onPropertiesChanged(param1: string = null): void {
    if (param1 != null) {
      this._changedPropeties.set(param1, true);
    }
    if (this._changeCount <= 0) {
      this._changeCount = 0;
      this.updateProperties();
    }
  }

  updateProperties(): void {
    var _loc1_: Dictionary = this._changedPropeties;
    this._changedPropeties = new Dictionary();
    this.dispatchEvent(new PlayerPropertyEvent(PlayerPropertyEvent.PROPERTY_CHANGE, _loc1_));
  }

}
$class(ConsortiaInfo, "ddt.data.ConsortiaInfo", {
  fields(this: ConsortiaInfo) {
    this.ConsortiaID ??= 0;
    this._consortiaName = "";
    this._badgeID = 0;
    this._badgeBuyTime ??= null;
    this._validDate ??= 0;
    this._IsVoting ??= false;
    this.VoteRemainDay ??= 0;
    this.CreatorID ??= 0;
    this.CreatorName = "";
    this.ChairmanID ??= 0;
    this._chairmanName = "";
    this.MaxCount ??= 0;
    this.CelebCount ??= 0;
    this.BuildDate = "";
    this.IP ??= null;
    this.Port ??= 0;
    this._count ??= 0;
    this.Repute ??= 0;
    this.IsApply ??= false;
    this.State ??= 0;
    this.DeductDate ??= null;
    this.Honor ??= 0;
    this.LastDayRiches ??= 0;
    this.OpenApply ??= false;
    this.FightPower ??= 0;
    this.ChairmanTypeVIP ??= 0;
    this.ChairmanVIPLevel ??= 0;
    this._PollOpen ??= false;
    this.CharmGP ??= 0;
    this._Level ??= 0;
    this._storeLevel ??= 0;
    this._SmithLevel ??= 0;
    this._ShopLevel ??= 0;
    this._bufferLevel ??= 0;
    this._riches ??= 0;
    this._description ??= null;
    this._placard = "";
    this.BadgeType ??= 0;
    this.BadgeName ??= null;
    this._changeCount = 0;
    this._changedPropeties ??= null;
    this._badgeBuyTime = DateUtils.dateFormat(new Date());
    this._changedPropeties = new Dictionary();
  },
  describe: "v:ConsortiaID:int;v:VoteRemainDay:int;v:CreatorID:int;v:CreatorName:String;v:ChairmanID:int;v:MaxCount:int;v:CelebCount:int;v:BuildDate:String;v:IP:String;v:Port:int;v:Repute:int;v:IsApply:Boolean;v:State:int;v:DeductDate:String;v:Honor:int;v:LastDayRiches:int;v:OpenApply:Boolean;v:FightPower:int;v:ChairmanTypeVIP:int;v:ChairmanVIPLevel:int;v:CharmGP:int;v:BadgeType:int;v:BadgeName:String;a:ValidDate:int:readwrite;a:BadgeBuyTime:String:readwrite;a:BadgeID:int:readwrite;a:ConsortiaName:String:readwrite;a:IsVoting:Boolean:readwrite;a:ChairmanName:String:readwrite;a:Count:int:readwrite;a:PollOpen:Boolean:readwrite;a:ChairmanIsVIP:Boolean:readonly;a:Level:int:readwrite;a:StoreLevel:int:readwrite;a:SmithLevel:int:readwrite;a:ShopLevel:int:readwrite;a:BufferLevel:int:readwrite;a:Riches:int:readwrite;a:Description:String:readwrite;a:Placard:String:readwrite",
});
