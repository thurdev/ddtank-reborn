// Gerado de `bagAndInfo/bag/KeyDefaultSetPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { KeySetItem } from "./KeySetItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { PropItemView } from "../../ddt/view/PropItemView";
import { ItemEvent } from "../../ddt/events/ItemEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { Point } from "@ddt/flash/geom/Point";

export class KeyDefaultSetPanel extends Sprite {
  declare _bg: Bitmap;
  declare alphaClickArea: Sprite;
  declare _icon: any[];
  declare selectedItemID: number;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    var _loc5_: ItemTemplateInfo = null;
    var _loc6_: KeySetItem = null;
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("bagAndInfo.bag.KeySet.KeyTL");
    var _loc2_: Point = ComponentFactory.Instance.creatCustomObject("bagAndInfo.bag.KeySet.KeyRect");
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
    this.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__removeToStage"));
    this.alphaClickArea = new Sprite();
    this._bg = ComponentFactory.Instance.creatBitmap("bagAndInfo.bag.keySetBGAsset");
    this.addChild(this._bg);
    this._icon = [];
    var _loc3_: any[] = SharedManager.KEY_SET_ABLE;
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_.length) {
      _loc5_ = ItemManager.Instance.getTemplateById(_loc3_[_loc4_]);
      if (_loc5_) {
        _loc6_ = new KeySetItem(_loc3_[_loc4_], 0, _loc3_[_loc4_], PropItemView.createView(_loc5_.Pic, 40, 40));
        _loc6_.addEventListener(ItemEvent.ITEM_CLICK, $m(this, "onItemClick"));
        _loc6_.x = _loc1_.x + (_loc4_ < 4 ? _loc4_ * _loc2_.x : (_loc4_ - 4) * _loc2_.x);
        _loc6_.y = Number(_loc1_.y + (_loc4_ < 4 ? 0 : Math.floor(_loc4_ / 4) * _loc2_.y));
        _loc6_.setClick(true, false, true);
        _loc6_.width = 40;
        _loc6_.height = 40;
        _loc6_.setBackgroundVisible(false);
        this.addChild(_loc6_);
        this._icon.push(_loc6_);
      }
      _loc4_++;
    }
  }

  __addToStage(param1: Event): void {
    this.alphaClickArea.graphics.beginFill(16711935, 0);
    this.alphaClickArea.graphics.drawRect(-3000, -3000, 6000, 6000);
    this.addChildAt(this.alphaClickArea, 0);
    this.alphaClickArea.addEventListener(MouseEvent.CLICK, $m(this, "clickHide"));
  }

  __removeToStage(param1: Event): void {
    this.alphaClickArea.graphics.clear();
    this.alphaClickArea.removeEventListener(MouseEvent.CLICK, $m(this, "clickHide"));
  }

  clickHide(param1: MouseEvent): void {
    this.hide();
  }

  hide(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  dispose(): void {
    var _loc1_: KeySetItem = null;
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
    this.removeEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__removeToStage"));
    while (this._icon.length > 0) {
      _loc1_ = $as(this._icon.shift(), KeySetItem);
      if (_loc1_) {
        _loc1_.removeEventListener(ItemEvent.ITEM_CLICK, $m(this, "onItemClick"));
        _loc1_.dispose();
      }
      _loc1_ = null;
    }
    this._icon = null;
    if (this.alphaClickArea) {
      this.alphaClickArea.removeEventListener(MouseEvent.CLICK, $m(this, "clickHide"));
      this.alphaClickArea.graphics.clear();
      if (this.alphaClickArea.parent) {
        this.alphaClickArea.parent.removeChild(this.alphaClickArea);
      }
    }
    this.alphaClickArea = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  onItemClick(param1: ItemEvent): void {
    SoundManager.instance.play("008");
    this.selectedItemID = param1.index;
    this.hide();
    this.dispatchEvent(new Event(Event.SELECT));
  }

}
$class(KeyDefaultSetPanel, "bagAndInfo.bag.KeyDefaultSetPanel", {
  fields(this: KeyDefaultSetPanel) {
    this._bg ??= null;
    this.alphaClickArea ??= null;
    this._icon ??= null;
    this.selectedItemID = 0;
  },
  describe: "v:selectedItemID:int",
});
