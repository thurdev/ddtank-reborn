// Gerado de `room/view/RoomTicketView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { BuySingleGoodsView } from "../../shop/view/BuySingleGoodsView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { RoomManager } from "../RoomManager";
import { RoomEvent } from "../../ddt/events/RoomEvent";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ShopGiftsManager } from "../../shop/manager/ShopGiftsManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { EquipType } from "../../ddt/data/EquipType";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { IconButton } from "../../com/pickgliss/ui/controls/IconButton";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";

export class RoomTicketView extends Sprite {
  declare _bg: ScaleBitmapImage;
  declare _buyBtn: IconButton;
  declare _giftBtn: IconButton;
  declare _buyLight: MovieClip;
  declare _giftLight: MovieClip;
  declare _level: number;
  declare _ticketsID: any[];
  declare _ticketsFootballID: any[];
  declare _view: BuySingleGoodsView;
  declare _giftBtn1: Bitmap;

  constructor() {
    super();
    $init(this);
    this.preInitializer();
    this.initializer();
    this.initialEvent();
  }

  preInitializer(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("asset.warriorsArena.Bg");
    this._buyLight = ComponentFactory.Instance.creat("asset.warriorsArena.buyButton.Light");
    this._giftLight = ComponentFactory.Instance.creat("asset.warriorsArena.giftButton.Light");
    this._buyBtn = ComponentFactory.Instance.creatComponentByStylename("asset.warriorsArena.buyButton");
    this._giftBtn = ComponentFactory.Instance.creatComponentByStylename("asset.warriorsArena.giftButton");
  }

  initializer(): void {
    this.addChild(this._bg);
    this.addChild(this._buyBtn);
    this.addChild(this._giftBtn);
    this._buyLight.mouseChildren = this._buyLight.mouseEnabled = false;
    this._buyLight.x = this._buyBtn.x;
    this._buyLight.y = this._buyBtn.y;
    this.addChild(this._buyLight);
    this._giftLight.mouseChildren = this._giftLight.mouseEnabled = false;
    this._giftLight.x = this._giftBtn.x;
    this._giftLight.y = this._giftBtn.y;
    this.addChild(this._giftLight);
    this.__updateHard(null);
  }

  initialEvent(): void {
    this._buyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBuyBtnClick"));
    this._giftBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onGiftBtnClick"));
    RoomManager.Instance.current.addEventListener(RoomEvent.HARD_LEVEL_CHANGED, $m(this, "__updateHard"));
  }

  __updateHard(param1: RoomEvent): void {
    var _loc2_: number = RoomManager.Instance.current.hardLevel;
    if (_loc2_ == 0) {
      if (this._giftBtn) {
        this._giftBtn.mouseEnabled = false;
        this._giftBtn.filters = ComponentFactory.Instance.creatFilters("grayFilter");
        this._giftBtn1 = ComponentFactory.Instance.creatBitmap("asset.warriorsArena.giftButton.Text1");
        this._giftBtn1.x = 102;
        this._giftBtn1.y = 7;
        this.addChild(this._giftBtn1);
      }
      if (this._giftLight) {
        this._giftLight.visible = false;
      }
    }
    else {
      if (this._giftBtn) {
        this._giftBtn.mouseEnabled = true;
        this._giftBtn.filters = null;
      }
      if (this._giftLight) {
        this._giftLight.visible = true;
      }
    }
  }

  __onBuyBtnClick(param1: MouseEvent): void {
    this._view = new BuySingleGoodsView();
    LayerManager.Instance.addToLayer(this._view, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    (this._view as BuySingleGoodsView).goodsID = int(this._ticketsID[RoomManager.Instance.current.hardLevel]);
    if (RoomManager.Instance.current.mapId == 14) {
      (this._view as BuySingleGoodsView).goodsID = int(this._ticketsFootballID[RoomManager.Instance.current.hardLevel]);
    }
    else if (RoomManager.Instance.current.mapId == 15001) {
      (this._view as BuySingleGoodsView).goodsID = 201628;
    }
    else if (RoomManager.Instance.current.mapId == 16001) {
      (this._view as BuySingleGoodsView).goodsID = 201629;
    }
    else {
      (this._view as BuySingleGoodsView).goodsID = int(this._ticketsID[RoomManager.Instance.current.hardLevel]);
    }
  }

  __onGiftBtnClick(param1: MouseEvent): void {
    if (RoomManager.Instance.current.mapId == 14) {
      ShopGiftsManager.Instance.buy(this._ticketsFootballID[RoomManager.Instance.current.hardLevel], false, 2);
    }
    else if (RoomManager.Instance.current.mapId == 15001) {
      ShopGiftsManager.Instance.buy(201628, false, 2);
    }
    else if (RoomManager.Instance.current.mapId == 16001) {
      ShopGiftsManager.Instance.buy(201629, false, 2);
    }
    else {
      ShopGiftsManager.Instance.buy(this._ticketsID[RoomManager.Instance.current.hardLevel], false, 2);
    }
  }

  removeEvent(): void {
    this._buyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBuyBtnClick"));
    this._giftBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onGiftBtnClick"));
  }

  __onGiftButtonClick(param1: MouseEvent): void {
    ObjectUtils.disposeObject(this._giftLight);
    this._giftLight = null;
  }

  setLevel(param1: number = -1): void {
    param1 |= 0;
    if (param1 > 0 && param1 <= this._ticketsID.length) {
      this._level = param1;
    }
  }

  giftBtnEnable(): void {
    var _loc1_: number = 0;
    if (RoomManager.Instance.current.mapId == 14) {
      _loc1_ = int(this._ticketsFootballID[RoomManager.Instance.current.hardLevel]);
    }
    else {
      _loc1_ = int(this._ticketsID[RoomManager.Instance.current.hardLevel]);
    }
    var _loc2_: ShopItemInfo = ShopManager.Instance.getGoodsByTemplateID(_loc1_);
    if (_loc2_ && String(_loc2_.GoodsID).slice(-2) == "02") {
      this._giftBtn.enable = false;
      this._giftLight.visible = false;
      this._giftBtn.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    }
    else {
      this._giftBtn.enable = true;
      this._giftLight.visible = true;
      this._giftBtn.filters = null;
    }
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._buyLight);
    this._buyLight = null;
    ObjectUtils.disposeObject(this._giftLight);
    this._giftLight = null;
    this.removeEvent();
    this._view = null;
    if (this._buyBtn.parent) {
      this._buyBtn.parent.removeChild(this._buyBtn);
    }
    this._buyBtn = null;
    if (this._giftBtn.parent) {
      this._giftBtn.parent.removeChild(this._giftBtn);
    }
    this._giftBtn = null;
    if (this._bg.parent) {
      this._bg.parent.removeChild(this._bg);
    }
    this._bg = null;
  }

}
$class(RoomTicketView, "room.view.RoomTicketView", {
  implements: [Disposeable],
  fields(this: RoomTicketView) {
    this._bg ??= null;
    this._buyBtn ??= null;
    this._giftBtn ??= null;
    this._buyLight ??= null;
    this._giftLight ??= null;
    this._level ??= 0;
    this._ticketsID ??= null;
    this._ticketsFootballID ??= null;
    this._view ??= null;
    this._giftBtn1 ??= null;
    this._ticketsID = [EquipType.EASY_TICKET_ID, EquipType.NORMAL_TICKET_ID, EquipType.HARD_TICKET_ID, EquipType.HERO_TICKET_ID, EquipType.EPIC_TICKET_ID];
    this._ticketsFootballID = [0, EquipType.FOOTBALL_NORMAL_TICKET_ID, EquipType.FOOTBALL_HARD_TICKET_ID, EquipType.FOOTBALL_HERO_TICKET_ID, 0];
  },
});
