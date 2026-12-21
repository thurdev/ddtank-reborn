// Gerado de `ddt/manager/AcademyManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { SimpleMessger } from "../view/academyCommon/data/SimpleMessger";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { AcademyPackageType } from "../data/socket/AcademyPackageType";
import { AcademyFrameManager } from "./AcademyFrameManager";
import { PlayerManager } from "./PlayerManager";
import { TaskManager } from "./TaskManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "./LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { StateManager } from "./StateManager";
import { StateType } from "../states/StateType";
import { SoundManager } from "./SoundManager";
import { RequestVairableCreater } from "../utils/RequestVairableCreater";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "./PathManager";
import { AcademyMemberListAnalyze } from "../data/analyze/AcademyMemberListAnalyze";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LeavePageManager } from "./LeavePageManager";
import { DateUtils } from "../../road7th/utils/DateUtils";
import { SharedManager } from "./SharedManager";
import { MessageTipManager } from "./MessageTipManager";
import { MyAcademyPlayersAnalyze } from "../data/analyze/MyAcademyPlayersAnalyze";
import { TimeManager } from "./TimeManager";
import { Event } from "@ddt/flash/events/Event";
import type { AcademyPlayerInfo } from "../data/player/AcademyPlayerInfo";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { BasePlayer } from "../data/player/BasePlayer";
import type { PlayerInfo } from "../data/player/PlayerInfo";

export class AcademyManager extends EventDispatcher {
  declare isShowRecommend: boolean;
  declare freezesDate: Date;
  declare selfIsRegister: boolean;
  declare isSelfPublishEquip: boolean;
  declare _showMessage: boolean;
  declare _recommendPlayers: AcademyPlayerInfo[];
  declare _myAcademyPlayers: DictionaryData;
  declare _messgers: SimpleMessger[];
  declare _selfDescribe: string;

  static readonly SELF_DESCRIBE: string = "selfDescribe";
  static readonly LEVEL_GAP: number = 5;
  static readonly TARGET_PLAYER_MIN_LEVEL: number = 6;
  static readonly ACADEMY_LEVEL_MIN: number = 20;
  static readonly FARM_PLAYER_MIN_LEVEL: number = 25;
  static readonly ACADEMY_LEVEL_MAX: number = 16;
  static readonly RECOMMEND_MAX_NUM: number = 3;
  static readonly GRADUATE_NUM: any[] = [1, 5, 10, 50, 99];
  static readonly MASTER: boolean = false;
  static readonly APPSHIP: boolean = true;
  static readonly ACADEMY: boolean = true;
  static readonly RECOMMEND: boolean = false;
  static readonly NONE_STATE: number = 0;
  static readonly APPRENTICE_STATE: number = 1;
  static readonly MASTER_STATE: number = 2;
  static readonly MASTER_FULL_STATE: number = 3;
  static _instance: AcademyManager = null;

  constructor() {
    super();
    $init(this);
  }

  static get Instance(): AcademyManager {
    if (AcademyManager._instance == null) {
      AcademyManager._instance = new AcademyManager();
    }
    return AcademyManager._instance;
  }

  setup(): void {
    this.initEvent();
    this._messgers = [];
  }

  initEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.APPRENTICE_SYSTEM_ANSWER, $m(this, "__apprenticeSystemAnswer"));
  }

  __apprenticeSystemAnswer(param1: CrazyTankSocketEvent): void {
    var _loc3_: number = 0;
    var _loc4_: string = null;
    var _loc5_: string = null;
    var _loc6_: number = 0;
    var _loc7_: string = null;
    var _loc8_: string = null;
    var _loc9_: number = 0;
    var _loc10_: number = 0;
    var _loc11_: number = 0;
    var _loc12_: string = null;
    var _loc13_: number = 0;
    var _loc14_: string = null;
    var _loc15_: string = null;
    var _loc16_: boolean = false;
    var _loc2_: number = param1.pkg.readByte();
    switch (_loc2_) {
      case AcademyPackageType.ACADEMY_FOR_APPRENTICE:
        _loc3_ = param1.pkg.readInt();
        _loc4_ = param1.pkg.readUTF();
        _loc5_ = param1.pkg.readUTF();
        AcademyFrameManager.Instance.showAcademyAnswerMasterFrame(_loc3_, _loc4_, _loc5_);
        break;
      case AcademyPackageType.ACADEMY_FOR_MASTER:
        _loc6_ = param1.pkg.readInt();
        _loc7_ = param1.pkg.readUTF();
        _loc8_ = param1.pkg.readUTF();
        if (PlayerManager.Instance.Self.apprenticeshipState == AcademyManager.APPRENTICE_STATE) {
          return;
        }
        AcademyFrameManager.Instance.showAcademyAnswerApprenticeFrame(_loc6_, _loc7_, _loc8_);
        break;
      case AcademyPackageType.UPDATE_APP_STATES:
        PlayerManager.Instance.Self.apprenticeshipState = param1.pkg.readInt();
        PlayerManager.Instance.Self.masterID = param1.pkg.readInt();
        PlayerManager.Instance.Self.setMasterOrApprentices(param1.pkg.readUTF());
        _loc9_ = param1.pkg.readInt();
        PlayerManager.Instance.Self.graduatesCount = param1.pkg.readInt();
        PlayerManager.Instance.Self.honourOfMaster = param1.pkg.readUTF();
        PlayerManager.Instance.Self.freezesDate = param1.pkg.readDate();
        if (this._myAcademyPlayers && _loc9_ != -1) {
          this._myAcademyPlayers.remove(_loc9_);
        }
        if (this._myAcademyPlayers && PlayerManager.Instance.Self.apprenticeshipState == AcademyManager.NONE_STATE) {
          this._myAcademyPlayers.clear();
        }
        if (PlayerManager.Instance.Self.apprenticeshipState != AcademyManager.NONE_STATE) {
          TaskManager.requestCanAcceptTask();
        }
        break;
      case AcademyPackageType.APPRENTICE_GRADUTE:
        _loc10_ = param1.pkg.readInt();
        _loc11_ = param1.pkg.readInt();
        _loc12_ = param1.pkg.readUTF();
        if (_loc10_ == 0) {
          AcademyFrameManager.Instance.showApprenticeGraduate();
        }
        else if (_loc10_ == 1) {
          AcademyFrameManager.Instance.showMasterGraduate(_loc12_);
        }
        break;
      case AcademyPackageType.APPRENTICE_CONFIRM:
      case AcademyPackageType.MASTER_CONFIRM:
        _loc13_ = param1.pkg.readInt();
        _loc14_ = param1.pkg.readUTF();
        break;
      case AcademyPackageType.APPRENTICESHIPSYSTEM_ALERT:
        _loc15_ = param1.pkg.readUTF();
        _loc16_ = param1.pkg.readBoolean();
        this.academyAlert(_loc15_, _loc16_);
    }
  }

  academyAlert(param1: string, param2: boolean): void {
    var _loc3_: BaseAlerFrame = null;
    if (param2) {
      AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), param1, LanguageMgr.GetTranslation("ok"), "", false, false, false, LayerManager.ALPHA_BLOCKGOUND).addEventListener(FrameEvent.RESPONSE, $m(this, "__onCancel"));
    }
    else if (!this.isFighting()) {
      _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), param1, LanguageMgr.GetTranslation("ddt.manager.AcademyManager.alertSubmit"), "", false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    }
    else if (StateManager.currentStateType == StateType.HOT_SPRING_ROOM || StateManager.currentStateType == StateType.CHURCH_ROOM) {
      AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), param1, LanguageMgr.GetTranslation("ok"), "", false, false, false, LayerManager.ALPHA_BLOCKGOUND).addEventListener(FrameEvent.RESPONSE, $m(this, "__onCancel"));
    }
  }

  __onCancel(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    ($as(param1.currentTarget, BaseAlerFrame)).dispose();
  }

  __frameEvent(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    ($as(param1.currentTarget, BaseAlerFrame)).dispose();
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        StateManager.setState(StateType.ACADEMY_REGISTRATION);
    }
  }

  loadAcademyMemberList(param1: Function, param2: boolean = true, param3: boolean = false, param4: number = 1, param5: string = "", param6: number = 0, param7: boolean = true, param8: boolean = false): void {
    param4 |= 0; param6 |= 0;
    var _loc9_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc9_, "requestType", param2);
    $dset(_loc9_, "appshipStateType", param3);
    $dset(_loc9_, "page", param4);
    $dset(_loc9_, "name", param5);
    $dset(_loc9_, "Grade", param6);
    $dset(_loc9_, "sex", param7);
    $dset(_loc9_, "isReturnSelf", param8);
    var _loc10_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ApprenticeshipClubList.ashx"), BaseLoader.REQUEST_LOADER, _loc9_);
    _loc10_.loadErrorMessage = LanguageMgr.GetTranslation("civil.frame.CivilRegisterFrame.infoError");
    _loc10_.analyzer = new AcademyMemberListAnalyze(param1);
    LoaderManager.Instance.startLoad(_loc10_);
  }

  __onLoadError(param1: LoaderEvent): void {
    var _loc2_: string = param1.loader.loadErrorMessage;
    if (param1.loader.analyzer) {
      _loc2_ = param1.loader.loadErrorMessage + "\n" + param1.loader.analyzer.message;
    }
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("aler"), param1.loader.loadErrorMessage, LanguageMgr.GetTranslation("tank.view.bagII.baglocked.sure"));
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  __onAlertResponse(param1: FrameEvent): void {
    param1.currentTarget.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
    LeavePageManager.leaveToLoginPath();
  }

  recommend(): void {
    if (this.isOpenSpace(PlayerManager.Instance.Self) || !this.isRecommend()) {
      return;
    }
    if (!DateUtils.isToday(new Date(PlayerManager.Instance.Self.LastDate)) || !SharedManager.Instance.isRecommend) {
      this._showMessage = false;
      if (PlayerManager.Instance.Self.Grade < AcademyManager.ACADEMY_LEVEL_MIN) {
        this.loadAcademyMemberList($m(this, "__recommendPlayersComplete"), AcademyManager.RECOMMEND, AcademyManager.MASTER, 1, "", PlayerManager.Instance.Self.Grade, PlayerManager.Instance.Self.Sex);
      }
      else {
        this.loadAcademyMemberList($m(this, "__recommendPlayersComplete"), AcademyManager.RECOMMEND, AcademyManager.APPSHIP, 1, "", PlayerManager.Instance.Self.Grade, PlayerManager.Instance.Self.Sex);
      }
    }
  }

  recommends(): void {
    if (this.isOpenSpace(PlayerManager.Instance.Self)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.manager.AcademyManager.warning8"));
      return;
    }
    this._showMessage = true;
    if (PlayerManager.Instance.Self.Grade < AcademyManager.ACADEMY_LEVEL_MIN) {
      this.loadAcademyMemberList($m(this, "__recommendPlayersComplete"), AcademyManager.RECOMMEND, AcademyManager.MASTER, 1, "", PlayerManager.Instance.Self.Grade, PlayerManager.Instance.Self.Sex);
    }
    else {
      this.loadAcademyMemberList($m(this, "__recommendPlayersComplete"), AcademyManager.RECOMMEND, AcademyManager.APPSHIP, 1, "", PlayerManager.Instance.Self.Grade, PlayerManager.Instance.Self.Sex);
    }
  }

  __recommendPlayersComplete(param1: AcademyMemberListAnalyze): void {
    this._recommendPlayers = param1.academyMemberList;
    if (this._recommendPlayers.length >= 3) {
      if (PlayerManager.Instance.Self.Grade < AcademyManager.ACADEMY_LEVEL_MIN) {
        AcademyFrameManager.Instance.showAcademyApprenticeMainFrame();
      }
      else {
        AcademyFrameManager.Instance.showAcademyMasterMainFrame();
      }
    }
    else if (this._showMessage) {
      if (PlayerManager.Instance.Self.Grade >= AcademyManager.ACADEMY_LEVEL_MIN) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.data.analyze.AcademyMemberListAnalyze.info"));
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.data.analyze.AcademyMemberListAnalyze.infoI"));
      }
    }
    this.isShowRecommend = false;
  }

  get recommendPlayers(): AcademyPlayerInfo[] {
    return this._recommendPlayers;
  }

  get myAcademyPlayers(): DictionaryData {
    return this._myAcademyPlayers;
  }

  myAcademy(): void {
    var _loc1_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc1_, "RelationshipID", PlayerManager.Instance.Self.masterID);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("UserApprenticeshipInfoList.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.data.analyze.MyAcademyPlayersAnalyze");
    _loc2_.analyzer = new MyAcademyPlayersAnalyze($m(this, "__myAcademyPlayersComplete"));
    _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    LoaderManager.Instance.startLoad(_loc2_);
  }

  __myAcademyPlayersComplete(param1: MyAcademyPlayersAnalyze): void {
    this._myAcademyPlayers = param1.myAcademyPlayers;
    if (this._myAcademyPlayers.length == 0) {
      return;
    }
    if (PlayerManager.Instance.Self.Grade < AcademyManager.ACADEMY_LEVEL_MIN) {
      AcademyFrameManager.Instance.showMyAcademyApprenticeFrame();
    }
    else {
      AcademyFrameManager.Instance.showMyAcademyMasterFrame();
    }
  }

  compareState(param1: BasePlayer, param2: PlayerInfo): boolean {
    if (this.isOpenSpace(param1)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.manager.AcademyManager.warning7"));
      return false;
    }
    if (this.isOpenSpace(param2)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.manager.AcademyManager.warning8"));
      return false;
    }
    if (param2.Grade < AcademyManager.TARGET_PLAYER_MIN_LEVEL) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.manager.AcademyManager.warning6"));
      return false;
    }
    if (param1.Grade < AcademyManager.TARGET_PLAYER_MIN_LEVEL) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.manager.AcademyManager.warningII"));
      return false;
    }
    if (param2.apprenticeshipState == AcademyManager.APPRENTICE_STATE) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.manager.AcademyManager.WarningApprenticeState"));
      return false;
    }
    if (param2.apprenticeshipState == AcademyManager.MASTER_FULL_STATE) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.manager.AcademyManager.WarningMasterFullState"));
      return false;
    }
    if (param2.Grade >= AcademyManager.ACADEMY_LEVEL_MIN) {
      if (param1.Grade >= AcademyManager.ACADEMY_LEVEL_MIN) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.manager.AcademyManager.warningIII"));
        return false;
      }
      if (param2.Grade - param1.Grade >= AcademyManager.LEVEL_GAP) {
        return true;
      }
      if (param2.Grade - param1.Grade < AcademyManager.LEVEL_GAP) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.manager.AcademyManager.warning"));
        return false;
      }
    }
    else {
      if (param1.Grade < AcademyManager.ACADEMY_LEVEL_MIN) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.manager.AcademyManager.warningIIII"));
        return false;
      }
      if (param1.Grade - param2.Grade >= AcademyManager.LEVEL_GAP) {
        return true;
      }
      if (param1.Grade - param2.Grade < AcademyManager.LEVEL_GAP) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.manager.AcademyManager.warningI"));
        return false;
      }
    }
    return false;
  }

  gotoAcademyState(): void {
    var _loc1_: BaseAlerFrame = null;
    if (StateManager.currentStateType == StateType.MATCH_ROOM || StateManager.currentStateType == StateType.MISSION_ROOM || StateManager.currentStateType == StateType.DUNGEON_ROOM || StateManager.currentStateType == StateType.FRESHMAN_ROOM) {
      _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("ddt.manager.AcademyManager.warning10"), LanguageMgr.GetTranslation("ok"), "", false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    }
    else {
      StateManager.setState(StateType.ACADEMY_REGISTRATION);
    }
  }

  __onResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    ($as(param1.currentTarget, BaseAlerFrame)).dispose();
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        StateManager.setState(StateType.ACADEMY_REGISTRATION);
    }
  }

  getMasterHonorLevel(param1: number): number {
    param1 |= 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    while (_loc3_ < AcademyManager.GRADUATE_NUM.length) {
      if (param1 >= AcademyManager.GRADUATE_NUM[_loc3_]) {
        _loc2_++;
      }
      _loc3_++;
    }
    return _loc2_;
  }

  isFreezes(param1: boolean): boolean {
    var _loc2_: Date = TimeManager.Instance.serverDate;
    if (PlayerManager.Instance.Self.freezesDate > _loc2_) {
      if (param1) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.manager.academyManager.Freezes"));
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.manager.academyManager.FreezesII"));
      }
      return false;
    }
    return true;
  }

  set messgers(param1: SimpleMessger[]) {
    this._messgers = param1;
  }

  get messgers(): SimpleMessger[] {
    return this._messgers;
  }

  showAlert(): void {
    while (this.messgers.length != 0) {
      if (this.messgers[0] && this.messgers[0].type == SimpleMessger.ANSWER_APPRENTICE) {
        AcademyFrameManager.Instance.showAcademyAnswerApprenticeFrame(this.messgers[0].id, this.messgers[0].name, this.messgers[0].messger);
      }
      else {
        AcademyFrameManager.Instance.showAcademyAnswerMasterFrame(this.messgers[0].id, this.messgers[0].name, this.messgers[0].messger);
      }
      this.messgers.shift();
    }
  }

  isFighting(): boolean {
    if (StateManager.currentStateType != StateType.FIGHT_LIB_GAMEVIEW && StateManager.currentStateType != StateType.FIGHTING && StateManager.currentStateType != StateType.HOT_SPRING_ROOM && StateManager.currentStateType != StateType.CHURCH_ROOM && StateManager.currentStateType != StateType.LITTLEGAME) {
      return false;
    }
    return true;
  }

  isRecommend(): boolean {
    return AcademyManager.Instance.isShowRecommend && !SharedManager.Instance.isRecommend && PlayerManager.Instance.Self.Grade > AcademyManager.TARGET_PLAYER_MIN_LEVEL && (PlayerManager.Instance.Self.apprenticeshipState == AcademyManager.NONE_STATE || PlayerManager.Instance.Self.apprenticeshipState == AcademyManager.MASTER_STATE);
  }

  isOpenSpace(param1: BasePlayer): boolean {
    return param1.Grade < AcademyManager.ACADEMY_LEVEL_MIN && param1.Grade > AcademyManager.ACADEMY_LEVEL_MAX;
  }

  get selfDescribe(): string {
    return this._selfDescribe;
  }

  set selfDescribe(param1: string) {
    this._selfDescribe = param1;
    this.dispatchEvent(new Event(AcademyManager.SELF_DESCRIBE));
  }

}
$class(AcademyManager, "ddt.manager.AcademyManager", {
  fields(this: AcademyManager) {
    this.isShowRecommend = true;
    this.freezesDate ??= null;
    this.selfIsRegister ??= false;
    this.isSelfPublishEquip ??= false;
    this._showMessage = true;
    this._recommendPlayers ??= null;
    this._myAcademyPlayers ??= null;
    this._messgers ??= null;
    this._selfDescribe ??= null;
  },
  describe: "v:isShowRecommend:Boolean;v:freezesDate:Date;v:selfIsRegister:Boolean;v:isSelfPublishEquip:Boolean;a:recommendPlayers:__AS3__.vec::Vector.<ddt.data.player::AcademyPlayerInfo>:readonly;a:myAcademyPlayers:road7th.data::DictionaryData:readonly;a:messgers:__AS3__.vec::Vector.<ddt.view.academyCommon.data::SimpleMessger>:readwrite;a:selfDescribe:String:readwrite",
});
