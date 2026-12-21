// Gerado de `shop/ShopController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { BaseStateView } from "../ddt/states/BaseStateView";
import { ShopLeftView } from "./view/ShopLeftView";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ShopModel } from "./ShopModel";
import { ShopRightView } from "./view/ShopRightView";
import { EquipType } from "../ddt/data/EquipType";
import { SocketManager } from "../ddt/manager/SocketManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { MainToolBar } from "../ddt/view/MainToolBar";
import { ChatManager } from "../ddt/manager/ChatManager";
import { ChatBugleView } from "../ddt/view/chat/ChatBugleView";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { PlayerState } from "../ddt/data/player/PlayerState";
import { StageReferance } from "../com/pickgliss/toplevel/StageReferance";
import { StateType } from "../ddt/states/StateType";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { QQtipsManager } from "../ddt/manager/QQtipsManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ShopRankingView } from "./view/ShopRankingView";
import type { ShopItemInfo } from "../ddt/data/goods/ShopItemInfo";
import type { ShopCarItemInfo } from "../ddt/data/goods/ShopCarItemInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ShopController extends BaseStateView {
  declare _bg: Bitmap;
  declare _leftView: ShopLeftView;
  declare _view: Sprite;
  declare _model: ShopModel;
  declare _rightView: ShopRightView;
  declare _rankingView: ShopRankingView;

  constructor() {
    super();
  }

  get leftView(): ShopLeftView {
    return this._leftView;
  }

  get rightView(): ShopRightView {
    return this._rightView;
  }

  get rankingView(): ShopRankingView {
    return this._rankingView;
  }

  addTempEquip(param1: ShopItemInfo): boolean {
    var _loc2_: boolean = this._model.addTempEquip(param1);
    this.showPanel(ShopLeftView.SHOW_DRESS);
    return _loc2_;
  }

  addToCar(param1: ShopCarItemInfo): boolean {
    this._model.addToShoppingCar(param1);
    if (this._model.isCarListMax()) {
      return false;
    }
    return true;
  }

  buyItems(param1: any[], param2: boolean, param3: string = ""): void {
    var _loc11_: ShopCarItemInfo = null;
    var _loc4_: any[] = new Array();
    var _loc5_: any[] = new Array();
    var _loc6_: any[] = new Array();
    var _loc7_: any[] = new Array();
    var _loc8_: any[] = new Array();
    var _loc9_: any[] = [];
    var _loc10_: number = 0;
    while (_loc10_ < param1.length) {
      _loc11_ = param1[_loc10_];
      _loc4_.push(_loc11_.GoodsID);
      _loc5_.push(_loc11_.currentBuyType);
      _loc6_.push(_loc11_.Color);
      _loc8_.push(_loc11_.place);
      if (_loc11_.CategoryID == EquipType.FACE) {
        _loc9_.push(_loc11_.skin);
      }
      else {
        _loc9_.push("");
      }
      _loc7_.push(!!param2 ? _loc11_.dressing : false);
      _loc10_++;
    }
    SocketManager.Instance.out.sendBuyGoods(_loc4_, _loc5_, _loc6_, _loc8_, _loc7_, _loc9_);
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this._view);
    this._bg = null;
    this._model = null;
    this._leftView = null;
    this._rightView = null;
    this._rankingView = null;
    MainToolBar.Instance.hide();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    super.enter(param1);
    SocketManager.Instance.out.sendCurrentState(1);
    SocketManager.Instance.out.sendUpdateGoodsCount();
    ChatManager.Instance.state = ChatManager.CHAT_SHOP_STATE;
    ChatBugleView.instance.hide();
    PlayerManager.Instance.Self.playerState = new PlayerState(PlayerState.SHOPPING, PlayerState.AUTO);
    SocketManager.Instance.out.sendFriendState(PlayerManager.Instance.Self.playerState.StateID);
    this.init();
    StageReferance.stage.focus = StageReferance.stage;
  }

  getBackType(): string {
    return StateType.MAIN;
  }

  getType(): string {
    return StateType.SHOP;
  }

  getView(): DisplayObject {
    return this._view;
  }

  leaving(param1: BaseStateView): void {
    this.dispose();
    PlayerManager.Instance.Self.Bag.unLockAll();
    PlayerManager.Instance.Self.playerState = new PlayerState(PlayerState.ONLINE, PlayerState.AUTO);
    SocketManager.Instance.out.sendFriendState(PlayerManager.Instance.Self.playerState.StateID);
    super.leaving(param1);
  }

  loadList(): void {
  }

  get model(): ShopModel {
    return this._model;
  }

  presentItems(param1: any[], param2: string, param3: string): void {
    var _loc9_: ShopCarItemInfo = null;
    var _loc4_: any[] = new Array();
    var _loc5_: any[] = new Array();
    var _loc6_: any[] = new Array();
    var _loc7_: any[] = [];
    var _loc8_: number = 0;
    while (_loc8_ < param1.length) {
      _loc9_ = param1[_loc8_];
      _loc4_.push(_loc9_.GoodsID);
      _loc5_.push(_loc9_.currentBuyType);
      _loc6_.push(_loc9_.Color);
      if (_loc9_.CategoryID == EquipType.FACE) {
        _loc7_.push(this._model.currentModel.Skin);
      }
      else {
        _loc7_.push("");
      }
      _loc8_++;
    }
    SocketManager.Instance.out.sendPresentGoods(_loc4_, _loc5_, _loc6_, param2, param3, _loc7_);
  }

  removeFromCar(param1: ShopCarItemInfo): void {
    this._model.removeFromShoppingCar(param1);
  }

  removeTempEquip(param1: ShopCarItemInfo): void {
    this._model.removeTempEquip(param1);
  }

  restoreAllItemsOnBody(): void {
    this._model.restoreAllItemsOnBody();
  }

  revertToDefault(): void {
    this._model.revertToDefalt();
  }

  setFittingModel(param1: boolean): void {
    this._rightView.setCurrentSex(!!param1 ? int(int(1)) : int(int(2)));
    this._rightView.loadList();
    this._model.fittingSex = param1;
    this._leftView.adjustUpperView(ShopLeftView.SHOW_DRESS);
    this._leftView.refreshCharater();
    this._rankingView.loadList();
  }

  setSelectedEquip(param1: ShopCarItemInfo): void {
    this._model.setSelectedEquip(param1);
  }

  showPanel(param1: number): void {
    param1 >>>= 0;
    this._leftView.adjustUpperView(param1);
  }

  updateCost(): void {
    this._model.updateCost();
  }

  init(): void {
    this._model = new ShopModel();
    this._view = new Sprite();
    this._rightView = ComponentFactory.Instance.creatCustomObject("shop.RightView");
    this._leftView = ComponentFactory.Instance.creatCustomObject("shop.LeftView");
    this._bg = ComponentFactory.Instance.creat("asset.shop.BgTitle");
    this._rightView.setup(this);
    this._leftView.setup(this, this._model);
    this._view.addChild(this._bg);
    this._view.addChild(this._leftView);
    this._view.addChild(this._rightView);
    MainToolBar.Instance.show();
    MainToolBar.Instance.setShopState();
    if (QQtipsManager.instance.isGotoShop) {
      QQtipsManager.instance.isGotoShop = false;
      this._rightView.gotoPage(ShopRightView.TOP_RECOMMEND, QQtipsManager.instance.indexCurrentShop - 1);
    }
    else {
      this._rightView.gotoPage(ShopRightView.TOP_TYPE, ShopRightView.SUB_TYPE, ShopRightView.CURRENT_PAGE, ShopRightView.CURRENT_GENDER);
    }
    this._rankingView = ComponentFactory.Instance.creatCustomObject("shop.RankingView");
    this._rankingView.setup(this);
    this._view.addChild(this._rankingView);
    if (!QQtipsManager.instance.isGotoShop) {
      this.setFittingModel(ShopRightView.CURRENT_GENDER == 1);
    }
  }

}
$class(ShopController, "shop.ShopController", {
  fields(this: ShopController) {
    this._bg ??= null;
    this._leftView ??= null;
    this._view ??= null;
    this._model ??= null;
    this._rightView ??= null;
    this._rankingView ??= null;
  },
  describe: "a:leftView:shop.view::ShopLeftView:readonly;a:rightView:shop.view::ShopRightView:readonly;a:rankingView:shop.view::ShopRankingView:readonly;a:model:shop::ShopModel:readonly",
});
