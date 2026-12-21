// Gerado de `fightLib/FightLibState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $m, int } from "@ddt/flash/as3";
import { BaseStateView } from "../ddt/states/BaseStateView";
import { RoomLoadingView } from "../roomLoading/view/RoomLoadingView";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { BoxGoodsTempInfo } from "../ddt/data/box/BoxGoodsTempInfo";
import { SoundManager } from "../ddt/manager/SoundManager";
import { FightLibManager } from "../ddt/manager/FightLibManager";
import { ParticleManager } from "../par/ParticleManager";
import { PathManager } from "../ddt/manager/PathManager";
import { GameManager } from "../game/GameManager";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ChatManager } from "../ddt/manager/ChatManager";
import { MainToolBar } from "../ddt/view/MainToolBar";
import { EffortMovieClipManager } from "../ddt/manager/EffortMovieClipManager";
import { CacheSysManager } from "../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../ddt/constants/CacheConsts";
import { BossBoxManager } from "../ddt/manager/BossBoxManager";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { Step } from "../trainer/data/Step";
import { TaskManager } from "../ddt/manager/TaskManager";
import { SocketManager } from "../ddt/manager/SocketManager";
import { AcademyManager } from "../ddt/manager/AcademyManager";
import { RoomManager } from "../room/RoomManager";
import { GameInSocketOut } from "../ddt/manager/GameInSocketOut";
import { LessonType } from "./LessonType";
import { SharedManager } from "../ddt/manager/SharedManager";
import { FightLibGuideScripit } from "./script/FightLibGuideScripit";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { StateType } from "../ddt/states/StateType";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { FightLibView } from "./view/FightLibView";
import type { FightLibInfo } from "../ddt/data/fightLib/FightLibInfo";
import type { Event } from "@ddt/flash/events/Event";

export class FightLibState extends BaseStateView {
  declare _container$FightLibState: Sprite;
  declare _fightLibView: FightLibView;
  declare _roomLoading: RoomLoadingView;

  static readonly LibLevelMin: number = 15;
  static readonly GuildOne: number = 1;
  static readonly GuildTwo: number = 2;

  constructor() {
    super();
  }

  dispose(): void {
    if (this._fightLibView) {
      ObjectUtils.disposeObject(this._fightLibView);
      this._fightLibView = null;
    }
    if (this._roomLoading) {
      ObjectUtils.disposeObject(this._roomLoading);
      this._roomLoading = null;
    }
    super.dispose();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    var _loc4_: any[] = null;
    var _loc5_: FightLibInfo = null;
    var _loc6_: any[] = null;
    var _loc7_: any = null;
    var _loc8_: BoxGoodsTempInfo = null;
    super.enter(param1, param2);
    SoundManager.instance.playMusic("065");
    FightLibManager.Instance.reset();
    ParticleManager.initPartical(PathManager.FLASHSITE);
    GameManager.Instance.addEventListener(GameManager.START_LOAD, $m(this, "__startLoading"));
    this._fightLibView = ComponentFactory.Instance.creatCustomObject("fightLib.view.FightLibView");
    this.addChild(this._fightLibView);
    this._fightLibView.startup();
    ChatManager.Instance.state = ChatManager.CHAT_FIGHT_LIB;
    this.addChild(ChatManager.Instance.view);
    MainToolBar.Instance.show();
    EffortMovieClipManager.Instance.show();
    CacheSysManager.unlock(CacheConsts.ALERT_IN_FIGHT);
    CacheSysManager.getInstance().singleRelease(CacheConsts.ALERT_IN_FIGHT);
    var _loc3_: string = this.hasNeedGetAward();
    if (_loc3_ != null) {
      _loc4_ = _loc3_.split("_");
      _loc5_ = FightLibManager.Instance.getFightLibInfoByID(int(_loc4_[0]) + 1000);
      if (_loc5_ != null) {
        _loc6_ = [];
        _loc5_.difficulty = int(_loc4_[1]);
        for (_loc7_ of $each(_loc5_.getAwardItems())) {
          _loc8_ = new BoxGoodsTempInfo();
          _loc8_.IsBind = true;
          _loc8_.ItemCount = int(_loc7_.count);
          _loc8_.TemplateId = int(_loc7_.id);
          _loc6_.push(_loc8_);
        }
        BossBoxManager.instance.showFightLibAwardBox(int(_loc4_[0]) + 1000, int(_loc4_[1]), _loc6_);
      }
    }
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.VISIT_CAMPAIGN_LAB) && TaskManager.getQuestDataByID(469)) {
      SocketManager.Instance.out.sendQuestCheck(469, 1, 0);
      SocketManager.Instance.out.syncWeakStep(Step.VISIT_CAMPAIGN_LAB);
    }
    AcademyManager.Instance.showAlert();
    PlayerManager.Instance.Self.sendOverTimeListByBody();
  }

  hasNeedGetAward(): string {
    var _loc3_: string = null;
    var _loc4_: string = null;
    var _loc1_: string = PlayerManager.Instance.Self.fightLibMission;
    var _loc2_: number = 0;
    while (_loc2_ < 5) {
      _loc3_ = _loc1_.substr(_loc2_ + 20, 1);
      _loc4_ = _loc1_.substr(_loc2_ * 2 + 1, 1);
      if (int(_loc4_) < int(_loc3_)) {
        return _loc2_ + "_" + _loc4_;
      }
      _loc2_++;
    }
    return null;
  }

  fadingComplete(): void {
    super.fadingComplete();
    this.checkIfFirtEnter();
    RoomManager.Instance.reset();
    GameInSocketOut.sendCreateRoom("", 5);
  }

  showGuide1(): void {
    this._fightLibView.showGuild(FightLibState.GuildOne);
  }

  showGuide2(): void {
    this._fightLibView.showGuild(FightLibState.GuildTwo);
  }

  hideGuide(): void {
    this._fightLibView.hideGuide();
  }

  checkIfFirtEnter(): void {
    var _loc1_: FightLibInfo = FightLibManager.Instance.getFightLibInfoByID(LessonType.Measure);
    if (!_loc1_.InfoCanPlay) {
      this.startScript();
    }
    SharedManager.Instance.save();
  }

  startScript(): void {
    FightLibManager.Instance.script = new FightLibGuideScripit(this);
    FightLibManager.Instance.script.start();
  }

  __startLoading(param1: Event): void {
    ChatManager.Instance.input.faceEnabled = false;
    ChatManager.Instance.state = ChatManager.CHAT_GAME_LOADING;
    LayerManager.Instance.clearnGameDynamic();
    RoomManager.Instance.current.selfRoomPlayer.resetCharacter();
    this._roomLoading = new RoomLoadingView(GameManager.Instance.Current);
    if (this._fightLibView) {
      if (this._fightLibView.parent) {
        this._fightLibView.parent.removeChild(this._fightLibView);
      }
    }
    this.addChild(this._roomLoading);
    this.addChild(ChatManager.Instance.view);
    MainToolBar.Instance.hide();
    FightLibManager.Instance.lastInfo = null;
    FightLibManager.Instance.lastFightLibMission = null;
    FightLibManager.Instance.lastWin = false;
  }

  getBackType(): string {
    return StateType.MAIN;
  }

  getType(): string {
    return StateType.FIGHT_LIB;
  }

  leaving(param1: BaseStateView): void {
    GameManager.Instance.removeEventListener(GameManager.START_LOAD, $m(this, "__startLoading"));
    PlayerManager.Instance.Self.isUpGradeInGame = false;
    ObjectUtils.disposeObject(this._fightLibView);
    FightLibManager.Instance.lastInfo = null;
    FightLibManager.Instance.lastWin = false;
    this._fightLibView = null;
    if (this._roomLoading) {
      ObjectUtils.disposeObject(this._roomLoading);
      this._roomLoading = null;
    }
    if (param1.getType() != StateType.FIGHT_LIB_GAMEVIEW) {
      GameInSocketOut.sendGamePlayerExit();
      RoomManager.Instance.reset();
    }
    PlayerManager.Instance.Self.sendOverTimeListByBody();
  }

}
$class(FightLibState, "fightLib.FightLibState", {
  fields(this: FightLibState) {
    this._container$FightLibState ??= null;
    this._fightLibView ??= null;
    this._roomLoading ??= null;
  },
});
