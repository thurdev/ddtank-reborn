// Gerado de `tofflist/TofflistModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m, $statics } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { TofflistEvent } from "./TofflistEvent";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import { RankInfoAnalyz } from "./analyze/RankInfoAnalyz";
import { TofflistStairMenu } from "./view/TofflistStairMenu";
import { TofflistTwoGradeMenu } from "./view/TofflistTwoGradeMenu";
import { TofflistThirdClassMenu } from "./view/TofflistThirdClassMenu";
import type { TofflistListData } from "./data/TofflistListData";
import type { ConsortiaApplyInfo } from "../consortion/data/ConsortiaApplyInfo";
import type { RankInfo } from "./data/RankInfo";
import type { PlayerInfo } from "../ddt/data/player/PlayerInfo";
import type { ConsortiaInfo } from "../ddt/data/ConsortiaInfo";

export class TofflistModel {
  declare _personalBattleAccumulate: TofflistListData;
  declare _individualGradeDay: TofflistListData;
  declare _individualGradeWeek: TofflistListData;
  declare _individualGradeAccumulate: TofflistListData;
  declare _individualExploitDay: TofflistListData;
  declare _individualExploitWeek: TofflistListData;
  declare _individualExploitAccumulate: TofflistListData;
  declare _personalAchievementPointDay: TofflistListData;
  declare _personalAchievementPointWeek: TofflistListData;
  declare _personalAchievementPoint: TofflistListData;
  declare _PersonalCharmvalueDay: TofflistListData;
  declare _PersonalCharmvalueWeek: TofflistListData;
  declare _PersonalCharmvalue: TofflistListData;
  declare _personalMatchesWeek: TofflistListData;
  declare _consortiaBattleAccumulate: TofflistListData;
  declare _consortiaGradeAccumulate: TofflistListData;
  declare _consortiaAssetDay: TofflistListData;
  declare _consortiaAssetWeek: TofflistListData;
  declare _consortiaAssetAccumulate: TofflistListData;
  declare _consortiaExploitDay: TofflistListData;
  declare _consortiaExploitWeek: TofflistListData;
  declare _consortiaExploitAccumulate: TofflistListData;
  declare _ConsortiaCharmvalueDay: TofflistListData;
  declare _ConsortiaCharmvalueWeek: TofflistListData;
  declare _ConsortiaCharmvalue: TofflistListData;
  declare _crossServerPersonalBattleAccumulate: TofflistListData;
  declare _crossServerIndividualGradeDay: TofflistListData;
  declare _crossServerIndividualGradeWeek: TofflistListData;
  declare _crossServerIndividualGradeAccumulate: TofflistListData;
  declare _crossServerIndividualExploitDay: TofflistListData;
  declare _crossServerIndividualExploitWeek: TofflistListData;
  declare _crossServerIndividualExploitAccumulate: TofflistListData;
  declare _crossServerPersonalAchievementPointDay: TofflistListData;
  declare _crossServerPersonalAchievementPointWeek: TofflistListData;
  declare _crossServerPersonalAchievementPoint: TofflistListData;
  declare _crossServerPersonalCharmvalueDay: TofflistListData;
  declare _crossServerPersonalCharmvalueWeek: TofflistListData;
  declare _crossServerPersonalCharmvalue: TofflistListData;
  declare _crossServerConsortiaBattleAccumulate: TofflistListData;
  declare _crossServerConsortiaGradeAccumulate: TofflistListData;
  declare _crossServerConsortiaAssetDay: TofflistListData;
  declare _crossServerConsortiaAssetWeek: TofflistListData;
  declare _crossServerConsortiaAssetAccumulate: TofflistListData;
  declare _crossServerConsortiaExploitDay: TofflistListData;
  declare _crossServerConsortiaExploitWeek: TofflistListData;
  declare _crossServerConsortiaExploitAccumulate: TofflistListData;
  declare _crossServerConsortiaCharmvalueDay: TofflistListData;
  declare _crossServerConsortiaCharmvalueWeek: TofflistListData;
  declare _crossServerConsortiaCharmvalue: TofflistListData;
  declare _myConsortiaAuditingApplyData: ConsortiaApplyInfo[];
  declare rankInfo: RankInfo;

  static _tofflistType: number = 0;
  static childType: number = 0;
  static _currentPlayerInfo: PlayerInfo = null;
  static currentText: string = null;
  static currentIndex: number = 0;
  declare static _firstMenuType: string;
  declare static _secondMenuType: string;
  declare static _thirdMenuType: string;
  declare static _dispatcher: EventDispatcher;
  static _currentConsortiaInfo: ConsortiaInfo = null;
  static _instance: TofflistModel = null;

  constructor() {
    $init(this);
  }

  static addEventListener(param1: string, param2: Function, param3: boolean = false): void {
    TofflistModel._dispatcher.addEventListener(param1, param2, param3);
  }

  static removeEventListener(param1: string, param2: Function, param3: boolean = false): void {
    TofflistModel._dispatcher.removeEventListener(param1, param2, param3);
  }

  static set firstMenuType(param1: string) {
    TofflistModel._firstMenuType = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_TYPE_CHANGE, param1));
  }

  static get firstMenuType(): string {
    return TofflistModel._firstMenuType;
  }

  static set secondMenuType(param1: string) {
    TofflistModel._secondMenuType = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_TYPE_CHANGE, param1));
  }

  static get secondMenuType(): string {
    return TofflistModel._secondMenuType;
  }

  static set thirdMenuType(param1: string) {
    TofflistModel._thirdMenuType = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_TYPE_CHANGE, param1));
  }

  static get thirdMenuType(): string {
    return TofflistModel._thirdMenuType;
  }

  static set currentPlayerInfo(param1: PlayerInfo) {
    TofflistModel._currentPlayerInfo = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_CURRENT_PLAYER, param1));
  }

  static get currentPlayerInfo(): PlayerInfo {
    return TofflistModel._currentPlayerInfo;
  }

  static set currentConsortiaInfo(param1: ConsortiaInfo) {
    TofflistModel._currentConsortiaInfo = param1;
  }

  static get currentConsortiaInfo(): ConsortiaInfo {
    return TofflistModel._currentConsortiaInfo;
  }

  static get Instance(): TofflistModel {
    if (TofflistModel._instance == null) {
      TofflistModel._instance = new TofflistModel();
    }
    return TofflistModel._instance;
  }

  set personalBattleAccumulate(param1: TofflistListData) {
    this._personalBattleAccumulate = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_PERSONAL_BATTLE_ACCUMULATE, this._personalBattleAccumulate)));
  }

  get personalBattleAccumulate(): TofflistListData {
    return this._personalBattleAccumulate;
  }

  set individualGradeDay(param1: TofflistListData) {
    this._individualGradeDay = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_GRADE_DAY, this._individualGradeDay)));
  }

  get individualGradeDay(): TofflistListData {
    return this._individualGradeDay;
  }

  set individualGradeWeek(param1: TofflistListData) {
    this._individualGradeWeek = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_GRADE_WEEK, this._individualGradeWeek)));
  }

  get individualGradeWeek(): TofflistListData {
    return this._individualGradeWeek;
  }

  set individualGradeAccumulate(param1: TofflistListData) {
    this._individualGradeAccumulate = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_GRADE_ACCUMULATE, this._individualGradeAccumulate)));
  }

  get individualGradeAccumulate(): TofflistListData {
    return this._individualGradeAccumulate;
  }

  set individualExploitDay(param1: TofflistListData) {
    this._individualExploitDay = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_EXPLOIT_DAY, this._individualExploitDay)));
  }

  get individualExploitDay(): TofflistListData {
    return this._individualExploitDay;
  }

  set individualExploitWeek(param1: TofflistListData) {
    this._individualExploitWeek = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_EXPLOIT_WEEK, this._individualExploitWeek)));
  }

  get individualExploitWeek(): TofflistListData {
    return this._individualExploitWeek;
  }

  set individualExploitAccumulate(param1: TofflistListData) {
    this._individualExploitAccumulate = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_EXPLOIT_ACCUMULATE, this._individualExploitAccumulate)));
  }

  get individualExploitAccumulate(): TofflistListData {
    return this._individualExploitAccumulate;
  }

  set PersonalAchievementPointDay(param1: TofflistListData) {
    this._personalAchievementPointDay = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_ACHIEVEMENTPOINT_DAY, this._personalAchievementPointDay)));
  }

  get PersonalAchievementPointDay(): TofflistListData {
    return this._personalAchievementPointDay;
  }

  set PersonalAchievementPointWeek(param1: TofflistListData) {
    this._personalAchievementPointWeek = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_ACHIEVEMENTPOINT_WEEK, this._personalAchievementPointWeek)));
  }

  get PersonalAchievementPointWeek(): TofflistListData {
    return this._personalAchievementPointWeek;
  }

  set PersonalAchievementPoint(param1: TofflistListData) {
    this._personalAchievementPoint = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_ACHIEVEMENTPOINT_ACCUMULATE, this._personalAchievementPoint)));
  }

  get PersonalAchievementPoint(): TofflistListData {
    return this._personalAchievementPoint;
  }

  set PersonalCharmvalueDay(param1: TofflistListData) {
    this._PersonalCharmvalueDay = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_CHARMVALUE_DAY, this._PersonalCharmvalueDay)));
  }

  get PersonalCharmvalueDay(): TofflistListData {
    return this._PersonalCharmvalueDay;
  }

  set PersonalCharmvalueWeek(param1: TofflistListData) {
    this._PersonalCharmvalueWeek = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_CHARMVALUE_WEEK, this._PersonalCharmvalueWeek)));
  }

  get PersonalCharmvalueWeek(): TofflistListData {
    return this._PersonalCharmvalueWeek;
  }

  set PersonalCharmvalue(param1: TofflistListData) {
    this._PersonalCharmvalue = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_CHARMVALUE_ACCUMULATE, this._PersonalCharmvalue)));
  }

  get PersonalCharmvalue(): TofflistListData {
    return this._PersonalCharmvalue;
  }

  get personalMatchesWeek(): TofflistListData {
    return this._personalMatchesWeek;
  }

  set personalMatchesWeek(param1: TofflistListData) {
    this._personalMatchesWeek = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_MATCHES_WEEK, this._personalMatchesWeek)));
  }

  set consortiaBattleAccumulate(param1: TofflistListData) {
    this._consortiaBattleAccumulate = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_BATTLE_ACCUMULATE, this._consortiaBattleAccumulate)));
  }

  get consortiaBattleAccumulate(): TofflistListData {
    return this._consortiaBattleAccumulate;
  }

  set consortiaGradeAccumulate(param1: TofflistListData) {
    this._consortiaGradeAccumulate = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_GRADE_ACCUMULATE, this._consortiaGradeAccumulate)));
  }

  get consortiaGradeAccumulate(): TofflistListData {
    return this._consortiaGradeAccumulate;
  }

  set consortiaAssetDay(param1: TofflistListData) {
    this._consortiaAssetDay = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_ASSET_DAY, this._consortiaAssetDay)));
  }

  get consortiaAssetDay(): TofflistListData {
    return this._consortiaAssetDay;
  }

  set consortiaAssetWeek(param1: TofflistListData) {
    this._consortiaAssetWeek = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_ASSET_WEEK, this._consortiaAssetWeek)));
  }

  get consortiaAssetWeek(): TofflistListData {
    return this._consortiaAssetWeek;
  }

  set consortiaAssetAccumulate(param1: TofflistListData) {
    this._consortiaAssetAccumulate = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_ASSET_ACCUMULATE, this._consortiaAssetAccumulate)));
  }

  get consortiaAssetAccumulate(): TofflistListData {
    return this._consortiaAssetAccumulate;
  }

  set consortiaExploitDay(param1: TofflistListData) {
    this._consortiaExploitDay = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_EXPLOIT_DAY, this._consortiaExploitDay)));
  }

  get consortiaExploitDay(): TofflistListData {
    return this._consortiaExploitDay;
  }

  set consortiaExploitWeek(param1: TofflistListData) {
    this._consortiaExploitWeek = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_EXPLOIT_WEEK, this._consortiaExploitWeek)));
  }

  get consortiaExploitWeek(): TofflistListData {
    return this._consortiaExploitWeek;
  }

  set consortiaExploitAccumulate(param1: TofflistListData) {
    this._consortiaExploitAccumulate = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_EXPLOIT_ACCUMULATE, this._consortiaExploitAccumulate)));
  }

  get consortiaExploitAccumulate(): TofflistListData {
    return this._consortiaExploitAccumulate;
  }

  set ConsortiaCharmvalueDay(param1: TofflistListData) {
    this._ConsortiaCharmvalueDay = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_CHARMVALUE_DAY, this._ConsortiaCharmvalueDay)));
  }

  get ConsortiaCharmvalueDay(): TofflistListData {
    return this._ConsortiaCharmvalueDay;
  }

  set ConsortiaCharmvalueWeek(param1: TofflistListData) {
    this._ConsortiaCharmvalueWeek = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_CHARMVALUE_WEEK, this._ConsortiaCharmvalueWeek)));
  }

  get ConsortiaCharmvalueWeek(): TofflistListData {
    return this._ConsortiaCharmvalueWeek;
  }

  set ConsortiaCharmvalue(param1: TofflistListData) {
    this._ConsortiaCharmvalue = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_CHARMVALUE_ACCUMULATE, this._ConsortiaCharmvalue)));
  }

  get ConsortiaCharmvalue(): TofflistListData {
    return this._ConsortiaCharmvalue;
  }

  set crossServerPersonalBattleAccumulate(param1: TofflistListData) {
    this._crossServerPersonalBattleAccumulate = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_PERSONAL_BATTLE_ACCUMULATE, this._crossServerPersonalBattleAccumulate)));
  }

  get crossServerPersonalBattleAccumulate(): TofflistListData {
    return this._crossServerPersonalBattleAccumulate;
  }

  set crossServerIndividualGradeDay(param1: TofflistListData) {
    this._crossServerIndividualGradeDay = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_GRADE_DAY, this._crossServerIndividualGradeDay)));
  }

  get crossServerIndividualGradeDay(): TofflistListData {
    return this._crossServerIndividualGradeDay;
  }

  set crossServerIndividualGradeWeek(param1: TofflistListData) {
    this._crossServerIndividualGradeWeek = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_GRADE_WEEK, this._crossServerIndividualGradeWeek)));
  }

  get crossServerIndividualGradeWeek(): TofflistListData {
    return this._crossServerIndividualGradeWeek;
  }

  set crossServerIndividualGradeAccumulate(param1: TofflistListData) {
    this._crossServerIndividualGradeAccumulate = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_GRADE_ACCUMULATE, this._crossServerIndividualGradeAccumulate)));
  }

  get crossServerIndividualGradeAccumulate(): TofflistListData {
    return this._crossServerIndividualGradeAccumulate;
  }

  set crossServerIndividualExploitDay(param1: TofflistListData) {
    this._crossServerIndividualExploitDay = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_EXPLOIT_DAY, this._crossServerIndividualExploitDay)));
  }

  get crossServerIndividualExploitDay(): TofflistListData {
    return this._crossServerIndividualExploitDay;
  }

  set crossServerIndividualExploitWeek(param1: TofflistListData) {
    this._crossServerIndividualExploitWeek = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_EXPLOIT_WEEK, this._crossServerIndividualExploitWeek)));
  }

  get crossServerIndividualExploitWeek(): TofflistListData {
    return this._crossServerIndividualExploitWeek;
  }

  set crossServerIndividualExploitAccumulate(param1: TofflistListData) {
    this._crossServerIndividualExploitAccumulate = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_EXPLOIT_ACCUMULATE, this._crossServerIndividualExploitAccumulate)));
  }

  get crossServerIndividualExploitAccumulate(): TofflistListData {
    return this._crossServerIndividualExploitAccumulate;
  }

  set crossServerPersonalAchievementPointDay(param1: TofflistListData) {
    this._crossServerPersonalAchievementPointDay = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_ACHIEVEMENTPOINT_DAY, this._crossServerPersonalAchievementPointDay)));
  }

  get crossServerPersonalAchievementPointDay(): TofflistListData {
    return this._crossServerPersonalAchievementPointDay;
  }

  set crossServerPersonalAchievementPointWeek(param1: TofflistListData) {
    this._crossServerPersonalAchievementPointWeek = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_ACHIEVEMENTPOINT_WEEK, this._crossServerPersonalAchievementPointWeek)));
  }

  get crossServerPersonalAchievementPointWeek(): TofflistListData {
    return this._crossServerPersonalAchievementPointWeek;
  }

  set crossServerPersonalAchievementPoint(param1: TofflistListData) {
    this._crossServerPersonalAchievementPoint = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_ACHIEVEMENTPOINT_ACCUMULATE, this._crossServerPersonalAchievementPoint)));
  }

  get crossServerPersonalAchievementPoint(): TofflistListData {
    return this._crossServerPersonalAchievementPoint;
  }

  set crossServerPersonalCharmvalueDay(param1: TofflistListData) {
    this._crossServerPersonalCharmvalueDay = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_CHARMVALUE_DAY, this._crossServerPersonalCharmvalueDay)));
  }

  get crossServerPersonalCharmvalueDay(): TofflistListData {
    return this._crossServerPersonalCharmvalueDay;
  }

  set crossServerPersonalCharmvalueWeek(param1: TofflistListData) {
    this._crossServerPersonalCharmvalueWeek = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_CHARMVALUE_WEEK, this._crossServerPersonalCharmvalueWeek)));
  }

  get crossServerPersonalCharmvalueWeek(): TofflistListData {
    return this._crossServerPersonalCharmvalueWeek;
  }

  set crossServerPersonalCharmvalue(param1: TofflistListData) {
    this._crossServerPersonalCharmvalue = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_INDIVIDUAL_CHARMVALUE_ACCUMULATE, this._crossServerPersonalCharmvalue)));
  }

  get crossServerPersonalCharmvalue(): TofflistListData {
    return this._crossServerPersonalCharmvalue;
  }

  set crossServerConsortiaBattleAccumulate(param1: TofflistListData) {
    this._crossServerConsortiaBattleAccumulate = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_BATTLE_ACCUMULATE, this._crossServerConsortiaBattleAccumulate)));
  }

  get crossServerConsortiaBattleAccumulate(): TofflistListData {
    return this._crossServerConsortiaBattleAccumulate;
  }

  set crossServerConsortiaGradeAccumulate(param1: TofflistListData) {
    this._crossServerConsortiaGradeAccumulate = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_GRADE_ACCUMULATE, this._crossServerConsortiaGradeAccumulate)));
  }

  get crossServerConsortiaGradeAccumulate(): TofflistListData {
    return this._crossServerConsortiaGradeAccumulate;
  }

  set crossServerConsortiaAssetDay(param1: TofflistListData) {
    this._crossServerConsortiaAssetDay = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_ASSET_DAY, this._crossServerConsortiaAssetDay)));
  }

  get crossServerConsortiaAssetDay(): TofflistListData {
    return this._crossServerConsortiaAssetDay;
  }

  set crossServerConsortiaAssetWeek(param1: TofflistListData) {
    this._crossServerConsortiaAssetWeek = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_ASSET_WEEK, this._crossServerConsortiaAssetWeek)));
  }

  get crossServerConsortiaAssetWeek(): TofflistListData {
    return this._crossServerConsortiaAssetWeek;
  }

  set crossServerConsortiaAssetAccumulate(param1: TofflistListData) {
    this._crossServerConsortiaAssetAccumulate = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_ASSET_ACCUMULATE, this._crossServerConsortiaAssetAccumulate)));
  }

  get crossServerConsortiaAssetAccumulate(): TofflistListData {
    return this._crossServerConsortiaAssetAccumulate;
  }

  set crossServerConsortiaExploitDay(param1: TofflistListData) {
    this._crossServerConsortiaExploitDay = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_EXPLOIT_DAY, this._crossServerConsortiaExploitDay)));
  }

  get crossServerConsortiaExploitDay(): TofflistListData {
    return this._crossServerConsortiaExploitDay;
  }

  set crossServerConsortiaExploitWeek(param1: TofflistListData) {
    this._crossServerConsortiaExploitWeek = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_EXPLOIT_WEEK, this._crossServerConsortiaExploitWeek)));
  }

  get crossServerConsortiaExploitWeek(): TofflistListData {
    return this._crossServerConsortiaExploitWeek;
  }

  set crossServerConsortiaExploitAccumulate(param1: TofflistListData) {
    this._crossServerConsortiaExploitAccumulate = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_EXPLOIT_ACCUMULATE, this._crossServerConsortiaExploitAccumulate)));
  }

  get crossServerConsortiaExploitAccumulate(): TofflistListData {
    return this._crossServerConsortiaExploitAccumulate;
  }

  set crossServerConsortiaCharmvalueDay(param1: TofflistListData) {
    this._crossServerConsortiaCharmvalueDay = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_CHARMVALUE_DAY, this._crossServerConsortiaCharmvalueDay)));
  }

  get crossServerConsortiaCharmvalueDay(): TofflistListData {
    return this._crossServerConsortiaCharmvalueDay;
  }

  set crossServerConsortiaCharmvalueWeek(param1: TofflistListData) {
    this._crossServerConsortiaCharmvalueWeek = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_CHARMVALUE_WEEK, this._crossServerConsortiaCharmvalueWeek)));
  }

  get crossServerConsortiaCharmvalueWeek(): TofflistListData {
    return this._crossServerConsortiaCharmvalueWeek;
  }

  set crossServerConsortiaCharmvalue(param1: TofflistListData) {
    this._crossServerConsortiaCharmvalue = param1;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, this.getTofflistEventParams(TofflistEvent.TOFFLIST_CONSORTIA_CHARMVALUE_ACCUMULATE, this._crossServerConsortiaCharmvalue)));
  }

  get crossServerConsortiaCharmvalue(): TofflistListData {
    return this._crossServerConsortiaCharmvalue;
  }

  getTofflistEventParams(param1: string, param2: TofflistListData): any {
    var _loc3_: any = new Object();
    _loc3_.flag = param1;
    _loc3_.data = param2;
    return _loc3_;
  }

  set myConsortiaAuditingApplyData(param1: ConsortiaApplyInfo[]) {
    this._myConsortiaAuditingApplyData = param1;
  }

  get myConsortiaAuditingApplyData(): ConsortiaApplyInfo[] {
    return this._myConsortiaAuditingApplyData;
  }

  loadRankInfo(): void {
    var _loc1_: URLVariables = new URLVariables();
    $dset(_loc1_, "userID", PlayerManager.Instance.Self.ID);
    $dset(_loc1_, "ConsortiaID", PlayerManager.Instance.Self.ConsortiaID);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("UserRankDate.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = "";
    _loc2_.analyzer = new RankInfoAnalyz($m(this, "_loadRankCom"));
    LoaderManager.Instance.startLoad(_loc2_);
  }

  _loadRankCom(param1: RankInfoAnalyz): void {
    this.rankInfo = param1.info;
    TofflistModel._dispatcher.dispatchEvent(new TofflistEvent(TofflistEvent.RANKINFO_READY));
  }

}
$class(TofflistModel, "tofflist.TofflistModel", {
  fields(this: TofflistModel) {
    this._personalBattleAccumulate ??= null;
    this._individualGradeDay ??= null;
    this._individualGradeWeek ??= null;
    this._individualGradeAccumulate ??= null;
    this._individualExploitDay ??= null;
    this._individualExploitWeek ??= null;
    this._individualExploitAccumulate ??= null;
    this._personalAchievementPointDay ??= null;
    this._personalAchievementPointWeek ??= null;
    this._personalAchievementPoint ??= null;
    this._PersonalCharmvalueDay ??= null;
    this._PersonalCharmvalueWeek ??= null;
    this._PersonalCharmvalue ??= null;
    this._personalMatchesWeek ??= null;
    this._consortiaBattleAccumulate ??= null;
    this._consortiaGradeAccumulate ??= null;
    this._consortiaAssetDay ??= null;
    this._consortiaAssetWeek ??= null;
    this._consortiaAssetAccumulate ??= null;
    this._consortiaExploitDay ??= null;
    this._consortiaExploitWeek ??= null;
    this._consortiaExploitAccumulate ??= null;
    this._ConsortiaCharmvalueDay ??= null;
    this._ConsortiaCharmvalueWeek ??= null;
    this._ConsortiaCharmvalue ??= null;
    this._crossServerPersonalBattleAccumulate ??= null;
    this._crossServerIndividualGradeDay ??= null;
    this._crossServerIndividualGradeWeek ??= null;
    this._crossServerIndividualGradeAccumulate ??= null;
    this._crossServerIndividualExploitDay ??= null;
    this._crossServerIndividualExploitWeek ??= null;
    this._crossServerIndividualExploitAccumulate ??= null;
    this._crossServerPersonalAchievementPointDay ??= null;
    this._crossServerPersonalAchievementPointWeek ??= null;
    this._crossServerPersonalAchievementPoint ??= null;
    this._crossServerPersonalCharmvalueDay ??= null;
    this._crossServerPersonalCharmvalueWeek ??= null;
    this._crossServerPersonalCharmvalue ??= null;
    this._crossServerConsortiaBattleAccumulate ??= null;
    this._crossServerConsortiaGradeAccumulate ??= null;
    this._crossServerConsortiaAssetDay ??= null;
    this._crossServerConsortiaAssetWeek ??= null;
    this._crossServerConsortiaAssetAccumulate ??= null;
    this._crossServerConsortiaExploitDay ??= null;
    this._crossServerConsortiaExploitWeek ??= null;
    this._crossServerConsortiaExploitAccumulate ??= null;
    this._crossServerConsortiaCharmvalueDay ??= null;
    this._crossServerConsortiaCharmvalueWeek ??= null;
    this._crossServerConsortiaCharmvalue ??= null;
    this._myConsortiaAuditingApplyData ??= null;
    this.rankInfo ??= null;
  },
  describe: "v:rankInfo:tofflist.data::RankInfo;a:personalBattleAccumulate:tofflist.data::TofflistListData:readwrite;a:individualGradeDay:tofflist.data::TofflistListData:readwrite;a:individualGradeWeek:tofflist.data::TofflistListData:readwrite;a:individualGradeAccumulate:tofflist.data::TofflistListData:readwrite;a:individualExploitDay:tofflist.data::TofflistListData:readwrite;a:individualExploitWeek:tofflist.data::TofflistListData:readwrite;a:individualExploitAccumulate:tofflist.data::TofflistListData:readwrite;a:PersonalAchievementPointDay:tofflist.data::TofflistListData:readwrite;a:PersonalAchievementPointWeek:tofflist.data::TofflistListData:readwrite;a:PersonalAchievementPoint:tofflist.data::TofflistListData:readwrite;a:PersonalCharmvalueDay:tofflist.data::TofflistListData:readwrite;a:PersonalCharmvalueWeek:tofflist.data::TofflistListData:readwrite;a:PersonalCharmvalue:tofflist.data::TofflistListData:readwrite;a:personalMatchesWeek:tofflist.data::TofflistListData:readwrite;a:consortiaBattleAccumulate:tofflist.data::TofflistListData:readwrite;a:consortiaGradeAccumulate:tofflist.data::TofflistListData:readwrite;a:consortiaAssetDay:tofflist.data::TofflistListData:readwrite;a:consortiaAssetWeek:tofflist.data::TofflistListData:readwrite;a:consortiaAssetAccumulate:tofflist.data::TofflistListData:readwrite;a:consortiaExploitDay:tofflist.data::TofflistListData:readwrite;a:consortiaExploitWeek:tofflist.data::TofflistListData:readwrite;a:consortiaExploitAccumulate:tofflist.data::TofflistListData:readwrite;a:ConsortiaCharmvalueDay:tofflist.data::TofflistListData:readwrite;a:ConsortiaCharmvalueWeek:tofflist.data::TofflistListData:readwrite;a:ConsortiaCharmvalue:tofflist.data::TofflistListData:readwrite;a:crossServerPersonalBattleAccumulate:tofflist.data::TofflistListData:readwrite;a:crossServerIndividualGradeDay:tofflist.data::TofflistListData:readwrite;a:crossServerIndividualGradeWeek:tofflist.data::TofflistListData:readwrite;a:crossServerIndividualGradeAccumulate:tofflist.data::TofflistListData:readwrite;a:crossServerIndividualExploitDay:tofflist.data::TofflistListData:readwrite;a:crossServerIndividualExploitWeek:tofflist.data::TofflistListData:readwrite;a:crossServerIndividualExploitAccumulate:tofflist.data::TofflistListData:readwrite;a:crossServerPersonalAchievementPointDay:tofflist.data::TofflistListData:readwrite;a:crossServerPersonalAchievementPointWeek:tofflist.data::TofflistListData:readwrite;a:crossServerPersonalAchievementPoint:tofflist.data::TofflistListData:readwrite;a:crossServerPersonalCharmvalueDay:tofflist.data::TofflistListData:readwrite;a:crossServerPersonalCharmvalueWeek:tofflist.data::TofflistListData:readwrite;a:crossServerPersonalCharmvalue:tofflist.data::TofflistListData:readwrite;a:crossServerConsortiaBattleAccumulate:tofflist.data::TofflistListData:readwrite;a:crossServerConsortiaGradeAccumulate:tofflist.data::TofflistListData:readwrite;a:crossServerConsortiaAssetDay:tofflist.data::TofflistListData:readwrite;a:crossServerConsortiaAssetWeek:tofflist.data::TofflistListData:readwrite;a:crossServerConsortiaAssetAccumulate:tofflist.data::TofflistListData:readwrite;a:crossServerConsortiaExploitDay:tofflist.data::TofflistListData:readwrite;a:crossServerConsortiaExploitWeek:tofflist.data::TofflistListData:readwrite;a:crossServerConsortiaExploitAccumulate:tofflist.data::TofflistListData:readwrite;a:crossServerConsortiaCharmvalueDay:tofflist.data::TofflistListData:readwrite;a:crossServerConsortiaCharmvalueWeek:tofflist.data::TofflistListData:readwrite;a:crossServerConsortiaCharmvalue:tofflist.data::TofflistListData:readwrite;a:myConsortiaAuditingApplyData:__AS3__.vec::Vector.<consortion.data::ConsortiaApplyInfo>:readwrite",
});
$statics(TofflistModel, ["_firstMenuType","_secondMenuType","_thirdMenuType","_dispatcher"], () => {
  TofflistModel._firstMenuType = TofflistStairMenu.PERSONAL;
  TofflistModel._secondMenuType = TofflistTwoGradeMenu.BATTLE;
  TofflistModel._thirdMenuType = TofflistThirdClassMenu.TOTAL;
  TofflistModel._dispatcher = new EventDispatcher();
});
