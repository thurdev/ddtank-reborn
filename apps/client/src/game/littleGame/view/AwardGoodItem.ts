// Gerado de `littleGame/view/AwardGoodItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, uint } from "@ddt/flash/as3";
import { ShopGoodItem } from "../../shop/view/ShopGoodItem";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ShopItemCell } from "../../shop/view/ShopItemCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { CellFactory } from "../../bagAndInfo/cell/CellFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";

export class AwardGoodItem extends ShopGoodItem {
  declare _scoreTitleField: FilterFrameText;
  declare _scoreField: FilterFrameText;
  declare _exchangeBtn: SimpleBitmapButton;

  static readonly AwardItemCell_Size: number = 61;

  constructor() {
    super();
  }

  dispose(): void {
    super.dispose();
    ObjectUtils.disposeObject(this._scoreTitleField);
    this._scoreTitleField = null;
    ObjectUtils.disposeObject(this._scoreField);
    this._scoreField = null;
    ObjectUtils.disposeObject(this._exchangeBtn);
    this._exchangeBtn = null;
  }

  initContent(): void {
    var rect: Rectangle = null;
    super.initContent();
    this._exchangeBtn = ComponentFactory.Instance.creatComponentByStylename("core.shop.exchangeButton");
    this.addChild(this._exchangeBtn);
    rect = ComponentFactory.Instance.creatCustomObject("littleGame.GoodItemBG.size");
    this._itemBg.width = rect.width;
    this._itemBg.height = rect.height;
    rect = ComponentFactory.Instance.creatCustomObject("littleGame.GoodItemName.size");
    this._itemNameTxt.x = rect.x;
    this._itemNameTxt.width = rect.width;
    PositionUtils.setPos(this._itemPriceTxt, "littleGame.GoodItemPrice.pos");
    PositionUtils.setPos(this._payType, "littleGame.GoodPayTypeLabel.pos");
    PositionUtils.setPos(this._payPaneBuyBtn, "littleGame.PayPaneBuyBtn.pos");
    PositionUtils.setPos(this._payPaneGetBtn, "littleGame.PayPaneBuyBtn.pos");
    PositionUtils.setPos(this._shopItemCellTypeBg, "littleGame.GoodItemCellTypeBg.pos");
    this._payPaneGivingBtn.visible = false;
    this._payPaneBuyBtn.visible = false;
    this._payPaneGetBtn.visible = false;
    this._exchangeBtn.visible = false;
    this._scoreTitleField = ComponentFactory.Instance.creatComponentByStylename("littleGame.AwardScoreTitleField");
    this._scoreTitleField.text = LanguageMgr.GetTranslation("littlegame.AwardScore");
    this.addChild(this._scoreTitleField);
    this._scoreField = ComponentFactory.Instance.creatComponentByStylename("littleGame.AwardScoreField");
    this.addChild(this._scoreField);
    PositionUtils.setPos(this.itemCell, "littleGame.GoodItemCell.pos");
    this.itemCell.cellSize = uint(AwardGoodItem.AwardItemCell_Size);
  }

  creatItemCell(): ShopItemCell {
    var sp: Sprite = new Sprite();
    sp.graphics.beginFill(16777215, 0);
    sp.graphics.drawRect(0, 0, AwardGoodItem.AwardItemCell_Size, AwardGoodItem.AwardItemCell_Size);
    sp.graphics.endFill();
    return $as(CellFactory.instance.createShopItemCell(sp, null, true, true), ShopItemCell);
  }

  addEvent(): void {
    super.addEvent();
    this._exchangeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__payPanelClick"));
  }

  removeEvent(): void {
    super.removeEvent();
    this._exchangeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__payPanelClick"));
  }

  __payPanelClick(event: MouseEvent): void {
    if (this._shopItemInfo == null) {
      return;
    }
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (PlayerManager.Instance.Self.Score < this._shopItemInfo.getItemPrice(1).scoreValue) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.littlegame.scorelack"));
      return;
    }
    SocketManager.Instance.out.sendBuyGoods([this._shopItemInfo.GoodsID], [1], [""], [""], [""]);
  }

  set shopItemInfo(value: ShopItemInfo) {
    super.shopItemInfo = value;
    this._payPaneGivingBtn.visible = false;
    this._payPaneBuyBtn.visible = false;
    this._payPaneGetBtn.visible = false;
    this._exchangeBtn.visible = value != null;
    if (value) {
      this._scoreField.visible = true;
      this._scoreTitleField.visible = true;
      this._scoreField.text = String(value.AValue1);
    }
    else {
      this._scoreField.visible = false;
      this._scoreTitleField.visible = false;
    }
  }

  get shopItemInfo(): any { return super.shopItemInfo; }
}
$class(AwardGoodItem, "littleGame.view.AwardGoodItem", {
  fields(this: AwardGoodItem) {
    this._scoreTitleField ??= null;
    this._scoreField ??= null;
    this._exchangeBtn ??= null;
  },
  describe: "a:shopItemInfo:ddt.data.goods::ShopItemInfo:writeonly",
});
