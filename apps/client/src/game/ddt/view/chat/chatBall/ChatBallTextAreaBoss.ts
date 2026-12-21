// Gerado de `ddt/view/chat/chatBall/ChatBallTextAreaBoss.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { ChatBallTextAreaNPC } from "./ChatBallTextAreaNPC";
import { Sprite } from "@ddt/flash/display/Sprite";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { StyleSheet } from "@ddt/flash/text/StyleSheet";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../../manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class ChatBallTextAreaBoss extends ChatBallTextAreaNPC {
  declare TYPEDLENGTH: number;
  declare TYPEINTERVAL: number;
  declare _maskMC: Sprite;
  declare _bmdata: BitmapData;
  declare _bmp: Bitmap;
  declare _typeTimer: Timer;
  declare _count: number;
  declare animation: boolean;

  constructor() {
    super();
    this._typeTimer = new Timer(this.TYPEINTERVAL);
    this._typeTimer.addEventListener(TimerEvent.TIMER, $m(this, "__onTypeTimerTick"));
  }

  setFormat(): void {
    var _loc1_: StyleSheet = new StyleSheet();
    _loc1_.parseCSS("p{font-size:16px;text-align:left;font-weight:bold;leading:3px;}" + ".red{color:#FF0000;}" + ".blue{color:#0000FF;}" + ".green{color:#00FF00;}");
    this.tf.styleSheet = _loc1_;
  }

  set text(param1: string) {
    super.text = param1;
    ObjectUtils.disposeObject(this._maskMC);
    this._maskMC = new Sprite();
    this.addChild(this._maskMC);
    this._maskMC.x = this.tf.x - 2;
    this._maskMC.y = this.tf.y - 2;
    ObjectUtils.disposeObject(this._bmp);
    this._bmdata = new BitmapData(this.tf.width, this.tf.height + 4);
    this._bmdata.draw(this.tf);
    this._bmp = new Bitmap(this._bmdata);
    this._bmp.x = this.tf.x;
    this._bmp.y = this.tf.y;
    this.addChild(this._bmp);
    this._bmp.mask = this._maskMC;
    this._count = 0;
    this.tf.visible = false;
    this._typeTimer.addEventListener(TimerEvent.TIMER, $m(this, "__onTypeTimerTick"));
    this._typeTimer.reset();
    this._typeTimer.start();
    if (!this.animation) {
      SoundManager.instance.play("008");
      this._typeTimer.stop();
      this.drawFullMask();
    }
  }

  __onTypeTimerTick(param1: TimerEvent): void {
    if (this._count < 15) {
      SoundManager.instance.play("120");
    }
    while (!this._text.charAt(this._count)) {
      --this._count;
      this._typeTimer.stop();
      this.textDisplayCompleted();
    }
    this.redrawMask(this._count);
    this._count += this.TYPEDLENGTH;
  }

  drawFullMask(): void {
    this._typeTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onTypeTimerTick"));
    this._bmp.mask = null;
    this.textDisplayCompleted();
  }

  redrawMask(param1: number): void {
    param1 |= 0;
    if (!this._text.charAt(this._count)) {
      return;
    }
    var _loc3_: string = this._text.charAt(param1);
    var _loc4_: Rectangle = this.tf.getCharBoundaries(param1);
    if (_loc4_ == null) {
      return;
    }
    this._maskMC.graphics.clear();
    this._maskMC.graphics.lineStyle(0);
    this._maskMC.graphics.beginFill(13421772);
    this._maskMC.graphics.moveTo(0, -2);
    this._maskMC.graphics.lineTo(0, _loc4_.y + _loc4_.height);
    this._maskMC.graphics.lineTo(_loc4_.x + _loc4_.width, _loc4_.y + _loc4_.height);
    this._maskMC.graphics.lineTo(_loc4_.x + _loc4_.width, _loc4_.y - 2);
    this._maskMC.graphics.lineTo(this.tf.width, _loc4_.y - 2);
    this._maskMC.graphics.lineTo(this.tf.width, -2);
    this._maskMC.graphics.lineTo(0, -2);
    this._maskMC.graphics.endFill();
    this.addChild(this._maskMC);
  }

  clear(): void {
    super.clear();
    if (this._bmp && this._bmp.parent) {
      this._bmp.parent.removeChild(this._bmp);
    }
  }

  textDisplayCompleted(): void {
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  dispose(): void {
    if (this._typeTimer) {
      this._typeTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onTypeTimerTick"));
    }
    this.clear();
    ObjectUtils.disposeObject(this._bmdata);
    this._bmdata = null;
    this._bmp = null;
    ObjectUtils.disposeObject(this._maskMC);
    this._maskMC = null;
    super.dispose();
  }

}
$class(ChatBallTextAreaBoss, "ddt.view.chat.chatBall.ChatBallTextAreaBoss", {
  fields(this: ChatBallTextAreaBoss) {
    this.TYPEDLENGTH = 1;
    this.TYPEINTERVAL = 20;
    this._maskMC ??= null;
    this._bmdata ??= null;
    this._bmp ??= null;
    this._typeTimer ??= null;
    this._count ??= 0;
    this.animation = true;
  },
  describe: "v:animation:Boolean;a:text:String:writeonly",
});
