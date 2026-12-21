// Gerado de `times/view/TimesContentView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TimesController } from "../TimesController";
import { TimesPicGroup } from "./TimesPicGroup";
import { Shape } from "@ddt/flash/display/Shape";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TimesUtils } from "../utils/TimesUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TimesEvent } from "../data/TimesEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { TimesPicInfo } from "../data/TimesPicInfo";

export class TimesContentView extends Sprite {
  declare _controller: TimesController;
  declare _bigPics: TimesPicGroup;
  declare _prePageBtn: SimpleBitmapButton;
  declare _nextPageBtn: SimpleBitmapButton;
  declare _maskShape: Shape;
  declare _maxIdx: number;
  declare _picType: string;

  constructor() {
    super();
    $init(this);
  }

  init(param1: TimesPicInfo[]): void {
    this._controller = TimesController.Instance;
    this._maxIdx = param1.length;
    this._maskShape = new Shape();
    this._maskShape.graphics.beginFill(0, 0.5);
    this._maskShape.graphics.drawRoundRect(0, 0, 745, 406, 15, 15);
    this._maskShape.graphics.endFill();
    this._bigPics = new TimesPicGroup(param1);
    this._prePageBtn = ComponentFactory.Instance.creatComponentByStylename("times.PreBtn");
    this._nextPageBtn = ComponentFactory.Instance.creatComponentByStylename("times.NextBtn");
    this._bigPics.mask = this._maskShape;
    TimesUtils.setPos(this._bigPics, "times.ContentBigPicPos");
    TimesUtils.setPos(this._maskShape, "times.maskShapePos");
    this.addChild(this._bigPics);
    this.addChild(this._maskShape);
    this.addChild(this._prePageBtn);
    this.addChild(this._nextPageBtn);
    this.frame = 0;
    this.initEvent();
  }

  get maxIdx(): number {
    return this._maxIdx;
  }

  set maxIdx(param1: number) {
    param1 |= 0;
    this._maxIdx = param1;
  }

  set frame(param1: number) {
    param1 |= 0;
    this._bigPics.currentIdx = param1;
    this.load(param1);
  }

  get frame(): number {
    return this._bigPics.currentIdx;
  }

  load(param1: number): void {
    param1 |= 0;
    this._bigPics.load(param1);
  }

  initEvent(): void {
    this._prePageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._nextPageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
  }

  __onBtnClick(param1: MouseEvent): void {
    this._controller.dispatchEvent(new TimesEvent(TimesEvent.PLAY_SOUND));
    switch (param1.currentTarget) {
      case this._prePageBtn:
        this.goPrePage();
        break;
      case this._nextPageBtn:
        this.goNextPage();
    }
  }

  goPrePage(): void {
    if (this._bigPics.currentIdx > 0) {
      --this._bigPics.currentIdx;
      this._controller.tryShowTipDisplay(this._bigPics.currentInfo.category, this._bigPics.currentIdx);
      this._controller.tryShowEgg();
      this._controller.updateGuildViewPoint(this._bigPics.currentInfo.category, this._bigPics.currentIdx);
    }
    else {
      this._controller.dispatchEvent(new TimesEvent(TimesEvent.GOTO_PRE_CONTENT));
    }
  }

  goNextPage(): void {
    if (this._bigPics.currentIdx < this._maxIdx - 1) {
      ++this._bigPics.currentIdx;
      this._controller.tryShowTipDisplay(this._bigPics.currentInfo.category, this._bigPics.currentIdx);
      this._controller.tryShowEgg();
      this._controller.updateGuildViewPoint(this._bigPics.currentInfo.category, this._bigPics.currentIdx);
    }
    else {
      this._controller.dispatchEvent(new TimesEvent(TimesEvent.GOTO_NEXT_CONTENT));
    }
  }

  dispose(): void {
    this._controller = null;
    this._prePageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._nextPageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    ObjectUtils.disposeObject(this._bigPics);
    this._bigPics = null;
    ObjectUtils.disposeObject(this._prePageBtn);
    this._prePageBtn = null;
    ObjectUtils.disposeObject(this._nextPageBtn);
    this._nextPageBtn = null;
    if (this._maskShape) {
      if (this._maskShape.parent) {
        this._maskShape.parent.removeChild(this._maskShape);
      }
      this._maskShape.graphics.clear();
      this._maskShape = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TimesContentView, "times.view.TimesContentView", {
  implements: [Disposeable],
  fields(this: TimesContentView) {
    this._controller ??= null;
    this._bigPics ??= null;
    this._prePageBtn ??= null;
    this._nextPageBtn ??= null;
    this._maskShape ??= null;
    this._maxIdx ??= 0;
    this._picType ??= null;
  },
  describe: "a:maxIdx:int:readwrite;a:frame:int:readwrite",
});
