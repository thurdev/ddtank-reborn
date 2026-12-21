// Gerado de `ddt/bagStore/BagStore.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { StoreController } from "../../store/StoreController";
import { UIModuleSmallLoading } from "../view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../data/UIModuleTypes";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { BagAndInfoManager } from "../../bagAndInfo/BagAndInfoManager";
import { ConsortionModelControl } from "../../consortion/ConsortionModelControl";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { BagStoreFrame } from "./BagStoreFrame";

export class BagStore extends EventDispatcher {
  declare _tipPanelNumber: number;
  declare _passwordOpen: boolean;
  declare _controllerInstance: StoreController;
  declare _storeOpenAble: boolean;
  declare _isFromBagFrame: boolean;
  declare _isFromShop: boolean;
  declare _type: string;
  declare _index: number;
  declare _isInBagStoreFrame: boolean;
  declare _isStoreOpen: boolean;
  declare _isFromConsortionBankFrame: boolean;

  static OPEN_BAGSTORE: string = "openBagStore";
  static CLOSE_BAGSTORE: string = "closeBagStore";
  static readonly GENERAL: string = "general";
  static readonly CONSORTIA: string = "consortia";
  static readonly BAG_STORE: string = "bag_store";
  static readonly FORGE_STORE: string = "forge_store";
  static _instance: BagStore = null;

  constructor(param1: IEventDispatcher = null) {
    super();
    $init(this);
    this._controllerInstance = new StoreController();
  }

  static get instance(): BagStore {
    if (BagStore._instance == null) {
      BagStore._instance = new BagStore();
    }
    return BagStore._instance;
  }

  show(param1: string = "bag_store", param2: number = 0): void {
    param2 |= 0;
    var type: string = param1;
    var index: number = param2;
    this._type = type;
    this._isStoreOpen = true;
    if (this._type == BagStore.FORGE_STORE) {
      this._index = index;
    }
    else {
      this._index = 0;
    }
    try {
      this.createStoreFrame(type);
      return;
    } catch (e: any) {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "_UIComplete"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.STORE);
      return;
    }
  }

  __onClose(param1: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "_UIComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
  }

  createStoreFrame(param1: string): void {
    var _loc2_: BagStoreFrame = ComponentFactory.Instance.creatCustomObject("store.storeFrame");
    this._controllerInstance.Model.loadBagData();
    _loc2_.controller = this._controllerInstance;
    _loc2_.show(param1, this._index);
    this.storeOpenAble = true;
    this.dispatchEvent(new Event(BagStore.OPEN_BAGSTORE));
  }

  __progressShow(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.STORE) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  _UIComplete(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.STORE) {
      UIModuleSmallLoading.Instance.hide();
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "_UIComplete"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
      this.createStoreFrame(BagStore.BAG_STORE);
    }
  }

  closed(): void {
    if (this._isFromBagFrame) {
      BagAndInfoManager.Instance.showBagAndInfo();
      this.dispatchEvent(new Event(BagStore.CLOSE_BAGSTORE));
      this._isFromBagFrame = false;
    }
    if (this._isFromConsortionBankFrame) {
      ConsortionModelControl.Instance.alertBankFrame();
      this._isFromConsortionBankFrame = false;
    }
  }

  get tipPanelNumber(): number {
    return this._tipPanelNumber;
  }

  set tipPanelNumber(param1: number) {
    param1 |= 0;
    this._tipPanelNumber = param1;
  }

  reduceTipPanelNumber(): void {
    --this._tipPanelNumber;
  }

  get passwordOpen(): boolean {
    return this._passwordOpen;
  }

  set passwordOpen(param1: boolean) {
    this._passwordOpen = param1;
  }

  set storeOpenAble(param1: boolean) {
    this._storeOpenAble = param1;
  }

  get storeOpenAble(): boolean {
    return this._storeOpenAble;
  }

  set isFromBagFrame(param1: boolean) {
    this._isFromBagFrame = param1;
    if (this._isFromBagFrame) {
      BagAndInfoManager.Instance.hideBagAndInfo();
    }
  }

  get isFromBagFrame(): boolean {
    return this._isFromBagFrame;
  }

  set isFromShop(param1: boolean) {
    this._isFromShop = param1;
  }

  get isFromShop(): boolean {
    return this._isFromShop;
  }

  get controllerInstance(): StoreController {
    return this._controllerInstance;
  }

  set isInBagStoreFrame(param1: boolean) {
    this._isInBagStoreFrame = param1;
  }

  get isInBagStoreFrame(): boolean {
    return this._isInBagStoreFrame;
  }

  set isFromConsortionBankFrame(param1: boolean) {
    this._isFromConsortionBankFrame = param1;
    if (this._isFromConsortionBankFrame) {
      ConsortionModelControl.Instance.hideBankFrame();
    }
  }

  dispose(): void {
    if (this._controllerInstance) {
      ObjectUtils.disposeObject(this._controllerInstance);
    }
    this._controllerInstance = null;
  }

}
$class(BagStore, "ddt.bagStore.BagStore", {
  fields(this: BagStore) {
    this._tipPanelNumber = 0;
    this._passwordOpen = true;
    this._controllerInstance ??= null;
    this._storeOpenAble = false;
    this._isFromBagFrame = false;
    this._isFromShop = false;
    this._type = "bag_store";
    this._index = 0;
    this._isInBagStoreFrame ??= false;
    this._isStoreOpen = false;
    this._isFromConsortionBankFrame = false;
  },
  describe: "v:_isStoreOpen:Boolean;a:tipPanelNumber:int:readwrite;a:passwordOpen:Boolean:readwrite;a:storeOpenAble:Boolean:readwrite;a:isFromBagFrame:Boolean:readwrite;a:isFromShop:Boolean:readwrite;a:controllerInstance:store::StoreController:readonly;a:isInBagStoreFrame:Boolean:readwrite;a:isFromConsortionBankFrame:Boolean:writeonly",
});
