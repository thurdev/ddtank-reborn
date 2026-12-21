// Gerado de `hamster/view/MapView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $cls, $init, $m, $statics, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Hammer } from "../objects/Hammer";
import { BooGoo } from "../objects/BooGoo";
import { Timer } from "@ddt/flash/utils/Timer";
import { PopupTimerManager } from "../manager/PopupTimerManager";
import { CursorManager } from "../CursorManager";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { GameEvent } from "../events/GameEvent";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { SimpleButton } from "@ddt/flash/display/SimpleButton";
import type { TextField } from "@ddt/flash/text/TextField";
import type { GameController } from "../GameController";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class MapView extends Sprite {
  declare _mapAsset: MovieClip;
  declare _hammer: Hammer;
  declare _btnClose: SimpleButton;
  declare _boguContainer: Sprite;
  declare _bogus: BooGoo[];
  declare _scoreField: TextField;
  declare _popupInterval: number;
  declare _popupTimer: Timer;
  declare _isPaused: boolean;
  declare _ctrller: GameController;
  declare _popupMgr: PopupTimerManager;

  declare static BOGU_POS_ARRAY: any[];

  constructor(ctrller: GameController) {
    super();
    $init(this);
    this._ctrller = ctrller;
    this.initView();
    this.addEvent();
  }

  initView(): void {
    var i: number = 0;
    var bogu: BooGoo = null;
    this._mapAsset = new ($cls("asset.hamster.hallAsset"))();
    this.addChild(this._mapAsset);
    this._scoreField = this._mapAsset["score_mc"]["scoreTxt"];
    this._scoreField.text = "0";
    this._btnClose = this._mapAsset["close_btn"];
    this.addChild(this._btnClose);
    this._hammer = new Hammer();
    CursorManager.Instance.show(this._hammer);
    this._boguContainer = new Sprite();
    this.addChild(this._boguContainer);
    this._bogus = [];
    for (i = 0; i < MapView.BOGU_POS_ARRAY.length; i++) {
      bogu = new BooGoo();
      bogu.x = Number(MapView.BOGU_POS_ARRAY[i].x);
      bogu.y = Number(MapView.BOGU_POS_ARRAY[i].y);
      this._boguContainer.addChild(bogu);
      this._bogus.push(bogu);
    }
    this._popupMgr = new PopupTimerManager(1500, 700, 160);
  }

  setPopupTimer(interval: number): void {
    interval = +interval;
    if (Boolean(this._popupTimer)) {
      this._popupTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onPopupTimer"));
    }
    this._popupTimer = new Timer(interval);
    this._popupTimer.addEventListener(TimerEvent.TIMER, $m(this, "__onPopupTimer"));
    this._popupTimer.start();
  }

  addEvent(): void {
    StageReferance.stage.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__mouseDown"));
    this._ctrller.addEventListener(GameEvent.HIT_ADDSCORE, $m(this, "__hitAddscore"));
    this._ctrller.addEventListener(GameEvent.QUICKEN, $m(this, "__quicken"));
    this._btnClose.addEventListener(MouseEvent.CLICK, $m(this, "__btnCloseClick"));
    this._popupMgr.addEventListener(PopupTimerManager.POPUP_TIMER, $m(this, "__onPopupTimer"));
    this._popupMgr.start();
  }

  removeEvent(): void {
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__mouseDown"));
    this._ctrller.removeEventListener(GameEvent.HIT_ADDSCORE, $m(this, "__hitAddscore"));
    this._ctrller.removeEventListener(GameEvent.QUICKEN, $m(this, "__quicken"));
    this._btnClose.removeEventListener(MouseEvent.CLICK, $m(this, "__btnCloseClick"));
    this._popupMgr.removeEventListener(PopupTimerManager.POPUP_TIMER, $m(this, "__onPopupTimer"));
  }

  __showComptele(evt: Event): void {
    this._popupMgr.resume();
  }

  __quicken(evt: GameEvent): void {
    this._popupMgr.quicken();
  }

  __hitAddscore(evt: GameEvent): void {
    this._scoreField.text = String(evt.paras[0]);
  }

  __onPopupTimer(evt: Event): void {
    var popupIdx: number = this._ctrller.getPopupIndex();
    this._bogus[popupIdx].showUp();
  }

  __mouseDown(evt: MouseEvent): void {
    this._hammer.attack();
    this.attackHitTest();
  }

  __btnCloseClick(eve: MouseEvent): void {
    this.dispatchEvent(new Event(Event.CLOSE));
  }

  attackHitTest(): void {
    var len: number = int(this._bogus.length);
    for (var i: number = 0; i < len; i++) {
      if (this._bogus[i].isShowup && this._bogus[i].hitTestPoint(this._hammer.x, this._hammer.y, true)) {
        this._bogus[i].whackDown();
        this._ctrller.attackAddScore();
        break;
      }
    }
  }

  dispose(): void {
    var child: DisplayObject = null;
    this.removeEvent();
    CursorManager.Instance.hide();
    if (Boolean(this._mapAsset)) {
      ObjectUtils.disposeObject(this._mapAsset);
    }
    this._mapAsset = null;
    if (Boolean(this._scoreField)) {
      ObjectUtils.disposeObject(this._scoreField);
    }
    this._scoreField = null;
    while (this._boguContainer.numChildren > 0) {
      child = this._boguContainer.getChildAt(0);
      child.removeEventListener(BooGoo.SHOW_COMPTELE, $m(this, "__showComptele"));
      ObjectUtils.disposeObject(child);
    }
    if (Boolean(this._boguContainer)) {
      ObjectUtils.disposeObject(this._boguContainer);
    }
    this._boguContainer = null;
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

}
$class(MapView, "hamster.view.MapView", {
  implements: [Disposeable],
  fields(this: MapView) {
    this._mapAsset ??= null;
    this._hammer ??= null;
    this._btnClose ??= null;
    this._boguContainer ??= null;
    this._bogus ??= null;
    this._scoreField ??= null;
    this._popupInterval ??= NaN;
    this._popupTimer ??= null;
    this._isPaused ??= false;
    this._ctrller ??= null;
    this._popupMgr ??= null;
  },
});
$statics(MapView, ["BOGU_POS_ARRAY"], () => {
  MapView.BOGU_POS_ARRAY = [{ "x": 115, "y": 135 }, { "x": 285, "y": 125 }, { "x": 460, "y": 135 }, { "x": 200, "y": 190 }, { "x": 370, "y": 190 }, { "x": 140, "y": 290 }, { "x": 285, "y": 260 }, { "x": 435, "y": 290 }];
});
