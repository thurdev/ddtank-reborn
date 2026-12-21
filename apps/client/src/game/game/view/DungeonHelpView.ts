// Gerado de `game/view/DungeonHelpView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Timer } from "@ddt/flash/utils/Timer";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { TweenLite } from "../../com/greensock/TweenLite";
import { Sine } from "../../com/greensock/easing/Sine";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { GameManager } from "../GameManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { GameTurnButton } from "./smallMap/GameTurnButton";
import type { DungeonInfoView } from "./DungeonInfoView";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";

export class DungeonHelpView extends Sprite {
  declare _isFirst: boolean;
  declare _closeBtn: SimpleBitmapButton;
  declare _time: Timer;
  declare _opened: boolean;
  declare _container: Sprite;
  declare _winTxt1: FilterFrameText;
  declare _winTxt2: FilterFrameText;
  declare _lostTxt1: FilterFrameText;
  declare _lostTxt2: FilterFrameText;
  declare _arrow1: Bitmap;
  declare _arrow2: Bitmap;
  declare _arrow3: Bitmap;
  declare _arrow4: Bitmap;
  declare _tweened: boolean;
  declare _turnButton: GameTurnButton;
  declare _barrier: DungeonInfoView;
  declare _gameContainer: DisplayObjectContainer;
  declare _sourceRect: Rectangle;
  declare _showed: boolean;

  constructor(param1: GameTurnButton, param2: DungeonInfoView, param3: DisplayObjectContainer) {
    super();
    $init(this);
    this._isFirst = true;
    this.buttonMode = false;
    this.mouseEnabled = false;
    this._turnButton = param1;
    this._barrier = param2;
    this._gameContainer = param3;
    this._container = new Sprite();
    var _loc4_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.game.missionInfoBG2Asset");
    this._container.addChild(_loc4_);
    this._container.x = 211;
    this._container.y = 65;
    this.addChild(this._container);
    this._winTxt1 = ComponentFactory.Instance.creat("asset.DungeonHelpView.winTxt1");
    this._container.addChild(this._winTxt1);
    this._winTxt2 = ComponentFactory.Instance.creat("asset.DungeonHelpView.winTxt2");
    this._container.addChild(this._winTxt2);
    this._lostTxt1 = ComponentFactory.Instance.creat("asset.DungeonHelpView.lostTxt1");
    this._container.addChild(this._lostTxt1);
    this._lostTxt2 = ComponentFactory.Instance.creat("asset.DungeonHelpView.lostTxt2");
    this._container.addChild(this._lostTxt2);
    this._closeBtn = ComponentFactory.Instance.creat("asset.game.DungeonHelpView.closeBtn");
    this._container.addChild(this._closeBtn);
    this._arrow1 = ComponentFactory.Instance.creat("asset.game.missionHelpArrow2");
    this._container.addChild(this._arrow1);
    this._arrow1.visible = false;
    this._arrow2 = ComponentFactory.Instance.creat("asset.game.missionHelpArrow2");
    this._container.addChild(this._arrow2);
    this._arrow2.visible = false;
    this._arrow3 = ComponentFactory.Instance.creat("asset.game.missionHelpArrow1");
    this._container.addChild(this._arrow3);
    this._arrow3.visible = false;
    this._arrow4 = ComponentFactory.Instance.creat("asset.game.missionHelpArrow1");
    this._container.addChild(this._arrow4);
    this._arrow4.visible = false;
    this.setText();
    this._sourceRect = new Rectangle(0, 0, 424, 132);
    this._sourceRect.x = StageReferance.stageWidth - this._sourceRect.width >> 1;
    this._sourceRect.y = StageReferance.stageHeight - this._sourceRect.height >> 1;
    this.addEventListener(MouseEvent.CLICK, $m(this, "__closeHandler"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__startEffect"));
  }

  closeComplete(): void {
    if (this.parent) {
      this.parent.removeChild(this);
      if (this._isFirst) {
        this._turnButton.isFirst = false;
        this._turnButton.shine();
        this._isFirst = false;
      }
    }
  }

  openComplete(): void {
  }

  open(): void {
    if (this._tweened) {
      TweenLite.killTweensOf(this._container, true);
    }
    this._gameContainer.addChild(this);
    this._tweened = true;
    this._opened = true;
    TweenLite.to(this, 0.3, { "x": this._sourceRect.x, "y": this._sourceRect.y, "width": this._sourceRect.width, "height": this._sourceRect.height, "ease": $m(Sine, "easeOut"), "onComplete": $m(this, "openComplete") });
    this._winTxt2.text = "";
    this._winTxt2.visible = false;
  }

  close(param1: Rectangle): void {
    if (this._tweened) {
      TweenLite.killTweensOf(this, true);
    }
    this._tweened = true;
    this._opened = false;
    TweenLite.to(this, 0.6, { "width": param1.width, "height": param1.height, "x": param1.x, "y": param1.y, "ease": $m(Sine, "easeIn"), "onComplete": $m(this, "closeComplete") });
  }

  __sleepOrStop(): void {
    if (this._isFirst) {
      this._time = new Timer(2000, 1);
      this._time.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
      this._time.start();
      this._showed = true;
    }
  }

  __timerComplete(param1: TimerEvent): void {
    var _loc2_: Rectangle = this._turnButton.getBounds(this._gameContainer);
    _loc2_.x = 860;
    _loc2_.y = 5;
    this.close(_loc2_);
    this.clearTime();
  }

  clearTime(): void {
    if (this._time) {
      this._time.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
      this._time.stop();
    }
    this._time = null;
  }

  setText(): void {
    var _loc2_: any[] = null;
    var _loc1_: any[] = null;
    _loc2_ = null;
    _loc1_ = GameManager.Instance.Current.missionInfo.success.split("<br>");
    _loc2_ = GameManager.Instance.Current.missionInfo.failure.split("<br>");
    this._winTxt1.text = _loc1_[0];
    this._arrow1.y = this._winTxt1.y + 5;
    this._arrow1.x = this._winTxt1.x - 15;
    this._arrow1.visible = true;
    if (_loc1_.length >= 2) {
      this._winTxt2.text = _loc1_[1];
      this._winTxt2.y = this._winTxt1.y + this._winTxt1.textHeight + 25;
      this._arrow2.y = this._winTxt2.y + 5;
      this._arrow2.x = this._winTxt2.x - 15;
      this._arrow2.visible = true;
    }
    else {
      this._arrow2.visible = false;
    }
    this._lostTxt1.text = _loc2_[0];
    this._arrow3.y = this._lostTxt1.y + 5;
    this._arrow3.x = this._lostTxt1.x - 15;
    this._arrow3.visible = true;
    if (_loc2_.length >= 2) {
      this._lostTxt2.text = _loc2_[1];
      this._lostTxt2.y = this._lostTxt1.y + this._lostTxt1.textHeight;
      this._arrow4.y = this._lostTxt2.y + 5;
      this._arrow4.x = this._lostTxt2.x - 15;
      this._arrow4.visible = true;
    }
    else {
      this._arrow4.visible = false;
    }
  }

  dispose(): void {
    this.clearTime();
    if (this._tweened) {
      TweenLite.killTweensOf(this._container);
    }
    if (this._closeBtn) {
      this._closeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__closeHandler"));
      ObjectUtils.disposeObject(this._closeBtn);
      this._closeBtn = null;
    }
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__closeHandler"));
    this._winTxt1.dispose();
    this._winTxt1 = null;
    this._winTxt2.dispose();
    this._winTxt2 = null;
    this._lostTxt1.dispose();
    this._lostTxt1 = null;
    this._lostTxt2.dispose();
    this._lostTxt2 = null;
    this._container.removeChild(this._arrow1);
    this._arrow1.bitmapData.dispose();
    this._arrow1 = null;
    this._container.removeChild(this._arrow2);
    this._arrow2.bitmapData.dispose();
    this._arrow2 = null;
    this._container.removeChild(this._arrow3);
    this._arrow3.bitmapData.dispose();
    this._arrow3 = null;
    this._container.removeChild(this._arrow4);
    this._arrow4.bitmapData.dispose();
    this._arrow4 = null;
    ObjectUtils.disposeAllChildren(this._container);
    if (this._container.parent) {
      this.removeChild(this._container);
    }
    this._container = null;
    this._turnButton = null;
    if (this._barrier) {
      this._barrier.dispose();
    }
    this._barrier = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  __startEffect(param1: Event): void {
    this._opened = true;
    this.x = StageReferance.stageWidth >> 1;
    this.y = StageReferance.stageHeight >> 1;
    this.width = 1;
    this.height = 1;
    TweenLite.to(this, 1, { "x": this._sourceRect.x, "y": this._sourceRect.y, "width": this._sourceRect.width, "height": this._sourceRect.height, "ease": $m(Sine, "easeOut"), "onComplete": $m(this, "__sleepOrStop") });
  }

  __closeHandler(param1: MouseEvent): void {
    var _loc2_: Rectangle = null;
    SoundManager.instance.play("008");
    if (this._isFirst) {
      this.close(new Rectangle(1000, 0, 2, 2));
    }
    else {
      _loc2_ = this._barrier.getBounds(this._gameContainer);
      _loc2_.height = 1;
      _loc2_.width = 1;
      this.close(_loc2_);
    }
    StageReferance.stage.focus = null;
  }

  get opened(): boolean {
    return this._opened;
  }

  get showed(): boolean {
    return this._showed;
  }

}
$class(DungeonHelpView, "game.view.DungeonHelpView", {
  implements: [Disposeable],
  fields(this: DungeonHelpView) {
    this._isFirst ??= false;
    this._closeBtn ??= null;
    this._time ??= null;
    this._opened ??= false;
    this._container ??= null;
    this._winTxt1 ??= null;
    this._winTxt2 ??= null;
    this._lostTxt1 ??= null;
    this._lostTxt2 ??= null;
    this._arrow1 ??= null;
    this._arrow2 ??= null;
    this._arrow3 ??= null;
    this._arrow4 ??= null;
    this._tweened = false;
    this._turnButton ??= null;
    this._barrier ??= null;
    this._gameContainer ??= null;
    this._sourceRect ??= null;
    this._showed = false;
  },
  describe: "a:opened:Boolean:readonly;a:showed:Boolean:readonly",
});
