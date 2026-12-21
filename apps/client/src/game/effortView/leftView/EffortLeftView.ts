// Gerado de `effortView/leftView/EffortLeftView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { EffortCategoryTitleItem } from "./EffortCategoryTitleItem";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { EffortManager } from "../../ddt/manager/EffortManager";
import { EffortEvent } from "../../ddt/events/EffortEvent";
import { Event } from "@ddt/flash/events/Event";
import type { EffortController } from "../EffortController";

export class EffortLeftView extends Sprite {
  declare _effortCategoryTitleItem: EffortCategoryTitleItem;
  declare _effortCategoryTitleItemArray: any[];
  declare _controller: EffortController;

  static readonly TITLE_NUM: number = 6;

  constructor(param1: EffortController) {
    var $pre__controller: EffortController = null;
    $pre__controller = param1;
    super(...$pre(new.target, { "_controller": $pre__controller }, []) as []);
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    var _loc2_: EffortCategoryTitleItem = null;
    _loc2_ = null;
    this._effortCategoryTitleItemArray = [];
    var _loc1_: number = 0;
    while (_loc1_ <= EffortLeftView.TITLE_NUM) {
      _loc2_ = new EffortCategoryTitleItem(_loc1_);
      _loc2_.y = _loc1_ * _loc2_.contentHeight;
      _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "__CategoryTitleClick"));
      this._effortCategoryTitleItemArray.push(_loc2_);
      this.addChild(_loc2_);
      _loc1_++;
    }
    this._controller.currentRightViewType = this._controller.currentRightViewType;
    this.__rightChange();
  }

  __CategoryTitleClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!this._effortCategoryTitleItem) {
      this._effortCategoryTitleItem = $as(param1.currentTarget, EffortCategoryTitleItem);
    }
    if (this._effortCategoryTitleItem != $as(param1.currentTarget, EffortCategoryTitleItem)) {
      this._effortCategoryTitleItem.selectState = false;
    }
    this._effortCategoryTitleItem = $as(param1.currentTarget, EffortCategoryTitleItem);
    this._effortCategoryTitleItem.selectState = !!this._effortCategoryTitleItem.isExpand ? Boolean(Boolean(false)) : Boolean(Boolean(true));
    var _loc2_: number = 1;
    while (_loc2_ <= EffortLeftView.TITLE_NUM) {
      ($as(this._effortCategoryTitleItemArray[_loc2_], EffortCategoryTitleItem)).y = ($as(this._effortCategoryTitleItemArray[_loc2_ - 1], EffortCategoryTitleItem)).contentHeight + ($as(this._effortCategoryTitleItemArray[_loc2_ - 1], EffortCategoryTitleItem)).y;
      _loc2_++;
    }
    if (this._controller.currentRightViewType != ($as(param1.currentTarget, EffortCategoryTitleItem)).currentType) {
      this._controller.currentRightViewType = ($as(param1.currentTarget, EffortCategoryTitleItem)).currentType;
    }
    this.__rightChange();
  }

  initEvent(): void {
    EffortManager.Instance.addEventListener(EffortEvent.TYPE_CHANGED, $m(this, "__typeChanged"));
    this._controller.addEventListener(Event.CHANGE, $m(this, "__rightChange"));
  }

  __rightChange(param1: Event = null): void {
    if (this._effortCategoryTitleItem) {
      this._effortCategoryTitleItem.selectState = false;
    }
    this._effortCategoryTitleItem = $as(this._effortCategoryTitleItemArray[this._controller.currentRightViewType], EffortCategoryTitleItem);
    this._effortCategoryTitleItem.selectState = !!this._effortCategoryTitleItem.isExpand ? Boolean(Boolean(false)) : Boolean(Boolean(true));
  }

  disposeItem(): void {
    if (!this._effortCategoryTitleItemArray) {
      return;
    }
    var _loc1_: number = 0;
    while (_loc1_ < this._effortCategoryTitleItemArray.length) {
      ($as(this._effortCategoryTitleItemArray[_loc1_], EffortCategoryTitleItem)).parent.removeChild($as(this._effortCategoryTitleItemArray[_loc1_], EffortCategoryTitleItem));
      ($as(this._effortCategoryTitleItemArray[_loc1_], EffortCategoryTitleItem)).removeEventListener(MouseEvent.CLICK, $m(this, "__CategoryTitleClick"));
      ($as(this._effortCategoryTitleItemArray[_loc1_], EffortCategoryTitleItem)).dispose();
      this._effortCategoryTitleItemArray[_loc1_] = null;
      _loc1_++;
    }
  }

  __typeChanged(param1: EffortEvent): void {
    this._controller.currentRightViewType = this._controller.currentRightViewType;
  }

  dispose(): void {
    this.disposeItem();
    EffortManager.Instance.removeEventListener(EffortEvent.TYPE_CHANGED, $m(this, "__typeChanged"));
    this._controller.removeEventListener(Event.CHANGE, $m(this, "__rightChange"));
    if (this._effortCategoryTitleItem) {
      this._effortCategoryTitleItem.dispose();
      this._effortCategoryTitleItem = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(EffortLeftView, "effortView.leftView.EffortLeftView", {
  implements: [Disposeable],
  fields(this: EffortLeftView) {
    this._effortCategoryTitleItem ??= null;
    this._effortCategoryTitleItemArray ??= null;
    this._controller ??= null;
  },
});
