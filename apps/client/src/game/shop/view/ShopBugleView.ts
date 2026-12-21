// Gerado de `shop/view/ShopBugleView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ShopBugleViewItem } from "./ShopBugleViewItem";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { EquipType } from "../../ddt/data/EquipType";
import { KeyboardShortcutsManager } from "../../ddt/manager/KeyboardShortcutsManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { Event } from "@ddt/flash/events/Event";
import { Shape } from "@ddt/flash/display/Shape";
import { ShopItemCell } from "./ShopItemCell";
import { CellFactory } from "../../bagAndInfo/cell/CellFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";
import type { HBox } from "../../com/pickgliss/ui/controls/container/HBox";

export class ShopBugleView extends Sprite {
  declare _frame: BaseAlerFrame;
  declare _info: ShopItemInfo;
  declare _itemContainer: HBox;
  declare _itemGroup: SelectedButtonGroup;
  declare _type: number;
  declare _buyFrom: number;

  static readonly BUGLE: number = 3;
  static readonly GOLD: number = 0;
  static readonly TEXP: number = 6;
  static readonly DONT_BUY_ANYTHING: string = "dontBuyAnything";

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._type = param1;
    this.init();
    ChatManager.Instance.focusFuncEnabled = false;
    if (this._info) {
      LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
    }
  }

  dispose(): void {
    var _loc1_: ShopBugleViewItem = null;
    StageReferance.stage.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDownd"));
    if (this._type == EquipType.TEXP_LV_II) {
      KeyboardShortcutsManager.Instance.prohibitNewHandBag(true);
    }
    while (this._itemContainer.numChildren > 0) {
      _loc1_ = $as(this._itemContainer.getChildAt(0), ShopBugleViewItem);
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
      _loc1_.dispose();
      _loc1_ = null;
    }
    this._frame.dispose();
    this.clearAllItem();
    this._frame = null;
    this._itemContainer.dispose();
    this._itemContainer = null;
    this._info = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    ChatManager.Instance.focusFuncEnabled = true;
  }

  get type(): number {
    return this._type;
  }

  get info(): ShopItemInfo {
    return this._info;
  }

  __onKeyDownd(param1: KeyboardEvent): void {
    var _loc2_: number = this._itemGroup.selectIndex;
    var _loc3_: number = this._itemContainer.numChildren;
    if (param1.keyCode == Keyboard.LEFT) {
      _loc2_ = _loc2_ == 0 ? int(int(0)) : int(int(--_loc2_));
    }
    else if (param1.keyCode == Keyboard.RIGHT) {
      _loc2_ = _loc2_ == _loc3_ - 1 ? int(int(_loc3_ - 1)) : int(int(++_loc2_));
    }
    if (this._itemGroup.selectIndex != _loc2_) {
      SoundManager.instance.play("008");
      this._itemGroup.selectIndex = _loc2_;
    }
    param1.stopImmediatePropagation();
    param1.stopPropagation();
  }

  __frameEventHandler(param1: FrameEvent): void {
    var _loc2_: ShopBugleViewItem = null;
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        if (PlayerManager.Instance.Self.bagLocked) {
          BaglockedManager.Instance.show();
          return;
        }
        _loc2_ = $as(this._itemContainer.getChildAt(this._itemGroup.selectIndex), ShopBugleViewItem);
        if (PlayerManager.Instance.Self.Money < _loc2_.money) {
          LeavePageManager.showFillFrame();
          return;
        }
        SocketManager.Instance.out.sendBuyGoods([this._info.GoodsID], [_loc2_.type], [""], [0], [Boolean(0)], [""], this._buyFrom);
        this.dispose();
        break;
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispatchEvent(new Event("DONT_BUY_ANYTHING"));
        this.dispose();
    }
  }

  addItem(param1: ShopItemInfo, param2: number): void {
    param2 |= 0;
    var _loc3_: Shape = new Shape();
    _loc3_.graphics.beginFill(16777215, 0);
    _loc3_.graphics.drawRect(0, 0, 70, 70);
    _loc3_.graphics.endFill();
    var _loc4_: ShopItemCell = $as(CellFactory.instance.createShopItemCell(_loc3_, param1.TemplateInfo), ShopItemCell);
    PositionUtils.setPos(_loc4_, "shop.BugleViewItemCellPos");
    var _loc5_: ShopBugleViewItem = new ShopBugleViewItem(param2, param1.getTimeToString(param2), param1.getItemPrice(param2).moneyValue, _loc4_);
    _loc5_.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
    this._itemContainer.addChild(_loc5_);
    this._itemGroup.addSelectItem(_loc5_);
  }

  __click(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._itemGroup.selectIndex = this._itemContainer.getChildIndex($as(param1.currentTarget, ShopBugleViewItem));
  }

  addItems(): void {
    var _loc1_: number = 0;
    if (this._type == EquipType.T_BBUGLE) {
      _loc1_ = EquipType.T_BBUGLE;
      this._frame.titleText = LanguageMgr.GetTranslation("tank.dialog.showbugleframe.bigbugletitle");
      this._buyFrom = ShopBugleView.BUGLE;
    }
    else if (this._type == EquipType.T_SBUGLE) {
      _loc1_ = EquipType.T_SBUGLE;
      this._frame.titleText = LanguageMgr.GetTranslation("tank.dialog.showbugleframe.smallbugletitle");
      this._buyFrom = ShopBugleView.BUGLE;
    }
    else if (this._type == EquipType.T_CBUGLE) {
      _loc1_ = EquipType.T_CBUGLE;
      this._frame.titleText = LanguageMgr.GetTranslation("tank.dialog.showbugleframe.crossbugletitle");
      this._buyFrom = ShopBugleView.BUGLE;
    }
    else if (this._type == EquipType.CADDY_KEY) {
      _loc1_ = EquipType.CADDY_KEY;
      this._frame.titleText = LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy");
      this._buyFrom = ShopBugleView.GOLD;
    }
    else if (this._type == EquipType.TEXP_LV_II) {
      _loc1_ = EquipType.TEXP_LV_II;
      this._frame.titleText = LanguageMgr.GetTranslation("tank.dialog.showbugleframe.texpQuickBuy");
      this._buyFrom = ShopBugleView.TEXP;
    }
    this._info = ShopManager.Instance.getMoneyShopItemByTemplateID(_loc1_);
    if (this._info) {
      if (this._info.getItemPrice(1).IsValid) {
        this.addItem(this._info, 1);
      }
      if (this._info.getItemPrice(2).IsValid) {
        this.addItem(this._info, 2);
      }
      if (this._info.getItemPrice(3).IsValid) {
        this.addItem(this._info, 3);
      }
    }
  }

  clearAllItem(): void {
    var _loc1_: ShopBugleViewItem = null;
    while (this._itemContainer.numChildren > 0) {
      _loc1_ = $as(this._itemContainer.getChildAt(0), ShopBugleViewItem);
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
      _loc1_.dispose();
      _loc1_ = null;
    }
  }

  init(): void {
    this._itemGroup = new SelectedButtonGroup();
    this._frame = ComponentFactory.Instance.creatComponentByStylename("shop.BugleFrame");
    this._itemContainer = ComponentFactory.Instance.creatComponentByStylename("shop.BugleViewItemContainer");
    var _loc1_: AlertInfo = new AlertInfo("", LanguageMgr.GetTranslation("tank.dialog.showbugleframe.ok"));
    this._frame.info = _loc1_;
    this._frame.addToContent(this._itemContainer);
    this._frame.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this.addChild(this._frame);
    this.updateView();
    if (this._info) {
      this._itemGroup.selectIndex = 0;
    }
    StageReferance.stage.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDownd"));
  }

  updateView(): void {
    this.clearAllItem();
    this.addItems();
  }

}
$class(ShopBugleView, "shop.view.ShopBugleView", {
  implements: [Disposeable],
  fields(this: ShopBugleView) {
    this._frame ??= null;
    this._info ??= null;
    this._itemContainer ??= null;
    this._itemGroup ??= null;
    this._type ??= 0;
    this._buyFrom ??= 0;
  },
  describe: "a:type:int:readonly;a:info:ddt.data.goods::ShopItemInfo:readonly",
});
