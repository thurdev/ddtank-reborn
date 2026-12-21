// Gerado de `auctionHouse/view/AuctionBuyRightView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import { AuctionBuyStripView } from "./AuctionBuyStripView";
import { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { AuctionHouseEvent } from "../event/AuctionHouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { AuctionGoodsInfo } from "../../ddt/data/auctionHouse/AuctionGoodsInfo";

export class AuctionBuyRightView extends Sprite {
  declare panel: ScrollPanel;
  declare _strips: AuctionBuyStripView[];
  declare _selectStrip: AuctionBuyStripView;
  declare _list: VBox;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  initView(): void {
    var _loc1_: Scale9CornerImage = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.buyBG1");
    this.addChild(_loc1_);
    var _loc2_: Scale9CornerImage = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.buyBG2");
    this.addChild(_loc2_);
    var _loc3_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.topLeft");
    this.addChild(_loc3_);
    _loc3_.x = 10;
    var _loc4_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.topRight");
    this.addChild(_loc4_);
    _loc4_.x = 935;
    var _loc5_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.topLb1");
    this.addChild(_loc5_);
    _loc5_.x = 69;
    var _loc6_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.topLb2");
    this.addChild(_loc6_);
    _loc6_.x = 289;
    var _loc7_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.topLb3");
    this.addChild(_loc7_);
    _loc7_.x = 362;
    var _loc8_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.topLb4");
    this.addChild(_loc8_);
    _loc8_.x = 451;
    var _loc9_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.topLb5");
    this.addChild(_loc9_);
    _loc9_.x = 600;
    var _loc10_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.topLb6");
    this.addChild(_loc10_);
    _loc10_.x = 757;
    this._list = new VBox();
    this._strips = [];
    this.panel = ComponentFactory.Instance.creat("auctionHouse.BrowseBuyScrollpanel");
    this.panel.hScrollProxy = ScrollPanel.OFF;
    this.panel.setView(this._list);
    this.addChild(this.panel);
    this.invalidatePanel();
  }

  addEvent(): void {
  }

  removeEvent(): void {
  }

  addAuction(param1: AuctionGoodsInfo): void {
    var _loc2_: AuctionBuyStripView = new AuctionBuyStripView();
    _loc2_.info = param1;
    _loc2_.addEventListener(AuctionHouseEvent.SELECT_STRIP, $m(this, "__selectStrip"));
    this._strips.push(_loc2_);
    this._list.addChild(_loc2_);
    this.invalidatePanel();
  }

  invalidatePanel(): void {
    this.panel.vScrollProxy = this._list.height > this.panel.height ? int(int(ScrollPanel.ON)) : int(int(ScrollPanel.OFF));
    this.panel.invalidateViewport();
  }

  clearList(): void {
    this._clearItems();
    this._selectStrip = null;
    this._strips = [];
  }

  _clearItems(): void {
    this._strips.splice(0, this._strips.length);
    this._list.disposeAllChildren();
    this._list.height = 0;
    this.invalidatePanel();
  }

  getSelectInfo(): AuctionGoodsInfo {
    if (this._selectStrip) {
      return this._selectStrip.info;
    }
    return null;
  }

  deleteItem(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._strips.length) {
      if (this._selectStrip == this._strips[_loc1_]) {
        this._selectStrip.removeEventListener(AuctionHouseEvent.SELECT_STRIP, $m(this, "__selectStrip"));
        this._selectStrip.dispose();
        this._strips.splice(_loc1_, 1);
        this._selectStrip = null;
        break;
      }
      _loc1_++;
    }
  }

  clearSelectStrip(): void {
    var _loc1_: AuctionBuyStripView = null;
    for (_loc1_ of $each(this._strips)) {
      if (this._selectStrip == _loc1_) {
        this._selectStrip.removeEventListener(AuctionHouseEvent.SELECT_STRIP, $m(this, "__selectStrip"));
        this._selectStrip.clearSelectStrip();
        this._selectStrip = null;
        break;
      }
    }
  }

  updateAuction(param1: AuctionGoodsInfo): void {
    var _loc2_: AuctionBuyStripView = null;
    for (_loc2_ of $each(this._strips)) {
      if (_loc2_.info.AuctionID == param1.AuctionID) {
        param1.BagItemInfo = _loc2_.info.BagItemInfo;
        _loc2_.info = param1;
        break;
      }
    }
  }

  __selectStrip(param1: AuctionHouseEvent): void {
    if (this._selectStrip) {
      this._selectStrip.isSelect = false;
    }
    var _loc2_: AuctionBuyStripView = $as(param1.target, AuctionBuyStripView);
    _loc2_.isSelect = true;
    this._selectStrip = _loc2_;
    this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.SELECT_STRIP));
  }

  dispose(): void {
    var _loc1_: AuctionBuyStripView = null;
    this.removeEvent();
    if (this.panel) {
      ObjectUtils.disposeObject(this.panel);
    }
    this.panel = null;
    if (this._selectStrip) {
      ObjectUtils.disposeObject(this._selectStrip);
    }
    this._selectStrip = null;
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    for (_loc1_ of $each(this._strips)) {
      if (_loc1_) {
        ObjectUtils.disposeObject(_loc1_);
      }
      _loc1_ = null;
    }
    this._strips = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AuctionBuyRightView, "auctionHouse.view.AuctionBuyRightView", {
  implements: [Disposeable],
  fields(this: AuctionBuyRightView) {
    this.panel ??= null;
    this._strips ??= null;
    this._selectStrip ??= null;
    this._list ??= null;
  },
});
