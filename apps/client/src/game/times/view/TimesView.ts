// Gerado de `times/view/TimesView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $vector } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TimesController } from "../TimesController";
import { TimesContentView } from "./TimesContentView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TimesEvent } from "../data/TimesEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { TimesThumbnailView } from "./TimesThumbnailView";
import type { TimesDateView } from "./TimesDateView";
import type { TimesMenuView } from "./TimesMenuView";
import type { Point } from "@ddt/flash/geom/Point";
import type { TimesPicInfo } from "../data/TimesPicInfo";

export class TimesView extends Sprite {
  declare _controller: TimesController;
  declare _bg: Bitmap;
  declare _closeBtn: SimpleBitmapButton;
  declare _contentViews: TimesContentView[];
  declare _thumbnailView: TimesThumbnailView;
  declare _dateView: TimesDateView;
  declare _menuView: TimesMenuView;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._controller = TimesController.Instance;
    this._contentViews = $vector(4, null);
    this._bg = ComponentFactory.Instance.creatBitmap("asset.times.Bg");
    this._closeBtn = ComponentFactory.Instance.creatComponentByStylename("times.CloseBtn");
    this._thumbnailView = ComponentFactory.Instance.creatCustomObject("times.TimesThumbnailView", [this._controller]);
    this._dateView = ComponentFactory.Instance.creatCustomObject("times.DateView");
    this._menuView = ComponentFactory.Instance.creatCustomObject("times.MenuView");
    var _loc1_: number = 0;
    while (_loc1_ < this._contentViews.length) {
      this._contentViews[_loc1_] = new TimesContentView();
      this._contentViews[_loc1_].init(this._controller.model.contentInfos[_loc1_]);
      _loc1_++;
    }
    this._closeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__closeClick"));
    this.addChild(this._bg);
    this.addChild(this._closeBtn);
    this.addChild(this._thumbnailView);
    this.addChild(this._dateView);
    this.addChild(this._menuView);
    this._controller.initView(this, this._thumbnailView, this._contentViews);
  }

  menuSelected(param1: number): void {
    param1 |= 0;
    this._menuView.selected = param1;
  }

  __closeClick(param1: MouseEvent): void {
    this._closeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__closeClick"));
    this._controller.dispatchEvent(new TimesEvent(TimesEvent.CLOSE_VIEW));
  }

  updateGuildViewPoint(param1: Point): void {
    var _loc4_: number = 0;
    var _loc5_: TimesPicInfo = null;
    var _loc2_: number = 0;
    if (param1.x == -1 && param1.y == -1) {
      this._thumbnailView.pointIdx = _loc2_;
      return;
    }
    var _loc3_: number = 0;
    while (_loc3_ < this._controller.model.contentInfos.length) {
      _loc4_ = 0;
      while (_loc4_ < this._controller.model.contentInfos[_loc3_].length) {
        _loc5_ = this._controller.model.contentInfos[_loc3_][_loc4_];
        if (param1.x == _loc5_.category && param1.y == _loc5_.page) {
          this._thumbnailView.pointIdx = _loc2_ + 1;
          return;
        }
        _loc2_++;
        _loc4_++;
      }
      _loc3_++;
    }
  }

  dispose(): void {
    this._controller = null;
    this._closeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__closeClick"));
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._closeBtn);
    this._closeBtn = null;
    ObjectUtils.disposeObject(this._dateView);
    this._dateView = null;
    ObjectUtils.disposeObject(this._menuView);
    this._menuView = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._contentViews.length) {
      ObjectUtils.disposeObject(this._contentViews[_loc1_]);
      this._contentViews[_loc1_] = null;
      _loc1_++;
    }
    this._contentViews = null;
    ObjectUtils.disposeObject(this._thumbnailView);
    this._thumbnailView = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TimesView, "times.view.TimesView", {
  implements: [Disposeable],
  fields(this: TimesView) {
    this._controller ??= null;
    this._bg ??= null;
    this._closeBtn ??= null;
    this._contentViews ??= null;
    this._thumbnailView ??= null;
    this._dateView ??= null;
    this._menuView ??= null;
  },
});
