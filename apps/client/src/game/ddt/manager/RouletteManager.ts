// Gerado de `ddt/manager/RouletteManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { PlayerManager } from "./PlayerManager";
import { BagEvent } from "../events/BagEvent";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { BoxGoodsTempInfo } from "../data/box/BoxGoodsTempInfo";
import { EquipType } from "../data/EquipType";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SurpriseRouletteView } from "../../surpriseRoulette/view/SurpriseRouletteView";
import { QuickBuyFrame } from "../command/QuickBuyFrame";
import { LanguageMgr } from "./LanguageMgr";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { RouletteEvent } from "../view/roulette/RouletteEvent";
import { CaddyEvent } from "../view/caddyII/CaddyEvent";
import { StateManager } from "./StateManager";
import { CacheSysManager } from "../../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../constants/CacheConsts";
import { FunctionAction } from "../../com/pickgliss/action/FunctionAction";
import { StateType } from "../states/StateType";
import { UIModuleSmallLoading } from "../view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../data/UIModuleTypes";
import { CaddyModel } from "../view/caddyII/CaddyModel";
import type { InventoryItemInfo } from "../data/goods/InventoryItemInfo";
import type { BagCell } from "../../bagAndInfo/cell/BagCell";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { RouletteBoxPanel } from "../view/roulette/RouletteBoxPanel";
import type { ReceiveBadLuckAwardFrame } from "../view/caddyII/badLuck/ReceiveBadLuckAwardFrame";
import type { CaddyFrame } from "../view/caddyII/CaddyFrame";
import type { CardFrame } from "../view/caddyII/card/CardFrame";

export class RouletteManager extends EventDispatcher {
  declare _rouletteBoxkeyCount: number;
  declare _sRouletteKeyCount: number;
  declare id: number;
  declare _caddyKeyCount: number;
  declare _templateIDList: any[];
  declare _bagType: number;
  declare _place: number;
  declare _stateAfterBuyKey: number;
  declare _boxType: number;
  declare dataList: any[];
  declare goodList: InventoryItemInfo[];
  declare _openCaddyCell: BagCell;

  static _instance: RouletteManager = null;
  static readonly SLEEP: number = 0;
  static readonly OPEN_ROULETTEBOX: number = 1;
  static readonly OPEN_CADDY: number = 2;
  static readonly OPEN_S_ROULETTE: number = 3;
  static readonly NO_BOX: number = 0;
  static readonly ROULETTEBOX: number = 1;
  static readonly CADDY: number = 2;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  static get instance(): RouletteManager {
    if (RouletteManager._instance == null) {
      RouletteManager._instance = new RouletteManager();
    }
    return RouletteManager._instance;
  }

  setup(): void {
    this.init();
    this.initEvent();
  }

  init(): void {
    this._templateIDList = new Array();
  }

  initEvent(): void {
    PlayerManager.Instance.Self.PropBag.addEventListener(BagEvent.UPDATE, $m(this, "_bagUpdate"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.CADDY_GET_BADLUCK, $m(this, "__getBadLuckHandler"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LOTTERY_ALTERNATE_LIST, $m(this, "_showBox"));
  }

  _showBox(param1: CrazyTankSocketEvent): void {
    switch (this._boxType) {
      case RouletteManager.ROULETTEBOX:
        this._showRoultteView(param1);
        break;
      case RouletteManager.CADDY:
    }
  }

  _showRoultteView(param1: CrazyTankSocketEvent): void {
    var _loc4_: BoxGoodsTempInfo = null;
    var _loc2_: PackageIn = param1.pkg;
    try {
      this.id = _loc2_.readInt();
    } catch (e: any) {
    }
    var _loc3_: number = 0;
    while (_loc3_ < 18) {
      try {
        _loc4_ = new BoxGoodsTempInfo();
        _loc4_.TemplateId = _loc2_.readInt();
        _loc4_.IsBind = _loc2_.readBoolean();
        _loc4_.ItemCount = _loc2_.readByte();
        _loc4_.ItemValid = _loc2_.readByte();
        this._templateIDList.push(_loc4_);
      } catch (e: any) {
      }
      _loc3_++;
    }
    this._randomTemplateID();
    if (this.id == EquipType.SURPRISE_ROULETTE_BOX) {
      this.showSurpriseRouletteView();
    }
    else if (this.id == EquipType.ROULETTE_BOX) {
      this.showRouletteView();
    }
    this._boxType = RouletteManager.NO_BOX;
  }

  useRouletteBox(param1: BagCell): void {
    this._rouletteBoxkeyCount = PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(EquipType.ROULETTE_KEY);
    this._bagType = param1.itemInfo.BagType;
    this._place = param1.itemInfo.Place;
    this._boxType = RouletteManager.ROULETTEBOX;
    if (this._rouletteBoxkeyCount >= 1) {
      SocketManager.Instance.out.sendRouletteBox(this._bagType, this._place);
    }
    else {
      this._stateAfterBuyKey = RouletteManager.OPEN_ROULETTEBOX;
      this.showBuyRouletteKey(1, EquipType.ROULETTE_KEY);
    }
  }

  useSurpriseRoulette(param1: BagCell): void {
    this._sRouletteKeyCount = PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(EquipType.SURPRISE_ROULETTE_KEY);
    this._bagType = param1.itemInfo.BagType;
    this._place = param1.itemInfo.Place;
    this._boxType = RouletteManager.ROULETTEBOX;
    if (this._sRouletteKeyCount >= 1) {
      SocketManager.Instance.out.sendRouletteBox(this._bagType, this._place);
    }
    else {
      this._stateAfterBuyKey = RouletteManager.OPEN_ROULETTEBOX;
      this.showBuyRouletteKey(1, EquipType.SURPRISE_ROULETTE_KEY);
    }
  }

  updateState(): void {
    switch (this._stateAfterBuyKey) {
      case RouletteManager.SLEEP:
        break;
      case RouletteManager.OPEN_ROULETTEBOX:
        if (this._rouletteBoxkeyCount >= 1) {
          SocketManager.Instance.out.sendRouletteBox(this._bagType, this._place);
        }
        this._stateAfterBuyKey = RouletteManager.SLEEP;
        break;
      case RouletteManager.OPEN_CADDY:
        break;
      case RouletteManager.OPEN_S_ROULETTE:
        if (this._sRouletteKeyCount >= 1) {
          SocketManager.Instance.out.sendRouletteBox(this._bagType, this._place);
        }
        this._stateAfterBuyKey = RouletteManager.SLEEP;
    }
  }

  showRouletteView(): void {
    var _loc1_: RouletteBoxPanel = ComponentFactory.Instance.creat("roulette.RoulettePanelAsset");
    _loc1_.templateIDList = this._templateIDList;
    _loc1_.keyCount = this._rouletteBoxkeyCount;
    _loc1_.show();
    LayerManager.Instance.addToLayer(_loc1_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  showSurpriseRouletteView(): void {
    var _loc1_: SurpriseRouletteView = new SurpriseRouletteView(this._templateIDList);
    _loc1_.keyCount = this._sRouletteKeyCount;
    LayerManager.Instance.addToLayer(_loc1_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  showBuyRouletteKey(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: QuickBuyFrame = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
    _loc3_.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
    _loc3_.itemID = param2;
    _loc3_.stoneNumber = param1;
    LayerManager.Instance.addToLayer(_loc3_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
  }

  _response(param1: FrameEvent): void {
    ($as(param1.currentTarget, QuickBuyFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      this._closeFun();
    }
  }

  _closeFun(): void {
    this._stateAfterBuyKey = RouletteManager.SLEEP;
  }

  _randomTemplateID(): void {
    var _loc3_: number = 0;
    var _loc1_: BoxGoodsTempInfo = null;
    var _loc2_: number = 0;
    while (_loc2_ < this._templateIDList.length) {
      _loc3_ = int(Math.floor(Math.random() * this._templateIDList.length));
      _loc1_ = $as(this._templateIDList[_loc2_], BoxGoodsTempInfo);
      this._templateIDList[_loc2_] = this._templateIDList[_loc3_];
      this._templateIDList[_loc3_] = _loc1_;
      _loc2_++;
    }
  }

  _bagUpdate(param1: BagEvent): void {
    var _loc2_: number = 0;
    var _loc3_: RouletteEvent = null;
    _loc2_ = PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(EquipType.SURPRISE_ROULETTE_KEY);
    if (this._sRouletteKeyCount != _loc2_) {
      _loc3_ = new RouletteEvent(RouletteEvent.ROULETTE_KEYCOUNT_UPDATE);
      _loc3_.keyCount = this._sRouletteKeyCount = _loc2_;
      this.dispatchEvent(_loc3_);
      this.updateState();
      return;
    }
    _loc2_ = PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(EquipType.ROULETTE_KEY);
    if (this._rouletteBoxkeyCount != _loc2_) {
      _loc3_ = new RouletteEvent(RouletteEvent.ROULETTE_KEYCOUNT_UPDATE);
      _loc3_.keyCount = this._rouletteBoxkeyCount = _loc2_;
      this.dispatchEvent(_loc3_);
      this.updateState();
    }
  }

  __getBadLuckHandler(param1: CrazyTankSocketEvent): void {
    var _loc6_: any = null;
    var _loc7_: CaddyEvent = null;
    this.dataList = [];
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: string = _loc2_.readUTF();
    var _loc4_: number = _loc2_.readInt();
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      _loc6_ = new Object();
      $dset(_loc6_, "Rank", _loc2_.readInt());
      $dset(_loc6_, "UserID", _loc2_.readInt());
      $dset(_loc6_, "Count", _loc2_.readInt());
      $dset(_loc6_, "TemplateID", _loc2_.readInt());
      $dset(_loc6_, "Nickname", _loc2_.readUTF());
      this.dataList.push(_loc6_);
      _loc5_++;
    }
    if (_loc4_ == 0 || this.dataList[0].TemplateID == 0) {
      _loc7_ = new CaddyEvent(CaddyEvent.UPDATE_BADLUCK);
      _loc7_.lastTime = _loc3_;
      _loc7_.dataList = this.dataList;
      this.dispatchEvent(_loc7_);
    }
    else if (this.getStateAble(StateManager.currentStateType)) {
      this.__showBadLuckEndFrame();
    }
    else {
      CacheSysManager.getInstance().cacheFunction(CacheConsts.ALERT_IN_HALL, new FunctionAction($m(this, "__showBadLuckEndFrame")));
    }
  }

  __showBadLuckEndFrame(): void {
    var _loc1_: ReceiveBadLuckAwardFrame = ComponentFactory.Instance.creatComponentByStylename("caddy.ReceiveBadLuckAwardFrame");
    _loc1_.dataList = this.dataList;
    _loc1_.show();
  }

  getStateAble(param1: string): boolean {
    if (param1 == StateType.CHURCH_ROOM_LIST || param1 == StateType.ROOM_LIST || param1 == StateType.CONSORTIA || param1 == StateType.DUNGEON_LIST || param1 == StateType.HOT_SPRING_ROOM_LIST || param1 == StateType.FIGHT_LIB || param1 == StateType.ACADEMY_REGISTRATION || param1 == StateType.CIVIL || param1 == StateType.TOFFLIST) {
      return true;
    }
    return false;
  }

  useCaddy(param1: BagCell): void {
    this._openCaddyCell = param1;
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__loadingClose"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__caddyModuleComplete"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.CADDY);
  }

  __loadingClose(param1: Event): void {
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__loadingClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__caddyModuleComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
  }

  __onProgress(param1: UIModuleEvent): void {
    UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
  }

  __caddyModuleComplete(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.CADDY) {
      UIModuleSmallLoading.Instance.hide();
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__loadingClose"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__caddyModuleComplete"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
      this.useCaddyImp(this._openCaddyCell);
    }
  }

  useCaddyImp(param1: BagCell): void {
    var _loc2_: CaddyFrame = ComponentFactory.Instance.creatCustomObject("caddyII.CaddyFrame", [CaddyModel.CADDY_TYPE, param1.info]);
    _loc2_.show();
    this._boxType = RouletteManager.NO_BOX;
  }

  useBead(param1: number): void {
    param1 |= 0;
    var _loc2_: CaddyFrame = null;
    if (param1 == EquipType.MYSTICAL_CARDBOX) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("caddyII.CaddyFrame", [CaddyModel.MYSTICAL_CARDBOX]);
    }
    else if (param1 == EquipType.MY_CARDBOX) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("caddyII.CaddyFrame", [CaddyModel.MY_CARDBOX]);
    }
    else if (param1 == EquipType.CARD_CARTON) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("caddyII.CaddyFrame", [CaddyModel.CARD_CARTON]);
    }
    else {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("caddyII.CaddyFrame", [CaddyModel.BEAD_TYPE]);
    }
    _loc2_.setBeadType(param1);
    _loc2_.show();
  }

  useOfferPack(param1: BagCell): void {
    CaddyModel.instance.offerType = param1.info.TemplateID;
    var _loc2_: CaddyFrame = ComponentFactory.Instance.creatCustomObject("caddyII.CaddyFrame", [CaddyModel.OFFER_PACKET]);
    _loc2_.setOfferType(param1.info.TemplateID);
    _loc2_.show();
  }

  useCard(param1: BagCell): void {
    var _loc2_: CardFrame = ComponentFactory.Instance.creatCustomObject("caddy.CardFrame");
    _loc2_.setCardType(param1.info.TemplateID, param1.place);
    _loc2_.show();
  }

  uesCardBox(param1: BagCell): void {
    var _loc2_: CardFrame = ComponentFactory.Instance.creatCustomObject("caddy.CardFrame");
    _loc2_.setCardBox(param1.info.TemplateID, param1.place);
    _loc2_.show();
  }

}
$class(RouletteManager, "ddt.manager.RouletteManager", {
  fields(this: RouletteManager) {
    this._rouletteBoxkeyCount = -1;
    this._sRouletteKeyCount = 10;
    this.id ??= 0;
    this._caddyKeyCount = -1;
    this._templateIDList ??= null;
    this._bagType ??= 0;
    this._place ??= 0;
    this._stateAfterBuyKey = 0;
    this._boxType = 0;
    this.dataList ??= null;
    this.goodList ??= null;
    this._openCaddyCell ??= null;
  },
  describe: "v:dataList:__AS3__.vec::Vector.<Object>;v:goodList:__AS3__.vec::Vector.<ddt.data.goods::InventoryItemInfo>",
});
