// Gerado de `auctionHouse/controller/AuctionHouseController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $m } from "@ddt/flash/as3";
import { BaseStateView } from "../../ddt/states/BaseStateView";
import { AuctionHouseModel } from "../model/AuctionHouseModel";
import { AuctionHouseView } from "../view/AuctionHouseView";
import { AuctionState } from "../AuctionState";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { MainToolBar } from "../../ddt/view/MainToolBar";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { Step } from "../../trainer/data/Step";
import { TaskManager } from "../../ddt/manager/TaskManager";
import { StateType } from "../../ddt/states/StateType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { RequestVairableCreater } from "../../ddt/utils/RequestVairableCreater";
import { MD5 } from "../../com/pickgliss/utils/MD5";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { AuctionAnalyzer } from "../analyze/AuctionAnalyzer";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { SimpleLoading } from "../view/SimpleLoading";
import { AuctionGoodsInfo } from "../../ddt/data/auctionHouse/AuctionGoodsInfo";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { IAuctionHouse } from "../IAuctionHouse";
import type { AuctionRightView } from "../view/AuctionRightView";
import type { CateCoryInfo } from "../../ddt/data/goods/CateCoryInfo";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class AuctionHouseController extends BaseStateView {
  declare _model: AuctionHouseModel;
  declare _view: IAuctionHouse;
  declare _rightView: AuctionRightView;

  constructor() {
    super();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    super.enter(param1, param2);
    this._model = new AuctionHouseModel();
    this._view = new AuctionHouseView(this, this._model);
    this._view.show();
    AuctionState.CURRENTSTATE = "browse";
    this._model.category = ItemManager.Instance.categorys;
    MainToolBar.Instance.show();
    MainToolBar.Instance.setAuctionHouseState();
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.AUCTION_REFRESH, $m(this, "__updateAuction"));
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.VISIT_AUCTION) && TaskManager.getQuestDataByID(466)) {
      SocketManager.Instance.out.sendQuestCheck(466, 1, 0);
      SocketManager.Instance.out.syncWeakStep(Step.VISIT_AUCTION);
    }
  }

  set model(param1: AuctionHouseModel) {
    this._model = param1;
  }

  get model(): AuctionHouseModel {
    return this._model;
  }

  leaving(param1: BaseStateView): void {
    super.leaving(param1);
    this.dispose();
    MainToolBar.Instance.hide();
    PlayerManager.Instance.Self.unlockAllBag();
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.AUCTION_REFRESH, $m(this, "__updateAuction"));
  }

  getBackType(): string {
    return StateType.MAIN;
  }

  getType(): string {
    return StateType.AUCTION;
  }

  setState(param1: string): void {
    this._model.state = param1;
    AuctionState.CURRENTSTATE = param1;
  }

  browseTypeChange(param1: CateCoryInfo, param2: number = -1): void {
    param2 |= 0;
    var _loc3_: CateCoryInfo = null;
    if (param1 == null) {
      _loc3_ = this._model.getCatecoryById(param2);
    }
    else {
      _loc3_ = param1;
    }
    this._model.currentBrowseGoodInfo = _loc3_;
  }

  browseTypeChangeNull(): void {
    this._model.currentBrowseGoodInfo = null;
  }

  dispose(): void {
    super.dispose();
    if (this._view) {
      this._view.hide();
    }
    this._view = null;
    if (this._model) {
      this._model.dispose();
    }
    this._model = null;
    if (this._rightView) {
      ObjectUtils.disposeObject(this._rightView);
    }
    this._rightView = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  searchAuctionList(param1: number, param2: string, param3: number, param4: number, param5: number, param6: number, param7: number = 0, param8: string = "false", param9: string = ""): void {
    param1 |= 0; param3 |= 0; param4 |= 0; param5 |= 0; param6 |= 0; param7 >>>= 0;
    if (AuctionHouseModel.searchType == 1) {
      param2 = "";
    }
    this.startLoadAuctionInfo(param1, param2, param3, param4, param5, param6, param7, param8, param9);
    ($as(this._view, AuctionHouseView)).forbidChangeState();
  }

  startLoadAuctionInfo(param1: number, param2: string, param3: number, param4: number, param5: number, param6: number, param7: number = 0, param8: string = "false", param9: string = ""): void {
    param1 |= 0; param3 |= 0; param4 |= 0; param5 |= 0; param6 |= 0; param7 >>>= 0;
    var _loc10_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc10_, "page", param1);
    $dset(_loc10_, "name", param2);
    $dset(_loc10_, "type", param3);
    $dset(_loc10_, "pay", param4);
    $dset(_loc10_, "userID", param5);
    $dset(_loc10_, "buyID", param6);
    $dset(_loc10_, "order", param7);
    $dset(_loc10_, "sort", param8);
    $dset(_loc10_, "Auctions", param9);
    $dset(_loc10_, "selfid", PlayerManager.Instance.Self.ID);
    $dset(_loc10_, "key", MD5.hash(PlayerManager.Instance.Account.Password));
    $dset(_loc10_, "rnd", Math.random());
    var _loc11_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("AuctionPageList.ashx"), BaseLoader.REQUEST_LOADER, _loc10_);
    _loc11_.loadErrorMessage = LanguageMgr.GetTranslation("tank.auctionHouse.controller.AuctionHouseListError");
    _loc11_.analyzer = new AuctionAnalyzer($m(this, "__searchResult"));
    LoaderManager.Instance.startLoad(_loc11_);
    _loc11_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    this.mouseChildren = false;
    this.mouseEnabled = false;
    if (AuctionHouseModel._dimBooble == false) {
      SimpleLoading.instance.show();
    }
  }

  __searchResult(param1: AuctionAnalyzer): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: any[] = null;
    var _loc6_: number = 0;
    this.mouseChildren = true;
    this.mouseEnabled = true;
    if (!this._view) {
      return;
    }
    SimpleLoading.instance.hide();
    var _loc2_: AuctionGoodsInfo[] = param1.list;
    if (this._model.state == AuctionState.SELL) {
      this._model.clearMyAuction();
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length) {
        this._model.addMyAuction(_loc2_[_loc3_]);
        _loc3_++;
      }
      this._model.sellTotal = param1.total;
    }
    else if (this._model.state == AuctionState.BROWSE) {
      this._model.clearBrowseAuctionData();
      if (_loc2_.length == 0 && AuctionHouseModel.searchType != 3) {
        if (AuctionHouseModel._dimBooble == false) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.auctionHouse.controller.AuctionHouseController"));
        }
      }
      _loc4_ = 0;
      while (_loc4_ < _loc2_.length) {
        this._model.addBrowseAuctionData(_loc2_[_loc4_]);
        _loc4_++;
      }
      this._model.browseTotal = param1.total;
    }
    else if (this._model.state == AuctionState.BUY) {
      _loc5_ = new Array();
      this._model.clearBuyAuctionData();
      _loc6_ = 0;
      while (_loc6_ < _loc2_.length) {
        this._model.addBuyAuctionData(_loc2_[_loc6_]);
        _loc5_.push(_loc2_[_loc6_].AuctionID);
        _loc6_++;
      }
      this._model.buyTotal = param1.total;
      $dset(SharedManager.Instance.AuctionIDs, PlayerManager.Instance.Self.ID, _loc5_);
      SharedManager.Instance.save();
    }
    ($as(this._view, AuctionHouseView)).allowChangeState();
  }

  __onLoadError(param1: LoaderEvent): void {
    var _loc2_: string = param1.loader.loadErrorMessage;
    if (param1.loader.analyzer) {
      _loc2_ = param1.loader.loadErrorMessage + "\n" + param1.loader.analyzer.message;
    }
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), param1.loader.loadErrorMessage, LanguageMgr.GetTranslation("tank.view.bagII.baglocked.sure"));
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  __onAlertResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  __updateAuction(param1: CrazyTankSocketEvent): void {
    var _loc4_: boolean = false;
    var _loc5_: InventoryItemInfo = null;
    param1.pkg.deCompress();
    var _loc2_: AuctionGoodsInfo = new AuctionGoodsInfo();
    _loc2_.AuctionID = param1.pkg.readInt();
    var _loc3_: boolean = param1.pkg.readBoolean();
    if (_loc3_) {
      _loc2_.AuctioneerID = param1.pkg.readInt();
      _loc2_.AuctioneerName = param1.pkg.readUTF();
      _loc2_.beginDateObj = param1.pkg.readDate();
      _loc2_.BuyerID = param1.pkg.readInt();
      _loc2_.BuyerName = param1.pkg.readUTF();
      _loc2_.ItemID = param1.pkg.readInt();
      _loc2_.Mouthful = param1.pkg.readInt();
      _loc2_.PayType = param1.pkg.readInt();
      _loc2_.Price = param1.pkg.readInt();
      _loc2_.Rise = param1.pkg.readInt();
      _loc2_.ValidDate = param1.pkg.readInt();
      _loc4_ = param1.pkg.readBoolean();
      if (_loc4_) {
        _loc5_ = new InventoryItemInfo();
        _loc5_.Count = param1.pkg.readInt();
        _loc5_.TemplateID = param1.pkg.readInt();
        _loc5_.AttackCompose = param1.pkg.readInt();
        _loc5_.DefendCompose = param1.pkg.readInt();
        _loc5_.AgilityCompose = param1.pkg.readInt();
        _loc5_.LuckCompose = param1.pkg.readInt();
        _loc5_.StrengthenLevel = param1.pkg.readInt();
        _loc5_.IsBinds = param1.pkg.readBoolean();
        _loc5_.IsJudge = param1.pkg.readBoolean();
        _loc5_.BeginDate = param1.pkg.readDateString();
        _loc5_.ValidDate = param1.pkg.readInt();
        _loc5_.Color = param1.pkg.readUTF();
        _loc5_.Skin = param1.pkg.readUTF();
        _loc5_.IsUsed = param1.pkg.readBoolean();
        _loc5_.Hole1 = param1.pkg.readInt();
        _loc5_.Hole2 = param1.pkg.readInt();
        _loc5_.Hole3 = param1.pkg.readInt();
        _loc5_.Hole4 = param1.pkg.readInt();
        _loc5_.Hole5 = param1.pkg.readInt();
        _loc5_.Hole6 = param1.pkg.readInt();
        _loc5_.Pic = param1.pkg.readUTF();
        _loc5_.RefineryLevel = param1.pkg.readInt();
        _loc5_.DiscolorValidDate = param1.pkg.readDateString();
        _loc5_.Hole5Level = param1.pkg.readByte();
        _loc5_.Hole5Exp = param1.pkg.readInt();
        _loc5_.Hole6Level = param1.pkg.readByte();
        _loc5_.Hole6Exp = param1.pkg.readInt();
        ItemManager.fill(_loc5_);
        _loc2_.BagItemInfo = _loc5_;
        this._model.sellTotal += 1;
      }
      this._model.addMyAuction(_loc2_);
    }
    else {
      this._model.removeMyAuction(_loc2_);
    }
  }

  visibleHelp(param1: AuctionRightView, param2: number): void {
    param2 |= 0;
    this._rightView = param1;
  }

}
$class(AuctionHouseController, "auctionHouse.controller.AuctionHouseController", {
  fields(this: AuctionHouseController) {
    this._model ??= null;
    this._view ??= null;
    this._rightView ??= null;
  },
  describe: "a:model:auctionHouse.model::AuctionHouseModel:readwrite",
});
