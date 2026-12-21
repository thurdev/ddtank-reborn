// Gerado de `farm/viewx/helper/HelperItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ListItemEvent } from "../../../com/pickgliss/events/ListItemEvent";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { ShopManager } from "../../../ddt/manager/ShopManager";
import { ShopType } from "../../../ddt/data/ShopType";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { EquipType } from "../../../ddt/data/EquipType";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FieldVO } from "../../modelx/FieldVO";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { ComboBox } from "../../../com/pickgliss/ui/controls/ComboBox";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { HelperSetView } from "./HelperSetView";
import type { ShopItemInfo } from "../../../ddt/data/goods/ShopItemInfo";
import type { VectorListModel } from "../../../com/pickgliss/ui/controls/list/VectorListModel";
import type { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";

export class HelperItem extends Sprite {
  declare _itemBG: ScaleFrameImage;
  declare _fieldVO: FieldVO;
  declare _fieldIndex: FilterFrameText;
  declare _SeedTxt: FilterFrameText;
  declare _SeedNumTxt: FilterFrameText;
  declare _FertilizerTxt: FilterFrameText;
  declare _FertilizerNumTxt: FilterFrameText;
  declare _cbxSeed: ComboBox;
  declare _cbxFertilizer: ComboBox;
  declare _btnIsAuto: BaseButton;
  declare _light: Scale9CornerImage;
  declare _seedInfos: Dictionary;
  declare _fertilizerInfos: Dictionary;
  declare _txtIsAutoArray: any[];
  declare _selectTipMsg: string;
  declare _isAutoFunction: Function;
  declare _btnState: boolean;
  declare _currentFrame: number;
  declare _index: number;
  declare _isSelected: boolean;
  declare _state: number;
  declare _findNumState: Function;
  declare _helperSetView: HelperSetView;

  constructor() {
    super();
    $init(this);
  }

  initView(param1: number = 0): void {
    param1 |= 0;
    this.buttonMode = true;
    this._itemBG = ComponentFactory.Instance.creatComponentByStylename("helperItem.BG");
    this.addChild(this._itemBG);
    this._fieldIndex = ComponentFactory.Instance.creatComponentByStylename("helperItem.fieldIndex");
    this.addChild(this._fieldIndex);
    this._state = param1;
    if (param1 != 0) {
      this._cbxSeed = ComponentFactory.Instance.creat("asset.ddtfarm.helper.seedDropListCombo");
      this._cbxFertilizer = ComponentFactory.Instance.creat("asset.ddtfarm.helper.filterFrameDropListCombo");
      this._SeedTxt = ComponentFactory.Instance.creatComponentByStylename("farm.helper.SeedTxt");
      this.addChild(this._SeedTxt);
      this._SeedTxt.text = LanguageMgr.GetTranslation("ddt.fram.helperItem.Text");
      this._SeedNumTxt = ComponentFactory.Instance.creatComponentByStylename("farm.helper.SeedNumTxt");
      this.addChild(this._SeedNumTxt);
      this._FertilizerTxt = ComponentFactory.Instance.creatComponentByStylename("farm.helper.SeedTxt");
      this.addChild(this._FertilizerTxt);
      this._FertilizerTxt.text = LanguageMgr.GetTranslation("ddt.fram.helperItem.Text");
      PositionUtils.setPos(this._FertilizerTxt, "farm.helper.SeedTxtPos");
      this._FertilizerNumTxt = ComponentFactory.Instance.creatComponentByStylename("farm.helper.SeedNumTxt");
      this.addChild(this._FertilizerNumTxt);
      PositionUtils.setPos(this._FertilizerNumTxt, "farm.helper.SeedTxtNumPos");
      this._btnIsAuto = ComponentFactory.Instance.creatComponentByStylename("helperItem.isAutoBtn");
      this.addChild(this._btnIsAuto);
      this._light = ComponentFactory.Instance.creatComponentByStylename("farm.helperListItem.light");
      this.addChild(this._light);
      this._light.mouseChildren = this._light.mouseEnabled = this._light.visible = false;
      this._txtIsAutoArray = [LanguageMgr.GetTranslation("ddt.farm.helperList.txtStart"), LanguageMgr.GetTranslation("ddt.farm.helperList.txtStop")];
      this._selectTipMsg = LanguageMgr.GetTranslation("ddt.fram.helperItem.Text");
      this.setSeedPanelData();
      this.setFertilizerPanelData();
      this.initEvent();
    }
  }

  set index(param1: number) {
    param1 |= 0;
    this._index = param1;
  }

  initEvent(): void {
    this._btnIsAuto.addEventListener(MouseEvent.CLICK, $m(this, "__isAutoClick"));
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOverHandler"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOutHandler"));
  }

  __cbxSeedChange(param1: ListItemEvent): void {
    if (this._cbxSeed.textField.text == this._selectTipMsg) {
      return;
    }
    if (!this.__seedItemClickCheck()) {
      this._cbxSeed.textField.text = this._selectTipMsg;
    }
  }

  __fertilizerChange(param1: ListItemEvent): void {
    if (this._cbxFertilizer.textField.text == this._selectTipMsg) {
      return;
    }
    if (!this.__fertilizerItemClickCheck()) {
      this._cbxFertilizer.textField.text = this._selectTipMsg;
    }
  }

  __mouseOverHandler(param1: MouseEvent): void {
    this._light.visible = true;
  }

  __mouseOutHandler(param1: MouseEvent): void {
    this._light.visible = this._isSelected;
  }

  isSelelct(param1: boolean): void {
    if (this._light) {
      this._light.visible = this._isSelected = param1;
    }
  }

  getCellValue(): any {
    return this._fieldVO;
  }

  set btnState(param1: boolean) {
    this._btnState = param1;
  }

  get btnState(): boolean {
    return this._btnState;
  }

  get currentFertilizer(): string {
    return this._FertilizerTxt.text;
  }

  get currentFertilizerNum(): number {
    return int(this._FertilizerNumTxt.text);
  }

  get currentSeed(): string {
    return this._SeedTxt.text;
  }

  get currentSeedNum(): number {
    return int(this._SeedNumTxt.text);
  }

  get currentfindIndex(): number {
    return int(this._fieldIndex.text) - 1;
  }

  get currentFieldID(): number {
    return this._fieldVO.fieldID;
  }

  setCellValue(param1: any): void {
    if (param1) {
      this._fieldVO = param1;
      this._fieldIndex.text = String(this._fieldVO.fieldID + 1);
      if (this._SeedTxt && this._FertilizerTxt) {
        if (this._fieldVO.autoSeedID == 0) {
          this._SeedTxt.text = this._selectTipMsg;
          this._SeedNumTxt.text = this._fieldVO.autoSeedIDCount.toString();
        }
        else {
          this._SeedTxt.text = ItemManager.Instance.getTemplateById(this._fieldVO.autoSeedID).Name;
          this._SeedNumTxt.text = this._fieldVO.autoSeedIDCount.toString();
        }
        if (this._fieldVO.autoFertilizerID == 0) {
          this._FertilizerTxt.text = this._selectTipMsg;
          this._FertilizerNumTxt.text = this._fieldVO.autoFertilizerCount.toString();
        }
        else {
          this._FertilizerTxt.text = ItemManager.Instance.getTemplateById(this._fieldVO.autoFertilizerID).Name;
          this._FertilizerNumTxt.text = this._fieldVO.autoFertilizerCount.toString();
        }
        this.btnState = !this._fieldVO.isAutomatic;
        if (this._fieldVO.isAutomatic) {
          this._currentFrame = 2;
          this._btnIsAuto.enable = false;
          this._itemBG.filters = ComponentFactory.Instance.creatFilters("grayFilter");
          this._itemBG.setFrame(1);
        }
        else {
          this._currentFrame = 1;
          this._btnIsAuto.enable = true;
          this._itemBG.filters = ComponentFactory.Instance.creatFilters("lightFilter");
          this._itemBG.setFrame(1);
        }
      }
    }
  }

  setDropListClickable(param1: boolean): void {
    this._cbxSeed.enable = param1;
    this._cbxFertilizer.enable = param1;
  }

  setSeedPanelData(): void {
    var _loc4_: ShopItemInfo = null;
    this._seedInfos = new Dictionary();
    this._cbxSeed.beginChanges();
    var _loc1_: VectorListModel = this._cbxSeed.listPanel.vectorListModel;
    _loc1_.clear();
    _loc1_.append(this._selectTipMsg);
    var _loc2_: ShopItemInfo[] = ShopManager.Instance.getValidGoodByType(ShopType.FARM_SEED_TYPE);
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      _loc4_ = _loc2_[_loc3_];
      this._seedInfos.set(_loc4_.TemplateInfo.Name, _loc4_.TemplateInfo.TemplateID);
      _loc1_.append(_loc4_.TemplateInfo.Name);
      _loc3_++;
    }
    this._cbxSeed.commitChanges();
  }

  setFertilizerPanelData(): void {
    var _loc4_: ShopItemInfo = null;
    this._fertilizerInfos = new Dictionary();
    this._cbxFertilizer.beginChanges();
    var _loc1_: VectorListModel = this._cbxFertilizer.listPanel.vectorListModel;
    _loc1_.clear();
    _loc1_.append(this._selectTipMsg);
    var _loc2_: ShopItemInfo[] = ShopManager.Instance.getValidGoodByType(ShopType.FARM_MANURE_TYPE);
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      _loc4_ = _loc2_[_loc3_];
      this._fertilizerInfos.set(_loc4_.TemplateInfo.Name, _loc4_.TemplateInfo.TemplateID);
      _loc1_.append(_loc4_.TemplateInfo.Name);
      _loc3_++;
    }
    this._cbxFertilizer.commitChanges();
  }

  __seedCheck(): boolean {
    var _loc2_: number = 0;
    var _loc3_: any[] = null;
    var _loc4_: InventoryItemInfo = null;
    var _loc1_: boolean = true;
    if (this._seedInfos.hasOwnProperty(this._SeedTxt.text)) {
      _loc2_ = int(this._seedInfos.get(this._SeedTxt.text));
      _loc3_ = PlayerManager.Instance.Self.getBag(BagInfo.FARM).findItems(EquipType.SEED);
      for (_loc4_ of $each(_loc3_)) {
        if (_loc4_.TemplateID == _loc2_) {
          if (_loc4_.Count > 0) {
            _loc1_ = true;
          }
          break;
        }
      }
    }
    return _loc1_;
  }

  set findNumState(param1: Function) {
    this._findNumState = param1;
  }

  __seedItemClickCheck(): boolean {
    var _loc2_: number = 0;
    var _loc3_: any[] = null;
    var _loc4_: InventoryItemInfo = null;
    var _loc1_: boolean = false;
    if (this._seedInfos.hasOwnProperty(this._SeedTxt.text)) {
      _loc2_ = int(this._seedInfos.get(this._SeedTxt.text));
      _loc3_ = PlayerManager.Instance.Self.getBag(BagInfo.FARM).findItems(EquipType.SEED);
      for (_loc4_ of $each(_loc3_)) {
        if (_loc4_.TemplateID == _loc2_) {
          if (_loc4_.Count > 0) {
            _loc1_ = true;
          }
          break;
        }
      }
      if (!_loc1_) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.farm.helperItem.selectSeedFail"));
      }
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.farm.helperItem.pleaseSelectSeed"));
    }
    return _loc1_;
  }

  __fertilizerItemClickCheck(): boolean {
    var _loc2_: number = 0;
    var _loc3_: any[] = null;
    var _loc4_: InventoryItemInfo = null;
    var _loc1_: boolean = false;
    if (this._fertilizerInfos.hasOwnProperty(this._cbxFertilizer.textField.text)) {
      _loc2_ = int(this._fertilizerInfos.get(this._cbxFertilizer.textField.text));
      _loc3_ = PlayerManager.Instance.Self.getBag(BagInfo.FARM).findItems(EquipType.MANURE);
      for (_loc4_ of $each(_loc3_)) {
        if (_loc4_.TemplateID == _loc2_) {
          if (_loc4_.Count > 0) {
            _loc1_ = true;
          }
          break;
        }
      }
      if (!_loc1_) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.farm.helperItem.selectFertilizerFail"));
      }
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.farm.helperItem.pleaseSelectSeedI"));
    }
    return _loc1_;
  }

  __isAutoClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._helperSetView = ComponentFactory.Instance.creatComponentByStylename("farm.helperSetView.helper");
    this._helperSetView.helperSetViewSelectResult = $m(this, "__helperSetViewSelect");
    this._helperSetView.update(this._SeedTxt, this._SeedNumTxt, this._FertilizerTxt, this._FertilizerNumTxt);
    this._helperSetView.findNumState = this._findNumState;
    this._helperSetView.show();
  }

  __helperSetViewSelect(param1: any): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: ItemTemplateInfo = null;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: ItemTemplateInfo = null;
    if (param1.isSeed) {
      _loc2_ = int(param1.seedId);
      _loc3_ = int(param1.seedNum);
      _loc4_ = ItemManager.Instance.getTemplateById(_loc2_);
      this._SeedTxt.text = _loc4_.Name;
      this._SeedNumTxt.text = _loc3_.toString();
    }
    else {
      this._SeedTxt.text = this._selectTipMsg;
      this._SeedNumTxt.text = "0";
    }
    if (param1.isManure) {
      _loc5_ = int(param1.manureId);
      _loc6_ = int(param1.manureNum);
      _loc7_ = ItemManager.Instance.getTemplateById(_loc5_);
      this._FertilizerTxt.text = _loc7_.Name;
      this._FertilizerNumTxt.text = _loc6_.toString();
    }
    else {
      this._FertilizerTxt.text = this._selectTipMsg;
      this._FertilizerNumTxt.text = "0";
    }
  }

  get getSetViewItemData(): any {
    var _loc1_: any = null;
    if (this._helperSetView) {
      _loc1_ = {};
      _loc1_.currentSeedText = this._helperSetView.getTxtId1;
      _loc1_.currentSeedNum = this._helperSetView.getTxtNum1;
      _loc1_.currentFertilizerText = this._helperSetView.getTxtId2;
      _loc1_.currentFertilizerNum = this._helperSetView.getTxtNum2;
    }
    return _loc1_;
  }

  get getItemData(): any {
    var _loc6_: ShopItemInfo = null;
    var _loc7_: ShopItemInfo = null;
    var _loc1_: ShopItemInfo[] = ShopManager.Instance.getValidGoodByType(ShopType.FARM_SEED_TYPE);
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_.length) {
      _loc6_ = _loc1_[_loc2_];
      this._seedInfos.set(_loc6_.TemplateInfo.Name, _loc6_.TemplateInfo.TemplateID);
      _loc2_++;
    }
    var _loc3_: ShopItemInfo[] = ShopManager.Instance.getValidGoodByType(ShopType.FARM_MANURE_TYPE);
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_.length) {
      _loc7_ = _loc3_[_loc4_];
      this._fertilizerInfos.set(_loc7_.TemplateInfo.Name, _loc7_.TemplateInfo.TemplateID);
      _loc4_++;
    }
    var _loc5_: any = {};
    _loc5_.currentfindIndex = this.currentfindIndex;
    if (this.currentSeed == this._selectTipMsg) {
      _loc5_.currentSeedText = 0;
    }
    else {
      _loc5_.currentSeedText = this._seedInfos.get(this.currentSeed);
    }
    if (this.currentFertilizer == this._selectTipMsg) {
      _loc5_.currentFertilizerText = 0;
    }
    else {
      _loc5_.currentFertilizerText = this._fertilizerInfos.get(this.currentFertilizer);
    }
    _loc5_.currentSeedNum = this.currentSeedNum;
    _loc5_.autoFertilizerNum = this.currentFertilizerNum;
    return _loc5_;
  }

  onKeyStart(): boolean {
    if (!this._fieldVO.isDig) {
      return false;
    }
    if (this._state == 0 || !this.btnState || !this.__seedCheck()) {
      return false;
    }
    var _loc1_: number = int(this._fieldIndex.text) - 1;
    var _loc2_: number = 0;
    if (this._SeedTxt.text != this._selectTipMsg && this._seedInfos.hasOwnProperty(this._SeedTxt.text)) {
      _loc2_ = int(this._seedInfos.get(this._SeedTxt.text));
    }
    var _loc3_: number = 0;
    if (this._fertilizerInfos.hasOwnProperty(this._FertilizerTxt.text)) {
      _loc3_ = int(this._fertilizerInfos.get(this._FertilizerTxt.text));
    }
    if (_loc2_ > 0) {
      return true;
    }
    return true;
  }

  onKeyStop(): boolean {
    if (!this._fieldVO.isDig) {
      return false;
    }
    if (this._state == 0 || this.btnState) {
      return false;
    }
    var _loc1_: number = int(this._fieldIndex.text) - 1;
    var _loc2_: number = 0;
    if (this._seedInfos.hasOwnProperty(this._SeedTxt.text)) {
      _loc2_ = int(this._seedInfos.get(this._SeedTxt.text));
    }
    var _loc3_: number = 0;
    if (this._fertilizerInfos.hasOwnProperty(this._FertilizerTxt.text)) {
      _loc3_ = int(this._fertilizerInfos.get(this._FertilizerTxt.text));
    }
    return true;
  }

  removeEvent(): void {
    if (this._btnIsAuto) {
      this._btnIsAuto.removeEventListener(MouseEvent.CLICK, $m(this, "__isAutoClick"));
    }
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOverHandler"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOutHandler"));
    if (this._cbxSeed) {
      this._cbxSeed.listPanel.list.removeEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__cbxSeedChange"));
    }
    if (this._cbxFertilizer) {
      this._cbxFertilizer.listPanel.list.removeEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__fertilizerChange"));
    }
  }

  dispose(): void {
    this.removeEvent();
    if (this._itemBG) {
      ObjectUtils.disposeObject(this._itemBG);
    }
    this._itemBG = null;
    if (this._fieldIndex) {
      ObjectUtils.disposeObject(this._fieldIndex);
    }
    this._fieldIndex = null;
    if (this._cbxSeed) {
      this._cbxSeed.dispose();
    }
    this._cbxSeed = null;
    if (this._cbxFertilizer) {
      this._cbxFertilizer.dispose();
    }
    this._cbxFertilizer = null;
    if (this._btnIsAuto) {
      ObjectUtils.disposeObject(this._btnIsAuto);
    }
    this._btnIsAuto = null;
    ObjectUtils.disposeAllChildren(this);
    this._findNumState = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(HelperItem, "farm.viewx.helper.HelperItem", {
  fields(this: HelperItem) {
    this._itemBG ??= null;
    this._fieldVO ??= null;
    this._fieldIndex ??= null;
    this._SeedTxt ??= null;
    this._SeedNumTxt ??= null;
    this._FertilizerTxt ??= null;
    this._FertilizerNumTxt ??= null;
    this._cbxSeed ??= null;
    this._cbxFertilizer ??= null;
    this._btnIsAuto ??= null;
    this._light ??= null;
    this._seedInfos ??= null;
    this._fertilizerInfos ??= null;
    this._txtIsAutoArray ??= null;
    this._selectTipMsg ??= null;
    this._isAutoFunction ??= null;
    this._btnState ??= false;
    this._currentFrame ??= 0;
    this._index ??= 0;
    this._isSelected ??= false;
    this._state ??= 0;
    this._findNumState ??= null;
    this._helperSetView ??= null;
  },
  describe: "v:_isAutoFunction:Function;a:index:int:writeonly;a:btnState:Boolean:readwrite;a:currentFertilizer:String:readonly;a:currentFertilizerNum:int:readonly;a:currentSeed:String:readonly;a:currentSeedNum:int:readonly;a:currentfindIndex:int:readonly;a:currentFieldID:int:readonly;a:findNumState:Function:writeonly;a:getSetViewItemData:Object:readonly;a:getItemData:Object:readonly",
});
