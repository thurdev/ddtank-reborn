// Gerado de `auctionHouse/view/StripCurBuyPriceView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { AuctionGoodsInfo } from "../../ddt/data/auctionHouse/AuctionGoodsInfo";

export class StripCurBuyPriceView extends Sprite {
  declare curPricel_txt: FilterFrameText;
  declare mouthful_txt: FilterFrameText;
  declare state_mc: ScaleFrameImage;
  declare goldMoneyTop_mc: ScaleFrameImage;
  declare goldMoneyChao_mc: ScaleFrameImage;
  declare _info: AuctionGoodsInfo;

  constructor() {
    super();
    $init(this);
  }

  setup(param1: number): void {
    param1 |= 0;
    this.initView();
    this.state_mc.setFrame(param1);
  }

  initView(): void {
    this.curPricel_txt = ComponentFactory.Instance.creat("auctionHouse.StripCurPricelTextII");
    this.addChild(this.curPricel_txt);
    this.mouthful_txt = ComponentFactory.Instance.creat("auctionHouse.StripmouthfulTextII");
    this.addChild(this.mouthful_txt);
    this.state_mc = ComponentFactory.Instance.creat("auctionHouse.BuyPriceState");
    this.addChild(this.state_mc);
    this.goldMoneyTop_mc = ComponentFactory.Instance.creat("auctionHouse.StripMoneyIconIII");
    this.addChild(this.goldMoneyTop_mc);
    this.goldMoneyChao_mc = ComponentFactory.Instance.creat("auctionHouse.StripMoneyIconV");
    this.addChild(this.goldMoneyChao_mc);
    this.mouseEnabled = false;
    this.mouseChildren = false;
  }

  set info(param1: AuctionGoodsInfo) {
    this._info = param1;
    this.update();
  }

  update(): void {
    this.curPricel_txt.text = this._info.Price.toString();
    this.setMouth();
    if (this._info.PayType == 0) {
      this.goldMoneyChao_mc.setFrame(1);
    }
    else {
      this.goldMoneyChao_mc.setFrame(2);
    }
    this.mouseEnabled = false;
    if (this._info.BuyerID != PlayerManager.Instance.Self.ID) {
      this.state_mc.setFrame(2);
    }
    else {
      this.state_mc.setFrame(1);
    }
  }

  setMouth(): void {
    if (this._info.Mouthful == 0) {
      this.goldMoneyTop_mc.visible = false;
      this.mouthful_txt.text = "";
    }
    else {
      this.goldMoneyTop_mc.setFrame(this._info.PayType + 1);
      this.goldMoneyTop_mc.visible = true;
      this.mouthful_txt.text = this._info.Mouthful.toString();
    }
    this.goldMoneyTop_mc.mouseEnabled = false;
  }

  dispose(): void {
    if (this.mouthful_txt) {
      ObjectUtils.disposeObject(this.mouthful_txt);
    }
    this.mouthful_txt = null;
    if (this.curPricel_txt) {
      ObjectUtils.disposeObject(this.curPricel_txt);
    }
    this.curPricel_txt = null;
    if (this.goldMoneyTop_mc) {
      ObjectUtils.disposeObject(this.goldMoneyTop_mc);
    }
    this.goldMoneyTop_mc = null;
    if (this.goldMoneyChao_mc) {
      ObjectUtils.disposeObject(this.goldMoneyChao_mc);
    }
    this.goldMoneyChao_mc = null;
    if (this.state_mc) {
      ObjectUtils.disposeObject(this.state_mc);
    }
    this.state_mc = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StripCurBuyPriceView, "auctionHouse.view.StripCurBuyPriceView", {
  implements: [Disposeable],
  fields(this: StripCurBuyPriceView) {
    this.curPricel_txt ??= null;
    this.mouthful_txt ??= null;
    this.state_mc ??= null;
    this.goldMoneyTop_mc ??= null;
    this.goldMoneyChao_mc ??= null;
    this._info ??= null;
  },
});
