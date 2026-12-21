// Gerado de `ddt/view/enthrall/EnthrallView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Component } from "../../../com/pickgliss/ui/core/Component";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { TimeManager } from "../../manager/TimeManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../manager/SoundManager";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { TimeTip } from "./TimeTip";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { EnthrallManager } from "../../manager/EnthrallManager";
import type { Event } from "@ddt/flash/events/Event";

export class EnthrallView extends Component {
  declare _enthrall: ScaleFrameImage;
  declare _enthrallBall: ScaleFrameImage;
  declare _info: TimeTip;
  declare _approveBtn: SimpleBitmapButton;
  declare _manager: EnthrallManager;

  static readonly HALL_VIEW_STATE: number = 0;
  static readonly ROOMLIST_VIEW_STATE: number = 1;
  static readonly GAME_VIEW_STATE: number = 2;

  constructor() {
    super();
  }

  set manager(param1: EnthrallManager) {
    this._manager = param1;
    this.initUI();
  }

  initUI(): void {
    this._enthrall = ComponentFactory.Instance.creat("core.view.enthrall.InfoNormal");
    this._enthrall.setFrame(1);
    this.addChild(this._enthrall);
    this._approveBtn = ComponentFactory.Instance.creat("core.view.enthrall.ValidateBtn");
    this.addChild(this._approveBtn);
    this._enthrallBall = ComponentFactory.Instance.creat("core.view.enthrall.InfoBall");
    this._info = ComponentFactory.Instance.creat("EnthrallTip");
    this._info.visible = false;
    this._info.info_txt.text = "";
    this.addChild(this._info);
    this.addEvent();
  }

  addEvent(): void {
    TimeManager.addEventListener(TimeManager.CHANGE, $m(this, "__changeHandler"));
    this._enthrall.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOverHandler"));
    this._enthrall.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOutHandler"));
    this._enthrallBall.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOverHandler"));
    this._enthrallBall.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOutHandler"));
    this._approveBtn.addEventListener(MouseEvent.CLICK, $m(this, "popFrame"));
  }

  popFrame(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._manager.showCIDCheckerFrame();
  }

  update(): void {
    this.upGameTimeStatus();
  }

  __changeHandler(param1: Event): void {
    if (this.parent == null || this.visible == false) {
      return;
    }
    this.upGameTimeStatus();
  }

  __mouseOverHandler(param1: MouseEvent): void {
    this.upGameTimeStatus();
    this._info.visible = true;
  }

  upGameTimeStatus(): void {
    var _loc1_: number = TimeManager.Instance.totalGameTime;
    this._info.info_txt.text = this.getTimeTxt(_loc1_);
    this.setViewState(_loc1_);
  }

  getTimeTxt(param1: number): string {
    param1 = +param1;
    var _loc2_: number = Math.floor(param1 / 60);
    var _loc3_: number = Math.floor(param1 % 60);
    return (_loc3_ < 10 ? _loc2_ + ":0" + _loc3_ : _loc2_ + ":" + _loc3_) + " / 5:00";
  }

  __mouseOutHandler(param1: MouseEvent): void {
    this._info.info_txt.text = "";
    this.setViewState(TimeManager.Instance.totalGameTime);
    this._info.visible = false;
  }

  setViewState(param1: number): void {
    param1 = +param1;
    var _loc2_: number = Math.floor(param1);
    if (_loc2_ < 180) {
      this._enthrall.setFrame(1);
      this._enthrallBall.setFrame(1);
    }
    else if (_loc2_ < 300) {
      this._enthrall.setFrame(2);
      this._enthrallBall.setFrame(2);
    }
    else if (_loc2_ > 300) {
      this._enthrall.setFrame(3);
      this._enthrallBall.setFrame(3);
    }
  }

  show(param1: EnthrallView): void {
    this.setViewState(TimeManager.Instance.totalGameTime);
  }

  changeBtn(param1: boolean): void {
    this._approveBtn.visible = param1;
  }

  changeToGameState(param1: boolean): void {
    this._enthrallBall.visible = param1;
    this._enthrall.visible = !param1;
    this._approveBtn.visible = !param1;
  }

  removeEvent(): void {
    TimeManager.removeEventListener(TimeManager.CHANGE, $m(this, "__changeHandler"));
    this._enthrall.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOverHandler"));
    this._enthrall.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOutHandler"));
    this._enthrallBall.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOverHandler"));
    this._enthrallBall.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOutHandler"));
    this._approveBtn.removeEventListener(MouseEvent.CLICK, $m(this, "popFrame"));
  }

  dispose(): void {
  }

  get enthrall(): ScaleFrameImage {
    return this._enthrall;
  }

}
$class(EnthrallView, "ddt.view.enthrall.EnthrallView", {
  fields(this: EnthrallView) {
    this._enthrall ??= null;
    this._enthrallBall ??= null;
    this._info ??= null;
    this._approveBtn ??= null;
    this._manager ??= null;
  },
  describe: "a:manager:ddt.manager::EnthrallManager:writeonly;a:enthrall:com.pickgliss.ui.image::ScaleFrameImage:readonly",
});
