// Gerado de `room/view/RoomPropCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { PropItemView } from "../../ddt/view/PropItemView";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BagInfo } from "../../ddt/data/BagInfo";
import { RoomRightPropView } from "./RoomRightPropView";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { EquipType } from "../../ddt/data/EquipType";
import type { PropInfo } from "../../ddt/data/PropInfo";
import type { BagLockedController } from "../../baglocked/BagLockedController";
import type { QuickBuyFrame } from "../../ddt/command/QuickBuyFrame";

export class RoomPropCell extends Sprite {
  declare _info: PropInfo;
  declare _container: PropItemView;
  declare _isself: boolean;
  declare _place: number;
  declare _bagLockControl: BagLockedController;

  constructor(param1: boolean, param2: number) {
    param2 |= 0;
    var $pre__isself: boolean = false;
    $pre__isself = param1;
    var $pre__place: number = 0;
    $pre__place = param2;
    super(...$pre(new.target, { "_isself": $pre__isself, "_place": $pre__place }, []) as []);
    $init(this);
    this.initEvent();
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  set info(param1: PropInfo) {
    if (this._info != null && param1 != null) {
      if (this._info.Template == param1.Template) {
        return;
      }
    }
    this._info = param1;
    if (this._container != null) {
      if (this._container.parent) {
        this._container.parent.removeChild(this._container);
      }
    }
    this.buttonMode = false;
    if (this._info == null) {
      return;
    }
    this.buttonMode = true;
    this._container = new PropItemView(this._info, true, false);
    this.addChild(this._container);
  }

  get info(): PropInfo {
    return this._info;
  }

  __mouseClick(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (this._isself) {
      SocketManager.Instance.out.sendSellProp(this._place, ShopManager.Instance.getGoldShopItemByTemplateID(this._info.Template.TemplateID).GoodsID);
    }
    else {
      if (PlayerManager.Instance.Self.getBag(BagInfo.FIGHTBAG).items.length >= RoomRightPropView.UPCELLS_NUMBER) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("room.roomRightPropView.bagFull"));
        return;
      }
      if (PlayerManager.Instance.Self.Gold < ShopManager.Instance.getGoldShopItemByTemplateID(this._info.Template.TemplateID).getItemPrice(1).goldValue) {
        _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.GoldInadequate"), "", LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
        _loc2_.moveEnable = false;
        _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
        return;
      }
      SocketManager.Instance.out.sendBuyProp(ShopManager.Instance.getGoldShopItemByTemplateID(this._info.Template.TemplateID).GoodsID);
      this.clientChange(this._info.Template.TemplateID);
    }
  }

  clientChange(param1: number): void {
    param1 |= 0;
    if (PlayerManager.Instance.Self.getBag(BagInfo.FIGHTBAG).itemNumber < 3) {
      PlayerManager.Instance.Self.getBag(BagInfo.FIGHTBAG).addItemIntoFightBag(param1, 1);
      PlayerManager.Instance.Self.Gold -= ShopManager.Instance.getGoldShopItemByTemplateID(this._info.Template.TemplateID).getItemPrice(1).goldValue;
    }
  }

  __onResponse(param1: FrameEvent): void {
    var _loc3_: QuickBuyFrame = null;
    var _loc2_: BaseAlerFrame = (param1.target as BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    _loc2_.dispose();
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      _loc3_ = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
      _loc3_.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
      _loc3_.itemID = EquipType.GOLD_BOX;
      LayerManager.Instance.addToLayer(_loc3_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
  }

  __mouseOver(param1: MouseEvent): void {
  }

  __mouseOut(param1: MouseEvent): void {
  }

  get width(): number {
    return 40;
  }

  dispose(): void {
    this.removeEvent();
    if (this._container) {
      this._container.dispose();
    }
    this._container = null;
    this._info = null;
    this._bagLockControl = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set width(value: any) { super.width = value; }
}
$class(RoomPropCell, "room.view.RoomPropCell", {
  implements: [Disposeable],
  fields(this: RoomPropCell) {
    this._info ??= null;
    this._container ??= null;
    this._isself ??= false;
    this._place ??= 0;
    this._bagLockControl ??= null;
  },
  describe: "a:info:ddt.data::PropInfo:readwrite;a:width:Number:readonly",
});
