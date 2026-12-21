// Gerado de `bagAndInfo/bag/SellGoodsFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, uint } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { BaseCell } from "../cell/BaseCell";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { Event } from "@ddt/flash/events/Event";
import { EquipType } from "../../ddt/data/EquipType";
import { QualityType } from "../../ddt/data/goods/QualityType";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class SellGoodsFrame extends Frame {
  declare _itemInfo: InventoryItemInfo;
  declare _confirm: TextButton;
  declare _cancel: TextButton;
  declare _cell: BaseCell;
  declare _nameTxt: FilterFrameText;
  declare _descript: FilterFrameText;
  declare _price: FilterFrameText;

  static readonly OK: string = "ok";
  static readonly CANCEL: string = "cancel";

  constructor() {
    super();
    this.initView();
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._confirm.addEventListener(MouseEvent.CLICK, $m(this, "__confirmhandler"));
    this._cancel.addEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
  }

  __confirmhandler(param1: MouseEvent): void {
    this.ok();
  }

  __cancelHandler(param1: MouseEvent): void {
    this.cancel();
  }

  __responseHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.ok();
        break;
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.ESC_CLICK:
        this.cancel();
    }
  }

  ok(): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.reclaimGoods(this._itemInfo.BagType, this._itemInfo.Place, this._itemInfo.Count);
    this.dispatchEvent(new Event(SellGoodsFrame.OK));
    this.dispose();
  }

  cancel(): void {
    SoundManager.instance.play("008");
    this.dispatchEvent(new Event(SellGoodsFrame.CANCEL));
    this.dispose();
  }

  set itemInfo(param1: InventoryItemInfo) {
    this._itemInfo = param1;
    this._cell.info = param1;
    if (param1.Name.length >= 25) {
      this._nameTxt.text = param1.Name.substr(0, 25) + "...";
    }
    else {
      this._nameTxt.text = param1.Name;
    }
    if (param1.CategoryID == EquipType.CARDBOX) {
      this._nameTxt.textColor = uint(QualityType.QUALITY_COLOR[param1.Quality + 1]);
    }
    else {
      this._nameTxt.textColor = uint(QualityType.QUALITY_COLOR[param1.Quality]);
    }
    var _loc2_: string = param1.ReclaimType == 3 ? LanguageMgr.GetTranslation("shop.ShopIIShoppingCarItem.money") : (param1.ReclaimType == 1 ? LanguageMgr.GetTranslation("shop.ShopIIShoppingCarItem.gold") : (param1.ReclaimType == 2 ? LanguageMgr.GetTranslation("tank.gameover.takecard.gifttoken") : ""));
    this._descript.htmlText = LanguageMgr.GetTranslation("bagAndInfo.sellFrame.explainTxt", param1.Count) + "                    " + _loc2_;
    this._price.text = param1.Count * param1.ReclaimValue + "";
  }

  initView(): void {
    this.titleText = LanguageMgr.GetTranslation("AlertDialog.Info");
    this._confirm = ComponentFactory.Instance.creatComponentByStylename("sellGoodsFrame.ok");
    this._confirm.text = LanguageMgr.GetTranslation("ok");
    this._cancel = ComponentFactory.Instance.creatComponentByStylename("sellGoodsFrame.cancel");
    this._cancel.text = LanguageMgr.GetTranslation("cancel");
    this._cell = new BaseCell(ComponentFactory.Instance.creatBitmap("bagAndInfo.sellFrame.cellbg"));
    PositionUtils.setPos(this._cell, "sellFrame.cellPos");
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemNameTxt");
    PositionUtils.setPos(this._nameTxt, "sellFrame.namePos");
    this._descript = ComponentFactory.Instance.creatComponentByStylename("sellGoodsFrame.explain");
    this._price = ComponentFactory.Instance.creatComponentByStylename("sellGoodsFrame.price");
    this.addToContent(this._confirm);
    this.addToContent(this._cancel);
    this.addToContent(this._cell);
    this.addToContent(this._nameTxt);
    this.addToContent(this._descript);
    this.addToContent(this._price);
  }

  dispose(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    if (this._confirm) {
      this._confirm.removeEventListener(MouseEvent.CLICK, $m(this, "__confirmhandler"));
    }
    if (this._cancel) {
      this._cancel.removeEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    }
    super.dispose();
    this._itemInfo = null;
    if (this._confirm) {
      ObjectUtils.disposeObject(this._confirm);
    }
    this._confirm = null;
    if (this._cancel) {
      ObjectUtils.disposeObject(this._cancel);
    }
    this._cancel = null;
    if (this._cell) {
      ObjectUtils.disposeObject(this._cell);
    }
    this._cell = null;
    if (this._nameTxt) {
      ObjectUtils.disposeObject(this._nameTxt);
    }
    this._nameTxt = null;
    if (this._descript) {
      ObjectUtils.disposeObject(this._descript);
    }
    this._descript = null;
    if (this._price) {
      ObjectUtils.disposeObject(this._price);
    }
    this._price = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(SellGoodsFrame, "bagAndInfo.bag.SellGoodsFrame", {
  fields(this: SellGoodsFrame) {
    this._itemInfo ??= null;
    this._confirm ??= null;
    this._cancel ??= null;
    this._cell ??= null;
    this._nameTxt ??= null;
    this._descript ??= null;
    this._price ??= null;
  },
  describe: "a:itemInfo:ddt.data.goods::InventoryItemInfo:writeonly",
});
