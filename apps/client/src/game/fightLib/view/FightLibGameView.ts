// Gerado de `fightLib/view/FightLibGameView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $is, $m, int } from "@ddt/flash/as3";
import { GameView } from "../../game/view/GameView";
import { Sprite } from "@ddt/flash/display/Sprite";
import { SmallLiving } from "../../game/view/smallMap/SmallLiving";
import { StateType } from "../../ddt/states/StateType";
import { GameManager } from "../../game/GameManager";
import { FightLibManager } from "../../ddt/manager/FightLibManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { LessonType } from "../LessonType";
import { FightLibInfo } from "../../ddt/data/fightLib/FightLibInfo";
import { EasyMeasureScreenScript } from "../script/MeasureScree/EasyMeasureScreenScript";
import { NomalMeasureScreenScript } from "../script/MeasureScree/NomalMeasureScreenScript";
import { DifficultMeasureScreenScript } from "../script/MeasureScree/DifficultMeasureScreenScript";
import { EasyTwentyDegree } from "../script/TwentyDegree/EasyTwentyDegree";
import { NormalTwentyDegree } from "../script/TwentyDegree/NormalTwentyDegree";
import { DifficultTwentyDegree } from "../script/TwentyDegree/DifficultTwentyDegree";
import { EasySixtyDegreeScript } from "../script/SixtyDegree/EasySixtyDegreeScript";
import { NormalSixtyDegreeScript } from "../script/SixtyDegree/NormalSixtyDegreeScript";
import { DifficultSixtyDegreeScript } from "../script/SixtyDegree/DifficultSixtyDegreeScript";
import { EasyHighThrow } from "../script/HighThrow/EasyHighThrow";
import { NormalHighThrow } from "../script/HighThrow/NormalHighThrow";
import { DifficultHighThrow } from "../script/HighThrow/DifficultHighThrow";
import { EasyHighGap } from "../script/HighGap/EasyHighGap";
import { NormalHighGap } from "../script/HighGap/NormalHighGap";
import { DifficultHighGap } from "../script/HighGap/DifficultHighGap";
import { Point } from "@ddt/flash/geom/Point";
import { DungeonInfoEvent } from "../../ddt/events/DungeonInfoEvent";
import { DungeonInfoView } from "../../game/view/DungeonInfoView";
import { GameEvent } from "../../ddt/events/GameEvent";
import { DungeonHelpView } from "../../game/view/DungeonHelpView";
import { setTimeout } from "@ddt/flash/utils/functions";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { TweenLite } from "../../com/greensock/TweenLite";
import { Event } from "@ddt/flash/events/Event";
import { Player } from "../../game/model/Player";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BaseScript } from "../script/BaseScript";
import type { FightLibQuestionFrame } from "./FightLibQuestionFrame";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { BaseStateView } from "../../ddt/states/BaseStateView";
import type { Living } from "../../game/model/Living";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class FightLibGameView extends GameView {
  declare _script: BaseScript;
  declare _frame: FightLibQuestionFrame;
  declare _redPoint: Sprite;
  declare _shouldShowTurn: boolean;
  declare _isWaittingToAttack: boolean;
  declare _scriptStarted: boolean;
  declare _powerTable: MovieClip;
  declare _guildMc: MovieClip;
  declare _lessonLiving: SmallLiving;

  constructor() {
    super();
  }

  getType(): string {
    return StateType.FIGHT_LIB_GAMEVIEW;
  }

  enter(param1: BaseStateView, param2: any = null): void {
    super.enter(param1, param2);
    this.initScript();
    this.closeShowTurn();
    this.blockFly();
    GameManager.Instance.Current.selfGamePlayer.lockProp = true;
    this.setPropBarClickEnable(false, true);
    this.arrowHammerEnable = false;
    this.blockHammer();
    this.pauseGame();
    this._map.smallMap.setHardLevel(FightLibManager.Instance.currentInfo.difficulty, 1);
    this._powerTable = ComponentFactory.Instance.creat("tank.fightLib.FightLibPowerTableAsset");
    this.initEvents();
  }

  initEvents(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.POPUP_QUESTION_FRAME, $m(this, "__popupQuestionFrame"));
  }

  removeEvents(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.POPUP_QUESTION_FRAME, $m(this, "__popupQuestionFrame"));
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__downHandler"));
  }

  gameOver(): void {
    super.gameOver();
    FightLibManager.Instance.lastFightLibMission = PlayerManager.Instance.Self.fightLibMission;
    FightLibManager.Instance.lastInfo = FightLibManager.Instance.currentInfo;
    FightLibManager.Instance.currentInfo = null;
  }

  updateControlBarState(param1: Living): void {
    this.setPropBarClickEnable(false, true);
  }

  __reAnswer(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    GameInSocketOut.sendFightLibReanswer();
    --FightLibManager.Instance.reAnswerNum;
  }

  __viewTutorial(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    FightLibManager.Instance.script.restart();
    GameInSocketOut.sendClientScriptStart();
    this.closeShowTurn();
    if (this._frame) {
      this._frame.close();
    }
  }

  initScript(): void {
    if (FightLibManager.Instance.currentInfo.id == LessonType.Measure) {
      if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.EASY) {
        this._script = new EasyMeasureScreenScript(this);
      }
      else if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.NORMAL) {
        this._script = new NomalMeasureScreenScript(this);
      }
      else if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.DIFFICULT) {
        this._script = new DifficultMeasureScreenScript(this);
      }
    }
    else if (FightLibManager.Instance.currentInfo.id == LessonType.Twenty) {
      if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.EASY) {
        this._script = new EasyTwentyDegree(this);
      }
      else if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.NORMAL) {
        this._script = new NormalTwentyDegree(this);
      }
      else if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.DIFFICULT) {
        this._script = new DifficultTwentyDegree(this);
      }
    }
    else if (FightLibManager.Instance.currentInfo.id == LessonType.SixtyFive) {
      if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.EASY) {
        this._script = new EasySixtyDegreeScript(this);
      }
      else if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.NORMAL) {
        this._script = new NormalSixtyDegreeScript(this);
      }
      else if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.DIFFICULT) {
        this._script = new DifficultSixtyDegreeScript(this);
      }
    }
    else if (FightLibManager.Instance.currentInfo.id == LessonType.HighThrow) {
      if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.EASY) {
        this._script = new EasyHighThrow(this);
      }
      else if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.NORMAL) {
        this._script = new NormalHighThrow(this);
      }
      else if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.DIFFICULT) {
        this._script = new DifficultHighThrow(this);
      }
    }
    else if (FightLibManager.Instance.currentInfo.id == LessonType.HighGap) {
      if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.EASY) {
        this._script = new EasyHighGap(this);
      }
      else if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.NORMAL) {
        this._script = new NormalHighGap(this);
      }
      else if (FightLibManager.Instance.currentInfo.difficulty == FightLibInfo.DIFFICULT) {
        this._script = new DifficultHighGap(this);
      }
    }
    FightLibManager.Instance.script = this._script;
  }

  drawMasks(): void {
    if (!this._tipLayers) {
      this._tipLayers = new Sprite();
      this.addChild(this._tipLayers);
    }
    this._tipLayers.graphics.clear();
    this._tipLayers.graphics.beginFill(0, 0.8);
    this._tipLayers.graphics.drawRect(-10, -10, 828, 820);
    this._tipLayers.graphics.drawRect(818, 122, 200, 690);
    this._tipLayers.graphics.endFill();
  }

  pauseGame(): void {
    this.closeShowTurn();
  }

  continueGame(): void {
    var _loc1_: Point = null;
    this._map.smallMap.titleBar.addEventListener(DungeonInfoEvent.DungeonHelpChanged, $m(this, "__dungeonVisibleChanged"));
    this._barrier = new DungeonInfoView(this._map.smallMap.titleBar.turnButton, this);
    this._barrier.addEventListener(GameEvent.DungeonHelpVisibleChanged, $m(this, "__dungeonHelpChanged"));
    this._barrier.addEventListener(GameEvent.UPDATE_SMALLMAPVIEW, $m(this, "__updateSmallMapView"));
    this._missionHelp = new DungeonHelpView(this._map.smallMap.titleBar.turnButton, this._barrier, this);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("asset.game.DungeonHelpViewPos");
    this._missionHelp.x = _loc1_.x;
    this._missionHelp.y = _loc1_.y;
    this.addChild(this._missionHelp);
    setTimeout($m(this, "openShowTurn"), 3000);
    setTimeout($m(this, "enableReanswerBtn"), 3000);
  }

  moveToPlayer(): void {
    this._map.smallMap.moveToPlayer();
  }

  splitSmallMapDrager(): void {
    this._map.smallMap.showSpliter();
  }

  hideSmallMapSplit(): void {
    this._map.smallMap.hideSpliter();
  }

  restoreText(): void {
    this._map.smallMap.restoreText();
    if (this.getChildIndex(this._map.smallMap) > this.getChildIndex(ChatManager.Instance.view)) {
      this.swapChildren(this._map.smallMap, ChatManager.Instance.view);
    }
  }

  shineText(): void {
    if (!this._guildMc) {
      this._guildMc = ComponentFactory.Instance.creat("tank.fightLib.GuildMc");
      this.addChild(this._guildMc);
    }
    this._guildMc.gotoAndStop("Stand");
    this._guildMc.scaleX = 0.14;
    this._guildMc.scaleY = 0.14;
    this._guildMc.x = 899;
    this._guildMc.y = 75;
    TweenLite.to(this._guildMc, 2, { "x": 500, "y": 298, "scaleX": 1, "scaleY": 1, "onComplete": $m(this, "ScaleCompleteHandler") });
  }

  ScaleCompleteHandler(): void {
    TweenLite.to(this._guildMc, 2, { "onComplete": $m(this, "StartPlayHandler") });
  }

  StartPlayHandler(): void {
    this._guildMc.gotoAndPlay("guild_1");
  }

  GuildEndHandler(): void {
    this.removeChild(this._guildMc);
    this._guildMc = null;
  }

  shineText2(): void {
    this._guildMc.gotoAndPlay("guild_2");
    this.addEventListener(Event.ENTER_FRAME, $m(this, "onMoviePlay"));
  }

  onMoviePlay(param1: Event): void {
    if (this._guildMc.currentLabel == "end") {
      this._guildMc.gotoAndStop("end");
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "onMoviePlay"));
      TweenLite.to(this._guildMc, 1, { "x": 899, "y": 75, "scaleX": 0.14, "scaleY": 0.14, "onComplete": $m(this, "GuildEndHandler") });
    }
  }

  screanAddEvent(): void {
    StageReferance.stage.addEventListener(MouseEvent.MOUSE_UP, $m(this, "__downHandler"));
  }

  __downHandler(param1: MouseEvent): void {
    if (!this._map.smallMap.__StartDrag) {
      return;
    }
    var _loc2_: number = int(this._map.smallMap.screen.x);
    var _loc3_: number = this._map.smallMap.screenX;
    var _loc4_: number = int(this._map.smallMap.screen.y);
    var _loc5_: number = this._map.smallMap.screenY;
    if (_loc2_ == _loc3_ && _loc4_ == _loc5_) {
      return;
    }
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__downHandler"));
    this._script.continueScript();
  }

  __playerChange(param1: CrazyTankSocketEvent): void {
    if (!this._scriptStarted) {
      this._script.start();
      this._scriptStarted = true;
    }
    if (this._shouldShowTurn) {
      super.__playerChange(param1);
    }
  }

  clearMask(): void {
    this._tipLayers.graphics.clear();
  }

  sendClientScriptStart(): void {
    GameInSocketOut.sendClientScriptStart();
  }

  sendClientScriptEnd(): void {
    GameInSocketOut.sendClientScriptEnd();
  }

  __popupQuestionFrame(param1: CrazyTankSocketEvent): void {
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: string = null;
    var _loc10_: string = null;
    var _loc11_: string = null;
    var _loc12_: string = null;
    var _loc13_: string = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: boolean = _loc2_.readBoolean();
    if (_loc3_) {
      _loc4_ = _loc2_.readInt();
      _loc5_ = _loc2_.readInt();
      _loc6_ = _loc2_.readInt();
      _loc7_ = _loc2_.readInt();
      _loc8_ = _loc2_.readInt();
      _loc9_ = _loc2_.readUTF();
      _loc10_ = _loc2_.readUTF();
      _loc11_ = _loc2_.readUTF();
      _loc12_ = _loc2_.readUTF();
      _loc13_ = _loc2_.readUTF();
      if (this._frame) {
        this._frame.close();
      }
      this._frame = ComponentFactory.Instance.creatCustomObject("fightLib.view.FightLibQuestionFrame", [_loc4_, _loc9_, _loc5_, _loc6_, _loc7_, _loc10_, _loc11_, _loc12_, _loc13_, _loc8_]);
      this._frame.show();
    }
    else if (this._frame) {
      this._frame.close();
    }
  }

  addRedPointInSmallMap(): void {
    this._lessonLiving = new SmallLiving();
    this._map.smallMap.addObj(this._lessonLiving);
    this._map.smallMap.updatePos(this._lessonLiving, new Point(GameManager.Instance.Current.selfGamePlayer.pos.x + 1000, GameManager.Instance.Current.selfGamePlayer.pos.y));
  }

  removeRedPointInSmallMap(): void {
    if (this._lessonLiving) {
      this._map.smallMap.removeObj(this._lessonLiving);
      this._redPoint = null;
    }
  }

  leftJustifyWithPlayer(): void {
    this._map.setCenter(this._selfGamePlayer.pos.x + 500, this._selfGamePlayer.pos.y, false);
  }

  leftJustifyWithRedPoint(): void {
    this._map.setCenter(this._selfGamePlayer.pos.x + 1500, this._selfGamePlayer.pos.y, false);
  }

  addliving(param1: CrazyTankSocketEvent): void {
    var _loc2_: Living = null;
    super.addliving(param1);
    if (this._isWaittingToAttack) {
      for (_loc2_ of $each(this._gameInfo.livings)) {
        if (!($is(_loc2_, Player))) {
          _loc2_.addEventListener(LivingEvent.DIE, $m(this, "continueScript"));
        }
      }
    }
  }

  waitAttack(): void {
    this._isWaittingToAttack = true;
  }

  continueScript(param1: LivingEvent): void {
    var _loc2_: Living = null;
    if (FightLibManager.Instance.isWork == true) {
      SocketManager.Instance.out.createMonster();
      return;
    }
    this._isWaittingToAttack = false;
    for (_loc2_ of $each(this._gameInfo.livings)) {
      if (!($is(_loc2_, Player))) {
        _loc2_.removeEventListener(LivingEvent.DIE, $m(this, "continueScript"));
      }
    }
    this._script.continueScript();
  }

  closeShowTurn(): void {
    this._shouldShowTurn = false;
  }

  openShowTurn(): void {
    this._shouldShowTurn = true;
  }

  enableReanswerBtn(): void {
  }

  blockFly(): void {
  }

  blockSmallMap(): void {
    this._map.smallMap.allowDrag = false;
  }

  blockExist(): void {
    this._map.smallMap.enableExit = false;
  }

  enableExist(): void {
    this._map.smallMap.enableExit = true;
  }

  activeSmallMap(): void {
    this._map.smallMap.allowDrag = true;
  }

  skip(): void {
    GameInSocketOut.sendGameSkipNext(1);
  }

  showPowerTable1(): void {
    this._powerTable = ComponentFactory.Instance.creat("tank.fightLib.FightLibPowerTableAsset");
    this._powerTable.y = 70;
    this._powerTable.gotoAndStop(1);
    this.addChild(this._powerTable);
  }

  showPowerTable2(): void {
    this._powerTable = ComponentFactory.Instance.creat("tank.fightLib.FightLibPowerTableAsset");
    this._powerTable.y = 70;
    this._powerTable.gotoAndStop(2);
    this.addChild(this._powerTable);
  }

  showPowerTable3(): void {
    this._powerTable = ComponentFactory.Instance.creat("tank.fightLib.FightLibPowerTableAsset");
    this._powerTable.y = 70;
    this._powerTable.gotoAndStop(3);
    this.addChild(this._powerTable);
  }

  hidePowerTable(): void {
    if (this._powerTable && this.contains(this._powerTable)) {
      this.removeChild(this._powerTable);
    }
    this._powerTable = null;
  }

  dispose(): void {
    super.dispose();
    var _loc1_: number = LayerManager.Instance.getLayerByType(LayerManager.STAGE_DYANMIC_LAYER).numChildren;
    while (_loc1_ > 0) {
      LayerManager.Instance.getLayerByType(LayerManager.STAGE_DYANMIC_LAYER).removeChildAt(0);
      _loc1_--;
    }
    this.removeEvents();
    if (this._frame) {
      ObjectUtils.disposeObject(this._frame);
      this._frame = null;
    }
    if (this._powerTable) {
      ObjectUtils.disposeObject(this._powerTable);
      this._powerTable = null;
    }
    if (this._redPoint) {
      ObjectUtils.disposeObject(this._redPoint);
      this._redPoint = null;
    }
    if (this._guildMc) {
      ObjectUtils.disposeObject(this._guildMc);
      this._guildMc = null;
    }
  }

  leaving(param1: BaseStateView): void {
    var _loc2_: Living = null;
    this._scriptStarted = false;
    this._isWaittingToAttack = false;
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.POPUP_QUESTION_FRAME, $m(this, "__popupQuestionFrame"));
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__downHandler"));
    for (_loc2_ of $each(this._gameInfo.livings)) {
      if (!($is(_loc2_, Player))) {
        _loc2_.removeEventListener(LivingEvent.DIE, $m(this, "continueScript"));
      }
    }
    if (this._frame) {
      if (this._frame.parent) {
        this._frame.dispose();
      }
      this._frame = null;
    }
    if (this._powerTable) {
      if (this._powerTable.parent) {
        this._powerTable.parent.removeChild(this._powerTable);
      }
      this._powerTable = null;
    }
    if (this._script) {
      this._script.dispose();
      this._script = null;
    }
    super.leaving(param1);
    this.dispose();
    GameManager.Instance.reset();
  }

}
$class(FightLibGameView, "fightLib.view.FightLibGameView", {
  fields(this: FightLibGameView) {
    this._script ??= null;
    this._frame ??= null;
    this._redPoint ??= null;
    this._shouldShowTurn = true;
    this._isWaittingToAttack = false;
    this._scriptStarted ??= false;
    this._powerTable ??= null;
    this._guildMc ??= null;
    this._lessonLiving ??= null;
  },
});
