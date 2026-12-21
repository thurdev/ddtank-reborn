// Gerado de `auctionHouse/view/StripCurPriceView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { AuctionGoodsInfo } from "../../ddt/data/auctionHouse/AuctionGoodsInfo";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";

export class StripCurPriceView extends Sprite {
  declare _info: AuctionGoodsInfo;
  declare maxPrice_txt: FilterFrameText;
  declare mouthPrice_txt: FilterFrameText;
  declare yourPrice_bit: Bitmap;
  declare mouth_bit: Bitmap;
  declare goldMoney_mc: ScaleFrameImage;
  declare goldMoneyMouth_mc: ScaleFrameImage;
  declare goldMoney_mc_y: number;
  declare maxPrice_txt_y: number;
  declare yourPrice_bit_y: number;

  constructor() {
    super();
    $init(this);
    this.mouseEnabled = false;
    this.initView();
  }

  initView(): void {
    this.maxPrice_txt = ComponentFactory.Instance.creat("auctionHouse.StripMoneyTextI");
    this.addChild(this.maxPrice_txt);
    this.mouthPrice_txt = ComponentFactory.Instance.creat("auctionHouse.StripMoneyTextII");
    this.addChild(this.mouthPrice_txt);
    this.yourPrice_bit = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.yourPrice_bit");
    this.addChild(this.yourPrice_bit);
    this.mouth_bit = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.mouth_bit");
    this.addChild(this.mouth_bit);
    this.goldMoney_mc = ComponentFactory.Instance.creat("auctionHouse.StripMoneyIconI");
    this.addChild(this.goldMoney_mc);
    this.goldMoneyMouth_mc = ComponentFactory.Instance.creat("auctionHouse.StripMoneyIconII");
    this.addChild(this.goldMoneyMouth_mc);
    this.goldMoney_mc_y = int(this.goldMoney_mc.y);
    this.maxPrice_txt_y = int(this.maxPrice_txt.y);
    this.yourPrice_bit_y = int(this.yourPrice_bit.y);
  }

  set info(param1: AuctionGoodsInfo) {
    this._info = param1;
    this.update();
  }

  update(): void {
    if (this._info.AuctioneerID != PlayerManager.Instance.Self.ID && this._info.BuyerID == PlayerManager.Instance.Self.ID) {
      this.yourPrice_bit.visible = true;
      this.maxPrice_txt.text = this._info.Price.toString();
    }
    else {
      this.yourPrice_bit.visible = false;
      this.maxPrice_txt.text = this._info.Price.toString();
    }
    this.mouthPrice_txt.text = this._info.Mouthful.toString();
    this.goldMoney_mc.setFrame(this._info.PayType + 1);
    this.goldMoneyMouth_mc.setFrame(this._info.PayType + 1);
    this.setMouse();
  }

  setMouse(): void {
    if (this._info.Mouthful == 0) {
      this.goldMoneyMouth_mc.visible = false;
      this.mouthPrice_txt.text = "";
      this.goldMoney_mc.y = 13;
      this.maxPrice_txt.y = 11;
      this.mouth_bit.visible = false;
      this.yourPrice_bit.y = 12;
    }
    else {
      this.goldMoney_mc.setFrame(this._info.PayType + 1);
      this.goldMoneyMouth_mc.visible = true;
      this.goldMoney_mc.visible = true;
      this.mouth_bit.visible = true;
      this.goldMoney_mc.y = this.goldMoney_mc_y;
      this.maxPrice_txt.y = this.maxPrice_txt_y;
      this.yourPrice_bit.y = this.yourPrice_bit_y;
    }
    this.maxPrice_txt.mouseEnabled = false;
    this.mouthPrice_txt.mouseEnabled = false;
  }

  dispose(): void {
    if (this._info) {
      this._info = null;
    }
    if (this.maxPrice_txt) {
      ObjectUtils.disposeObject(this.maxPrice_txt);
    }
    this.maxPrice_txt = null;
    if (this.mouthPrice_txt) {
      ObjectUtils.disposeObject(this.mouthPrice_txt);
    }
    this.mouthPrice_txt = null;
    if (this.yourPrice_bit) {
      ObjectUtils.disposeObject(this.yourPrice_bit);
    }
    this.yourPrice_bit = null;
    if (this.mouth_bit) {
      ObjectUtils.disposeObject(this.mouth_bit);
    }
    this.mouth_bit = null;
    if (this.goldMoney_mc) {
      ObjectUtils.disposeObject(this.goldMoney_mc);
    }
    this.goldMoney_mc = null;
    if (this.goldMoneyMouth_mc) {
      ObjectUtils.disposeObject(this.goldMoneyMouth_mc);
    }
    this.goldMoneyMouth_mc = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StripCurPriceView, "auctionHouse.view.StripCurPriceView", {
  implements: [Disposeable],
  fields(this: StripCurPriceView) {
    this._info ??= null;
    this.maxPrice_txt ??= null;
    this.mouthPrice_txt ??= null;
    this.yourPrice_bit ??= null;
    this.mouth_bit ??= null;
    this.goldMoney_mc ??= null;
    this.goldMoneyMouth_mc ??= null;
    this.goldMoney_mc_y ??= 0;
    this.maxPrice_txt_y ??= 0;
    this.yourPrice_bit_y ??= 0;
  },
});
