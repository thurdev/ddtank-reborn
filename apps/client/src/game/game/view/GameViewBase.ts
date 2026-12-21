// Gerado de `game/view/GameViewBase.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $is, $keys, $m, int } from "@ddt/flash/as3";
import { BaseStateView } from "../../ddt/states/BaseStateView";
import { SpringArrowView } from "./SpringArrowView";
import { PlayerStateContainer } from "./propContainer/PlayerStateContainer";
import { LeftPlayerCartoonView } from "./LeftPlayerCartoonView";
import { DungeonHelpView } from "./DungeonHelpView";
import { FightControlBar } from "./control/FightControlBar";
import { VaneView } from "./VaneView";
import { PlayerThumbnailController } from "./playerThumbnail/PlayerThumbnailController";
import { MapView } from "./map/MapView";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { GameLocalPlayer } from "../objects/GameLocalPlayer";
import { SelfMarkBar } from "./SelfMarkBar";
import { BitmapManager } from "../../ddt/manager/BitmapManager";
import { DungeonInfoView } from "./DungeonInfoView";
import { RoomManager } from "../../room/RoomManager";
import { Living } from "../model/Living";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { GameManager } from "../GameManager";
import { MainToolBar } from "../../ddt/view/MainToolBar";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ChatBugleView } from "../../ddt/view/chat/ChatBugleView";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { Player } from "../model/Player";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { DirectionMovingAnimation } from "../animations/DirectionMovingAnimation";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { WeakGuildManager } from "../../trainer/controller/WeakGuildManager";
import { DungeonInfoEvent } from "../../ddt/events/DungeonInfoEvent";
import { GameEvent } from "../../ddt/events/GameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Step } from "../../trainer/data/Step";
import { setTimeout } from "@ddt/flash/utils/functions";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { MovieClipWrapper } from "../../road7th/utils/MovieClipWrapper";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { SoundTransform } from "@ddt/flash/media/SoundTransform";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { DisplayPool } from "../../com/pickgliss/utils/DisplayPool";
import { PlayerInfoViewControl } from "../../bagAndInfo/info/PlayerInfoViewControl";
import { IMEManager } from "../../ddt/manager/IMEManager";
import { MenoryUtil } from "../../ddt/utils/MenoryUtil";
import { GamePlayer } from "../objects/GamePlayer";
import { ViewEachPlayerAction } from "../actions/ViewEachPlayerAction";
import { StringObject } from "../../road7th/data/StringObject";
import { BuffManager } from "../../ddt/manager/BuffManager";
import { BuffType } from "../../ddt/data/BuffType";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { TurnedLiving } from "../model/TurnedLiving";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { NewHandGuideManager } from "../../trainer/controller/NewHandGuideManager";
import { LiveState } from "./control/LiveState";
import { RoomInfo } from "../../room/model/RoomInfo";
import type { ControlState } from "./control/ControlState";
import type { GameInfo } from "../model/GameInfo";
import type { SelfBuffBar } from "./buff/SelfBuffBar";
import type { FightAchievBar } from "./FightAchievBar";
import type { Point } from "@ddt/flash/geom/Point";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { MissionInfo } from "../../ddt/data/map/MissionInfo";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { GameLiving } from "../objects/GameLiving";
import type { RoomPlayer } from "../../room/model/RoomPlayer";
import type { LocalPlayer } from "../model/LocalPlayer";
import type { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";

export class GameViewBase extends BaseStateView {
  declare _arrowLeft: SpringArrowView;
  declare _arrowRight: SpringArrowView;
  declare _arrowUp: SpringArrowView;
  declare _arrowDown: SpringArrowView;
  declare _selfUsedProp: PlayerStateContainer;
  declare _leftPlayerView: LeftPlayerCartoonView;
  declare _missionHelp: DungeonHelpView;
  declare _fightControlBar: FightControlBar;
  declare _cs: ControlState;
  declare _vane: VaneView;
  declare _playerThumbnailLController: PlayerThumbnailController;
  declare _map: MapView;
  declare _players: Dictionary;
  declare _gameInfo: GameInfo;
  declare _selfGamePlayer: GameLocalPlayer;
  declare _selfBuffBar: SelfBuffBar;
  declare _selfMarkBar: SelfMarkBar;
  declare _achievBar: FightAchievBar;
  declare _exitRoomTypeArray: any[];
  declare _bitmapMgr: BitmapManager;
  declare _barrier: DungeonInfoView;
  declare GUIDEID: number;
  declare _barrierVisible: boolean;

  constructor() {
    super();
  }

  prepare(): void {
    super.prepare();
  }

  fadingComplete(): void {
    super.fadingComplete();
    if (this._barrierVisible) {
      this.drawMissionInfo();
    }
    if (!RoomManager.Instance.current.selfRoomPlayer.isViewer) {
      this._cs = this._fightControlBar.setState(FightControlBar.LIVE);
    }
  }

  enter(param1: BaseStateView, param2: any = null): void {
    var _loc3_: Living = null;
    super.enter(param1, param2);
    this._bitmapMgr = BitmapManager.getBitmapMgr("GameView");
    SharedManager.Instance.propTransparent = false;
    this._gameInfo = GameManager.Instance.Current;
    MainToolBar.Instance.hide();
    LayerManager.Instance.clearnStageDynamic();
    ChatBugleView.instance.hide();
    PlayerManager.Instance.Self.TempBag.clearnAll();
    GameManager.Instance.Current.selfGamePlayer.petSkillEnabled = true;
    for (_loc3_ of $each(this._gameInfo.livings)) {
      if ($is(_loc3_, Player)) {
        (_loc3_ as Player).isUpGrade = false;
        (_loc3_ as Player).LockState = false;
      }
    }
    this._map = this.newMap();
    this._map.gameView = this;
    this._map.x = this._map.y = 0;
    this.addChild(this._map);
    this._map.smallMap.x = StageReferance.stageWidth - this._map.smallMap.width - 1;
    this._map.smallMap.enableExit = this._exitRoomTypeArray.indexOf(this._gameInfo.roomType) == -1;
    this.addChild(this._map.smallMap);
    this._map.smallMap.hideSpliter();
    this._selfMarkBar = new SelfMarkBar(GameManager.Instance.Current.selfGamePlayer, this);
    this._selfMarkBar.x = 500;
    this._selfMarkBar.y = 79;
    this._fightControlBar = new FightControlBar(this._gameInfo.selfGamePlayer, this);
    GameManager.Instance.Current.selfGamePlayer.addEventListener(LivingEvent.DIE, $m(this, "__selfDie"));
    this._leftPlayerView = new LeftPlayerCartoonView();
    this._vane = new VaneView();
    this._vane.setUpCenter(446, 0);
    this.addChild(this._vane);
    SoundManager.instance.playGameBackMusic(this._map.info.BackMusic);
    this._arrowUp = new SpringArrowView(DirectionMovingAnimation.UP, this._map);
    this._arrowDown = new SpringArrowView(DirectionMovingAnimation.DOWN, this._map);
    this._arrowLeft = new SpringArrowView(DirectionMovingAnimation.RIGHT, this._map);
    this._arrowRight = new SpringArrowView(DirectionMovingAnimation.LEFT, this._map);
    this.addChild(this._arrowUp);
    this.addChild(this._arrowDown);
    this.addChild(this._arrowLeft);
    this.addChild(this._arrowRight);
    this._selfBuffBar = ComponentFactory.Instance.creatCustomObject("SelfBuffBar", [this, this._arrowDown]);
    this.addChildAt(this._selfBuffBar, this.numChildren - 1);
    this._players = new Dictionary();
    this._playerThumbnailLController = new PlayerThumbnailController(this._gameInfo);
    var _loc4_: Point = ComponentFactory.Instance.creatCustomObject("asset.game.ThumbnailLPos");
    this._playerThumbnailLController.x = _loc4_.x;
    this._playerThumbnailLController.y = _loc4_.y;
    this.addChildAt(this._playerThumbnailLController, this.getChildIndex(this._map.smallMap));
    SharedManager.Instance.addEventListener(Event.CHANGE, $m(this, "__soundChange"));
    this.__soundChange(null);
    this.setupGameData();
    ChatManager.Instance.state = ChatManager.CHAT_GAME_STATE;
    this.addChild(ChatManager.Instance.view);
    if (WeakGuildManager.Instance.switchUserGuide) {
      this.loadWeakGuild();
    }
    this.defaultForbidDragFocus();
    this.initEvent();
  }

  __selfDie(param1: LivingEvent): void {
    var _loc4_: Living = null;
    var _loc2_: Living = $as(param1.currentTarget, Living);
    var _loc3_: DictionaryData = this._gameInfo.findTeam(_loc2_.team);
    for (_loc4_ of $each(_loc3_)) {
      if (_loc4_.isLiving) {
        this._fightControlBar.setState(FightControlBar.SOUL);
        return;
      }
    }
  }

  drawMissionInfo(): void {
    if (this._gameInfo.roomType >= 2 && this._gameInfo.roomType != 5) {
      this._map.smallMap.titleBar.addEventListener(DungeonInfoEvent.DungeonHelpChanged, $m(this, "__dungeonVisibleChanged"));
      this._barrier = new DungeonInfoView(this._map.smallMap.titleBar.turnButton, this);
      this._barrier.addEventListener(GameEvent.DungeonHelpVisibleChanged, $m(this, "__dungeonHelpChanged"));
      this._barrier.addEventListener(GameEvent.UPDATE_SMALLMAPVIEW, $m(this, "__updateSmallMapView"));
      this._missionHelp = new DungeonHelpView(this._map.smallMap.titleBar.turnButton, this._barrier, this);
      this.addChild(this._missionHelp);
      this._barrier.open();
    }
  }

  __updateSmallMapView(param1: GameEvent): void {
    var _loc2_: MissionInfo = GameManager.Instance.Current.missionInfo;
    if (_loc2_.currentValue1 != -1 && _loc2_.totalValue1 > 0) {
      this._map.smallMap.setBarrier(_loc2_.currentValue1, _loc2_.totalValue1);
    }
  }

  __dungeonHelpChanged(param1: GameEvent): void {
    var _loc2_: Rectangle = null;
    if (this._missionHelp) {
      if (param1.data) {
        if (this._missionHelp.opened) {
          _loc2_ = this._barrier.getBounds(this);
          _loc2_.height = 1;
          _loc2_.width = 1;
          this._missionHelp.close(_loc2_);
        }
        else {
          this._missionHelp.open();
        }
      }
      else if (this._missionHelp.opened) {
        _loc2_ = this._map.smallMap.titleBar.turnButton.getBounds(this);
        this._missionHelp.close(_loc2_);
      }
    }
  }

  __dungeonVisibleChanged(param1: DungeonInfoEvent): void {
    if (this._barrier && this._barrierVisible) {
      if (this._barrier.parent) {
        this._barrier.close();
      }
      else {
        this._barrier.open();
      }
    }
  }

  __onMissonHelpClick(param1: MouseEvent): void {
    StageReferance.stage.focus = this._map;
  }

  __rightPropThreeSkillClick(param1: Event): void {
    this.useThreeSkill();
  }

  __selfPropThreeClick(param1: Event): void {
    this.useThreeSkill();
  }

  useThreeSkill(): void {
  }

  initEvent(): void {
  }

  loadWeakGuild(): void {
    this._vane.visible = PlayerManager.Instance.Self.IsWeakGuildFinish(Step.VANE_OPEN);
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.VANE_OPEN) && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.VANE_SHOW)) {
      setTimeout($m(this, "propOpenShow"), 2000, "asset.trainer.openVane");
      SocketManager.Instance.out.syncWeakStep(Step.VANE_SHOW);
    }
  }

  propOpenShow(param1: string): void {
    var _loc2_: MovieClipWrapper = new MovieClipWrapper(ClassUtils.CreatInstance(param1), true, true);
    LayerManager.Instance.addToLayer(_loc2_.movie, LayerManager.GAME_UI_LAYER, false);
  }

  newMap(): MapView {
    if (this._map) {
      throw new Error(LanguageMgr.GetTranslation("tank.game.mapGenerated"));
    }
    return new MapView(this._gameInfo, this._gameInfo.loaderMap);
  }

  __soundChange(param1: Event): void {
    var _loc2_: SoundTransform = new SoundTransform();
    if (SharedManager.Instance.allowSound) {
      _loc2_.volume = SharedManager.Instance.soundVolumn / 100;
      this.soundTransform = _loc2_;
    }
    else {
      _loc2_.volume = 0;
      this.soundTransform = _loc2_;
    }
  }

  restoreSmallMap(): void {
    this._map.smallMap.restore();
  }

  disposeUI(): void {
    if (this._missionHelp) {
      this._missionHelp.removeEventListener(MouseEvent.CLICK, $m(this, "__onMissonHelpClick"));
      ObjectUtils.disposeObject(this._missionHelp);
      this._missionHelp = null;
    }
    if (this._arrowDown) {
      this._arrowDown.dispose();
    }
    if (this._arrowUp) {
      this._arrowUp.dispose();
    }
    if (this._arrowLeft) {
      this._arrowLeft.dispose();
    }
    if (this._arrowRight) {
      this._arrowRight.dispose();
    }
    this._arrowDown = null;
    this._arrowLeft = null;
    this._arrowRight = null;
    this._arrowUp = null;
    ObjectUtils.disposeObject(this._achievBar);
    this._achievBar = null;
    if (this._playerThumbnailLController) {
      this._playerThumbnailLController.dispose();
    }
    this._playerThumbnailLController = null;
    ObjectUtils.disposeObject(this._selfUsedProp);
    this._selfUsedProp = null;
    if (this._leftPlayerView) {
      this._leftPlayerView.dispose();
    }
    this._leftPlayerView = null;
    this._cs = null;
    ObjectUtils.disposeObject(this._fightControlBar);
    this._fightControlBar = null;
    ObjectUtils.disposeObject(this._selfMarkBar);
    this._selfMarkBar = null;
    ObjectUtils.disposeObject(this._selfBuffBar);
    this._selfBuffBar = null;
    if (this._vane) {
      this._vane.dispose();
      this._vane = null;
    }
    DisplayPool.Instance.clearAll();
  }

  leaving(param1: BaseStateView): void {
    super.leaving(param1);
    this.disposeUI();
    this.removeGameData();
    ObjectUtils.disposeObject(this._bitmapMgr);
    this._bitmapMgr = null;
    this._map.smallMap.titleBar.removeEventListener(DungeonInfoEvent.DungeonHelpChanged, $m(this, "__dungeonVisibleChanged"));
    PlayerInfoViewControl.clearView();
    LayerManager.Instance.clearnGameDynamic();
    this.removeChild(this._map);
    this._map.dispose();
    this._map = null;
    SharedManager.Instance.removeEventListener(Event.CHANGE, $m(this, "__soundChange"));
    ObjectUtils.disposeObject(this._missionHelp);
    this._missionHelp = null;
    GameManager.Instance.Current.selfGamePlayer.removeEventListener(LivingEvent.DIE, $m(this, "__selfDie"));
    IMEManager.enable();
    while (this.numChildren > 0) {
      this.removeChildAt(0);
    }
    MenoryUtil.clearMenory();
    if (this._barrier) {
      this._barrier.removeEventListener(GameEvent.DungeonHelpVisibleChanged, $m(this, "__dungeonHelpChanged"));
      this._barrier.removeEventListener(GameEvent.UPDATE_SMALLMAPVIEW, $m(this, "__updateSmallMapView"));
      ObjectUtils.disposeObject(this._barrier);
      this._barrier = null;
    }
  }

  setupGameData(): void {
    var _loc2_: Living = null;
    var _loc3_: GameLiving = null;
    var _loc4_: Player = null;
    var _loc5_: RoomPlayer = null;
    var _loc6_: any = null;
    var _loc1_: any[] = new Array();
    for (_loc2_ of $each(this._gameInfo.livings)) {
      if ($is(_loc2_, Player)) {
        _loc4_ = $as(_loc2_, Player);
        _loc5_ = RoomManager.Instance.current.findPlayerByID(_loc4_.playerInfo.ID);
        if (_loc4_.isSelf) {
          _loc3_ = new GameLocalPlayer(this._gameInfo.selfGamePlayer, _loc4_.character, _loc4_.movie);
          this._selfGamePlayer = $as(_loc3_, GameLocalPlayer);
        }
        else {
          _loc3_ = new GamePlayer(_loc4_, _loc4_.character, _loc4_.movie);
        }
        if (_loc4_.movie) {
          _loc4_.movie.setDefaultAction(_loc4_.movie.standAction);
          _loc4_.movie.doAction(_loc4_.movie.standAction);
        }
        for (_loc6_ of $keys(_loc4_.outProperty)) {
          this.setProperty(_loc3_, _loc6_, _loc4_.outProperty.get(_loc6_));
        }
        _loc1_.push(_loc3_);
        this._map.addPhysical(_loc3_);
        this._players.set(_loc2_, _loc3_);
      }
    }
    this._map.wind = GameManager.Instance.Current.wind;
    this._map.currentTurn = 1;
    this._vane.initialize();
    this._vane.update(this._map.wind);
    this._map.act(new ViewEachPlayerAction(this._map, _loc1_));
  }

  setProperty(param1: GameLiving, param2: string, param3: string): void {
    var _loc5_: number = 0;
    var _loc6_: boolean = false;
    var _loc7_: Living = null;
    var _loc4_: StringObject = new StringObject(param3);
    switch (param2) {
      case "system":
        if (param1) {
          _loc5_ = 0;
          _loc6_ = _loc4_.getBoolean();
          _loc7_ = param1.info;
          _loc7_.LockType = _loc5_;
          _loc7_.LockState = _loc6_;
          if (param1.info.isSelf) {
            GameManager.Instance.Current.selfGamePlayer.lockDeputyWeapon = _loc6_;
            GameManager.Instance.Current.selfGamePlayer.lockFly = _loc6_;
            GameManager.Instance.Current.selfGamePlayer.lockSpellKill = _loc6_;
            GameManager.Instance.Current.selfGamePlayer.rightPropEnabled = !_loc6_;
            GameManager.Instance.Current.selfGamePlayer.customPropEnabled = !_loc6_;
            GameManager.Instance.Current.selfGamePlayer.petSkillEnabled = !_loc6_;
          }
        }
        break;
      case "systemII":
        if (param1) {
          _loc5_ = 0;
          _loc6_ = _loc4_.getBoolean();
          _loc7_ = param1.info;
          if (param1.info.isSelf) {
            GameManager.Instance.Current.selfGamePlayer.lockFly = _loc6_;
            GameManager.Instance.Current.selfGamePlayer.lockDeputyWeapon = _loc6_;
            GameManager.Instance.Current.selfGamePlayer.petSkillEnabled = !_loc6_;
          }
        }
        break;
      case "propzxc":
        if (param1) {
          _loc5_ = 3;
          _loc6_ = _loc4_.getBoolean();
          _loc7_ = param1.info;
          _loc7_.LockType = _loc5_;
          _loc7_.LockState = _loc6_;
          if (param1.info.isSelf) {
            GameManager.Instance.Current.selfGamePlayer.customPropEnabled = _loc6_;
          }
        }
        break;
      case "silencedSpecial":
        if (param1) {
          _loc5_ = 3;
          _loc6_ = _loc4_.getBoolean();
          _loc7_ = param1.info;
          _loc7_.LockType = _loc5_;
          _loc7_.LockState = _loc6_;
          if (param1.info.isSelf) {
            GameManager.Instance.Current.selfGamePlayer.lockFly = _loc6_;
            GameManager.Instance.Current.selfGamePlayer.lockDeputyWeapon = _loc6_;
            GameManager.Instance.Current.selfGamePlayer.lockSpellKill = _loc6_;
            GameManager.Instance.Current.selfGamePlayer.rightPropEnabled = !_loc6_;
            GameManager.Instance.Current.selfGamePlayer.customPropEnabled = !_loc6_;
          }
        }
        break;
      case "silenced":
        if (param1) {
          _loc5_ = 1;
          _loc6_ = _loc4_.getBoolean();
          _loc7_ = param1.info;
          _loc7_.LockType = _loc5_;
          _loc7_.LockState = _loc6_;
          if (param1.info.isSelf) {
            GameManager.Instance.Current.selfGamePlayer.rightPropEnabled = !_loc6_;
            GameManager.Instance.Current.selfGamePlayer.customPropEnabled = !_loc6_;
            GameManager.Instance.Current.selfGamePlayer.lockDeputyWeapon = _loc6_;
          }
        }
        break;
      case "nofly":
        _loc5_ = 2;
        _loc6_ = _loc4_.getBoolean();
        _loc7_ = param1.info;
        _loc7_.LockType = _loc5_;
        _loc7_.LockState = _loc6_;
        if (param1.info.isSelf) {
          GameManager.Instance.Current.selfGamePlayer.lockFly = _loc6_;
        }
        break;
      case "silenceMany":
        _loc5_ = 1;
        _loc6_ = _loc4_.getBoolean();
        _loc7_ = param1.info;
        if (_loc6_) {
          _loc7_.addBuff(BuffManager.creatBuff(BuffType.LockState));
        }
        else {
          _loc7_.removeBuff(BuffType.LockState);
        }
        if (param1.info.isSelf) {
          GameManager.Instance.Current.selfGamePlayer.lockDeputyWeapon = _loc6_;
          GameManager.Instance.Current.selfGamePlayer.lockFly = _loc6_;
          GameManager.Instance.Current.selfGamePlayer.lockRightProp = _loc6_;
        }
        break;
      case "hideBossThumbnail":
        if (param1) {
          this._playerThumbnailLController.removeThumbnailContainer();
        }
        break;
      case "energy":
        if (param1) {
          param1.info.maxEnergy = int(_loc4_.getNumber());
          param1.info.energy = _loc4_.getNumber();
        }
        break;
      case "energy2":
        if (param1) {
          param1.info.energy = _loc4_.getNumber();
        }
        break;
      default:
        param1.setProperty(param2, param3);
    }
  }

  removeGameData(): void {
    var _loc1_: GameLiving = null;
    for (_loc1_ of $each(this._players)) {
      _loc1_.dispose();
      this._players.delete(_loc1_.info);
    }
    this._players = null;
    this._selfGamePlayer = null;
    this._gameInfo = null;
    this._barrierVisible = true;
  }

  addLiving(param1: Living): void {
  }

  updatePlayerState(param1: Living): void {
    if (this._selfUsedProp == null) {
      this._selfUsedProp = new PlayerStateContainer(12);
      PositionUtils.setPos(this._selfUsedProp, "asset.game.selfUsedProp");
      this.addChild(this._selfUsedProp);
    }
    if (this._selfUsedProp) {
      this._selfUsedProp.disposeAllChildren();
    }
    if (this._selfUsedProp && this._selfBuffBar) {
      this._selfUsedProp.x = this._selfBuffBar.right;
    }
    if ($is(param1, TurnedLiving)) {
      this._selfUsedProp.info = (param1 as TurnedLiving);
    }
    if (GameManager.Instance.Current.selfGamePlayer.isAutoGuide && GameManager.Instance.Current.currentLiving.LivingID == GameManager.Instance.Current.selfGamePlayer.LivingID) {
      GameManager.Instance.Current.selfGamePlayer.useItem(ItemManager.Instance.getTemplateById(this.GUIDEID));
      GameInSocketOut.sendUseProp(2, -1, this.GUIDEID);
      MessageTipManager.getInstance().show(String(GameManager.Instance.Current.selfGamePlayer.LivingID), 3);
    }
  }

  setCurrentPlayer(param1: Living): void {
    if (param1 && param1.isSelf && param1.isLiving) {
      if (this._selfBuffBar) {
        this._selfBuffBar.propertyWaterBuffBarVisible = true;
      }
    }
    else if (this._selfBuffBar) {
      this._selfBuffBar.propertyWaterBuffBarVisible = false;
    }
    if (!GameManager.Instance.Current.selfGamePlayer.isLiving) {
      if (this._selfBuffBar) {
        this._selfBuffBar.visible = false;
      }
    }
    else if (this._selfBuffBar) {
      this._selfBuffBar.visible = true;
    }
    if (!RoomManager.Instance.current.selfRoomPlayer.isViewer && param1 && this._selfBuffBar) {
      this._selfBuffBar.drawBuff(param1);
    }
    if (this._leftPlayerView) {
      this._leftPlayerView.info = param1;
    }
    this._map.bringToFront(param1);
    if (this._map.currentPlayer && !($is(param1, TurnedLiving))) {
      this._map.currentPlayer.isAttacking = false;
      this._map.currentPlayer = null;
    }
    else {
      this._map.currentPlayer = $as(param1, TurnedLiving);
    }
    this.updatePlayerState(param1);
    if (this._leftPlayerView) {
      this.addChildAt(this._leftPlayerView, this.numChildren - 3);
    }
    var _loc2_: LocalPlayer = GameManager.Instance.Current.selfGamePlayer;
    if (this._map.currentPlayer) {
      if (_loc2_) {
        _loc2_.soulPropEnabled = !_loc2_.isLiving && this._map.currentPlayer.team == _loc2_.team;
      }
    }
    else if (_loc2_) {
      _loc2_.soulPropEnabled = false;
    }
  }

  updateControlBarState(param1: Living): void {
    if (GameManager.Instance.Current == null) {
      return;
    }
    if (GameManager.Instance.Current.selfGamePlayer.LockState) {
      this.setPropBarClickEnable(false, true);
      return;
    }
    if ($is(param1, TurnedLiving) && param1.isLiving && GameManager.Instance.Current.selfGamePlayer.canUseProp($as(param1, TurnedLiving))) {
      this.setPropBarClickEnable(true, false);
    }
    else if (param1) {
      if (!(!GameManager.Instance.Current.selfGamePlayer.isLiving && param1.isSelf)) {
        if (!(!GameManager.Instance.Current.selfGamePlayer.isLiving && GameManager.Instance.Current.selfGamePlayer.team != param1.team)) {
          this.setPropBarClickEnable(true, false);
        }
      }
    }
    else {
      this.setPropBarClickEnable(true, false);
    }
  }

  setPropBarClickEnable(param1: boolean, param2: boolean): void {
    GameManager.Instance.Current.selfGamePlayer.rightPropEnabled = param1;
    GameManager.Instance.Current.selfGamePlayer.customPropEnabled = param1;
  }

  gameOver(): void {
    this._map.smallMap.enableExit = false;
    if (!NewHandGuideManager.Instance.isNewHandFB()) {
      SoundManager.instance.stopMusic();
    }
    else {
      SoundManager.instance.setMusicVolumeByRatio(0.5);
    }
    this.setPropBarClickEnable(false, false);
    this._leftPlayerView.gameOver();
    this._leftPlayerView.visible = false;
    this._selfMarkBar.shutdown();
  }

  set barrierInfo(param1: CrazyTankSocketEvent) {
    if (this._barrier) {
      this._barrier.barrierInfoHandler(param1);
    }
  }

  set arrowHammerEnable(param1: boolean) {
  }

  blockHammer(): void {
  }

  allowHammer(): void {
  }

  defaultForbidDragFocus(): void {
  }

  setBarrierVisible(param1: boolean): void {
    this._barrierVisible = param1;
  }

  setVaneVisible(param1: boolean): void {
    this._vane.visible = param1;
  }

  setPlayerThumbVisible(param1: boolean): void {
    this._playerThumbnailLController.visible = param1;
  }

  setEnergyVisible(param1: boolean): void {
    var _loc2_: LiveState = $as(this._cs, LiveState);
    if (_loc2_) {
      _loc2_.setEnergyVisible(param1);
    }
  }

  setRecordRotation(): void {
  }

  get map(): MapView {
    return this._map;
  }

}
$class(GameViewBase, "game.view.GameViewBase", {
  fields(this: GameViewBase) {
    this._arrowLeft ??= null;
    this._arrowRight ??= null;
    this._arrowUp ??= null;
    this._arrowDown ??= null;
    this._selfUsedProp ??= null;
    this._leftPlayerView ??= null;
    this._missionHelp ??= null;
    this._fightControlBar ??= null;
    this._cs ??= null;
    this._vane ??= null;
    this._playerThumbnailLController ??= null;
    this._map ??= null;
    this._players ??= null;
    this._gameInfo ??= null;
    this._selfGamePlayer ??= null;
    this._selfBuffBar ??= null;
    this._selfMarkBar ??= null;
    this._achievBar ??= null;
    this._exitRoomTypeArray ??= null;
    this._bitmapMgr ??= null;
    this._barrier ??= null;
    this.GUIDEID = 10029;
    this._barrierVisible = true;
    this._exitRoomTypeArray = [RoomInfo.FRESHMAN_ROOM, RoomInfo.RING_STATION, RoomInfo.ACTIVITY_DUNGEON_ROOM];
  },
  describe: "a:map:game.view.map::MapView:readonly",
});
