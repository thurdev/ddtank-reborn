// Gerado de `cardSystem/view/cardCollect/CollectTurnPage.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Event } from "@ddt/flash/events/Event";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class CollectTurnPage extends Sprite {
  declare _backGround: Bitmap;
  declare _preBtn: BaseButton;
  declare _nextBtn: BaseButton;
  declare _pageText: FilterFrameText;
  declare _maxPage: number;
  declare _presentPage: number;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  set maxPage(param1: number) {
    param1 |= 0;
    this._maxPage = param1;
  }

  set page(param1: number) {
    param1 |= 0;
    if (this._presentPage == param1) {
      return;
    }
    this._presentPage = param1;
    this._pageText.text = this._presentPage + "/" + this._maxPage;
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  get page(): number {
    return this._presentPage;
  }

  initView(): void {
    this._backGround = ComponentFactory.Instance.creatBitmap("asset.turnPage.bg");
    this._preBtn = ComponentFactory.Instance.creatComponentByStylename("TurnPage.prePageBtn");
    this._nextBtn = ComponentFactory.Instance.creatComponentByStylename("TurnPage.nextPageBtn");
    this._pageText = ComponentFactory.Instance.creatComponentByStylename("TurnPage.pageText");
    this.addChild(this._backGround);
    this.addChild(this._preBtn);
    this.addChild(this._nextBtn);
    this.addChild(this._pageText);
  }

  initEvent(): void {
    this._preBtn.addEventListener(MouseEvent.CLICK, $m(this, "__prePage"));
    this._nextBtn.addEventListener(MouseEvent.CLICK, $m(this, "__nextPage"));
  }

  removeEvent(): void {
    this._preBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__prePage"));
    this._nextBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__nextPage"));
  }

  __prePage(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this.page <= 1) {
      return;
    }
    --this.page;
  }

  __nextPage(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this.page >= this._maxPage) {
      return;
    }
    ++this.page;
  }

  dispose(): void {
    this.removeEvent();
    if (this._backGround) {
      ObjectUtils.disposeObject(this._backGround);
    }
    this._backGround = null;
    if (this._preBtn) {
      ObjectUtils.disposeObject(this._preBtn);
    }
    this._preBtn = null;
    if (this._nextBtn) {
      ObjectUtils.disposeObject(this._nextBtn);
    }
    this._nextBtn = null;
    if (this._pageText) {
      ObjectUtils.disposeObject(this._pageText);
    }
    this._pageText = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CollectTurnPage, "cardSystem.view.cardCollect.CollectTurnPage", {
  implements: [Disposeable],
  fields(this: CollectTurnPage) {
    this._backGround ??= null;
    this._preBtn ??= null;
    this._nextBtn ??= null;
    this._pageText ??= null;
    this._maxPage ??= 0;
    this._presentPage ??= 0;
  },
  describe: "a:maxPage:int:writeonly;a:page:int:readwrite",
});
