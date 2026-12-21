// Gerado de `game/view/experience/ExpCountingTxt.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { TweenLite } from "../../../com/greensock/TweenLite";
import { Quad } from "../../../com/greensock/easing/Quad";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class ExpCountingTxt extends Sprite {
  declare _text: any;
  declare _value: number;
  declare _targetValue: number;
  declare _style: string;
  declare _filters: any[];
  declare _plus: string;
  declare maxValue: number;

  constructor(param1: string, param2: string) {
    super();
    $init(this);
    this._style = param1;
    this._filters = param2.split(",");
    this.init();
  }

  get value(): number {
    return this._value;
  }

  set value(param1: number) {
    param1 = +param1;
    this._value = param1;
  }

  get targetValue(): number {
    return this._targetValue;
  }

  init(): void {
    this._text = ComponentFactory.Instance.creatComponentByStylename(this._style);
    this._value = 0;
    this._targetValue = 0;
    this._plus = "+";
    this._text.text = this._plus + String(this._value) + " ";
    var _loc1_: any[] = [];
    var _loc2_: number = 0;
    while (_loc2_ < this._filters.length) {
      _loc1_.push(ComponentFactory.Instance.model.getSet(this._filters[_loc2_]));
      _loc2_++;
    }
    this._text.filters = _loc1_;
    this.addChild(this._text);
  }

  updateNum(param1: number, param2: boolean = true): void {
    param1 = +param1;
    if (param2) {
      this._targetValue += param1;
    }
    else {
      this._targetValue = param1;
    }
    if (this._targetValue > this.maxValue) {
      this._targetValue = this.maxValue;
    }
    TweenLite.killTweensOf(this);
    TweenLite.to(this, 0.5, { "value": this._targetValue, "ease": $m(Quad, "easeOut"), "onUpdate": $m(this, "updateText"), "onComplete": $m(this, "complete") });
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  updateText(): void {
    var _loc2_: string = null;
    if (!this._text) {
      return;
    }
    var _loc1_: string = this._text.text;
    if (this._value < 0) {
      _loc2_ = String(Math.round(this._value)) + " ";
    }
    else {
      _loc2_ = this._plus + String(Math.round(this._value)) + " ";
    }
    if (_loc2_.indexOf("+") && _loc2_.indexOf("-")) {
      _loc2_ = _loc2_.replace("-", "");
    }
    if (_loc1_ != "+0 " && _loc2_ != _loc1_) {
      SoundManager.instance.play("143");
    }
    this._text.text = _loc2_;
  }

  complete(param1: Event = null): void {
    this._value = this._targetValue;
    this.updateText();
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._text);
    this._text = null;
    this._filters = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ExpCountingTxt, "game.view.experience.ExpCountingTxt", {
  implements: [Disposeable],
  fields(this: ExpCountingTxt) {
    this._text ??= undefined;
    this._value ??= NaN;
    this._targetValue ??= NaN;
    this._style ??= null;
    this._filters ??= null;
    this._plus ??= null;
    this.maxValue = 2147483647;
  },
  describe: "v:maxValue:int;a:value:Number:readwrite;a:targetValue:Number:readonly",
});
