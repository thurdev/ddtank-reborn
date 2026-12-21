// Gerado de `ddt/command/QuickBuyFrameView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { NumberSelecter } from "./NumberSelecter";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LanguageMgr } from "../manager/LanguageMgr";
import { Event } from "@ddt/flash/events/Event";
import { EquipType } from "../data/EquipType";
import { ShopManager } from "../manager/ShopManager";
import { ItemManager } from "../manager/ItemManager";
import { PositionUtils } from "../utils/PositionUtils";
import { Price } from "../data/goods/Price";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ItemTemplateInfo } from "../data/goods/ItemTemplateInfo";
import type { ShopItemInfo } from "../data/goods/ShopItemInfo";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { Image } from "../../com/pickgliss/ui/image/Image";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class QuickBuyFrameView extends Sprite {
  declare _number: NumberSelecter;
  declare _itemTemplateInfo: ItemTemplateInfo;
  declare _shopItem: ShopItemInfo;
  declare _cell: BaseCell;
  declare totalText: FilterFrameText;
  declare _itemID: number;
  declare _stoneNumber: number;
  declare _price: number;
  declare _type: number;
  declare _time: number;
  declare _selectedBtn: SelectedCheckButton;
  declare _selectedBandBtn: SelectedCheckButton;
  declare _moneyTxt: FilterFrameText;
  declare _bandMoney: FilterFrameText;
  declare _isBand: boolean;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
  }

  get time(): number {
    return this._time;
  }

  set time(param1: number) {
    param1 |= 0;
    this._time = param1;
  }

  get type(): number {
    return this._type;
  }

  set type(param1: number) {
    param1 |= 0;
    this._type = param1;
  }

  get isBand(): boolean {
    return this._isBand;
  }

  set isBand(param1: boolean) {
    this._isBand = param1;
  }

  initView(): void {
    var _loc1_: Image = null;
    var _loc3_: Sprite = null;
    _loc1_ = null;
    _loc3_ = null;
    _loc1_ = ComponentFactory.Instance.creatComponentByStylename("core.QuickBuyCellBG");
    this.addChild(_loc1_);
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.core.QuickBuyMoneyTip");
    this.addChild(_loc2_);
    this._number = ComponentFactory.Instance.creatCustomObject("core.numberSelecter");
    this.addChild(this._number);
    _loc3_ = new Sprite();
    _loc3_.addChild(ComponentFactory.Instance.creatBitmap("asset.core.EquipCellBG"));
    this.totalText = ComponentFactory.Instance.creatComponentByStylename("core.quickPriceText");
    this.addChild(this.totalText);
    this._selectedBtn = ComponentFactory.Instance.creatComponentByStylename("vip.core.selectBtn");
    this._selectedBtn.selected = true;
    this._selectedBtn.x = 83;
    this._selectedBtn.y = 101;
    this._selectedBtn.enable = false;
    this._selectedBtn.visible = false;
    this._selectedBtn.addEventListener(MouseEvent.CLICK, $m(this, "seletedHander"));
    this._isBand = false;
    this._selectedBandBtn = ComponentFactory.Instance.creatComponentByStylename("vip.core.selectBtn");
    this._selectedBandBtn.enable = true;
    this._selectedBandBtn.selected = false;
    this._selectedBandBtn.x = 183;
    this._selectedBandBtn.y = 101;
    this._selectedBandBtn.visible = false;
    this._selectedBandBtn.addEventListener(MouseEvent.CLICK, $m(this, "selectedBandHander"));
    this._moneyTxt = ComponentFactory.Instance.creatComponentByStylename("vip.core.bandMoney");
    this._moneyTxt.x = 55;
    this._moneyTxt.y = 107;
    this._moneyTxt.text = LanguageMgr.GetTranslation("money");
    this._moneyTxt.visible = false;
    this._bandMoney = ComponentFactory.Instance.creatComponentByStylename("vip.core.bandMoney");
    this._bandMoney.x = 173;
    this._bandMoney.y = 107;
    this._bandMoney.text = LanguageMgr.GetTranslation("ddt.bandMoney");
    this._bandMoney.visible = false;
    this._cell = new BaseCell(_loc3_);
    this._cell.x = _loc1_.x + 4;
    this._cell.y = _loc1_.y + 4;
    this.addChild(this._cell);
    this._cell.tipDirctions = "7,0";
  }

  initEvents(): void {
    this._number.addEventListener(Event.CHANGE, $m(this, "selectHandler"));
    this._number.addEventListener(NumberSelecter.NUMBER_CLOSE, $m(this, "_numberClose"));
  }

  selectHandler(param1: Event): void {
    this._stoneNumber = this._number.number;
    this.refreshNumText();
  }

  selectedBandHander(param1: MouseEvent): void {
    if (this._selectedBandBtn.selected) {
      this._isBand = true;
      this._selectedBandBtn.enable = false;
      this._selectedBtn.selected = false;
      this._selectedBtn.enable = true;
    }
    else {
      this._isBand = false;
    }
    this.refreshNumText();
  }

  seletedHander(param1: MouseEvent): void {
    if (this._selectedBtn.selected) {
      this._isBand = false;
      this._selectedBandBtn.selected = false;
      this._selectedBandBtn.enable = true;
      this._selectedBtn.enable = false;
    }
    else {
      this._isBand = true;
    }
    this.refreshNumText();
  }

  _numberClose(param1: Event): void {
    this.dispatchEvent(param1);
  }

  set ItemID(param1: number) {
    param1 |= 0;
    this._itemID = param1;
    if (this._itemID == EquipType.STRENGTH_STONE4) {
      this._stoneNumber = 3;
    }
    else {
      this._stoneNumber = 1;
    }
    this._number.number = this._stoneNumber;
    this._shopItem = ShopManager.Instance.getMoneyShopItemByTemplateID(this._itemID);
    this.initInfo();
    this.refreshNumText();
  }

  set stoneNumber(param1: number) {
    param1 |= 0;
    this._stoneNumber = param1;
    this._number.number = this._stoneNumber;
    this.refreshNumText();
  }

  get stoneNumber(): number {
    return this._stoneNumber;
  }

  get ItemID(): number {
    return this._itemID;
  }

  set maxLimit(param1: number) {
    param1 |= 0;
    this._number.maximum = param1;
  }

  initInfo(): void {
    this._itemTemplateInfo = ItemManager.Instance.getTemplateById(this._itemID);
    this._cell.info = this._itemTemplateInfo;
  }

  refreshNumText(): void {
    switch (this._type) {
      case 0:
        this._price = this._shopItem == null ? int(int(0)) : int(int(this._shopItem.getItemPrice(1).moneyValue));
        this.totalText.text = String(this._stoneNumber * this._price) + LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionBrowseView.stipple");
        break;
      case 1:
        this._price = this._shopItem == null ? int(int(0)) : int(int(this._shopItem.getItemPrice(1).hardCurrencyValue));
        this.totalText.text = String(this._stoneNumber * this._price) + LanguageMgr.GetTranslation("dt.labyrinth.LabyrinthShopFrame.text1");
        PositionUtils.setPos(this.totalText, "dt.labyrinth.LabyrinthShopFrame.text1");
        break;
      case 2:
        this._price = this._shopItem == null ? int(int(0)) : int(int(this._shopItem.getItemPrice(1).gesteValue));
        this.totalText.text = String(this._stoneNumber * this._price) + LanguageMgr.GetTranslation("gongxun");
        break;
      case 3:
        this._price = this._shopItem == null ? int(int(0)) : int(int(this._shopItem.getItemPrice(this._time).moneyValue));
        if (this._isBand) {
          this.totalText.text = String(this._stoneNumber * this._price) + LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionBrowseView.bandStipple");
        }
        else {
          this.totalText.text = String(this._stoneNumber * this._price) + LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionBrowseView.stipple");
        }
        break;
      case 5:
        this._price = this._shopItem == null ? int(int(0)) : int(int(this._shopItem.getItemPrice(1).scoreValue));
        this.totalText.text = String(this._stoneNumber * this._price) + Price.SCORETOSTRING;
    }
  }

  setItemID(param1: number, param2: number, param3: number, param4: ShopItemInfo = null): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    this._itemID = param1;
    this._type = param2;
    this._time = param3;
    this._shopItem = ShopManager.Instance.getShopItemByTemplateID(this._itemID, this._type);
    if (this._itemID == EquipType.STRENGTH_STONE4) {
      this._stoneNumber = 3;
    }
    else {
      this._stoneNumber = 1;
    }
    this._number.number = this._stoneNumber;
    if (param2 == 1 || param2 == 2 || param2 == 4 || param2 == 5 || param2 == 6) {
      this._moneyTxt.visible = this._selectedBtn.visible = this._selectedBandBtn.visible = false;
    }
    else if (param2 == 3) {
      this._selectedBandBtn.selected = true;
      this._isBand = true;
      this._selectedBandBtn.enable = false;
      this._selectedBtn.selected = false;
      this._selectedBtn.enable = true;
      this._number.ennable = false;
      this._moneyTxt.visible = this._selectedBtn.visible = this._selectedBandBtn.visible = true;
    }
    this.initInfo();
    this.refreshNumText();
    this.hideSelectedBand();
    this.hideSelectedBand();
  }

  hideSelectedBand(): void {
    this._selectedBandBtn.visible = false;
    this._bandMoney.visible = false;
    this._moneyTxt.x += 50;
    this._selectedBtn.x += 50;
    this._selectedBtn.selected = true;
    this._selectedBandBtn.selected = false;
    this._selectedBandBtn.enable = false;
    this._selectedBtn.enable = false;
    this._isBand = false;
    this.refreshNumText();
  }

  hideSelected(): void {
    this._selectedBtn.visible = false;
    this._moneyTxt.visible = false;
    this._bandMoney.x -= 50;
    this._selectedBandBtn.x -= 50;
    this._selectedBandBtn.selected = true;
    this._selectedBtn.selected = false;
    this._selectedBandBtn.enable = false;
    this._selectedBtn.enable = false;
    this._isBand = true;
    this.refreshNumText();
  }

  dispose(): void {
    if (this._number) {
      this._number.removeEventListener(Event.CANCEL, $m(this, "selectHandler"));
      this._number.removeEventListener(NumberSelecter.NUMBER_CLOSE, $m(this, "_numberClose"));
      ObjectUtils.disposeObject(this._number);
    }
    if (this.totalText) {
      ObjectUtils.disposeObject(this.totalText);
    }
    this.totalText = null;
    if (this._cell) {
      ObjectUtils.disposeObject(this._cell);
    }
    this._cell = null;
    this._number = null;
    this._itemTemplateInfo = null;
    this._shopItem = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(QuickBuyFrameView, "ddt.command.QuickBuyFrameView", {
  implements: [Disposeable],
  fields(this: QuickBuyFrameView) {
    this._number ??= null;
    this._itemTemplateInfo ??= null;
    this._shopItem ??= null;
    this._cell ??= null;
    this.totalText ??= null;
    this._itemID ??= 0;
    this._stoneNumber = 1;
    this._price ??= 0;
    this._type = 0;
    this._time = 1;
    this._selectedBtn ??= null;
    this._selectedBandBtn ??= null;
    this._moneyTxt ??= null;
    this._bandMoney ??= null;
    this._isBand ??= false;
  },
  describe: "v:_itemID:int;a:time:int:readwrite;a:type:int:readwrite;a:isBand:Boolean:readwrite;a:ItemID:int:readwrite;a:stoneNumber:int:readwrite;a:maxLimit:int:writeonly",
});
