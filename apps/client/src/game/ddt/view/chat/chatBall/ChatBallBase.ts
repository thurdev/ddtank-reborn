// Gerado de `ddt/view/chat/chatBall/ChatBallBase.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Timer } from "@ddt/flash/utils/Timer";
import { Point } from "@ddt/flash/geom/Point";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { Event } from "@ddt/flash/events/Event";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { ChatBallBackground } from "./ChatBallBackground";
import type { ChatBallTextAreaBase } from "./ChatBallTextAreaBase";

export class ChatBallBase extends Sprite {
  declare POP_REPEAT: number;
  declare POP_DELAY: number;
  declare paopaoMC: MovieClip;
  declare _popupTimer: Timer;
  declare _chatballBackground: ChatBallBackground;
  declare _field: ChatBallTextAreaBase;

  constructor() {
    super();
    $init(this);
    this._popupTimer = new Timer(this.POP_DELAY, this.POP_REPEAT);
    this.hide();
  }

  setText(param1: string, param2: number = 0): void {
    param2 |= 0;
  }

  get field(): ChatBallTextAreaBase {
    return this._field;
  }

  set direction(param1: Point) {
    this.paopao.direction = param1;
    this.fitSize(this.field);
  }

  set directionX(param1: number) {
    param1 = +param1;
    this.direction = new Point(param1, this.paopao.direction.y);
  }

  set directionY(param1: number) {
    param1 = +param1;
    this.direction = new Point(this.paopao.direction.x, param1);
  }

  get paopao(): ChatBallBackground {
    return this._chatballBackground;
  }

  fitSize(param1: MovieClip): void {
    this.paopao.fitSize(new Point(param1.width, param1.height));
    param1.x = this.paopao.textArea.x;
    param1.y = this.paopao.textArea.y;
    if (this.paopao.textArea.width / param1.width > this.paopao.textArea.height / param1.height) {
      param1.x = this.paopao.textArea.x + (this.paopao.textArea.width - param1.width) / 2;
    }
    else {
      param1.y = this.paopao.textArea.y + (this.paopao.textArea.height - param1.height) / 2;
    }
    this.addChild(param1);
  }

  beginPopDelay(): void {
    this._popupTimer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onPopupTimer"), false, 0, true);
    this._popupTimer.reset();
    this._popupTimer.start();
  }

  __onPopupTimer(param1: TimerEvent): void {
    this._popupTimer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onPopupTimer"));
    this._popupTimer.stop();
    this.hide();
  }

  hide(): void {
    this.visible = false;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  show(): void {
    this.visible = true;
  }

  clear(): void {
    this._popupTimer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onPopupTimer"));
    this._popupTimer.stop();
  }

  dispose(): void {
    if (this._popupTimer) {
      this._popupTimer.stop();
      this._popupTimer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onPopupTimer"));
      this._popupTimer = null;
    }
    if (this.paopao && this.paopao.parent) {
      this.removeChild(this.paopao);
    }
    if (this._field) {
      this._field.dispose();
    }
    this._field = null;
    if (this._chatballBackground) {
      this._chatballBackground.dispose();
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ChatBallBase, "ddt.view.chat.chatBall.ChatBallBase", {
  fields(this: ChatBallBase) {
    this.POP_REPEAT = 1;
    this.POP_DELAY = 2300;
    this.paopaoMC ??= null;
    this._popupTimer ??= null;
    this._chatballBackground ??= null;
    this._field ??= null;
  },
  describe: "a:direction:flash.geom::Point:writeonly;a:directionX:Number:writeonly;a:directionY:Number:writeonly",
});
