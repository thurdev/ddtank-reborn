// Gerado de `ddt/data/player/BasePlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { MatchInfo } from "./MatchInfo";
import { PlayerState } from "./PlayerState";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { Experience } from "../Experience";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerPropertyEvent } from "../../events/PlayerPropertyEvent";
import type { GradientText } from "../../../com/pickgliss/ui/text/GradientText";

export class BasePlayer extends EventDispatcher {
  declare PetsID: number;
  declare _zoneID: number;
  declare ID: number;
  declare LoginName: string;
  declare _nick: string;
  declare Sex: boolean;
  declare WinCount: number;
  declare EscapeCount: number;
  declare _totalCount: number;
  declare _repute: number;
  declare _grade: number;
  declare _IsUpGrade: boolean;
  declare isUpGradeInGame: boolean;
  declare _fightPower: number;
  declare _matchInfo: MatchInfo;
  declare _leagueFirst: boolean;
  declare _lasetWeekScore: number;
  declare _score: number;
  declare _gP: number;
  declare _offer: number;
  declare _state: PlayerState;
  declare _typeVIP: number;
  declare VIPLevel: number;
  declare VIPExp: number;
  declare _honor: string;
  declare _achievementPoint: number;
  declare _isMarried: boolean;
  declare SpouseID: number;
  declare _spouseName: string;
  declare ConsortiaID: number;
  declare ConsortiaName: string;
  declare DutyLevel: number;
  declare _dutyName: string;
  declare _right: number;
  declare _RichesRob: number;
  declare _RichesOffer: number;
  declare _UseOffer: number;
  declare _badgeID: number;
  declare _apprenticeshipState: number;
  declare LastLoginDate: Date;
  declare _hpTexpExp: number;
  declare _attTexpExp: number;
  declare _defTexpExp: number;
  declare _spdTexpExp: number;
  declare _lukTexpExp: number;
  declare _texpCount: number;
  declare _texpTaskCount: number;
  declare _texpTaskDate: Date;
  declare _changeCount: number;
  declare _changedPropeties: Dictionary;
  declare _lastValue: Dictionary;
  declare honorId: number;

  static readonly BADGE_ID: string = "badgeid";
  static readonly JUNIOR_VIP: number = 1;
  static readonly SENIOR_VIP: number = 2;

  constructor() {
    super();
    $init(this);
  }

  set ZoneID(param1: number) {
    param1 |= 0;
    this._zoneID = param1;
  }

  get ZoneID(): number {
    return this._zoneID;
  }

  set NickName(param1: string) {
    this._nick = param1;
  }

  get NickName(): string {
    return this._nick;
  }

  get SexByInt(): number {
    if (this.Sex) {
      return 1;
    }
    return 2;
  }

  set SexByInt(param1: number) {
    param1 |= 0;
  }

  get TotalCount(): number {
    return this._totalCount;
  }

  set TotalCount(param1: number) {
    param1 |= 0;
    if (this._totalCount == param1 || param1 <= 0) {
      return;
    }
    if (this._totalCount == param1 - 1 || this._totalCount == param1 - 2) {
      this.onPropertiesChanged("TotalCount");
    }
    this._totalCount = param1;
  }

  get Repute(): number {
    return this._repute;
  }

  set Repute(param1: number) {
    param1 |= 0;
    this._repute = param1;
    this.onPropertiesChanged("Repute");
  }

  get Grade(): number {
    return this._grade;
  }

  set Grade(param1: number) {
    param1 |= 0;
    if (this._grade == param1 || param1 <= 0) {
      return;
    }
    if (this._grade != 0 && this._grade < param1) {
      this.IsUpGrade = true;
    }
    this._grade = param1;
    this.onPropertiesChanged("Grade");
  }

  get IsUpGrade(): boolean {
    return this._IsUpGrade;
  }

  set IsUpGrade(param1: boolean) {
    this._IsUpGrade = param1;
  }

  get FightPower(): number {
    return this._fightPower;
  }

  get matchInfo(): MatchInfo {
    if (this._matchInfo == null) {
      this._matchInfo = new MatchInfo();
    }
    return this._matchInfo;
  }

  set matchInfo(param1: MatchInfo) {
    if (this._matchInfo == param1) {
      return;
    }
    ObjectUtils.copyProperties(this.matchInfo, param1);
    this.onPropertiesChanged("matchInfo");
  }

  get DailyLeagueFirst(): boolean {
    return this._leagueFirst;
  }

  set DailyLeagueFirst(param1: boolean) {
    if (this._leagueFirst == param1) {
      return;
    }
    this._leagueFirst = param1;
    this.onPropertiesChanged("DailyLeagueFirst");
  }

  get DailyLeagueLastScore(): number {
    return this._lasetWeekScore;
  }

  set DailyLeagueLastScore(param1: number) {
    param1 = +param1;
    if (this._lasetWeekScore == param1) {
      return;
    }
    this._lasetWeekScore = param1;
    this.onPropertiesChanged("DailyLeagueLastScore");
  }

  set FightPower(param1: number) {
    param1 |= 0;
    if (this._fightPower == param1) {
      return;
    }
    this._fightPower = param1;
    this.onPropertiesChanged("FightPower");
  }

  get Score(): number {
    return this._score;
  }

  set Score(param1: number) {
    param1 = +param1;
    if (this._score == param1) {
      return;
    }
    this._score = param1;
    this.onPropertiesChanged("Score");
  }

  get GP(): number {
    return this._gP;
  }

  set GP(param1: number) {
    param1 |= 0;
    this._gP = param1;
    this.Grade = Experience.getGrade(this._gP);
    this.onPropertiesChanged("GP");
  }

  get Offer(): number {
    return this._offer;
  }

  set Offer(param1: number) {
    param1 |= 0;
    if (this._offer == param1) {
      return;
    }
    this._offer = param1;
    this.onPropertiesChanged("Offer");
  }

  get playerState(): PlayerState {
    if (this._state == null) {
      this._state = new PlayerState(PlayerState.ONLINE);
    }
    return this._state;
  }

  set playerState(param1: PlayerState) {
    if (this._state == null || this._state.StateID == PlayerState.ONLINE || this._state.StateID != param1.StateID && this._state.Priority <= param1.Priority) {
      this._state = param1;
      this.onPropertiesChanged("State");
    }
  }

  get IsVIP(): boolean {
    return this._typeVIP >= 1;
  }

  set IsVIP(param1: boolean) {
    this._typeVIP = int(param1);
  }

  set typeVIP(param1: number) {
    param1 |= 0;
    this._typeVIP = param1;
    this.onPropertiesChanged("isVip");
  }

  get typeVIP(): number {
    return this._typeVIP;
  }

  get honor(): string {
    return this._honor;
  }

  set honor(param1: string) {
    if (this._honor == param1) {
      return;
    }
    this._honor = param1;
    this.onPropertiesChanged("honor");
  }

  get AchievementPoint(): number {
    return this._achievementPoint;
  }

  set AchievementPoint(param1: number) {
    param1 |= 0;
    this._achievementPoint = param1;
  }

  set SpouseName(param1: string) {
    if (this._spouseName == param1) {
      return;
    }
    this._spouseName = param1;
    this.onPropertiesChanged("SpouseName");
  }

  get SpouseName(): string {
    return this._spouseName;
  }

  set IsMarried(param1: boolean) {
    if (param1 && !this._isMarried) {}
    this._isMarried = param1;
    this.onPropertiesChanged("IsMarried");
  }

  get IsMarried(): boolean {
    return this._isMarried;
  }

  get DutyName(): string {
    return this._dutyName;
  }

  set DutyName(param1: string) {
    if (this._dutyName == param1) {
      return;
    }
    this._dutyName = param1;
    this.onPropertiesChanged("dutyName");
  }

  get Right(): number {
    return this._right;
  }

  set Right(param1: number) {
    param1 |= 0;
    if (this._right == param1) {
      return;
    }
    this._right = param1;
    this.onPropertiesChanged("Right");
  }

  get RichesRob(): number {
    return this._RichesRob;
  }

  set RichesRob(param1: number) {
    param1 |= 0;
    if (this._RichesRob == param1) {
      return;
    }
    this._RichesRob = param1;
    this.onPropertiesChanged("RichesRob");
  }

  get RichesOffer(): number {
    return this._RichesOffer;
  }

  set RichesOffer(param1: number) {
    param1 |= 0;
    if (this._RichesOffer == param1) {
      return;
    }
    this._RichesOffer = param1;
    this.onPropertiesChanged("RichesOffer");
  }

  get UseOffer(): number {
    return this._UseOffer;
  }

  set UseOffer(param1: number) {
    param1 |= 0;
    if (this._UseOffer == param1) {
      return;
    }
    this._UseOffer = param1;
    this.onPropertiesChanged("UseOffer");
  }

  get Riches(): number {
    return this.RichesOffer + this.RichesRob;
  }

  set Riches(param1: number) {
    param1 |= 0;
    this.RichesOffer = param1;
  }

  get badgeID(): number {
    return this._badgeID;
  }

  set badgeID(param1: number) {
    param1 |= 0;
    this._badgeID = param1;
    this.onPropertiesChanged(BasePlayer.BADGE_ID);
  }

  getVipNameTxt(param1: number = -1): GradientText {
    param1 |= 0;
    var _loc2_: GradientText = ComponentFactory.Instance.creatComponentByStylename("vipName");
    if (param1 != -1) {
      _loc2_.textField.width = param1;
    }
    else {
      _loc2_.textField.autoSize = "left";
    }
    return _loc2_;
  }

  set apprenticeshipState(param1: number) {
    param1 |= 0;
    this._apprenticeshipState = param1;
  }

  get apprenticeshipState(): number {
    return this._apprenticeshipState;
  }

  get hpTexpExp(): number {
    return this._hpTexpExp;
  }

  set hpTexpExp(param1: number) {
    param1 |= 0;
    if (this._hpTexpExp == param1) {
      return;
    }
    this._lastValue.set("hpTexpExp", this._hpTexpExp);
    this._hpTexpExp = param1;
    if (this._lastValue.get("hpTexpExp") != -1) {
      this.onPropertiesChanged("hpTexpExp");
    }
  }

  get attTexpExp(): number {
    return this._attTexpExp;
  }

  set attTexpExp(param1: number) {
    param1 |= 0;
    if (this._attTexpExp == param1) {
      return;
    }
    this._lastValue.set("attTexpExp", this._attTexpExp);
    this._attTexpExp = param1;
    if (this._lastValue.get("attTexpExp") != -1) {
      this.onPropertiesChanged("attTexpExp");
    }
  }

  get defTexpExp(): number {
    return this._defTexpExp;
  }

  set defTexpExp(param1: number) {
    param1 |= 0;
    if (this._defTexpExp == param1) {
      return;
    }
    this._lastValue.set("defTexpExp", this._defTexpExp);
    this._defTexpExp = param1;
    if (this._lastValue.get("defTexpExp") != -1) {
      this.onPropertiesChanged("defTexpExp");
    }
  }

  get spdTexpExp(): number {
    return this._spdTexpExp;
  }

  set spdTexpExp(param1: number) {
    param1 |= 0;
    if (this._spdTexpExp == param1) {
      return;
    }
    this._lastValue.set("spdTexpExp", this._spdTexpExp);
    this._spdTexpExp = param1;
    if (this._lastValue.get("spdTexpExp") != -1) {
      this.onPropertiesChanged("spdTexpExp");
    }
  }

  get lukTexpExp(): number {
    return this._lukTexpExp;
  }

  set lukTexpExp(param1: number) {
    param1 |= 0;
    if (this._lukTexpExp == param1) {
      return;
    }
    this._lastValue.set("lukTexpExp", this._lukTexpExp);
    this._lukTexpExp = param1;
    if (this._lastValue.get("lukTexpExp") != -1) {
      this.onPropertiesChanged("lukTexpExp");
    }
  }

  get texpCount(): number {
    return this._texpCount;
  }

  set texpCount(param1: number) {
    param1 |= 0;
    this._texpCount = param1;
  }

  get texpTaskCount(): number {
    return this._texpTaskCount;
  }

  set texpTaskCount(param1: number) {
    param1 |= 0;
    this._texpTaskCount = param1;
  }

  get texpTaskDate(): Date {
    return this._texpTaskDate;
  }

  set texpTaskDate(param1: Date) {
    this._texpTaskDate = param1;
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
    var _loc2_: Dictionary = this._lastValue;
    this._changedPropeties = new Dictionary();
    this._lastValue = new Dictionary();
    this.dispatchEvent(new PlayerPropertyEvent(PlayerPropertyEvent.PROPERTY_CHANGE, _loc1_, _loc2_));
  }

}
$class(BasePlayer, "ddt.data.player.BasePlayer", {
  fields(this: BasePlayer) {
    this.PetsID ??= 0;
    this._zoneID ??= 0;
    this.ID ??= NaN;
    this.LoginName ??= null;
    this._nick ??= null;
    this.Sex ??= false;
    this.WinCount ??= 0;
    this.EscapeCount ??= 0;
    this._totalCount = 0;
    this._repute ??= 0;
    this._grade ??= 0;
    this._IsUpGrade ??= false;
    this.isUpGradeInGame = false;
    this._fightPower ??= 0;
    this._matchInfo ??= null;
    this._leagueFirst ??= false;
    this._lasetWeekScore ??= NaN;
    this._score = 0;
    this._gP ??= 0;
    this._offer ??= 0;
    this._state ??= null;
    this._typeVIP = 0;
    this.VIPLevel = 1;
    this.VIPExp ??= 0;
    this._honor = "";
    this._achievementPoint ??= 0;
    this._isMarried ??= false;
    this.SpouseID ??= 0;
    this._spouseName ??= null;
    this.ConsortiaID = 0;
    this.ConsortiaName ??= null;
    this.DutyLevel ??= 0;
    this._dutyName ??= null;
    this._right ??= 0;
    this._RichesRob ??= 0;
    this._RichesOffer ??= 0;
    this._UseOffer ??= 0;
    this._badgeID = 0;
    this._apprenticeshipState ??= 0;
    this.LastLoginDate ??= null;
    this._hpTexpExp = -1;
    this._attTexpExp = -1;
    this._defTexpExp = -1;
    this._spdTexpExp = -1;
    this._lukTexpExp = -1;
    this._texpCount ??= 0;
    this._texpTaskCount ??= 0;
    this._texpTaskDate ??= null;
    this._changeCount = 0;
    this._changedPropeties ??= null;
    this._lastValue ??= null;
    this.honorId ??= 0;
    this._changedPropeties = new Dictionary();
    this._lastValue = new Dictionary();
  },
  describe: "v:PetsID:int;v:ID:Number;v:LoginName:String;v:Sex:Boolean;v:WinCount:int;v:EscapeCount:int;v:isUpGradeInGame:Boolean;v:_score:Number;v:VIPLevel:int;v:VIPExp:int;v:SpouseID:int;v:ConsortiaID:int;v:ConsortiaName:String;v:DutyLevel:int;v:LastLoginDate:Date;v:honorId:int;a:ZoneID:int:readwrite;a:NickName:String:readwrite;a:SexByInt:int:readwrite;a:TotalCount:int:readwrite;a:Repute:int:readwrite;a:Grade:int:readwrite;a:IsUpGrade:Boolean:readwrite;a:FightPower:int:readwrite;a:matchInfo:ddt.data.player::MatchInfo:readwrite;a:DailyLeagueFirst:Boolean:readwrite;a:DailyLeagueLastScore:Number:readwrite;a:Score:Number:readwrite;a:GP:int:readwrite;a:Offer:int:readwrite;a:playerState:ddt.data.player::PlayerState:readwrite;a:IsVIP:Boolean:readwrite;a:typeVIP:int:readwrite;a:honor:String:readwrite;a:AchievementPoint:int:readwrite;a:SpouseName:String:readwrite;a:IsMarried:Boolean:readwrite;a:DutyName:String:readwrite;a:Right:int:readwrite;a:RichesRob:int:readwrite;a:RichesOffer:int:readwrite;a:UseOffer:int:readwrite;a:Riches:int:readwrite;a:badgeID:int:readwrite;a:apprenticeshipState:int:readwrite;a:hpTexpExp:int:readwrite;a:attTexpExp:int:readwrite;a:defTexpExp:int:readwrite;a:spdTexpExp:int:readwrite;a:lukTexpExp:int:readwrite;a:texpCount:int:readwrite;a:texpTaskCount:int:readwrite;a:texpTaskDate:Date:readwrite",
});
