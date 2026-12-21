// Gerado de `calendar/view/SignAwardBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { NavigItem } from "./NavigItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { CalendarEvent } from "../CalendarEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { CalendarModel } from "../CalendarModel";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { SignedAwardHolder } from "./SignedAwardHolder";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Point } from "@ddt/flash/geom/Point";
import type { Event } from "@ddt/flash/events/Event";

export class SignAwardBar extends Sprite {
  declare _items: NavigItem[];
  declare _current: NavigItem;
  declare _model: CalendarModel;
  declare _back: DisplayObject;
  declare _title: DisplayObject;
  declare _awardHolder: SignedAwardHolder;
  declare _signCoundField: FilterFrameText;
  declare _selectedItem: NavigItem;

  constructor(param1: CalendarModel) {
    super();
    $init(this);
    this._model = param1;
    this.configUI();
    this.addEvent();
  }

  configUI(): void {
    this._back = ComponentFactory.Instance.creatComponentByStylename("Calendar.SignedAwardBack");
    this.addChild(this._back);
    this._title = ComponentFactory.Instance.creatBitmap("Calendar.SignedAward.Title");
    this.addChild(this._title);
    this._signCoundField = ComponentFactory.Instance.creatComponentByStylename("Calendar.SignCountField");
    this._signCoundField.text = this._model.signCount.toString();
    this.addChild(this._signCoundField);
    this._awardHolder = ComponentFactory.Instance.creatCustomObject("SignedAwardHolder", [this._model]);
    this.addChild(this._awardHolder);
    this.drawCells();
  }

  drawCells(): void {
    var _loc3_: Point = null;
    var _loc4_: number = 0;
    var _loc5_: NavigItem = null;
    _loc3_ = null;
    _loc4_ = 0;
    _loc5_ = null;
    var _loc1_: number = this._model.awardCounts.length;
    var _loc2_: number = 0;
    _loc3_ = ComponentFactory.Instance.creatCustomObject("Calendar.Award.TopLeft");
    _loc4_ = 0;
    while (_loc4_ < _loc1_) {
      _loc5_ = new NavigItem(this._model.awardCounts[_loc4_]);
      _loc5_.x = _loc3_.x + _loc4_ * 100;
      _loc5_.y = _loc3_.y;
      _loc5_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      this._items.push(_loc5_);
      this.addChild(_loc5_);
      if (this._model.hasReceived(this._model.awardCounts[_loc4_])) {
        _loc5_.received = true;
        _loc2_++;
      }
      _loc4_++;
    }
    if (_loc2_ < this._items.length) {
      this._items[_loc2_].selected = true;
      this._selectedItem = this._items[_loc2_];
      this._awardHolder.setAwardsByCount(this._selectedItem.count);
    }
  }

  __itemClick(param1: MouseEvent): void {
    var _loc2_: NavigItem = $as(param1.currentTarget, NavigItem);
    if (this._selectedItem != _loc2_) {
      this._selectedItem.selected = false;
      this._selectedItem = _loc2_;
      this._selectedItem.selected = true;
      this._awardHolder.setAwardsByCount(this._selectedItem.count);
      SoundManager.instance.play("008");
    }
  }

  reset(): void {
    var _loc1_: number = this._model.awardCounts.length;
    var _loc3_: number = 0;
    while (_loc3_ < _loc1_) {
      this._items[_loc3_].received = false;
      this._items[_loc3_].selected = false;
      _loc3_++;
    }
    this._selectedItem = this._items[0];
    this._selectedItem.selected = true;
    this._awardHolder.setAwardsByCount(this._selectedItem.count);
  }

  __signCountChanged(param1: Event): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    this._signCoundField.text = this._model.signCount.toString();
    if (this._model.signCount == 0) {
      this.reset();
    }
    else {
      _loc2_ = this._model.awardCounts.length;
      _loc3_ = 0;
      _loc4_ = 0;
      while (_loc4_ < _loc2_) {
        if (this._model.hasReceived(this._model.awardCounts[_loc4_])) {
          this._items[_loc4_].received = true;
          if (this._items[_loc4_] == this._selectedItem) {
            this._selectedItem = null;
          }
          _loc3_++;
        }
        _loc4_++;
      }
      if (_loc3_ < this._items.length && this._selectedItem == null) {
        this._items[_loc3_].selected = true;
        this._selectedItem = this._items[_loc3_];
        this._awardHolder.setAwardsByCount(this._selectedItem.count);
      }
      else if (this._selectedItem == null) {
        this._awardHolder.clean();
      }
    }
  }

  addEvent(): void {
    this._model.addEventListener(CalendarEvent.SignCountChanged, $m(this, "__signCountChanged"));
  }

  removeEvent(): void {
    this._model.removeEventListener(CalendarEvent.SignCountChanged, $m(this, "__signCountChanged"));
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    ObjectUtils.disposeObject(this._title);
    this._title = null;
    ObjectUtils.disposeObject(this._signCoundField);
    this._signCoundField = null;
    ObjectUtils.disposeObject(this._awardHolder);
    this._awardHolder = null;
    var _loc1_: NavigItem = this._items.shift();
    while (_loc1_ != null) {
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = this._items.shift();
    }
    this._selectedItem = null;
    this._current = null;
    this._model = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(SignAwardBar, "calendar.view.SignAwardBar", {
  implements: [Disposeable],
  fields(this: SignAwardBar) {
    this._items ??= null;
    this._current ??= null;
    this._model ??= null;
    this._back ??= null;
    this._title ??= null;
    this._awardHolder ??= null;
    this._signCoundField ??= null;
    this._selectedItem ??= null;
    this._items = [];
  },
});
