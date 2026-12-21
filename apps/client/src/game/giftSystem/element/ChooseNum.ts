// Gerado de `giftSystem/element/ChooseNum.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Event } from "@ddt/flash/events/Event";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";

export class ChooseNum extends Sprite {
  declare _BG: Bitmap;
  declare _leftBtn: Sprite;
  declare _rightBtn: Sprite;
  declare _numShow: TextInput;
  declare _number: number;

  static readonly NUMBER_IS_CHANGE: string = "numberIsChange";

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  set number(param1: number) {
    param1 |= 0;
    this._number = param1;
    this._numShow.text = this._number.toString();
    this.dispatchEvent(new Event(ChooseNum.NUMBER_IS_CHANGE));
  }

  get number(): number {
    return this._number;
  }

  initView(): void {
    this._BG = ComponentFactory.Instance.creatBitmap("asset.GiftCartItem.BG");
    this._leftBtn = this.drawSprit();
    this._rightBtn = this.drawSprit();
    this._numShow = ComponentFactory.Instance.creatComponentByStylename("ChooseNum.numShow");
    this._numShow.textField.restrict = "0-9";
    this._numShow.textField.maxChars = 4;
    this.addChild(this._BG);
    this.addChild(this._leftBtn);
    this.addChild(this._rightBtn);
    this.addChild(this._numShow);
    this._leftBtn.x = 1;
    this._leftBtn.y = 5;
    this._rightBtn.x = 127;
    this._rightBtn.y = 5;
    this.number = 1;
  }

  drawSprit(): Sprite {
    var _loc1_: Sprite = null;
    _loc1_ = null;
    _loc1_ = new Sprite();
    _loc1_.graphics.beginFill(0, 0);
    _loc1_.graphics.drawRect(0, 0, 28, 28);
    _loc1_.graphics.endFill();
    _loc1_.buttonMode = true;
    return _loc1_;
  }

  initEvent(): void {
    this._leftBtn.addEventListener(MouseEvent.CLICK, $m(this, "__leftClick"));
    this._rightBtn.addEventListener(MouseEvent.CLICK, $m(this, "__rightClick"));
    this._numShow.addEventListener(Event.CHANGE, $m(this, "__numberChange"));
  }

  __rightClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this.number == 9999) {
      return;
    }
    ++this.number;
  }

  __leftClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this.number == 1) {
      return;
    }
    --this.number;
  }

  removeEvent(): void {
    this._leftBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__leftClick"));
    this._rightBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__rightClick"));
    this._numShow.addEventListener(Event.CHANGE, $m(this, "__numberChange"));
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._BG = null;
    this._leftBtn = null;
    this._rightBtn = null;
    this._numShow = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  __numberChange(param1: Event): void {
    if (this._numShow.text == "" || parseInt(this._numShow.text) == 0) {
      this.number = 1;
    }
    else {
      this.number = int(parseInt(this._numShow.text));
    }
  }

}
$class(ChooseNum, "giftSystem.element.ChooseNum", {
  implements: [Disposeable],
  fields(this: ChooseNum) {
    this._BG ??= null;
    this._leftBtn ??= null;
    this._rightBtn ??= null;
    this._numShow ??= null;
    this._number ??= 0;
  },
  describe: "a:number:int:readwrite",
});
