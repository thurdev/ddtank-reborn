// Gerado de `game/view/tool/ToolStripView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { BloodStrip } from "./BloodStrip";
import { PowerStrip } from "./PowerStrip";
import { Point } from "@ddt/flash/geom/Point";
import { DanderBar } from "./DanderBar";
import { TimeManager } from "../../../ddt/manager/TimeManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { GameManager } from "../../GameManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { IMController } from "../../../im/IMController";
import { SharedManager } from "../../../ddt/manager/SharedManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { KeyboardManager } from "../../../org/aswing/KeyboardManager";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { KeyStroke } from "../../../org/aswing/KeyStroke";
import { RoomManager } from "../../../room/RoomManager";
import { FightPropEevnt } from "../../../ddt/events/FightPropEevnt";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { ChatManager } from "../../../ddt/manager/ChatManager";
import { SettingController } from "../../../setting/controll/SettingController";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { StateManager } from "../../../ddt/manager/StateManager";
import { StateType } from "../../../ddt/states/StateType";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { PropLayerButton } from "../prop/PropLayerButton";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { ChatFacePanel } from "../../../ddt/view/chat/ChatFacePanel";
import type { LivingEvent } from "../../../ddt/events/LivingEvent";
import type { GhostTipFrame } from "../../../trainer/view/GhostTipFrame";

export class ToolStripView extends Sprite {
  declare _bg: Bitmap;
  declare _faceBtn: SimpleBitmapButton;
  declare _fastMovie: MovieClip;
  declare _fastChatBtn: SimpleBitmapButton;
  declare _bloodStrip: BloodStrip;
  declare _powerStrip: PowerStrip;
  declare _facePanelPos: Point;
  declare _center: Bitmap;
  declare _modeBtn: PropLayerButton;
  declare _transparentBtn: BaseButton;
  declare _startDate: Date;
  declare _facePanel: ChatFacePanel;
  declare _danderBar: DanderBar;
  declare _frame: number;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
    this._startDate = TimeManager.Instance.Now();
  }

  initView(): void {
    var _loc1_: Point = null;
    var _loc2_: Point = null;
    _loc1_ = null;
    _loc2_ = null;
    this.mouseEnabled = false;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.game.health.back");
    this.addChild(this._bg);
    this._bloodStrip = new BloodStrip();
    _loc1_ = ComponentFactory.Instance.creatCustomObject("asset.game.bloodStripPos");
    this._bloodStrip.x = _loc1_.x;
    this._bloodStrip.y = _loc1_.y;
    this.addChild(this._bloodStrip);
    this._danderBar = new DanderBar(GameManager.Instance.Current.selfGamePlayer, this);
    this._danderBar.x = 120;
    this._danderBar.y = 1;
    this.addChild(this._danderBar);
    this._faceBtn = ComponentFactory.Instance.creatComponentByStylename("asset.game.faceButton");
    this.setTip(this._faceBtn, LanguageMgr.GetTranslation("tank.game.ToolStripView.face"));
    this.addChild(this._faceBtn);
    this._fastChatBtn = ComponentFactory.Instance.creatComponentByStylename("asset.game.chatButton");
    this.setTip(this._fastChatBtn, LanguageMgr.GetTranslation("tank.game.ToolStripView.chat"));
    this.addChild(this._fastChatBtn);
    this._fastMovie = $as(ClassUtils.CreatInstance("asset.game.prop.chatMoive"), MovieClip);
    PositionUtils.setPos(this._fastMovie, "asset.game.chatmoviePos");
    this._fastChatBtn.addChild(this._fastMovie);
    if (IMController.Instance.hasUnreadMessage() && !IMController.Instance.cancelflashState) {
      this._fastMovie.gotoAndPlay(1);
    }
    else {
      this._fastMovie.gotoAndStop(this._fastMovie.totalFrames);
    }
    this._facePanel = ComponentFactory.Instance.creatCustomObject("chat.FacePanel", [true]);
    this._facePanelPos = ComponentFactory.Instance.creatCustomObject("asset.game.facePanelView");
    this._powerStrip = new PowerStrip();
    _loc2_ = ComponentFactory.Instance.creatCustomObject("asset.game.powerStripPos");
    this._powerStrip.x = _loc2_.x;
    this._powerStrip.y = _loc2_.y;
    this.addChild(this._powerStrip);
    var _loc3_: number = SharedManager.Instance.propLayerMode;
    this._modeBtn = ComponentFactory.Instance.creatCustomObject("PropLayerButton", [_loc3_]);
    if (PlayerManager.Instance.Self.Grade >= 16) {
      this.addChild(this._modeBtn);
    }
    this._transparentBtn = ComponentFactory.Instance.creatComponentByStylename("asset.game.TransparentButton");
    this.setTip(this._transparentBtn, LanguageMgr.GetTranslation("tank.game.ToolStripView.transparent"));
    this.addChild(this._transparentBtn);
  }

  setTip(param1: BaseButton, param2: string): void {
    param1.tipStyle = "ddt.view.tips.OneLineTip";
    param1.tipDirctions = "0";
    param1.tipGapV = 5;
    param1.tipData = param2;
  }

  initEvents(): void {
    this._faceBtn.addEventListener(MouseEvent.CLICK, $m(this, "__face"));
    this._fastChatBtn.addEventListener(MouseEvent.CLICK, $m(this, "__fastChat"));
    this._fastChatBtn.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this._fastChatBtn.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    this._facePanel.addEventListener(Event.SELECT, $m(this, "__onFaceSelect"));
    this._modeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__propModeChanged"));
    KeyboardManager.getInstance().addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"));
    this._transparentBtn.addEventListener(MouseEvent.CLICK, $m(this, "__transparentChanged"));
    IMController.Instance.addEventListener(IMController.HAS_NEW_MESSAGE, $m(this, "__hasNewHandler"));
    IMController.Instance.addEventListener(IMController.NO_MESSAGE, $m(this, "__noMessageHandler"));
  }

  __noMessageHandler(param1: Event): void {
    this._fastMovie.gotoAndStop(this._fastMovie.totalFrames);
  }

  __hasNewHandler(param1: Event): void {
    this._fastMovie.gotoAndPlay(1);
  }

  __overHandler(param1: MouseEvent): void {
    if (KeyboardManager.isDown(Keyboard.SPACE)) {
      return;
    }
    IMController.Instance.showMessageBox(this._faceBtn);
  }

  __outHandler(param1: MouseEvent): void {
    IMController.Instance.hideMessageBox();
  }

  __transparentChanged(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SharedManager.Instance.propTransparent = !SharedManager.Instance.propTransparent;
  }

  __keyDown(param1: KeyboardEvent): void {
    if (param1.keyCode == KeyStroke.VK_T.getCode()) {}
  }

  __propModeChanged(param1: MouseEvent): void {
    if (RoomManager.Instance.current.gameMode == 8) {
      return;
    }
    if (PlayerManager.Instance.Self.Grade >= 16) {
      this.dispatchEvent(new FightPropEevnt(FightPropEevnt.MODECHANGED));
    }
  }

  removeEvents(): void {
    this._fastChatBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__fastChat"));
    this._fastChatBtn.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this._fastChatBtn.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    this._facePanel.removeEventListener(Event.SELECT, $m(this, "__onFaceSelect"));
    this._modeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__propModeChanged"));
    KeyboardManager.getInstance().removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"));
    this._transparentBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__transparentChanged"));
    IMController.Instance.removeEventListener(IMController.HAS_NEW_MESSAGE, $m(this, "__hasNewHandler"));
    IMController.Instance.removeEventListener(IMController.NO_MESSAGE, $m(this, "__noMessageHandler"));
  }

  setMode(param1: number): void {
    param1 |= 0;
    this._modeBtn.setMode(param1);
  }

  dispose(): void {
    this.removeEvents();
    this._facePanel.dispose();
    this._facePanel = null;
    if (this._bloodStrip) {
      if (this._bloodStrip.parent) {
        this._bloodStrip.parent.removeChild(this._bloodStrip);
      }
      this._bloodStrip.dispose();
    }
    this._bloodStrip = null;
    if (this._powerStrip) {
      if (this._powerStrip.parent) {
        this._powerStrip.parent.removeChild(this._powerStrip);
      }
      this._powerStrip.dispose();
    }
    this._powerStrip = null;
    this.remove();
    if (this._faceBtn) {
      if (this._faceBtn.parent) {
        this._faceBtn.parent.removeChild(this._faceBtn);
      }
      this._faceBtn.dispose();
    }
    if (this._fastMovie) {
      ObjectUtils.disposeObject(this._fastMovie);
      this._fastMovie = null;
    }
    this._faceBtn = null;
    if (this._fastChatBtn) {
      if (this._fastChatBtn.parent) {
        this._fastChatBtn.parent.removeChild(this._fastChatBtn);
      }
      this._fastChatBtn.dispose();
    }
    this._fastChatBtn = null;
    ObjectUtils.disposeObject(this._danderBar);
    this._danderBar = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  __fastChat(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    ChatManager.Instance.switchVisible();
  }

  __setBtn(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SettingController.Instance.switchVisible();
  }

  __face(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._facePanel.x = this.localToGlobal(new Point(this._facePanelPos.x, this._facePanelPos.y)).x;
    this._facePanel.y = this.localToGlobal(new Point(this._facePanelPos.x, this._facePanelPos.y)).y;
    this._facePanel.setVisible = true;
  }

  __onFaceSelect(param1: Event): void {
    ChatManager.Instance.sendFace(this._facePanel.selected);
    this._facePanel.setVisible = false;
    StageReferance.stage.focus = null;
  }

  __im(param1: MouseEvent): void {
    IMController.Instance.switchVisible();
    SoundManager.instance.play("008");
  }

  updateDander(param1: number): void {
    param1 |= 0;
  }

  __energy(param1: LivingEvent): void {
  }

  __dander(param1: LivingEvent): void {
    if (GameManager.Instance.Current.selfGamePlayer.isLiving) {
      this.updateDander(GameManager.Instance.Current.selfGamePlayer.dander);
    }
  }

  remove(): void {
  }

  __changeAttack(param1: LivingEvent): void {
  }

  __ok(): void {
    if (StateManager.currentStateType == StateType.FIGHTING || StateManager.currentStateType == StateType.FIGHT_LIB_GAMEVIEW) {
      this.mouseChildren = false;
      GameInSocketOut.sendGamePlayerExit();
      SoundManager.instance.play("008");
    }
  }

  __cancel(): void {
    SoundManager.instance.play("008");
  }

  __die(param1: LivingEvent): void {
    this.updateDander(0);
    this.showDeadTip();
  }

  showDeadTip(): void {
    var _loc1_: GhostTipFrame = null;
    if (GameManager.Instance.Current.selfGamePlayer.playerInfo.Grade >= 10) {
      return;
    }
    if (!GameManager.Instance.Current.haveAllias) {
      return;
    }
    if (SharedManager.Instance.deadtip < 2) {
      ++SharedManager.Instance.deadtip;
      _loc1_ = ComponentFactory.Instance.creat("GhostTip");
      LayerManager.Instance.addToLayer(_loc1_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
  }

  set specialEnabled(param1: boolean) {
    this._danderBar.specialEnabled = param1;
  }

  set enableExit(param1: boolean) {
  }

  setDanderEnable(param1: boolean): void {
    this._danderBar.setVisible(param1);
  }

}
$class(ToolStripView, "game.view.tool.ToolStripView", {
  implements: [Disposeable],
  fields(this: ToolStripView) {
    this._bg ??= null;
    this._faceBtn ??= null;
    this._fastMovie ??= null;
    this._fastChatBtn ??= null;
    this._bloodStrip ??= null;
    this._powerStrip ??= null;
    this._facePanelPos ??= null;
    this._center ??= null;
    this._modeBtn ??= null;
    this._transparentBtn ??= null;
    this._startDate ??= null;
    this._facePanel ??= null;
    this._danderBar ??= null;
    this._frame ??= 0;
  },
  describe: "a:specialEnabled:Boolean:writeonly;a:enableExit:Boolean:writeonly",
});
