// Gerado de `bagAndInfo/BagAndInfoManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import { ItemManager } from "../ddt/manager/ItemManager";
import { AwardsView } from "../ddt/view/bossbox/AwardsView";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { AlertInfo } from "../com/pickgliss/ui/vo/AlertInfo";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../ddt/manager/SoundManager";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { Event } from "@ddt/flash/events/Event";
import type { BagAndGiftFrame } from "./BagAndGiftFrame";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class BagAndInfoManager extends EventDispatcher {
  declare _bagAndGiftFrame: BagAndGiftFrame;
  declare _frame: BaseAlerFrame;
  declare _progress: number;
  declare infos: any[];
  declare _type: number;

  static _instance: BagAndInfoManager = null;

  constructor(param1: SingletonForce) {
    super();
    $init(this);
  }

  static get Instance(): BagAndInfoManager {
    if (BagAndInfoManager._instance == null) {
      BagAndInfoManager._instance = new BagAndInfoManager(new SingletonForce());
    }
    return BagAndInfoManager._instance;
  }

  get isShown(): boolean {
    if (!this._bagAndGiftFrame) {
      return false;
    }
    return true;
  }

  setup(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ITEM_OPENUP, $m(this, "__openPreviewListFrame"));
  }

  __openPreviewListFrame(param1: CrazyTankSocketEvent): void {
    var _loc5_: InventoryItemInfo = null;
    var _loc2_: PackageIn = param1.pkg;
    _loc2_.position = 20;
    var _loc3_: string = _loc2_.readUTF();
    var _loc4_: number = int(_loc2_.readByte());
    this.infos = [];
    while (_loc2_.bytesAvailable) {
      _loc5_ = new InventoryItemInfo();
      _loc5_.TemplateID = _loc2_.readInt();
      _loc5_ = ItemManager.fill(_loc5_);
      _loc5_.Count = _loc2_.readInt();
      _loc5_.IsBinds = _loc2_.readBoolean();
      _loc5_.ValidDate = _loc2_.readInt();
      _loc5_.StrengthenLevel = _loc2_.readInt();
      _loc5_.AttackCompose = _loc2_.readInt();
      _loc5_.DefendCompose = _loc2_.readInt();
      _loc5_.AgilityCompose = _loc2_.readInt();
      _loc5_.LuckCompose = _loc2_.readInt();
      this.infos.push(_loc5_);
    }
    this.showPreviewFrame(_loc3_, this.infos);
  }

  showPreviewFrame(param1: string, param2: any[]): void {
    var _loc3_: AwardsView = new AwardsView();
    _loc3_.goodsList = param2;
    _loc3_.boxType = 4;
    var _loc4_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.bagAndInfo.itemOpenUp");
    this._frame = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.ItemPreviewListFrame");
    var _loc5_: AlertInfo = new AlertInfo(param1);
    _loc5_.showCancel = false;
    _loc5_.moveEnable = false;
    this._frame.info = _loc5_;
    this._frame.addToContent(_loc3_);
    this._frame.addToContent(_loc4_);
    this._frame.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameClose"));
    LayerManager.Instance.addToLayer(this._frame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __frameClose(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = null;
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        SoundManager.instance.play("008");
        _loc2_ = $as(param1.currentTarget, BaseAlerFrame);
        _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameClose"));
        _loc2_.dispose();
        SocketManager.Instance.out.sendClearStoreBag();
    }
  }

  __createBag(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.BAG) {
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__createBag"));
      this._bagAndGiftFrame = ComponentFactory.Instance.creatComponentByStylename("bagAndGiftFrame");
      this.showBagAndInfo(this._type);
    }
  }

  showBagAndInfo(param1: number = 0, param2: string = ""): void {
    param1 |= 0;
    if (this._bagAndGiftFrame == null) {
      try {
        this._bagAndGiftFrame = ComponentFactory.Instance.creatComponentByStylename("bagAndGiftFrame");
        this._bagAndGiftFrame.show(param1, param2);
        this.dispatchEvent(new Event(Event.OPEN));
      } catch (e: any) {
        UIModuleLoader.Instance.addUIModlue(UIModuleTypes.BAG);
        UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__createBag"));
      }
    }
    else {
      this._bagAndGiftFrame.show(param1);
      this.dispatchEvent(new Event(Event.OPEN));
    }
  }

  hideBagAndInfo(): void {
    if (this._bagAndGiftFrame) {
      this._bagAndGiftFrame.dispose();
      this._bagAndGiftFrame = null;
      this.dispatchEvent(new Event(Event.CLOSE));
    }
  }

  clearReference(): void {
    this._bagAndGiftFrame = null;
    this.dispatchEvent(new Event(Event.CLOSE));
  }

}
$class(BagAndInfoManager, "bagAndInfo.BagAndInfoManager", {
  fields(this: BagAndInfoManager) {
    this._bagAndGiftFrame ??= null;
    this._frame ??= null;
    this._progress = 0;
    this.infos ??= null;
    this._type = 0;
  },
  describe: "a:isShown:Boolean:readonly",
});

class SingletonForce {
  constructor() {
    $init(this);
  }

}
$class(SingletonForce, "bagAndInfo.SingletonForce");
