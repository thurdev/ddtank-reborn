// Gerado de `farm/viewx/helper/HelperList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { HelperItem } from "./HelperItem";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { FarmModelController } from "../../FarmModelController";
import { EquipType } from "../../../ddt/data/EquipType";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ShopManager } from "../../../ddt/manager/ShopManager";
import { ShopType } from "../../../ddt/data/ShopType";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { FarmEvent } from "../../event/FarmEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import type { FieldVO } from "../../modelx/FieldVO";
import type { ShopItemInfo } from "../../../ddt/data/goods/ShopItemInfo";

export class HelperList extends Sprite {
  declare _vbox: VBox;
  declare _scrollPanel: ScrollPanel;
  declare _helperListBG: MovieClip;
  declare _helperListVLine: MutipleImage;
  declare _fieldIndex: BaseButton;
  declare _seedID: BaseButton;
  declare _fertilizerID: BaseButton;
  declare _isAuto: BaseButton;
  declare _fieldIndexText: FilterFrameText;
  declare _seedIDText: FilterFrameText;
  declare _fertilizerIDText: FilterFrameText;
  declare _isAutoText: FilterFrameText;
  declare _seedInfos: Dictionary;
  declare _fertilizerInfos: Dictionary;
  declare _helperItemList: any[];
  declare _currentSelectHelperItem: HelperItem;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._helperListBG = ClassUtils.CreatInstance("assets.farm.helperPanelBg");
    this._helperListVLine = ComponentFactory.Instance.creatComponentByStylename("farm.helperListVLine");
    this._fieldIndex = ComponentFactory.Instance.creatComponentByStylename("helperList.fieldIndex");
    this._seedID = ComponentFactory.Instance.creatComponentByStylename("helperList.seedID");
    this._fertilizerID = ComponentFactory.Instance.creatComponentByStylename("helperList.fertilizerID");
    this._isAuto = ComponentFactory.Instance.creatComponentByStylename("helperList.isAuto");
    this._fieldIndexText = ComponentFactory.Instance.creatComponentByStylename("helperList.fieldIndexText");
    this._seedIDText = ComponentFactory.Instance.creatComponentByStylename("helperList.seedIDText");
    this._fertilizerIDText = ComponentFactory.Instance.creatComponentByStylename("helperList.fertilizerIDText");
    this._isAutoText = ComponentFactory.Instance.creatComponentByStylename("helperList.isAutoText");
    this._vbox = ComponentFactory.Instance.creatComponentByStylename("farm.farmHelperList.listVbox");
    this._scrollPanel = ComponentFactory.Instance.creatComponentByStylename("farm.farmHelperList.listScrollPanel");
    this._scrollPanel.setView(this._vbox);
    this.addChild(this._helperListBG);
    this.addChild(this._helperListVLine);
    this.addChild(this._fieldIndex);
    this.addChild(this._seedID);
    this.addChild(this._fertilizerID);
    this.addChild(this._isAuto);
    this.addChild(this._fieldIndexText);
    this.addChild(this._seedIDText);
    this.addChild(this._fertilizerIDText);
    this.addChild(this._isAutoText);
    this.addChild(this._vbox);
    this.addChild(this._scrollPanel);
    this._fieldIndexText.text = LanguageMgr.GetTranslation("ddt.farm.helperList.fieldIndexText");
    this._seedIDText.text = LanguageMgr.GetTranslation("ddt.farm.helperList.seedIDText");
    this._fertilizerIDText.text = LanguageMgr.GetTranslation("ddt.farm.helperList.fertilizerIDText");
    this._isAutoText.text = LanguageMgr.GetTranslation("ddt.farm.helperList.isAutoText");
    this.setTip(this._fieldIndex, this._fieldIndexText.text);
    this.setTip(this._seedID, this._seedIDText.text);
    this.setTip(this._fertilizerID, this._fertilizerIDText.text);
    this.setTip(this._isAuto, this._isAutoText.text);
    this.setListData();
  }

  setTip(param1: BaseButton, param2: string): void {
    param1.tipStyle = "ddt.view.tips.OneLineTip";
    param1.tipDirctions = "0";
    param1.tipData = param2;
  }

  get helperItemList(): any[] {
    return this._helperItemList;
  }

  findNumState(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    var _loc6_: HelperItem = null;
    var _loc7_: InventoryItemInfo = null;
    var _loc9_: any = null;
    var _loc10_: number = 0;
    var _loc11_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    for (_loc6_ of $each(this._helperItemList)) {
      _loc9_ = _loc6_.getSetViewItemData;
      if (!_loc9_) {
        _loc9_ = _loc6_.getItemData;
      }
      _loc10_ = int(_loc9_.currentSeedText);
      if (param1 > 0 && _loc10_ == param1) {
        _loc4_ += int(_loc9_.currentSeedNum);
      }
      _loc11_ = int(_loc9_.currentFertilizerText);
      if (param2 > 0 && _loc11_ == param2) {
        _loc5_ += int(_loc9_.currentFertilizerNum);
      }
    }
    _loc7_ = FarmModelController.instance.model.findItemInfo(EquipType.SEED, param1);
    if (_loc7_ && _loc4_ > _loc7_.Count) {
      _loc3_ = 1;
    }
    var _loc8_: InventoryItemInfo = FarmModelController.instance.model.findItemInfo(EquipType.MANURE, param2);
    if (_loc8_ && _loc5_ > _loc8_.Count) {
      _loc3_ = 2;
    }
    return _loc3_;
  }

  setListData(): void {
    var _loc8_: HelperItem = null;
    var _loc9_: FieldVO = null;
    var _loc10_: ShopItemInfo = null;
    var _loc11_: ShopItemInfo = null;
    this._vbox.disposeAllChildren();
    this._helperItemList = [];
    var _loc1_: FieldVO[] = FarmModelController.instance.model.fieldsInfo;
    var _loc2_: number = !!Boolean(_loc1_) ? int(int(_loc1_.length)) : int(int(0));
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      _loc8_ = new HelperItem();
      _loc8_.addEventListener(MouseEvent.CLICK, $m(this, "__onItemClickHandler"));
      _loc8_.findNumState = $m(this, "findNumState");
      _loc8_.index = _loc3_;
      _loc9_ = null;
      _loc9_ = _loc1_[_loc3_];
      if (_loc9_.isDig) {
        _loc8_.initView(1);
        _loc8_.setCellValue(_loc9_);
        this._helperItemList.push(_loc8_);
        this._vbox.addChild(_loc8_);
      }
      _loc3_++;
    }
    this._scrollPanel.invalidateViewport();
    this._seedInfos = new Dictionary();
    this._fertilizerInfos = new Dictionary();
    var _loc4_: ShopItemInfo[] = ShopManager.Instance.getValidGoodByType(ShopType.FARM_SEED_TYPE);
    var _loc5_: ShopItemInfo[] = ShopManager.Instance.getValidGoodByType(ShopType.FARM_MANURE_TYPE);
    var _loc6_: number = 0;
    while (_loc6_ < _loc4_.length) {
      _loc10_ = _loc4_[_loc6_];
      this._seedInfos.set(_loc10_.TemplateInfo.Name, _loc10_.TemplateInfo.TemplateID);
      _loc6_++;
    }
    var _loc7_: number = 0;
    while (_loc7_ < _loc5_.length) {
      _loc11_ = _loc5_[_loc7_];
      this._fertilizerInfos.set(_loc11_.TemplateInfo.Name, _loc11_.TemplateInfo.TemplateID);
      _loc7_++;
    }
  }

  onKeyStart(): void {
    var _loc2_: HelperItem = null;
    var _loc1_: any[] = new Array();
    for (_loc2_ of $each(this._helperItemList)) {
      if (_loc2_.onKeyStart()) {
        _loc1_.push(_loc2_.getItemData);
      }
    }
    if (_loc1_.length == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.farm.helperItem.onKeyStartFail"));
    }
    else {
      FarmModelController.instance.farmHelperSetSwitch(_loc1_, true);
    }
  }

  onKeyStop(): void {
    var _loc2_: HelperItem = null;
    var _loc1_: any[] = new Array();
    for (_loc2_ of $each(this._helperItemList)) {
      if (_loc2_.onKeyStop()) {
        _loc1_.push(_loc2_.getItemData);
      }
    }
    if (_loc1_.length == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.farm.helperItem.onKeyStopFail"));
    }
    else {
      FarmModelController.instance.farmHelperSetSwitch(_loc1_, false);
    }
  }

  __onItemClickHandler(param1: MouseEvent): void {
    var _loc2_: HelperItem = (param1.currentTarget as HelperItem);
    _loc2_.isSelelct(true);
    if (this._currentSelectHelperItem && this._currentSelectHelperItem != _loc2_) {
      this._currentSelectHelperItem.isSelelct(false);
    }
    this._currentSelectHelperItem = _loc2_;
  }

  initEvent(): void {
    FarmModelController.instance.addEventListener(FarmEvent.HELPER_SWITCH_FIELD, $m(this, "__helperSwitchHandler"));
    FarmModelController.instance.addEventListener(FarmEvent.HELPER_KEY_FIELD, $m(this, "__helperKeyHandler"));
  }

  __helperSwitchHandler(param1: FarmEvent): void {
    var _loc2_: FieldVO = FarmModelController.instance.model.getfieldInfoById(FarmModelController.instance.model.isAutoId);
    if (_loc2_.isDig) {
      (this.getHelperItem(_loc2_.fieldID) as HelperItem).setCellValue(_loc2_);
    }
    FarmModelController.instance.model.dispatchEvent(new FarmEvent(FarmEvent.UPDATE_HELPERISAUTO));
  }

  __helperKeyHandler(param1: FarmEvent): void {
    var _loc3_: FieldVO = null;
    var _loc2_: number = 0;
    while (_loc2_ < FarmModelController.instance.model.batchFieldIDArray.length) {
      _loc3_ = FarmModelController.instance.model.getfieldInfoById(FarmModelController.instance.model.batchFieldIDArray[_loc2_]);
      if (_loc3_.isDig) {
        (this.getHelperItem(_loc3_.fieldID) as HelperItem).setCellValue(_loc3_);
      }
      _loc2_++;
    }
    FarmModelController.instance.model.dispatchEvent(new FarmEvent(FarmEvent.UPDATE_HELPERISAUTO));
  }

  getHelperItem(param1: number): HelperItem {
    param1 |= 0;
    var _loc2_: HelperItem = null;
    for (_loc2_ of $each(this._helperItemList)) {
      if (_loc2_.currentFieldID == param1) {
        return _loc2_;
      }
    }
    return null;
  }

  dispose(): void {
    var _loc1_: HelperItem = null;
    FarmModelController.instance.removeEventListener(FarmEvent.HELPER_SWITCH_FIELD, $m(this, "__helperSwitchHandler"));
    FarmModelController.instance.removeEventListener(FarmEvent.HELPER_KEY_FIELD, $m(this, "__helperKeyHandler"));
    if (this._helperItemList) {
      for (_loc1_ of $each(this._helperItemList)) {
        _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "__onItemClickHandler"));
        _loc1_.dispose();
      }
      this._helperItemList = null;
    }
    if (this._vbox) {
      this._vbox.disposeAllChildren();
      ObjectUtils.disposeObject(this._vbox);
    }
    this._vbox = null;
    if (this._helperListBG) {
      ObjectUtils.disposeObject(this._helperListBG);
    }
    this._helperListBG = null;
    if (this._scrollPanel) {
      ObjectUtils.disposeObject(this._scrollPanel);
    }
    this._scrollPanel = null;
    if (this._fieldIndex) {
      ObjectUtils.disposeObject(this._fieldIndex);
    }
    this._fieldIndex = null;
    if (this._seedID) {
      ObjectUtils.disposeObject(this._seedID);
    }
    this._seedID = null;
    if (this._fertilizerID) {
      ObjectUtils.disposeObject(this._fertilizerID);
    }
    this._fertilizerID = null;
    if (this._isAuto) {
      ObjectUtils.disposeObject(this._isAuto);
    }
    this._isAuto = null;
    if (this._fieldIndexText) {
      ObjectUtils.disposeObject(this._fieldIndexText);
    }
    this._fieldIndexText = null;
    if (this._seedIDText) {
      ObjectUtils.disposeObject(this._seedIDText);
    }
    this._seedIDText = null;
    if (this._fertilizerIDText) {
      ObjectUtils.disposeObject(this._fertilizerIDText);
    }
    this._fertilizerIDText = null;
    if (this._isAutoText) {
      ObjectUtils.disposeObject(this._isAutoText);
    }
    this._isAutoText = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(HelperList, "farm.viewx.helper.HelperList", {
  implements: [Disposeable],
  fields(this: HelperList) {
    this._vbox ??= null;
    this._scrollPanel ??= null;
    this._helperListBG ??= null;
    this._helperListVLine ??= null;
    this._fieldIndex ??= null;
    this._seedID ??= null;
    this._fertilizerID ??= null;
    this._isAuto ??= null;
    this._fieldIndexText ??= null;
    this._seedIDText ??= null;
    this._fertilizerIDText ??= null;
    this._isAutoText ??= null;
    this._seedInfos ??= null;
    this._fertilizerInfos ??= null;
    this._helperItemList ??= null;
    this._currentSelectHelperItem ??= null;
  },
  describe: "a:helperItemList:Array:readonly",
});
