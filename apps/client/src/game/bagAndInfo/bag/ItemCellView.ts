// Gerado de `bagAndInfo/bag/ItemCellView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $is, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ItemEvent } from "../../ddt/events/ItemEvent";
import { TweenMax } from "../../com/greensock/TweenMax";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { PropItemView } from "../../ddt/view/PropItemView";
import { GameManager } from "../../game/GameManager";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Event } from "@ddt/flash/events/Event";

export class ItemCellView extends Sprite {
  declare _item: DisplayObject;
  declare _asset: Bitmap;
  declare _index: number;
  declare _clickAble: boolean;
  declare _isDisable: boolean;
  declare _isGray: boolean;
  declare _container: Sprite;
  declare _letterTip: Bitmap;
  declare _effectType: string;

  static readonly RIGHT_PROP: string = "rightPropView";
  static readonly PROP_SHORT: string = "propShortCutView";

  constructor(param1: number = 0, param2: DisplayObject = null, param3: boolean = false, param4: string = "") {
    param1 >>>= 0;
    super();
    $init(this);
    this._effectType = param4;
    this._container = new Sprite();
    this.addChild(this._container);
    this._index = param1;
    this._asset = ComponentFactory.Instance.creatBitmap("bagAndInfo.bag.propItemBgAssetAsset");
    this._container.addChild(this._asset);
    this._asset.x = -this._asset.width / 2;
    this._asset.y = -this._asset.height / 2;
    this._container.x = this._asset.width / 2;
    this._container.y = this._asset.height / 2;
    this.setItem(param2, false);
    this.setEffectType(param4);
  }

  setClick(param1: boolean, param2: boolean, param3: boolean): void {
    this._clickAble = param1;
    this.setGrayII(param2, param3);
  }

  setEffectType(param1: string): void {
    switch (param1) {
      case ItemCellView.RIGHT_PROP:
        this._letterTip = ComponentFactory.Instance.creatBitmap("asset.game.itemCell.tip" + (this.index + 1));
        break;
      case ItemCellView.PROP_SHORT:
        this._letterTip = ComponentFactory.Instance.creatBitmap("asset.game.itemCell.letter" + (this.index + 1));
    }
    if (this._letterTip) {
      this._container.addChild(this._letterTip);
      this._letterTip.x = this._asset.x + this._asset.width - this._letterTip.width;
      this._letterTip.y = this._asset.y;
    }
  }

  get height(): number {
    return this._asset.height;
  }

  __click(param1: MouseEvent): void {
    this.stage.focus = this;
    if (this._clickAble && this._item) {
      this.dispatchEvent(new ItemEvent(ItemEvent.ITEM_CLICK, this.item, this._index));
    }
  }

  mouseClick(): void {
    if (this._isDisable || !this.visible) {
      return;
    }
    this.__click(null);
  }

  __over$ItemCellView(param1: Event): void {
    if (!this._isGray && this._item && this._effectType != "") {
      this.showEffect();
    }
    if (!this._isGray && this._item) {
      this.dispatchEvent(new ItemEvent(ItemEvent.ITEM_OVER, this.item, this._index));
    }
  }

  __out$ItemCellView(param1: Event): void {
    this.hideEffect();
    this.dispatchEvent(new ItemEvent(ItemEvent.ITEM_OUT, this.item, this._index));
  }

  showEffect(): void {
    TweenMax.to(this, 0.5, { "repeat": -1, "yoyo": true, "glowFilter": { "color": 16777011, "alpha": 1, "blurX": 8, "blurY": 8, "strength": 3 } });
    TweenMax.to(this._container, 0.1, { "scaleX": 1.2, "scaleY": 1.2 });
  }

  hideEffect(): void {
    TweenMax.killChildTweensOf(this.parent);
    this.filters = null;
    this._container.scaleX = 1;
    this._container.scaleY = 1;
  }

  __effectEnd(): void {
  }

  __move(param1: MouseEvent): void {
    this.dispatchEvent(new ItemEvent(ItemEvent.ITEM_MOVE, this.item, this._index));
  }

  get item(): DisplayObject {
    return this._item;
  }

  setItem(param1: DisplayObject, param2: boolean): void {
    var _loc3_: Sprite = null;
    _loc3_ = null;
    if (this._item) {
      this.removeEvent();
      ObjectUtils.disposeObject(this._item);
    }
    this._item = param1;
    if (this._item) {
      this.mouseEnabled = true;
      this.buttonMode = true;
      this.addEvent();
      _loc3_ = new Sprite();
      this._container.addChild(_loc3_);
      _loc3_.addChild(this._item);
      if (this._letterTip) {
        this._container.swapChildren(_loc3_, this._letterTip);
      }
      _loc3_.x = -20;
      _loc3_.y = -20;
      if ($is(this._item, PropItemView)) {
        this.setGrayII(param2, (this._item as PropItemView).isExist);
      }
      else {
        this.setGrayII(param2, true);
      }
    }
    else {
      this.buttonMode = false;
      this.mouseEnabled = false;
    }
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
    this.item.addEventListener(PropItemView.OVER, $m(this, "__over$ItemCellView"));
    this.item.addEventListener(PropItemView.OUT, $m(this, "__out$ItemCellView"));
    this.addEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__move"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
    if (this.item) {
      this.item.removeEventListener(PropItemView.OVER, $m(this, "__over$ItemCellView"));
      this.item.removeEventListener(PropItemView.OUT, $m(this, "__out$ItemCellView"));
    }
    this.removeEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__move"));
  }

  seleted(param1: boolean): void {
  }

  disable(): void {
    if (GameManager.Instance.Current.selfGamePlayer.isAttacking) {
      this.removeEvent();
      this._isDisable = true;
      this.setGrayII(false, false);
    }
  }

  get index(): number {
    return this._index;
  }

  setBackgroundVisible(param1: boolean): void {
    this._asset.alpha = !!param1 ? Number(Number(1)) : Number(Number(0));
  }

  setGrayII(param1: boolean, param2: boolean): void {
    if (this.item) {
      this._isGray = param1;
      if (!param1 && param2) {
        if (this._isDisable) {
          this.addEvent();
          this._isDisable = false;
        }
        this.item.filters = null;
      }
      else {
        this.hideEffect();
        this.item.filters = [new ColorMatrixFilter([0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0, 0, 0, 1, 0])];
      }
    }
  }

  dispose(): void {
    this.removeEvent();
    if (this._asset) {
      if (this._asset.parent) {
        this._asset.parent.removeChild(this._asset);
      }
      if (this._asset.bitmapData) {
        this._asset.bitmapData.dispose();
      }
    }
    if (this._letterTip) {
      ObjectUtils.disposeObject(this._letterTip);
    }
    this._letterTip = null;
    if (this._container) {
      ObjectUtils.disposeObject(this._container);
    }
    this._container = null;
    this._asset = null;
    ObjectUtils.disposeObject(this._item);
    this._item = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(ItemCellView, "bagAndInfo.bag.ItemCellView", {
  implements: [Disposeable],
  fields(this: ItemCellView) {
    this._item ??= null;
    this._asset ??= null;
    this._index ??= 0;
    this._clickAble ??= false;
    this._isDisable ??= false;
    this._isGray ??= false;
    this._container ??= null;
    this._letterTip ??= null;
    this._effectType ??= null;
  },
  describe: "a:height:Number:readonly;a:item:flash.display::DisplayObject:readonly;a:index:int:readonly",
});
