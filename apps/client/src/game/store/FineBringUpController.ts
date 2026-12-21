// Gerado de `store/FineBringUpController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { BagInfo } from "../ddt/data/BagInfo";
import { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import { SocketManager } from "../ddt/manager/SocketManager";
import { PkgEvent } from "../ddt/events/PkgEvent";
import { ePackageType } from "../ddt/data/socket/ePackageType";
import { CEvent } from "../ddt/events/CEvent";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ItemManager } from "../ddt/manager/ItemManager";
import { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../com/pickgliss/ui/vo/AlertInfo";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { FineBringUpAlertYESConfirm } from "./fineStore/view/pageBringUp/FineBringUpAlertYESConfirm";
import { AlertManager } from "../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { Helpers } from "../ddt/utils/Helpers";
import { GameInSocketOut } from "../ddt/manager/GameInSocketOut";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { NewHandContainer } from "../trainer/view/NewHandContainer";
import { ArrowType } from "../trainer/data/ArrowType";
import { Point } from "@ddt/flash/geom/Point";
import type { ItemTemplateInfo } from "../ddt/data/goods/ItemTemplateInfo";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { DictionaryData } from "../road7th/data/DictionaryData";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";

export class FineBringUpController extends EventDispatcher {
  declare _hasSetedup: boolean;
  declare usingLock: boolean;
  declare _needPlayMovie: boolean;
  declare _eatBtnClk: boolean;
  declare _state: string;
  declare _firstConfirm: boolean;
  declare _placeMap: Dictionary;
  declare _needGuide: boolean;
  declare _bagBringUpInfo: BagInfo;
  declare _tagItem: InventoryItemInfo;
  declare _tagTempleteItem: ItemTemplateInfo;
  declare _onSending: boolean;
  declare expData: ExpData;
  declare _quickEatInfo: InventoryItemInfo;

  static readonly UPDATE_ITEM_LOCK_STATUS: string = "bringup_item_lock_status";
  static readonly UPDATE_LOCK_STATUS_LIST: string = "bringup_lock_status_list";
  static readonly EAT_MOUSE_STATUS_CHANGE: string = "eat_mouse_status_change";
  static readonly All: string = "all";
  static readonly FIRST_ONE: string = "one";
  static readonly QUICK: string = "quick";
  static readonly ALL_LOW: string = "all_Low";
  static readonly ALL_REMAIN: string = "all_remain";
  static instance: FineBringUpController = null;

  constructor(param1: inner) {
    super();
    $init(this);
  }

  static getInstance(): FineBringUpController {
    if (!FineBringUpController.instance) {
      FineBringUpController.instance = new FineBringUpController(new inner());
    }
    return FineBringUpController.instance;
  }

  get needPlayMovie(): boolean {
    return this._needPlayMovie;
  }

  dispose(): void {
    this._placeMap = null;
    this._hasSetedup = false;
    SocketManager.Instance.removeEventListener(PkgEvent.format(ePackageType.EQUIP_BRING_UP), $m(this, "onBringUpEatResult"));
  }

  setup(): void {
    if (this._hasSetedup) {
      return;
    }
    this._hasSetedup = true;
    this._onSending = false;
    this.expData = null;
    this._state = "";
    SocketManager.Instance.addEventListener(PkgEvent.format(ePackageType.EQUIP_BRING_UP), $m(this, "onBringUpEatResult"));
  }

  onBringUpEatResult(param1: PkgEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: boolean = _loc2_.readBoolean();
    this._onSending = false;
    if (this._state == FineBringUpController.All || this._state == FineBringUpController.ALL_REMAIN || this._state == FineBringUpController.ALL_LOW) {
      this.eat(this._state);
    }
    else {
      this._onSending = false;
      this._needPlayMovie = false;
    }
    this.dispatchEvent(new CEvent(FineBringUpController.EAT_MOUSE_STATUS_CHANGE, "submited"));
  }

  alertIsMaxLevel(): void {
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.cannotBringUp"), 0, false, 1);
  }

  havePropertiesCanNotEaten(param1: InventoryItemInfo): boolean {
    if (param1.hasComposeAttribte) {
      return true;
    }
    return false;
  }

  alertHavePropertiesCanNotEaten(): void {
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.bringup.canNotEatenProperties"), 0, true, 1);
  }

  eatBtnClick(param1: InventoryItemInfo, param2: InventoryItemInfo = null): void {
    this._eatBtnClk = true;
    this.hideNewHandTip();
    if (this.havePropertiesCanNotEaten(param2)) {
      this.alertHavePropertiesCanNotEaten();
      this.dispatchEvent(new CEvent(FineBringUpController.EAT_MOUSE_STATUS_CHANGE, "submited"));
      return;
    }
    this._tagItem = param1;
    this._tagTempleteItem = ItemManager.Instance.getTemplateById(param1.TemplateID);
    this._quickEatInfo = param2;
    if (param2 == null) {
      this._state = FineBringUpController.FIRST_ONE;
      this.eat(this._state);
    }
    else {
      this._state = FineBringUpController.QUICK;
      this.eat(this._state);
    }
  }

  eatAllBtnClick(param1: InventoryItemInfo): void {
    this._eatBtnClk = true;
    this.hideNewHandTip();
    this._tagItem = param1;
    this._tagTempleteItem = ItemManager.Instance.getTemplateById(param1.TemplateID);
    this._state = FineBringUpController.All;
    this._firstConfirm = true;
    this.eat(this._state);
  }

  isMaxLevel(param1: InventoryItemInfo): boolean {
    if (param1 == null) {
      return false;
    }
    return param1.FusionType == 0;
  }

  eat(param1: string, param2: ExpData = null): void {
    var alert: BaseAlerFrame = null;
    var level: number = 0;
    var _responseEatAll: Function = null;
    var onFirstShown: Function = null;
    var $state: string = param1;
    var $expData: ExpData = param2;
    alert = null;
    var msg: string = null;
    level = 0;
    _responseEatAll = null;
    onFirstShown = null;
    var aInfo: AlertInfo = null;
    var itemName: string = null;
    var spaceString: string = null;
    _responseEatAll = (param1: FrameEvent): void => {
      SoundManager.instance.play("008");
      ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, _responseEatAll);
      switch (param1.responseCode) {
        case FrameEvent.SUBMIT_CLICK:
        case FrameEvent.ENTER_CLICK:
          switch (level) {
            case 0:
              this.sendEat();
              break;
            case 1:
            case 3:
              this.sendEat();
              break;
            case 2:
            case 4:
            case 6:
              if (($as(alert, FineBringUpAlertYESConfirm)).isYesCorrect()) {
                if ($state == FineBringUpController.All) {
                  this._state = FineBringUpController.ALL_REMAIN;
                }
                this.sendEat();
              }
              else {
                MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.bringup.confirmFailed"), 0, false, 1);
              }
          }
          break;
        case FrameEvent.ESC_CLICK:
        case FrameEvent.CANCEL_CLICK:
          if (this._state == FineBringUpController.All && (level == 2 || level == 4 || level == 6)) {
            if (this._state == FineBringUpController.All) {
              this._state = FineBringUpController.ALL_LOW;
            }
            this.eat(this._state);
          }
          this.dispatchEvent(new CEvent(FineBringUpController.EAT_MOUSE_STATUS_CHANGE, "canceled"));
      }
      ($as(param1.currentTarget, BaseAlerFrame)).dispose();
    };
    onFirstShown = (param1: FrameEvent): void => {
      SoundManager.instance.play("008");
      ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, onFirstShown);
      switch (param1.responseCode) {
        case FrameEvent.SUBMIT_CLICK:
        case FrameEvent.ENTER_CLICK:
          this.eat(this._state, this.expData);
          break;
        case FrameEvent.ESC_CLICK:
        case FrameEvent.CANCEL_CLICK:
          this._onSending = false;
          this.expData = null;
          this._state = "";
      }
    };
    $expData == null && (this.expData = this.getExperienceList(this._tagItem, $state));
    if (this._firstConfirm) {
      this._firstConfirm = false;
      if (this.expData.experienceArr.length == 0) {
        msg = LanguageMgr.GetTranslation("tank.view.bagII.bringup.noneCanEat");
        MessageTipManager.getInstance().show(msg, 0, true, 1);
      }
      else {
        msg = LanguageMgr.GetTranslation("tank.view.bagII.bringup.eatAll", this._tagItem.Name, this.expData.totalExp);
        alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), msg, LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true);
        LayerManager.Instance.addToLayer(alert, 0, true, LayerManager.BLCAK_BLOCKGOUND);
        alert.addEventListener(FrameEvent.RESPONSE, onFirstShown);
      }
      return;
    }
    level = this.alertLevel();
    switch (level) {
      case 0:
        if ($state == FineBringUpController.All || $state == FineBringUpController.ALL_LOW || $state == FineBringUpController.ALL_REMAIN) {
          this.sendEat();
          return;
        }
        msg = LanguageMgr.GetTranslation("tank.view.bagII.level1EatAll.alert", this.expData.nameArr[0], this.expData.experienceArr[0]);
        alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), msg, LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true);
        break;
      case 1:
        if ($state == FineBringUpController.All || $state == FineBringUpController.ALL_LOW || $state == FineBringUpController.ALL_REMAIN) {
          this.sendEat();
          return;
        }
        msg = LanguageMgr.GetTranslation("tank.view.bagII.level1EatAll.alert", this.expData.nameArr[0], this.expData.experienceArr[0]);
        alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), msg, LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true);
        break;
      case 2:
      case 4:
      case 6:
        if ($state == FineBringUpController.ALL_REMAIN) {
          this.sendEat();
        }
        else {
          if ($state == FineBringUpController.ALL_LOW) {
            return;
          }
          alert = ComponentFactory.Instance.creatComponentByStylename("storeBringUp.confirmYesAlert");
          aInfo = new AlertInfo(LanguageMgr.GetTranslation("alert"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, msg);
          aInfo.enableHtml = true;
          alert.info = aInfo;
          itemName = "[" + this.expData.nameArr[0] + "]";
          spaceString = Helpers.spaceString(itemName.length * 28, 8);
          msg = LanguageMgr.GetTranslation("tank.view.bagII.level2EatAll.alert", spaceString, this.expData.experienceArr[0]);
          msg = level >= 4 ? msg + LanguageMgr.GetTranslation("tank.view.bagII.lostMuchExp") : msg;
          ($as(alert, FineBringUpAlertYESConfirm)).upadteView(msg, itemName);
        }
    }
    LayerManager.Instance.addToLayer(alert, 0, true, LayerManager.BLCAK_BLOCKGOUND);
    alert.addEventListener(FrameEvent.RESPONSE, _responseEatAll);
  }

  sendEat(): void {
    var _loc1_: any[] = null;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    this._needPlayMovie = true;
    this._onSending = true;
    if (this.expData != null && this.expData.placeArr.length > 0) {
      _loc1_ = new Array();
      _loc2_ = this.expData.placeArr.length;
      _loc3_ = 0;
      while (_loc3_ < _loc2_) {
        _loc1_.push(BagInfo.EQUIPBAG);
        _loc1_.push(this.expData.placeArr.shift());
        this.expData.experienceArr.shift();
        this.expData.nameArr.shift();
        _loc3_++;
      }
      GameInSocketOut.sendBringUpEat(_loc2_, _loc1_);
    }
    if (!this.expData || this.expData.placeArr.length <= 0) {
      this._onSending = false;
      this.expData = null;
      this._state = "";
    }
  }

  buyExp(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._onSending = false;
    this.expData = null;
    this._state = "";
    GameInSocketOut.sendBringUpEat(0, param1, param2);
  }

  alertLevel(): number {
    var item: ItemTemplateInfo = null;
    item = null;
    var i: number = 0;
    var check: Function = (): void => {
      __alertLevel = this.checkLevel(item);
    };
    var __alertLevel: number = 0;
    var list: any[] = this._bagBringUpInfo.items.list;
    var len: number = list.length;
    if (this._state == FineBringUpController.QUICK) {
      item = ItemManager.Instance.getTemplateById(this._quickEatInfo.TemplateID);
      check();
    }
    else {
      i = 0;
      while (i < len) {
        if (($as(list[i], InventoryItemInfo)).cellLocked != true) {
          if (!this.havePropertiesCanNotEaten(list[i])) {
            item = ItemManager.Instance.getTemplateById(($as(list[i], InventoryItemInfo)).TemplateID);
            check();
            if (__alertLevel >= 2) {
              break;
            }
          }
        }
        i++;
      }
    }
    return __alertLevel;
  }

  checkLevel(param1: ItemTemplateInfo): number {
    var _loc2_: number = 0;
    if (int(param1.Property1) >= 4) {
      _loc2_ = 2 | _loc2_;
    }
    if (int(param1.Property3) > int(this._tagTempleteItem.Property3) && int(param1.Property1) >= 2) {
      _loc2_ = 4 | _loc2_;
    }
    return _loc2_;
  }

  getExperienceList(param1: InventoryItemInfo, param2: string): ExpData {
    var obj: ExpData = null;
    var tagItemTempleteID: number = 0;
    var isAll: boolean = false;
    var tagItem: InventoryItemInfo = param1;
    var type: string = param2;
    obj = null;
    tagItemTempleteID = 0;
    isAll = false;
    var search: Function = (): void => {
      var _loc1_: InventoryItemInfo = null;
      var _loc2_: number = NaN;
      var _loc3_: any[] = this._bagBringUpInfo.items.list;
      _loc3_.sortOn("Place", Array.NUMERIC);
      var _loc4_: number = _loc3_.length;
      var _loc5_: number = 0;
      while (_loc5_ < _loc4_) {
        _loc1_ = $as(_loc3_[_loc5_], InventoryItemInfo);
        if (_loc1_.cellLocked == false && _loc1_.getRemainDate() > 0 && tagItem.Place != _loc1_.Place) {
          if (!this.havePropertiesCanNotEaten(_loc1_)) {
            if (!(this._state == FineBringUpController.ALL_LOW && this.checkLevel(_loc1_) > 1)) {
              _loc2_ = this.calculateExperience(tagItemTempleteID, _loc1_);
              obj.totalExp += _loc2_;
              obj.experienceArr.push(_loc2_);
              obj.placeArr.push(_loc1_.Place);
              obj.nameArr.push(_loc1_.Name);
              if (!isAll) {
                break;
              }
            }
          }
        }
        _loc5_++;
      }
    };
    obj = new ExpData();
    tagItemTempleteID = tagItem.TemplateID;
    if (type == FineBringUpController.QUICK) {
      obj.totalExp = this.calculateExperience(tagItemTempleteID, this._quickEatInfo);
      obj.experienceArr.push(obj.totalExp);
      obj.nameArr.push(this._quickEatInfo.Name);
      obj.placeArr.push(this._quickEatInfo.Place);
      return obj;
    }
    isAll = type == FineBringUpController.All || type == FineBringUpController.ALL_LOW || type == FineBringUpController.ALL_REMAIN;
    search();
    return obj;
  }

  calculateExperience(param1: number, param2: InventoryItemInfo): number {
    param1 |= 0;
    var _loc3_: number = 0;
    var _loc4_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(param1);
    var _loc5_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(param2.TemplateID);
    var _loc6_: number = int(_loc4_.Property1);
    var _loc7_: number = int(_loc4_.Property3);
    var _loc8_: number = int(_loc5_.Property1);
    var _loc9_: number = int(_loc5_.Property2);
    var _loc10_: number = int(_loc5_.Property3);
    var _loc11_: number = param2.curExp;
    if (_loc7_ < _loc10_) {
      _loc5_ = this.getTempleteInfoByLevel(_loc8_, _loc4_);
      _loc9_ = int(_loc5_.Property2);
      _loc10_ = _loc7_;
      _loc11_ = _loc9_;
    }
    if (_loc11_ == 0) {
      _loc11_ = _loc9_;
    }
    return Number(_loc11_);
  }

  getTempleteInfoByLevel(param1: number, param2: ItemTemplateInfo): ItemTemplateInfo {
    param1 |= 0;
    var _loc3_: number = int(param2.Property1);
    if (_loc3_ > param1) {
      while (_loc3_ > param1) {
        if (int(param2.Property4) == 0) {
          break;
        }
        param2 = ItemManager.Instance.getTemplateById(int(param2.Property4));
        _loc3_ = int(param2.Property1);
      }
    }
    else if (_loc3_ < param1) {
      while (_loc3_ < param1) {
        if (param2.FusionType == 0) {
          break;
        }
        param2 = ItemManager.Instance.getTemplateById(param2.FusionType);
        _loc3_ = int(param2.Property1);
      }
    }
    return param2;
  }

  getPlaceMap(): Dictionary {
    var _loc1_: InventoryItemInfo = null;
    if (this._placeMap != null) {
      return this._placeMap;
    }
    this.getCanBringUpData();
    this._placeMap = new Dictionary();
    var _loc2_: number = 0;
    for (_loc1_ of $each(this._bagBringUpInfo.items)) {
      if (_loc1_.Place <= 15) {
        _loc1_.cellLocked = true;
        GameInSocketOut.sendBringUpLockStatusUpdate(_loc1_.BagType, _loc1_.Place, true);
      }
      this._placeMap.set(_loc2_, _loc1_.Place);
      _loc2_++;
    }
    return this._placeMap;
  }

  getItem(param1: number): InventoryItemInfo {
    param1 |= 0;
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: DictionaryData = this._bagBringUpInfo.items;
    for (_loc2_ of $each(_loc3_)) {
      if (_loc2_.Place == param1) {
        return _loc2_;
      }
    }
    return null;
  }

  getCanBringUpData(): BagInfo {
    var item: InventoryItemInfo = null;
    var __item: InventoryItemInfo = null;
    var isNotWeddingRing: Function = (param1: InventoryItemInfo): boolean => {
      switch (param1.TemplateID) {
        case 9022:
        case 9122:
        case 9222:
        case 9322:
        case 9422:
        case 9522:
          return false;
        default:
          return true;
      }
    };
    var bagList: DictionaryData = PlayerManager.Instance.Self.Bag.items;
    this._bagBringUpInfo = new BagInfo(BagInfo.EQUIPBAG, 21);
    for (item of $each(bagList)) {
      if ((item.CategoryID == 8 || item.CategoryID == 9) && isNotWeddingRing(item) && item.getRemainDate() > 0) {
        __item = new InventoryItemInfo();
        ObjectUtils.copyProperties(__item, item);
        this._bagBringUpInfo.addItem(__item);
      }
    }
    return this._bagBringUpInfo;
  }

  isTopLevel(): void {
    if (this._eatBtnClk) {
      this._eatBtnClk = false;
      return;
    }
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.bringup.isTopLevel"));
  }

  showNewHandTip(): void {
    var _loc1_: DisplayObjectContainer = null;
    if (this.needGuide()) {
      _loc1_ = LayerManager.Instance.getLayerByType(LayerManager.GAME_TOP_LAYER);
      NewHandContainer.Instance.showArrow(ArrowType.BRING_UP, 135, new Point(447, 538), "asset.trainer.bringupAsset", "guide.bringup.btnPos", _loc1_, 0, true);
    }
  }

  hideNewHandTip(): void {
    this._needGuide = false;
    NewHandContainer.Instance.clearArrowByID(ArrowType.BRING_UP);
  }

  progress(param1: InventoryItemInfo): number {
    var _loc2_: number = NaN;
    var _loc3_: number = NaN;
    if (param1 == null) {
      return 0;
    }
    var _loc4_: number = ItemManager.Instance.getTemplateById(param1.TemplateID).FusionType;
    if (_loc4_ == 0) {
      return 0;
    }
    _loc2_ = int(ItemManager.Instance.getTemplateById(_loc4_).Property2);
    _loc3_ = int(param1.curExp);
    return int(_loc3_ / _loc2_ * 100);
  }

  expDataArr(param1: ItemTemplateInfo): any[] {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    if (param1 == null) {
      return [0, 0];
    }
    if (($as(param1, InventoryItemInfo)).curExp == 0) {
      _loc2_ = int(ItemManager.Instance.getTemplateById(param1.TemplateID).Property2);
    }
    else {
      _loc2_ = ($as(param1, InventoryItemInfo)).curExp;
    }
    if (param1.FusionType == 0) {
      _loc3_ = 0;
    }
    else {
      _loc3_ = int(ItemManager.Instance.getTemplateById(param1.FusionType).Property2);
    }
    return [_loc2_, _loc3_];
  }

  progressTipData(param1: ItemTemplateInfo): string {
    var _loc2_: any[] = this.expDataArr(param1);
    return _loc2_[0].toString() + "/" + _loc2_[1].toString();
  }

  needGuide(): boolean {
    return this._needGuide;
  }

  get onSending(): boolean {
    return this._onSending;
  }

}
$class(FineBringUpController, "store.FineBringUpController", {
  fields(this: FineBringUpController) {
    this._hasSetedup = false;
    this.usingLock = false;
    this._needPlayMovie = false;
    this._eatBtnClk = false;
    this._state = "";
    this._firstConfirm = false;
    this._placeMap ??= null;
    this._needGuide = true;
    this._bagBringUpInfo ??= null;
    this._tagItem ??= null;
    this._tagTempleteItem ??= null;
    this._onSending ??= false;
    this.expData ??= null;
    this._quickEatInfo ??= null;
  },
  describe: "v:usingLock:Boolean;a:needPlayMovie:Boolean:readonly;a:onSending:Boolean:readonly",
});

class inner {
  constructor() {
    $init(this);
  }

}
$class(inner, "store.inner");

class ExpData {
  declare totalExp: number;
  declare placeArr: any[];
  declare experienceArr: any[];
  declare nameArr: any[];

  constructor() {
    $init(this);
  }

}
$class(ExpData, "store.ExpData", {
  fields(this: ExpData) {
    this.totalExp = 0;
    this.placeArr ??= null;
    this.experienceArr ??= null;
    this.nameArr ??= null;
    this.placeArr = new Array();
    this.experienceArr = new Array();
    this.nameArr = new Array();
  },
  describe: "v:totalExp:Number;v:placeArr:Array;v:experienceArr:Array;v:nameArr:Array",
});
