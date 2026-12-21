// Gerado de `farm/view/compose/item/ComposeMoveScroll.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, $vector, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { FarmHouseItem } from "./FarmHouseItem";
import { BagInfo } from "../../../../ddt/data/BagInfo";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../../ddt/manager/PlayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { BagEvent } from "../../../../ddt/events/BagEvent";
import { SoundManager } from "../../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { SimpleBitmapButton } from "../../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { HBox } from "../../../../com/pickgliss/ui/controls/container/HBox";

export class ComposeMoveScroll extends Sprite {
  declare SHOW_HOUSEITEM_COUNT: number;
  declare _currentShowIndex: number;
  declare _petsImgVec: FarmHouseItem[];
  declare _leftBtn: SimpleBitmapButton;
  declare _rightBtn: SimpleBitmapButton;
  declare _bag: BagInfo;
  declare _hBox: HBox;
  declare _start: number;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    var _loc2_: FarmHouseItem = null;
    this._leftBtn = ComponentFactory.Instance.creatComponentByStylename("farmHouse.button.left");
    this._leftBtn.transparentEnable = true;
    this.addChild(this._leftBtn);
    this._rightBtn = ComponentFactory.Instance.creatComponentByStylename("farmHouse.button.right");
    this.addChild(this._rightBtn);
    this._petsImgVec = $vector(this.SHOW_HOUSEITEM_COUNT, null);
    this._hBox = ComponentFactory.Instance.creatComponentByStylename("farm.componsePnl.hbox");
    this.addChild(this._hBox);
    var _loc1_: number = 0;
    while (_loc1_ < this.SHOW_HOUSEITEM_COUNT) {
      _loc2_ = new FarmHouseItem();
      this._petsImgVec[_loc1_] = _loc2_;
      this._hBox.addChild(_loc2_);
      _loc1_++;
    }
    this._bag = PlayerManager.Instance.Self.getBag(BagInfo.VEGETABLE);
    this._start = 0;
    this.update();
  }

  initEvent(): void {
    this._leftBtn.addEventListener(MouseEvent.CLICK, $m(this, "__ClickHandler"));
    this._rightBtn.addEventListener(MouseEvent.CLICK, $m(this, "__ClickHandler"));
    this._bag.addEventListener(BagEvent.UPDATE, $m(this, "__bagUpdate"));
  }

  removeEvent(): void {
    this._leftBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__ClickHandler"));
    this._rightBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__ClickHandler"));
    this._bag.removeEventListener(BagEvent.UPDATE, $m(this, "__bagUpdate"));
  }

  __bagUpdate(param1: BagEvent): void {
    this.update();
  }

  update(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    this.clearItem();
    if (this._bag.items.length > 0) {
      _loc1_ = this._bag.items.length > this._start + this.SHOW_HOUSEITEM_COUNT ? int(int(this._start + this.SHOW_HOUSEITEM_COUNT)) : int(int(this._bag.items.length));
      _loc2_ = this._start;
      while (_loc2_ < _loc1_) {
        this._petsImgVec[_loc2_ - this._start].info = this._bag.items.list[_loc2_];
        _loc2_++;
      }
    }
  }

  clearItem(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this.SHOW_HOUSEITEM_COUNT) {
      this._petsImgVec[_loc1_].info = null;
      _loc1_++;
    }
  }

  __ClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._leftBtn:
        if (this._start - 1 >= 0) {
          this._start -= 1;
        }
        break;
      case this._rightBtn:
        if (this._start + 1 <= this._bag.items.length - this.SHOW_HOUSEITEM_COUNT) {
          this._start += 1;
        }
    }
    this.update();
  }

  dispose(): void {
    var _loc1_: FarmHouseItem = null;
    this.removeEvent();
    this._bag = null;
    this._start = 0;
    for (_loc1_ of $each(this._petsImgVec)) {
      if (_loc1_) {
        _loc1_.dispose();
        _loc1_ = null;
      }
    }
    this._petsImgVec.splice(0, this._petsImgVec.length);
    if (this._hBox) {
      ObjectUtils.disposeObject(this._hBox);
      this._hBox = null;
    }
    if (this._leftBtn) {
      ObjectUtils.disposeObject(this._leftBtn);
      this._leftBtn = null;
    }
    if (this._rightBtn) {
      ObjectUtils.disposeObject(this._rightBtn);
      this._rightBtn = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ComposeMoveScroll, "farm.view.compose.item.ComposeMoveScroll", {
  implements: [Disposeable],
  fields(this: ComposeMoveScroll) {
    this.SHOW_HOUSEITEM_COUNT = 5;
    this._currentShowIndex = 0;
    this._petsImgVec ??= null;
    this._leftBtn ??= null;
    this._rightBtn ??= null;
    this._bag ??= null;
    this._hBox ??= null;
    this._start ??= 0;
  },
});
