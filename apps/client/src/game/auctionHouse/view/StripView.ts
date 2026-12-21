// Gerado de `auctionHouse/view/StripView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseStripView } from "./BaseStripView";
import { IListCell } from "../../com/pickgliss/ui/controls/cell/IListCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { AuctionState } from "../AuctionState";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { StripCurPriceView } from "./StripCurPriceView";
import type { StripTip } from "../../ddt/command/StripTip";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { List } from "../../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class StripView extends BaseStripView {
  declare _seller: FilterFrameText;
  declare _lef: Sprite;
  declare _curPrice: StripCurPriceView;
  declare _vieTip: StripTip;
  declare _lefTip: StripTip;

  constructor() {
    super();
  }

  initView(): void {
    super.initView();
    this._seller = ComponentFactory.Instance.creat("auctionHouse.BaseStripSeller");
    this.addChild(this._seller);
    var _loc1_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.StripIocnAsset");
    this._vieTip = ComponentFactory.Instance.creat("auctionHouse.view.StripIocn");
    this._vieTip.setView(_loc1_);
    this._vieTip.tipData = LanguageMgr.GetTranslation("tank.auctionHouse.view.auctioned");
    this.addChildAt(this._vieTip, this.getChildIndex(this._leftTime) + 1);
    this._vieTip.visible = false;
    this._lef = this.drawRect(this._leftTime.textWidth, this._leftTime.textHeight);
    this._lef.alpha = 0;
    this._lefTip = ComponentFactory.Instance.creat("auctionHouse.view.StripLeftTime");
    this._lefTip.setView(this._lef);
    this.addChild(this._lefTip);
    this._curPrice = ComponentFactory.Instance.creat("auctionHouse.view.StripCurPriceView");
    this.addChild(this._curPrice);
    this.buttonMode = true;
  }

  drawRect(param1: number, param2: number): Sprite {
    param1 = +param1; param2 = +param2;
    var _loc3_: Sprite = new Sprite();
    _loc3_.graphics.beginFill(16777215);
    _loc3_.graphics.drawRect(0, 0, param1, param2);
    _loc3_.graphics.endFill();
    return _loc3_;
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
    this.isSelect = param2;
  }

  getCellValue(): any {
    return this._info;
  }

  setCellValue(param1: any): void {
    this.info = param1;
  }

  updateInfo(): void {
    super.updateInfo();
    if (AuctionState.CURRENTSTATE == AuctionState.SELL) {
      if (this._info.BuyerName == "") {
        this._seller.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.null");
      }
      else {
        this._seller.text = this._info.BuyerName;
      }
    }
    else {
      this._seller.text = this._info.AuctioneerName;
      this._vieTip.visible = this._info.BuyerName != "";
    }
    this._lef.width = this._lefTip.width = this._leftTime.textWidth;
    this._lef.height = this._lefTip.height = this._leftTime.textHeight;
    this._curPrice.info = this._info;
    ShowTipManager.Instance.removeCurrentTip();
    this._lefTip.tipData = this._info.getSithTimeDescription();
    this.mouseEnabled = true;
  }

  clearSelectStrip(): void {
    super.clearSelectStrip();
    this._seller.text = "";
    if (this._curPrice && this._curPrice.parent) {
      this._curPrice.parent.removeChild(this._curPrice);
    }
    if (this._vieTip && this._vieTip.parent) {
      this._vieTip.parent.removeChild(this._vieTip);
    }
    this.mouseEnabled = false;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    super.dispose();
    if (this._seller) {
      ObjectUtils.disposeObject(this._seller);
    }
    this._seller = null;
    if (this._vieTip) {
      ObjectUtils.disposeObject(this._vieTip);
    }
    this._vieTip = null;
    if (this._lef) {
      ObjectUtils.disposeObject(this._lef);
    }
    this._lef = null;
    if (this._curPrice) {
      ObjectUtils.disposeObject(this._curPrice);
    }
    this._curPrice = null;
    if (this._lefTip) {
      ObjectUtils.disposeObject(this._lefTip);
    }
    this._lefTip = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StripView, "auctionHouse.view.StripView", {
  implements: [IListCell],
  fields(this: StripView) {
    this._seller ??= null;
    this._lef ??= null;
    this._curPrice ??= null;
    this._vieTip ??= null;
    this._lefTip ??= null;
  },
});
