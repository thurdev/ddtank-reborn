// Gerado de `farm/FarmModelController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { FarmModel } from "./FarmModel";
import { Timer } from "@ddt/flash/utils/Timer";
import { FieldVO } from "./modelx/FieldVO";
import { FarmComposeHouseController } from "./control/FarmComposeHouseController";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { SocketManager } from "../ddt/manager/SocketManager";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { FarmEvent } from "./event/FarmEvent";
import { FarmBuyFieldView } from "./viewx/FarmBuyFieldView";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { StateManager } from "../ddt/manager/StateManager";
import { StateType } from "../ddt/states/StateType";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { MD5 } from "../com/pickgliss/utils/MD5";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import { FarmFriendListAnalyzer } from "./analyzer/FarmFriendListAnalyzer";
import { SuperPetFoodPriceAnalyzer } from "./analyzer/SuperPetFoodPriceAnalyzer";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import type { FoodComposeListAnalyzer } from "./analyzer/FoodComposeListAnalyzer";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { SuperPetFoodPriceInfo } from "./modelx/SuperPetFoodPriceInfo";

export class FarmModelController extends EventDispatcher {
  declare _model: FarmModel;
  declare _timer: Timer;
  declare _canGoFarm: boolean;
  declare _landInfoVector: FieldVO[];
  declare gropPrice: number;
  declare midAutumnFlag: boolean;

  static _instance: FarmModelController = null;

  constructor() {
    super();
    $init(this);
  }

  static get instance(): FarmModelController {
    return FarmModelController._instance = FarmModelController._instance || new FarmModelController();
  }

  setup(): void {
    this._model = new FarmModel();
    this._landInfoVector = [];
    this.initEvent();
    FarmComposeHouseController.instance().setup();
  }

  get model(): FarmModel {
    return this._model;
  }

  stopTimer(): void {
    if (this._timer) {
      this._timer.stop();
    }
    this._canGoFarm = true;
  }

  startTimer(): void {
    if (this._timer == null) {
      this._timer = new Timer(1000);
      this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__timerhandler"));
    }
    this._timer.reset();
    this._timer.start();
  }

  sendEnterFarmPkg(param1: number): void {
    param1 |= 0;
    SocketManager.Instance.out.enterFarm(param1);
    if (param1 == PlayerManager.Instance.Self.ID) {
      this.startTimer();
    }
  }

  arrange(): void {
    SocketManager.Instance.out.arrange(this._model.currentFarmerId);
  }

  goFarm(param1: number, param2: string): void {
    param1 |= 0;
    if (PlayerManager.Instance.Self.ID == param1 && PlayerManager.Instance.Self.Grade < 25) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.goFarm.need20"));
      return;
    }
    if (this._canGoFarm) {
      this._model.currentFarmerName = param2;
      this.sendEnterFarmPkg(param1);
      this._canGoFarm = false;
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.farm.goFarm.internal"));
    }
  }

  sowSeed(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    SocketManager.Instance.out.seeding(param1, param2);
  }

  accelerateField(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    SocketManager.Instance.out.doMature(param1, param2, param3);
  }

  getHarvest(param1: number): void {
    param1 |= 0;
    SocketManager.Instance.out.toGather(this.model.currentFarmerId, param1);
  }

  payField(param1: any[], param2: number, param3: boolean): void {
    param2 |= 0;
    SocketManager.Instance.out.toSpread(param1, param2, param3);
  }

  updateFriendListStolen(): void {
    FarmModelController.instance.updateSetupFriendListStolen(this.model.currentFarmerId);
  }

  setupFoodComposeList(param1: FoodComposeListAnalyzer): void {
    this.dispatchEvent(new FarmEvent(FarmEvent.FOOD_COMPOSE_LISE_READY));
  }

  killCrop(param1: number): void {
    param1 |= 0;
    SocketManager.Instance.out.toKillCrop(param1);
  }

  farmHelperSetSwitch(param1: any[], param2: boolean): void {
    SocketManager.Instance.out.toFarmHelper(param1, param2);
  }

  helperRenewMoney(param1: number, param2: boolean): void {
    param1 |= 0;
    SocketManager.Instance.out.toHelperRenewMoney(param1, param2);
  }

  exitFarm(param1: number): void {
    param1 |= 0;
    SocketManager.Instance.out.exitFarm(param1);
  }

  openPayFieldFrame(param1: number): void {
    param1 |= 0;
    var _loc2_: FarmBuyFieldView = new FarmBuyFieldView(param1);
    LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  initEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.FARM_LAND_INFO, $m(this, "__onFarmLandInfo"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ENTER_FARM, $m(this, "__onEnterFarm"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAIN_FIELD, $m(this, "__gainFieldHandler"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.SEEDING, $m(this, "__onSeeding"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.PAY_FIELD, $m(this, "__payField"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.DO_MATURE, $m(this, "__onDoMature"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.HELPER_SWITCH, $m(this, "__onHelperSwitch"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.KILL_CROP, $m(this, "__onKillCrop"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.HELPER_PAY, $m(this, "__onHelperPay"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.PLAYER_EXIT_FARM, $m(this, "__onExitFarm"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.BUY_PET_EXP_ITEM, $m(this, "__updateBuyExpExpNum"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ARRANGE_FRIEND_FARM, $m(this, "__arrangeFriendFarmHandler"));
  }

  __arrangeFriendFarmHandler(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = param1.pkg.readInt();
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.farm.arrange" + _loc2_));
    if (_loc2_ == 0) {
      this._model.isArrange = true;
    }
    else {
      this._model.isArrange = false;
    }
    this.dispatchEvent(new FarmEvent(FarmEvent.ARRANGE_FRIEND_FARM));
  }

  __onFarmLandInfo(param1: CrazyTankSocketEvent): void {
    var _loc5_: FieldVO = null;
    if (this._landInfoVector.length > 0) {
      this._landInfoVector = [];
    }
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      _loc5_ = new FieldVO();
      _loc5_.fieldID = _loc2_.readInt();
      _loc5_.seedID = _loc2_.readInt();
      _loc5_.plantTime = _loc2_.readDate();
      _loc2_.readInt();
      _loc5_.AccelerateTime = _loc2_.readInt();
      this._landInfoVector.push(_loc5_);
      _loc4_++;
    }
    this.midAutumnFlag = _loc2_.readBoolean();
    this.model.selfFieldsInfo = this._landInfoVector;
  }

  __updateBuyExpExpNum(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    this._model.buyExpRemainNum = _loc2_.readInt();
    this.dispatchEvent(new FarmEvent(FarmEvent.UPDATE_BUY_EXP_REMAIN_NUM));
  }

  __timerhandler(param1: TimerEvent): void {
    this._timer.currentCount % 120 == 0;
    if (this._timer.currentCount % 120 == 0) {}
    if (this._timer.currentCount % 60 == 0) {
      this.dispatchEvent(new FarmEvent(FarmEvent.FRUSH_FIELD));
    }
    if (this._timer.currentCount % 2 == 0) {
      this._canGoFarm = true;
    }
  }

  __onEnterFarm(param1: CrazyTankSocketEvent): void {
    var _loc11_: number = 0;
    var _loc12_: number = 0;
    var _loc13_: Date = null;
    var _loc14_: Date = null;
    var _loc15_: number = 0;
    var _loc16_: number = 0;
    var _loc17_: number = 0;
    var _loc18_: FieldVO = null;
    var _loc19_: FieldVO = null;
    this.model.fieldsInfo = null;
    this.model.fieldsInfo = [];
    var _loc2_: PackageIn = param1.pkg;
    this._model.currentFarmerId = _loc2_.readInt();
    var _loc3_: boolean = _loc2_.readBoolean();
    var _loc4_: number = _loc2_.readInt();
    var _loc5_: Date = _loc2_.readDate();
    var _loc6_: number = _loc2_.readInt();
    var _loc7_: number = _loc2_.readInt();
    var _loc8_: number = _loc2_.readInt();
    var _loc9_: number = _loc2_.readInt();
    this.model.helperArray = new Array();
    this.model.helperArray.push(_loc3_);
    this.model.helperArray.push(_loc4_);
    this.model.helperArray.push(_loc5_);
    this.model.helperArray.push(_loc6_);
    this.model.helperArray.push(_loc7_);
    this.model.helperArray.push(_loc8_);
    var _loc10_: number = 0;
    while (_loc10_ < _loc9_) {
      _loc11_ = _loc2_.readInt();
      _loc12_ = _loc2_.readInt();
      _loc13_ = _loc2_.readDate();
      _loc14_ = _loc2_.readDate();
      _loc15_ = _loc2_.readInt();
      _loc16_ = _loc2_.readInt();
      _loc17_ = _loc2_.readInt();
      if (this.model.getfieldInfoById(_loc11_) == null) {
        _loc18_ = new FieldVO();
        _loc18_.fieldID = _loc11_;
        _loc18_.seedID = _loc12_;
        _loc18_.payTime = _loc13_;
        _loc18_.plantTime = _loc14_;
        _loc18_.fieldValidDate = _loc16_;
        _loc18_.AccelerateTime = _loc17_;
        _loc18_.gainCount = _loc15_;
        _loc18_.autoSeedID = _loc4_;
        _loc18_.isAutomatic = _loc3_;
        this.model.fieldsInfo.push(_loc18_);
      }
      else {
        _loc19_ = this.model.getfieldInfoById(_loc11_);
        _loc19_.seedID = _loc12_;
        _loc19_.payTime = _loc13_;
        _loc19_.plantTime = _loc14_;
        _loc19_.fieldValidDate = _loc16_;
        _loc19_.AccelerateTime = _loc17_;
        _loc19_.gainCount = _loc15_;
        _loc19_.autoSeedID = _loc4_;
        _loc19_.isAutomatic = _loc3_;
      }
      _loc10_++;
    }
    if (this._model.currentFarmerId == PlayerManager.Instance.Self.ID) {
      this.gropPrice = _loc2_.readInt();
      this._model.payFieldMoney = _loc2_.readUTF();
      this._model.payAutoMoney = _loc2_.readUTF();
      this._model.autoPayTime = _loc2_.readDate();
      this._model.autoValidDate = _loc2_.readInt();
      this._model.vipLimitLevel = _loc2_.readInt();
      this._model.selfFieldsInfo = this._model.fieldsInfo.concat();
      this._model.isAutoId = _loc4_;
      this._model.buyExpRemainNum = _loc2_.readInt();
      PlayerManager.Instance.Self.isFarmHelper = _loc3_;
    }
    else {
      this._model.isArrange = _loc2_.readBoolean();
    }
    StateManager.setState(StateType.FARM);
    this.dispatchEvent(new FarmEvent(FarmEvent.FIELDS_INFO_READY));
  }

  __gainFieldHandler(param1: CrazyTankSocketEvent): void {
    var _loc2_: FieldVO = null;
    var _loc3_: boolean = param1.pkg.readBoolean();
    if (_loc3_) {
      this.model.gainFieldId = param1.pkg.readInt();
      _loc2_ = this.model.getfieldInfoById(this.model.gainFieldId);
      _loc2_.seedID = param1.pkg.readInt();
      _loc2_.plantTime = param1.pkg.readDate();
      _loc2_.gainCount = param1.pkg.readInt();
      _loc2_.AccelerateTime = param1.pkg.readInt();
      this.dispatchEvent(new FarmEvent(FarmEvent.GAIN_FIELD));
    }
  }

  __payField(param1: CrazyTankSocketEvent): void {
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: Date = null;
    var _loc8_: Date = null;
    var _loc9_: number = 0;
    var _loc10_: number = 0;
    var _loc11_: number = 0;
    var _loc12_: FieldVO = null;
    var _loc13_: FieldVO = null;
    var _loc2_: PackageIn = param1.pkg;
    this._model.currentFarmerId = _loc2_.readInt();
    var _loc3_: number = param1.pkg.readInt();
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      _loc5_ = _loc2_.readInt();
      _loc6_ = _loc2_.readInt();
      _loc7_ = _loc2_.readDate();
      _loc8_ = _loc2_.readDate();
      _loc9_ = _loc2_.readInt();
      _loc10_ = _loc2_.readInt();
      _loc11_ = _loc2_.readInt();
      if (this.model.getfieldInfoById(_loc5_) == null) {
        _loc12_ = new FieldVO();
        _loc12_.fieldID = _loc5_;
        _loc12_.seedID = _loc6_;
        _loc12_.payTime = _loc7_;
        _loc12_.plantTime = _loc8_;
        _loc12_.fieldValidDate = _loc10_;
        _loc12_.AccelerateTime = _loc11_;
        _loc12_.gainCount = _loc9_;
        this.model.fieldsInfo.push(_loc12_);
      }
      else {
        _loc13_ = this.model.getfieldInfoById(_loc5_);
        _loc13_.seedID = _loc6_;
        _loc13_.payTime = _loc7_;
        _loc13_.plantTime = _loc8_;
        _loc13_.fieldValidDate = _loc10_;
        _loc13_.AccelerateTime = _loc11_;
        _loc13_.gainCount = _loc9_;
      }
      this.dispatchEvent(new FarmEvent(FarmEvent.FIELDS_INFO_READY));
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.farm.payField.success"));
      _loc4_++;
    }
  }

  __onSeeding(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: number = _loc2_.readInt();
    var _loc5_: Date = _loc2_.readDate();
    var _loc6_: Date = _loc2_.readDate();
    var _loc7_: number = _loc2_.readInt();
    var _loc8_: number = _loc2_.readInt();
    var _loc9_: FieldVO = this.model.getfieldInfoById(_loc3_);
    _loc9_.seedID = _loc4_;
    _loc9_.plantTime = _loc5_;
    _loc9_.gainCount = _loc7_;
    this.model.seedingFieldInfo = _loc9_;
    this.dispatchEvent(new FarmEvent(FarmEvent.HAS_SEEDING));
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.farm.seeding.success"));
  }

  __onDoMature(param1: CrazyTankSocketEvent): void {
    var _loc3_: boolean = false;
    var _loc5_: FieldVO = null;
    var _loc2_: number = param1.pkg.readInt();
    var _loc4_: number = 0;
    while (_loc4_ < _loc2_) {
      _loc3_ = param1.pkg.readBoolean();
      if (_loc3_) {
        this.model.matureId = param1.pkg.readInt();
        _loc5_ = this.model.getfieldInfoById(this.model.matureId);
        _loc5_.gainCount = param1.pkg.readInt();
        _loc5_.AccelerateTime = param1.pkg.readInt();
        this.dispatchEvent(new FarmEvent(FarmEvent.ACCELERATE_FIELD));
      }
      _loc4_++;
    }
  }

  __onKillCrop(param1: CrazyTankSocketEvent): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: FieldVO = null;
    var _loc2_: boolean = param1.pkg.readBoolean();
    if (_loc2_) {
      this.model.killCropId = param1.pkg.readInt();
      _loc3_ = param1.pkg.readInt();
      _loc4_ = param1.pkg.readInt();
      _loc5_ = this.model.getfieldInfoById(this.model.killCropId);
      _loc5_.seedID = _loc3_;
      _loc5_.AccelerateTime = _loc4_;
      this.dispatchEvent(new FarmEvent(FarmEvent.KILLCROP_FIELD));
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.farm.killCrop.success"));
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.farm.killCrop.fail"));
    }
  }

  __onHelperSwitch(param1: CrazyTankSocketEvent): void {
    this.model.helperArray = new Array();
    var _loc2_: boolean = param1.pkg.readBoolean();
    var _loc3_: number = param1.pkg.readInt();
    var _loc4_: Date = param1.pkg.readDate();
    var _loc5_: number = param1.pkg.readInt();
    var _loc6_: number = param1.pkg.readInt();
    var _loc7_: number = param1.pkg.readInt();
    this.model.helperArray.push(_loc2_);
    this.model.helperArray.push(_loc3_);
    this.model.helperArray.push(_loc4_);
    this.model.helperArray.push(_loc5_);
    this.model.helperArray.push(_loc6_);
    this.model.helperArray.push(_loc7_);
    PlayerManager.Instance.Self.isFarmHelper = _loc2_;
    if (_loc2_) {
      this.dispatchEvent(new FarmEvent(FarmEvent.BEGIN_HELPER));
    }
    else {
      this.dispatchEvent(new FarmEvent(FarmEvent.STOP_HELPER));
    }
  }

  __onHelperPay(param1: CrazyTankSocketEvent): void {
    var _loc2_: Date = param1.pkg.readDate();
    var _loc3_: number = param1.pkg.readInt();
    this.model.autoPayTime = _loc2_;
    this.model.autoValidDate = _loc3_;
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.farms.helperMoneyComfirmPnlSuccess"));
    this.model.dispatchEvent(new FarmEvent(FarmEvent.PAY_HELPER));
  }

  __onExitFarm(param1: CrazyTankSocketEvent): void {
  }

  updateSetupFriendListLoader(): void {
    var _loc1_: URLVariables = new URLVariables();
    $dset(_loc1_, "selfid", PlayerManager.Instance.Self.ID);
    $dset(_loc1_, "key", MD5.hash(PlayerManager.Instance.Account.Password));
    $dset(_loc1_, "rnd", Math.random());
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("FarmGetUserFieldInfos.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.updateSetupFriendListLoaderFailure");
    _loc2_.analyzer = new FarmFriendListAnalyzer($m(this, "setupFriendList"));
    LoaderManager.Instance.startLoad(_loc2_);
  }

  updateSetupFriendListStolen(param1: number): void {
    param1 |= 0;
    var _loc2_: URLVariables = new URLVariables();
    $dset(_loc2_, "selfid", PlayerManager.Instance.Self.ID);
    $dset(_loc2_, "key", MD5.hash(PlayerManager.Instance.Account.Password));
    $dset(_loc2_, "friendID", param1);
    $dset(_loc2_, "rnd", Math.random());
    var _loc3_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("FarmGetUserFieldInfosSingle.ashx"), BaseLoader.REQUEST_LOADER, _loc2_);
    _loc3_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.updateSetupFriendListLoaderFailure");
    _loc3_.analyzer = new FarmFriendListAnalyzer($m(this, "setupFriendStolen"));
    LoaderManager.Instance.startLoad(_loc3_);
  }

  creatSuperPetFoodPriceList(): void {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath(SuperPetFoodPriceAnalyzer.Path), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.loadSpuerPetFoodPricetListComposeListFail");
    _loc1_.analyzer = new SuperPetFoodPriceAnalyzer($m(this, "setupSuperPetFoodPriceList"));
    _loc1_.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onloadSpuerPetFoodPricetListComplete"));
    LoaderManager.Instance.startLoad(_loc1_);
  }

  __onloadSpuerPetFoodPricetListComplete(param1: LoaderEvent): void {
    this.dispatchEvent(new FarmEvent(FarmEvent.LOADER_SUPER_PET_FOOD_PRICET_LIST));
  }

  setupSuperPetFoodPriceList(param1: SuperPetFoodPriceAnalyzer): void {
    this.model.priceList = param1.list;
    this.dispatchEvent(new FarmEvent(FarmEvent.LOADER_SUPER_PET_FOOD_PRICET_LIST));
  }

  setupFriendList(param1: FarmFriendListAnalyzer): void {
    this.model.friendStateList = param1.list;
    this.dispatchEvent(new FarmEvent(FarmEvent.FRIEND_INFO_READY));
  }

  setupFriendStolen(param1: FarmFriendListAnalyzer): void {
    this.model.friendStateListStolenInfo = param1.list;
    this.dispatchEvent(new FarmEvent(FarmEvent.FRIENDLIST_UPDATESTOLEN));
  }

  getCurrentMoney(): number {
    var _loc1_: number = 21 - this.model.buyExpRemainNum;
    var _loc2_: number = 0;
    while (_loc2_ < this.model.priceList.length) {
      if (this.model.priceList[_loc2_].Count == _loc1_) {
        return this.model.priceList[_loc2_].Money;
      }
      _loc2_++;
    }
    return 0;
  }

  getCurrentSuperPetFoodPriceInfo(): SuperPetFoodPriceInfo {
    var _loc1_: number = 21 - this.model.buyExpRemainNum;
    var _loc2_: number = 0;
    while (_loc2_ < this.model.priceList.length) {
      if (this.model.priceList[_loc2_].Count == _loc1_) {
        return this.model.priceList[_loc2_];
      }
      _loc2_++;
    }
    return null;
  }

}
$class(FarmModelController, "farm.FarmModelController", {
  fields(this: FarmModelController) {
    this._model ??= null;
    this._timer ??= null;
    this._canGoFarm = true;
    this._landInfoVector ??= null;
    this.gropPrice ??= 0;
    this.midAutumnFlag ??= false;
  },
  describe: "v:gropPrice:int;v:midAutumnFlag:Boolean;a:model:farm::FarmModel:readonly",
});
