// Gerado de `giftSystem/element/TurnPage.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Event } from "@ddt/flash/events/Event";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class TurnPage extends Sprite {
  declare _BG: Bitmap;
  declare _numShow: FilterFrameText;
  declare _leftBtn: Sprite;
  declare _rightBtn: Sprite;
  declare _current: number;
  declare _total: number;

  static readonly CURRENTPAGE_CHANGE: string = "currentPageChange";

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  set current(param1: number) {
    param1 |= 0;
    if (this._current == param1) {
      return;
    }
    this._current = param1;
    this._numShow.text = this._current + "/" + this._total;
    this.dispatchEvent(new Event(TurnPage.CURRENTPAGE_CHANGE));
  }

  get current(): number {
    return this._current;
  }

  set total(param1: number) {
    param1 |= 0;
    if (this._total == param1) {
      return;
    }
    this._total = param1;
    this._numShow.text = this._current + "/" + this._total;
  }

  get total(): number {
    return this._total;
  }

  initView(): void {
    this._BG = ComponentFactory.Instance.creatBitmap("asset.giftShop.turnPage");
    this._numShow = ComponentFactory.Instance.creatComponentByStylename("TurnPage.numShow");
    this._leftBtn = this.drawSprit();
    this._rightBtn = this.drawSprit();
    this.addChild(this._BG);
    this.addChild(this._numShow);
    this.addChild(this._leftBtn);
    this.addChild(this._rightBtn);
    this._leftBtn.x = this._leftBtn.y = this._rightBtn.y = 2;
    this._rightBtn.x = 90;
  }

  drawSprit(): Sprite {
    var _loc1_: Sprite = null;
    _loc1_ = null;
    _loc1_ = new Sprite();
    _loc1_.graphics.beginFill(0, 0);
    _loc1_.graphics.drawRect(0, 0, 25, 25);
    _loc1_.graphics.endFill();
    _loc1_.buttonMode = true;
    return _loc1_;
  }

  initEvent(): void {
    this._leftBtn.addEventListener(MouseEvent.CLICK, $m(this, "__leftClick"));
    this._rightBtn.addEventListener(MouseEvent.CLICK, $m(this, "__rightClick"));
  }

  __rightClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._current >= this._total) {
      this.current = 1;
    }
    else {
      ++this.current;
    }
  }

  __leftClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._current <= 1) {
      this.current = this.total;
    }
    else {
      --this.current;
    }
  }

  removeEvent(): void {
    this._leftBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__leftClick"));
    this._rightBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__rightClick"));
  }

  dispose(): void {
    this.removeEvent();
    if (this._BG) {
      ObjectUtils.disposeObject(this._BG);
    }
    this._BG = null;
    if (this._numShow) {
      ObjectUtils.disposeObject(this._numShow);
    }
    this._numShow = null;
    if (this._leftBtn) {
      ObjectUtils.disposeObject(this._leftBtn);
    }
    this._leftBtn = null;
    if (this._rightBtn) {
      ObjectUtils.disposeObject(this._rightBtn);
    }
    this._rightBtn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TurnPage, "giftSystem.element.TurnPage", {
  implements: [Disposeable],
  fields(this: TurnPage) {
    this._BG ??= null;
    this._numShow ??= null;
    this._leftBtn ??= null;
    this._rightBtn ??= null;
    this._current ??= 0;
    this._total ??= 0;
  },
  describe: "a:current:int:readwrite;a:total:int:readwrite",
});
