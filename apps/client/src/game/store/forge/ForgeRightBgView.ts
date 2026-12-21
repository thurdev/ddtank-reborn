// Gerado de `store/forge/ForgeRightBgView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { StoreBagbgbmp } from "../view/storeBag/StoreBagbgbmp";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Image } from "../../com/pickgliss/ui/image/Image";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { RichesButton } from "../../bagAndInfo/bag/RichesButton";
import type { StoreBagBgWHPoint } from "../StoreBagBgWHPoint";
import type { Shape } from "@ddt/flash/display/Shape";
import type { MutipleImage } from "../../com/pickgliss/ui/image/MutipleImage";

export class ForgeRightBgView extends Sprite {
  declare _bitmapBg: StoreBagbgbmp;
  declare bagBg: ScaleFrameImage;
  declare _equipmentsColumnBg: Image;
  declare _itemsColumnBg: Image;
  declare msg_txt: ScaleFrameImage;
  declare goldTxt: FilterFrameText;
  declare moneyTxt: FilterFrameText;
  declare giftTxt: FilterFrameText;
  declare _goldButton: RichesButton;
  declare _giftButton: RichesButton;
  declare _moneyButton: RichesButton;
  declare _bgPoint: StoreBagBgWHPoint;
  declare _bgShape: Shape;
  declare _equipmentTitleText: FilterFrameText;
  declare _itemTitleText: FilterFrameText;
  declare _equipmentTipText: FilterFrameText;
  declare _itemTipText: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.initView();
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
  }

  equipmentTipText(): FilterFrameText {
    return this._equipmentTipText;
  }

  bgFrame(param1: number): void {
    param1 |= 0;
    this.bagBg.setFrame(param1);
  }

  title1(param1: string): void {
    this._equipmentTitleText.text = param1;
  }

  title2(param1: string): void {
    this._itemTitleText.text = param1;
  }

  initView(): void {
    this._bitmapBg = new StoreBagbgbmp();
    this.addChildAt(this._bitmapBg, 0);
    this.bagBg = ComponentFactory.Instance.creatComponentByStylename("ddtstore.StoreBagViewBg2");
    this.bagBg.setFrame(1);
    this.addChild(this.bagBg);
    this._equipmentTitleText = ComponentFactory.Instance.creatComponentByStylename("ddtstore.StoreBagView.EquipmentTitleText");
    this._equipmentTitleText.text = LanguageMgr.GetTranslation("store.StoreBagView.EquipmentTitleText");
    this._itemTitleText = ComponentFactory.Instance.creatComponentByStylename("ddtstore.StoreBagView.ItemTitleText");
    this._itemTitleText.text = LanguageMgr.GetTranslation("store.StoreBagView.ItemTitleText");
    this._equipmentTipText = ComponentFactory.Instance.creatComponentByStylename("ddtstore.StoreBagView.EquipmentTipText");
    this._itemTipText = ComponentFactory.Instance.creatComponentByStylename("ddtstore.StoreBagView.ItemTipText");
    this.addChild(this._equipmentTitleText);
    this.addChild(this._itemTitleText);
    this.addChild(this._equipmentTipText);
    this.addChild(this._itemTipText);
    var _loc1_: MutipleImage = ComponentFactory.Instance.creatComponentByStylename("store.ShowMoneyBG");
    this.addChild(_loc1_);
    this.moneyTxt = ComponentFactory.Instance.creatComponentByStylename("store.bagMoneyTxt");
    this.addChild(this.moneyTxt);
    this._goldButton = ComponentFactory.Instance.creatCustomObject("store.StoreBagView.GoldButton");
    this._goldButton.tipData = LanguageMgr.GetTranslation("tank.view.bagII.GoldDirections");
    this.addChild(this._goldButton);
    this.giftTxt = ComponentFactory.Instance.creatComponentByStylename("store.bagGiftTxt");
    this.addChild(this.giftTxt);
    this._giftButton = ComponentFactory.Instance.creatCustomObject("store.StoreBagView.GiftButton");
    this._giftButton.tipData = LanguageMgr.GetTranslation("tank.view.bagII.GiftDirections");
    this.addChild(this._giftButton);
    this._moneyButton = ComponentFactory.Instance.creatCustomObject("store.StoreBagView.MoneyButton");
    this._moneyButton.tipData = LanguageMgr.GetTranslation("tank.view.bagII.MoneyDirections");
    this.addChild(this._moneyButton);
    this.goldTxt = ComponentFactory.Instance.creatComponentByStylename("store.bagGoldTxt");
    this.addChild(this.goldTxt);
    this.updateMoney();
  }

  __propertyChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("Money") || param1.changedProperties.get("Gold") || param1.changedProperties.get("Gift")) {
      this.updateMoney();
    }
  }

  showStoreBagViewText(param1: string, param2: string, param3: boolean = true): void {
    this._equipmentTipText.text = LanguageMgr.GetTranslation(param1);
    if (param3) {
      this._itemTipText.text = LanguageMgr.GetTranslation(param2);
    }
    this._itemTipText.visible = param3;
    this._itemTitleText.visible = param3;
  }

  updateMoney(): void {
    this.goldTxt.text = String(PlayerManager.Instance.Self.Gold);
    this.moneyTxt.text = String(PlayerManager.Instance.Self.Money);
    this.giftTxt.text = String(PlayerManager.Instance.Self.Gift);
  }

  hideMoney(): void {
    PlayerManager.Instance.Self.removeEventListener("propertychange", $m(this, "__propertyChange"));
    ObjectUtils.disposeObject(this.goldTxt);
    ObjectUtils.disposeObject(this.moneyTxt);
    ObjectUtils.disposeObject(this.giftTxt);
    ObjectUtils.disposeObject(this._goldButton);
    ObjectUtils.disposeObject(this._giftButton);
    ObjectUtils.disposeObject(this._moneyButton);
  }

  dispose(): void {
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
    if (this.goldTxt) {
      ObjectUtils.disposeObject(this.goldTxt);
    }
    this.goldTxt = null;
    if (this.moneyTxt) {
      ObjectUtils.disposeObject(this.moneyTxt);
    }
    this.moneyTxt = null;
    if (this.giftTxt) {
      ObjectUtils.disposeObject(this.giftTxt);
    }
    this.giftTxt = null;
    if (this._goldButton) {
      ObjectUtils.disposeObject(this._goldButton);
    }
    this._goldButton = null;
    if (this._giftButton) {
      ObjectUtils.disposeObject(this._giftButton);
    }
    this._giftButton = null;
    if (this._moneyButton) {
      ObjectUtils.disposeObject(this._moneyButton);
    }
    this._moneyButton = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ForgeRightBgView, "store.forge.ForgeRightBgView", {
  implements: [Disposeable],
  fields(this: ForgeRightBgView) {
    this._bitmapBg ??= null;
    this.bagBg ??= null;
    this._equipmentsColumnBg ??= null;
    this._itemsColumnBg ??= null;
    this.msg_txt ??= null;
    this.goldTxt ??= null;
    this.moneyTxt ??= null;
    this.giftTxt ??= null;
    this._goldButton ??= null;
    this._giftButton ??= null;
    this._moneyButton ??= null;
    this._bgPoint ??= null;
    this._bgShape ??= null;
    this._equipmentTitleText ??= null;
    this._itemTitleText ??= null;
    this._equipmentTipText ??= null;
    this._itemTipText ??= null;
  },
  describe: "v:msg_txt:com.pickgliss.ui.image::ScaleFrameImage",
});
