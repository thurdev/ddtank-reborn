// Gerado de `game/view/control/SoulState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m } from "@ddt/flash/as3";
import { ControlState } from "./ControlState";
import { TweenMax } from "../../../com/greensock/TweenMax";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Point } from "@ddt/flash/geom/Point";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { FightControlBar } from "./FightControlBar";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { IMController } from "../../../im/IMController";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ChatManager } from "../../../ddt/manager/ChatManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { KeyboardManager } from "../../../org/aswing/KeyboardManager";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { TextField } from "@ddt/flash/text/TextField";
import { KeyStroke } from "../../../org/aswing/KeyStroke";
import { GameViewBase } from "../GameViewBase";
import { StateManager } from "../../../ddt/manager/StateManager";
import { StateType } from "../../../ddt/states/StateType";
import { TweenLite } from "../../../com/greensock/TweenLite";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { Step } from "../../../trainer/data/Step";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { PsychicBar } from "./PsychicBar";
import type { SoulPropBar } from "../prop/SoulPropBar";
import type { CustomPropBar } from "../prop/CustomPropBar";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { ChatFacePanel } from "../../../ddt/view/chat/ChatFacePanel";
import type { LocalPlayer } from "../../model/LocalPlayer";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";

export class SoulState extends ControlState {
  declare _psychicBar: PsychicBar;
  declare _propBar: SoulPropBar;
  declare _customPropBar: CustomPropBar;
  declare _tweenMax: TweenMax;
  declare _msgShape: DisplayObject;
  declare _fastChatBtn: SimpleBitmapButton;
  declare _faceBtn: SimpleBitmapButton;
  declare _fastMovie: MovieClip;
  declare _facePanel: ChatFacePanel;
  declare _facePanelPos: Point;
  declare _isREleaseFours: boolean;

  constructor(param1: LocalPlayer) {
    super(param1);
    this.mouseEnabled = false;
  }

  configUI(): void {
    this._background = ComponentFactory.Instance.creatBitmap("asset.game.SoulState.Back");
    this.addChild(this._background);
    this._tweenMax = TweenMax.to(this._background, 0.7, { "repeat": -1, "yoyo": true, "glowFilter": { "color": 3305215, "alpha": 0.8, "blurX": 8, "blurY": 8, "strength": 2 } });
    this._psychicBar = ComponentFactory.Instance.creatCustomObject("PsychicBar", [this._self]);
    this.addChild(this._psychicBar);
    this._customPropBar = ComponentFactory.Instance.creatCustomObject("SoulCustomPropBar", [this._self, FightControlBar.SOUL]);
    this.addChild(this._customPropBar);
    this._propBar = ComponentFactory.Instance.creatCustomObject("SoulPropBar", [this._self]);
    this.addChild(this._propBar);
    this._faceBtn = ComponentFactory.Instance.creatComponentByStylename("asset.game.faceButton");
    this.setTip(this._faceBtn, LanguageMgr.GetTranslation("tank.game.ToolStripView.face"));
    this.addChild(this._faceBtn);
    this._facePanel = ComponentFactory.Instance.creatCustomObject("chat.FacePanel", [true]);
    this._facePanelPos = ComponentFactory.Instance.creatCustomObject("asset.soulState.facePanelPos");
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
    PositionUtils.setPos(this._faceBtn, "asset.soulState.facebtnPos");
    PositionUtils.setPos(this._fastChatBtn, "asset.soulState.fastbtnPos");
    super.configUI();
  }

  setTip(param1: BaseButton, param2: string): void {
    param1.tipStyle = "ddt.view.tips.OneLineTip";
    param1.tipDirctions = "0";
    param1.tipGapV = 5;
    param1.tipData = param2;
  }

  addEvent(): void {
    StageReferance.stage.addEventListener(Event.ENTER_FRAME, $m(this, "__onFrame"));
    this._fastChatBtn.addEventListener(MouseEvent.CLICK, $m(this, "__fastChat"));
    this._fastChatBtn.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this._fastChatBtn.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    this._faceBtn.addEventListener(MouseEvent.CLICK, $m(this, "__face"));
    this._facePanel.addEventListener(Event.SELECT, $m(this, "__onFaceSelect"));
    IMController.Instance.addEventListener(IMController.HAS_NEW_MESSAGE, $m(this, "__hasNewHandler"));
    IMController.Instance.addEventListener(IMController.NO_MESSAGE, $m(this, "__noMessageHandler"));
  }

  __noMessageHandler(param1: Event): void {
    this._fastMovie.gotoAndStop(this._fastMovie.totalFrames);
  }

  __hasNewHandler(param1: Event): void {
    this._fastMovie.gotoAndPlay(1);
  }

  __onFaceSelect(param1: Event): void {
    ChatManager.Instance.sendFace(this._facePanel.selected);
    this._facePanel.setVisible = false;
    StageReferance.stage.focus = null;
  }

  __face(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._facePanel.x = this.localToGlobal(new Point(this._facePanelPos.x, this._facePanelPos.y)).x;
    this._facePanel.y = this.localToGlobal(new Point(this._facePanelPos.x, this._facePanelPos.y)).y;
    this._facePanel.setVisible = true;
  }

  __outHandler(param1: MouseEvent): void {
    IMController.Instance.hideMessageBox();
  }

  __overHandler(param1: MouseEvent): void {
    if (KeyboardManager.isDown(Keyboard.SPACE)) {
      return;
    }
    IMController.Instance.showMessageBox(this._fastChatBtn);
  }

  __fastChat(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    ChatManager.Instance.switchVisible();
  }

  __onFrame(param1: Event): void {
    if (!($is(StageReferance.stage.focus, TextField)) && KeyboardManager.isDown(KeyStroke.VK_SPACE.getCode())) {
      this._self.setCenter(this._self.pos.x, this._self.pos.y, true);
      ($as(StateManager.getState(StateType.FIGHTING), GameViewBase)).map.lockFocusAt(new Point(this._self.pos.x, this._self.pos.y));
      this._isREleaseFours = false;
    }
    else if (!this._isREleaseFours) {
      ($as(StateManager.getState(StateType.FIGHTING), GameViewBase)).map.releaseFocus();
      this._isREleaseFours = true;
    }
  }

  removeEvent(): void {
    StageReferance.stage.removeEventListener(Event.ENTER_FRAME, $m(this, "__onFrame"));
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__mouseUpInStep1"));
    if (this._fastChatBtn) {
      this._fastChatBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__fastChat"));
      this._fastChatBtn.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
      this._fastChatBtn.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    }
    if (this._faceBtn) {
      this._faceBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__face"));
    }
    if (this._facePanel) {
      this._facePanel.removeEventListener(Event.SELECT, $m(this, "__onFaceSelect"));
    }
    IMController.Instance.removeEventListener(IMController.HAS_NEW_MESSAGE, $m(this, "__hasNewHandler"));
    IMController.Instance.removeEventListener(IMController.NO_MESSAGE, $m(this, "__noMessageHandler"));
  }

  enter(param1: DisplayObjectContainer): void {
    this._psychicBar.enter();
    this._customPropBar.enter();
    this._propBar.enter();
    if (this._tweenMax) {
      this._tweenMax.play();
    }
    super.enter(param1);
  }

  leaving(param1: Function = null): void {
    if (this._tweenMax) {
      this._tweenMax.pause();
    }
    super.leaving(param1);
  }

  tweenIn(): void {
    this.y = 600;
    TweenLite.to(this, 0.3, { "y": 503, "onComplete": $m(this, "enterComplete") });
  }

  enterComplete(): void {
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GHOST_FIRST)) {
      this._msgShape = ComponentFactory.Instance.creatBitmap("asset.game.ghost.msg1");
      this._msgShape.x = StageReferance.stageWidth - this._msgShape.width >> 1;
      this._msgShape.y = (StageReferance.stageHeight - this._msgShape.height >> 1) + this._msgShape.height * 2;
      this._msgShape.alpha = 0;
      this._container.addChild(this._msgShape);
      TweenLite.to(this._msgShape, 0.3, { "alpha": 1, "y": StageReferance.stageHeight - this._msgShape.height >> 1 });
      StageReferance.stage.addEventListener(MouseEvent.MOUSE_UP, $m(this, "__mouseUpInStep1"));
      SocketManager.Instance.out.syncWeakStep(Step.GHOST_FIRST);
    }
  }

  __mouseUpInStep1(param1: MouseEvent): void {
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__mouseUpInStep1"));
    if (this._msgShape) {
      TweenLite.killTweensOf(this._msgShape);
    }
    ObjectUtils.disposeObject(this._msgShape);
    this._msgShape = null;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._fastChatBtn);
    this._fastChatBtn = null;
    ObjectUtils.disposeObject(this._faceBtn);
    this._faceBtn = null;
    ObjectUtils.disposeObject(this._fastMovie);
    this._fastMovie = null;
    ObjectUtils.disposeObject(this._facePanel);
    this._facePanel = null;
    ObjectUtils.disposeObject(this._psychicBar);
    this._psychicBar = null;
    ObjectUtils.disposeObject(this._customPropBar);
    this._customPropBar = null;
    ObjectUtils.disposeObject(this._propBar);
    this._propBar = null;
    if (this._msgShape) {
      TweenLite.killTweensOf(this._msgShape);
    }
    ObjectUtils.disposeObject(this._msgShape);
    this._msgShape = null;
    if (this._tweenMax) {
      this._tweenMax.kill();
    }
    this._tweenMax = null;
    super.dispose();
  }

}
$class(SoulState, "game.view.control.SoulState", {
  fields(this: SoulState) {
    this._psychicBar ??= null;
    this._propBar ??= null;
    this._customPropBar ??= null;
    this._tweenMax ??= null;
    this._msgShape ??= null;
    this._fastChatBtn ??= null;
    this._faceBtn ??= null;
    this._fastMovie ??= null;
    this._facePanel ??= null;
    this._facePanelPos ??= null;
    this._isREleaseFours ??= false;
  },
});
