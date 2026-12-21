// Gerado de `consortion/view/selfConsortia/TakeInTurnPage.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class TakeInTurnPage extends Sprite {
  declare _bg: Bitmap;
  declare _next: BaseButton;
  declare _pre: BaseButton;
  declare _page: FilterFrameText;
  declare _present: number;
  declare _sum: number;

  static readonly PAGE_CHANGE: string = "pageChange";

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  get present(): number {
    return this._present;
  }

  set present(param1: number) {
    param1 |= 0;
    this._present = param1;
    this.setPage();
  }

  get sum(): number {
    return this._sum;
  }

  set sum(param1: number) {
    param1 |= 0;
    this._sum = param1 < 1 ? int(int(1)) : int(int(param1));
    this.setPage();
    this.setBtnState();
  }

  setPage(): void {
    this._page.text = this._present + "/" + this._sum;
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.consortion.takeIn.pageBg");
    this._next = ComponentFactory.Instance.creatComponentByStylename("consortion.takeInItem.turnPage.next");
    this._pre = ComponentFactory.Instance.creatComponentByStylename("consortion.takeInItem.turnPage.pre");
    this._page = ComponentFactory.Instance.creatComponentByStylename("consortion.takeInItem.turnPage.page");
    this.addChild(this._bg);
    this.addChild(this._next);
    this.addChild(this._pre);
    this.addChild(this._page);
  }

  initEvent(): void {
    this._next.addEventListener(MouseEvent.CLICK, $m(this, "__nextHanlder"));
    this._pre.addEventListener(MouseEvent.CLICK, $m(this, "__preHanlder"));
  }

  removeEvent(): void {
    this._next.removeEventListener(MouseEvent.CLICK, $m(this, "__nextHanlder"));
    this._pre.removeEventListener(MouseEvent.CLICK, $m(this, "__preHanlder"));
  }

  __nextHanlder(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    ++this.present;
    if (this._present > this._sum) {
      this.present = this.sum;
    }
    else {
      this.dispatchEvent(new Event(TakeInTurnPage.PAGE_CHANGE));
    }
    this.setBtnState();
  }

  setBtnState(): void {
    if (this.present == 1) {
      this._pre.enable = false;
      this._pre.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    }
    else {
      this._pre.enable = true;
      this._pre.filters = null;
    }
    if (this.present == this.sum) {
      this._next.enable = false;
      this._next.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    }
    else {
      this._next.enable = true;
      this._next.filters = null;
    }
  }

  __preHanlder(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    --this.present;
    if (this._present < 1) {
      this.present = 1;
    }
    else {
      this.dispatchEvent(new Event(TakeInTurnPage.PAGE_CHANGE));
    }
    this.setBtnState();
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._next = null;
    this._pre = null;
    this._page = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TakeInTurnPage, "consortion.view.selfConsortia.TakeInTurnPage", {
  implements: [Disposeable],
  fields(this: TakeInTurnPage) {
    this._bg ??= null;
    this._next ??= null;
    this._pre ??= null;
    this._page ??= null;
    this._present = 1;
    this._sum = 1;
  },
  describe: "a:present:int:readwrite;a:sum:int:readwrite",
});
