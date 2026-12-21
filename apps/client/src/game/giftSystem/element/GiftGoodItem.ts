// Gerado de `giftSystem/element/GiftGoodItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ISelectable } from "../../com/pickgliss/ui/controls/ISelectable";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ShopItemCell } from "../../shop/view/ShopItemCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { CellFactory } from "../../bagAndInfo/cell/CellFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { GiftController } from "../GiftController";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class GiftGoodItem extends Sprite {
  declare _selected: boolean;
  declare _info: ShopItemInfo;
  declare _background: ScaleFrameImage;
  declare _icon: ScaleFrameImage;
  declare _itemCell: ShopItemCell;
  declare _giftName: FilterFrameText;
  declare _charmValue: FilterFrameText;
  declare _charmName: FilterFrameText;
  declare _moneyValue: FilterFrameText;
  declare _moneyName: FilterFrameText;
  declare _freeName: FilterFrameText;
  declare _freeValue: FilterFrameText;
  declare _presentBtn: BaseButton;

  static readonly MONEY: number = 2;
  static readonly GIFT: number = 3;
  static readonly MEDAL: number = 4;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._background = ComponentFactory.Instance.creatComponentByStylename("asset.giftGoodItem.background");
    this._icon = ComponentFactory.Instance.creatComponentByStylename("GiftGoodItem.GoodItemIcon");
    this._giftName = ComponentFactory.Instance.creat("GiftGoodItem.giftName");
    this._charmValue = ComponentFactory.Instance.creat("GiftGoodItem.charmValue");
    this._charmName = ComponentFactory.Instance.creat("GiftGoodItem.charmName");
    this._moneyValue = ComponentFactory.Instance.creat("GiftGoodItem.moneyValue");
    this._moneyName = ComponentFactory.Instance.creatComponentByStylename("GiftGoodItem.moneyName");
    this._freeName = ComponentFactory.Instance.creatComponentByStylename("GiftGoodItem.freeName");
    this._freeValue = ComponentFactory.Instance.creatComponentByStylename("GiftGoodItem.freeValue");
    this._presentBtn = ComponentFactory.Instance.creatComponentByStylename("GiftGoodItem.presentBtn");
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 56, 56);
    _loc1_.graphics.endFill();
    this._itemCell = $as(CellFactory.instance.createShopItemCell(_loc1_, null, true, true), ShopItemCell);
    this._itemCell.cellSize = 46;
    PositionUtils.setPos(this._itemCell, "giftGoodItem.itemCellPos");
    this.addChild(this._background);
    this.addChild(this._itemCell);
    this.addChild(this._icon);
    this.addChild(this._giftName);
    this.addChild(this._charmValue);
    this.addChild(this._charmName);
    this.addChild(this._moneyValue);
    this.addChild(this._moneyName);
    this.addChild(this._freeName);
    this.addChild(this._presentBtn);
    this.addChild(this._freeValue);
    this.upView();
    this._presentBtn.addEventListener(MouseEvent.CLICK, $m(this, "__showClearingInterface"));
  }

  __showClearingInterface(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._info.Label == 6 && parseInt(this._freeValue.text) <= 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.giftSystem.GiftGoodItem.freeLimit"));
      return;
    }
    GiftController.Instance.openClearingInterface(this._info);
  }

  set info(param1: ShopItemInfo) {
    if (this._info == param1) {
      return;
    }
    this._info = param1;
    this.upView();
  }

  get info(): ShopItemInfo {
    return this._info;
  }

  upView(): void {
    if (this._info == null) {
      this._itemCell.info = null;
    }
    else {
      this._itemCell.info = this._info.TemplateInfo;
    }
    if (this._itemCell.info) {
      this._giftName.visible = this._charmValue.visible = this._charmName.visible = this._moneyValue.visible = this._presentBtn.visible = true;
      this._giftName.text = this._itemCell.info.Name;
      this._charmValue.text = this._itemCell.info.Property2 + LanguageMgr.GetTranslation("shop.ShopIISaveFigurePanel.point");
      this._charmName.text = LanguageMgr.GetTranslation("ddt.giftSystem.GiftGoodItem.charm");
      this._moneyName.text = LanguageMgr.GetTranslation("ddt.giftSystem.GiftGoodItem.money");
      this._moneyValue.text = this._info.getItemPrice(1).moneyValue.toString();
      this._icon.visible = this._info.Label == 0 ? Boolean(Boolean(false)) : Boolean(Boolean(true));
      if (this._info.Label == 6) {
        this._icon.setFrame(7);
        this._background.setFrame(2);
        this._freeName.text = LanguageMgr.GetTranslation("ddt.giftSystem.GiftGoodItem.free");
        this.__upItemCount(null);
        this._info.addEventListener(Event.CHANGE, $m(this, "__upItemCount"));
      }
      else {
        this._background.setFrame(1);
        this._icon.setFrame(this._info.Label);
      }
    }
    else {
      this._icon.visible = this._presentBtn.visible = false;
      this._background.setFrame(1);
    }
  }

  __upItemCount(param1: Event): void {
    this._freeValue.text = this._info.LimitCount > 0 ? this._info.LimitCount.toString() : "0";
  }

  get height(): number {
    return this._background.height;
  }

  get width(): number {
    return this._background.width;
  }

  set autoSelect(param1: boolean) {
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    if (this._selected == param1) {
      return;
    }
    this._selected = param1;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    this._presentBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__showClearingInterface"));
    if (this._info && this._info.Label == 6) {
      this._info.removeEventListener(Event.CHANGE, $m(this, "__upItemCount"));
    }
    if (this._background) {
      ObjectUtils.disposeObject(this._background);
    }
    this._background = null;
    if (this._icon) {
      ObjectUtils.disposeObject(this._icon);
    }
    this._icon = null;
    if (this._itemCell) {
      ObjectUtils.disposeObject(this._itemCell);
    }
    this._itemCell = null;
    if (this._giftName) {
      ObjectUtils.disposeObject(this._giftName);
    }
    this._giftName = null;
    if (this._charmValue) {
      ObjectUtils.disposeObject(this._charmValue);
    }
    this._charmValue = null;
    if (this._charmName) {
      ObjectUtils.disposeObject(this._charmName);
    }
    this._charmName = null;
    if (this._moneyValue) {
      ObjectUtils.disposeObject(this._moneyValue);
    }
    this._moneyValue = null;
    if (this._moneyName) {
      ObjectUtils.disposeObject(this._moneyName);
    }
    this._moneyName = null;
    if (this._freeName) {
      ObjectUtils.disposeObject(this._freeName);
    }
    this._freeName = null;
    if (this._freeValue) {
      ObjectUtils.disposeObject(this._freeValue);
    }
    this._freeValue = null;
    if (this._presentBtn) {
      ObjectUtils.disposeObject(this._presentBtn);
    }
    this._presentBtn = null;
  }

  set height(value: any) { super.height = value; }
  set width(value: any) { super.width = value; }
}
$class(GiftGoodItem, "giftSystem.element.GiftGoodItem", {
  implements: [ISelectable, Disposeable],
  fields(this: GiftGoodItem) {
    this._selected ??= false;
    this._info ??= null;
    this._background ??= null;
    this._icon ??= null;
    this._itemCell ??= null;
    this._giftName ??= null;
    this._charmValue ??= null;
    this._charmName ??= null;
    this._moneyValue ??= null;
    this._moneyName ??= null;
    this._freeName ??= null;
    this._freeValue ??= null;
    this._presentBtn ??= null;
  },
  describe: "a:info:ddt.data.goods::ShopItemInfo:readwrite;a:height:Number:readonly;a:width:Number:readonly;a:autoSelect:Boolean:writeonly;a:selected:Boolean:readwrite",
});
