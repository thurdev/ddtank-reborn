// Gerado de `shop/view/ShopLeftView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ShopLeftViewPropCollection } from "./ShopLeftViewPropCollection";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { RoomCharacter } from "../../ddt/view/character/RoomCharacter";
import { CharactoryFactory } from "../../ddt/view/character/CharactoryFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ShopEvent } from "../ShopEvent";
import { ShopCarItemInfo } from "../../ddt/data/goods/ShopCarItemInfo";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { ShopCartItem } from "./ShopCartItem";
import { EquipType } from "../../ddt/data/EquipType";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ColorEditor } from "../../ddt/view/ColorEditor";
import { ShopPlayerCell } from "./ShopPlayerCell";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { ShopCheckOutView } from "./ShopCheckOutView";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { getTimer } from "@ddt/flash/utils/functions";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ShopManager } from "../../ddt/manager/ShopManager";
import type { ShopController } from "../ShopController";
import type { ShopModel } from "../ShopModel";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";

export class ShopLeftView extends Sprite {
  declare _controller: ShopController;
  declare _model: ShopModel;
  declare prop: ShopLeftViewPropCollection;
  declare latestRandom: number;

  static readonly SHOW_CART: number = 1;
  static readonly SHOW_COLOR: number = 1;
  static readonly SHOW_DRESS: number = 0;
  static readonly SHOW_WEALTH: number = 0;
  static readonly COLOR: number = 1;
  static readonly SKIN: number = 2;
  static readonly MALE: number = 1;
  static readonly FEMALE: number = 2;

  constructor() {
    super();
    $init(this);
    this.prop = new ShopLeftViewPropCollection();
    this.prop.setup();
    this.prop.addChildrenTo(this);
  }

  adjustBottomView(param1: number): void {
    param1 >>>= 0;
    this.prop.middlePanelBg.setFrame(param1 + 1);
    this.prop.panelBtnGroup.selectIndex = param1;
    if (param1 == ShopLeftView.SHOW_WEALTH) {
      this.prop.purchaseView.visible = true;
      this.prop.colorEditor.visible = false;
    }
    if (param1 == ShopLeftView.SHOW_COLOR) {
      this.prop.purchaseView.visible = false;
      this.prop.colorEditor.visible = true;
      this.__updateColorEditor();
    }
  }

  getColorEditorVisble(): boolean {
    return this.prop.colorEditor.visible;
  }

  adjustUpperView(param1: number): void {
    param1 >>>= 0;
    this.prop.topBtnGroup.selectIndex = param1;
    if (param1 == ShopLeftView.SHOW_DRESS) {
      if (this.prop.middlePanelBg.getFrame == ShopLeftView.SHOW_WEALTH + 1) {
        this.prop.purchaseView.visible = true;
      }
      this.prop.dressView.visible = true;
      this.prop.cartScroll.visible = false;
    }
    if (param1 == ShopLeftView.SHOW_CART) {
      ObjectUtils.modifyVisibility(true, this.prop.cartScroll);
      ObjectUtils.modifyVisibility(false, this.prop.dressView);
      this.adjustBottomView(ShopLeftView.SHOW_WEALTH);
    }
  }

  refreshCharater(): void {
    if (!this.prop.maleCharacter) {
      this.prop.maleCharacter = $as(CharactoryFactory.createCharacter(this._model.manModelInfo, "room"), RoomCharacter);
      this.prop.maleCharacter.show(false, -1);
      this.prop.maleCharacter.showGun = false;
      PositionUtils.setPos(this.prop.maleCharacter, "shop.PlayerCharacterPos");
      this.prop.dressView.addChild(this.prop.maleCharacter);
    }
    if (!this.prop.femaleCharacter) {
      this.prop.femaleCharacter = $as(CharactoryFactory.createCharacter(this._model.womanModelInfo, "room"), RoomCharacter);
      this.prop.femaleCharacter.show(false, -1);
      this.prop.femaleCharacter.showGun = false;
      PositionUtils.setPos(this.prop.femaleCharacter, "shop.PlayerCharacterPos");
      this.prop.dressView.addChild(this.prop.femaleCharacter);
    }
    this.__fittingSexChanged();
  }

  setup(param1: ShopController, param2: ShopModel): void {
    this._controller = param1;
    this._model = param2;
    this.initEvent();
    this.refreshCharater();
  }

  __addCarEquip(param1: ShopEvent): void {
    this.addCarEquip($as(param1.param, ShopCarItemInfo));
  }

  __clearClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._controller.revertToDefault();
  }

  __clearLastClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._model.removeLatestItem();
    this.__fittingSexChanged();
  }

  __conditionChange(param1: Event): void {
    this._controller.updateCost();
  }

  __deleteItem(param1: Event): void {
    var _loc2_: ShopCartItem = $as(param1.currentTarget, ShopCartItem);
    this._controller.removeFromCar($as(_loc2_.shopItemInfo, ShopCarItemInfo));
    if (this.prop.cartList.contains(_loc2_)) {
      this.prop.cartList.removeChild(_loc2_);
    }
  }

  __addTempEquip(param1: ShopEvent): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc2_: ShopCarItemInfo = $as(param1.param, ShopCarItemInfo);
    if (EquipType.isProp(_loc2_.TemplateInfo)) {
      return;
    }
    if (EquipType.dressAble(_loc2_.TemplateInfo) && _loc2_.CategoryID != EquipType.CHATBALL) {
      _loc3_ = int(EquipType.CategeryIdToPlace(_loc2_.CategoryID)[0]);
      _loc4_ = this._model.getBagItems(_loc3_, true);
      this.prop.playerCells[_loc4_].shopItemInfo = _loc2_;
      _loc2_.place = _loc3_;
      this._model.currentModel.setPartStyle(_loc2_.CategoryID, _loc2_.TemplateInfo.NeedSex, _loc2_.TemplateID, _loc2_.Color);
    }
    this.__updateCar(param1);
    this.updateButtons();
    this.prop.lastItem.shopItemInfo = _loc2_;
    this.__updateColorEditor();
    if (this.prop.panelBtnGroup.selectIndex != 1) {
      if (_loc2_.TemplateInfo.NeedSex == ShopLeftView.MALE) {
        ++this.prop.addedManNewEquip;
      }
      else if (_loc2_.TemplateInfo.NeedSex == ShopLeftView.FEMALE) {
        ++this.prop.addedWomanNewEquip;
      }
    }
  }

  __fittingSexChanged(param1: ShopEvent = null): void {
    var _loc3_: ShopCarItemInfo = null;
    var _loc4_: any[] = null;
    var _loc5_: number = 0;
    var _loc6_: ShopEvent = null;
    this.prop.femaleCharacter.visible = !!this._model.fittingSex ? Boolean(Boolean(false)) : Boolean(Boolean(true));
    this.prop.maleCharacter.visible = !!this._model.fittingSex ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    this.prop.muteLock = true;
    this.prop.cbHideGlasses.selected = this._model.currentModel.getGlassHide();
    this.prop.cbHideHat.selected = this._model.currentModel.getHatHide();
    this.prop.cbHideSuit.selected = this._model.currentModel.getSuitesHide();
    this.prop.cbHideWings.selected = this._model.currentModel.wingHide;
    this.prop.muteLock = false;
    var _loc2_: number = 0;
    while (_loc2_ < this.prop.playerCells.length) {
      _loc5_ = this._model.getBagItems(_loc2_);
      if (this._model.currentModel.Bag.items.get(_loc5_)) {
        this.prop.playerCells[_loc2_].info = this._model.currentModel.Bag.items.get(_loc5_);
        this.prop.playerCells[_loc2_].locked = true;
      }
      else {
        this.prop.playerCells[_loc2_].shopItemInfo = null;
      }
      _loc2_++;
    }
    for (_loc3_ of $each(this._model.currentTempList)) {
      _loc6_ = new ShopEvent("shop", _loc3_);
      this.__addTempEquip(_loc6_);
    }
    this.updateButtons();
    _loc4_ = this._model.currentTempList;
    if (_loc4_.length > 0) {
      this.prop.lastItem.shopItemInfo = _loc4_[_loc4_.length - 1];
    }
    else {
      this.prop.lastItem.shopItemInfo = null;
    }
  }

  __hideGlassChange(param1: Event): void {
    if (!this.prop.muteLock) {
      SoundManager.instance.play("008");
    }
    this._model.currentModel.setGlassHide(this.prop.cbHideGlasses.selected);
  }

  __hideHatChange(param1: Event): void {
    if (!this.prop.muteLock) {
      SoundManager.instance.play("008");
    }
    this._model.currentModel.setHatHide(this.prop.cbHideHat.selected);
  }

  __hideSuitesChange(param1: Event): void {
    if (!this.prop.muteLock) {
      SoundManager.instance.play("008");
    }
    this._model.currentModel.setSuiteHide(this.prop.cbHideSuit.selected);
  }

  __hideWingClickHandler(param1: Event): void {
    if (!this.prop.muteLock) {
      SoundManager.instance.play("008");
    }
    this._model.currentModel.wingHide = this.prop.cbHideWings.selected;
  }

  __originClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._controller.restoreAllItemsOnBody();
  }

  __panelBtnClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.adjustBottomView(this.prop.panelBtnGroup.selectIndex);
    if (param1.currentTarget == this.prop.panelColorBtn) {
      this.prop.colorEffet.stop();
    }
    this.__update(null);
  }

  __propertyChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get(PlayerInfo.MONEY) || param1.changedProperties.get(PlayerInfo.GIFT) || param1.changedProperties.get(PlayerInfo.MEDAL)) {
      this.prop.playerMoneyTxt.text = String(this._model.Self.Money);
      this.prop.playerGiftTxt.text = String(this._model.Self.Gift);
      this.prop.playerMedalTxt.text = this._model.Self.medal.toString();
    }
  }

  __removeCarEquip(param1: ShopEvent): void {
    var _loc3_: ShopCartItem = null;
    var _loc2_: ShopCarItemInfo = $as(param1.param, ShopCarItemInfo);
    var _loc4_: number = 0;
    while (this.prop.cartList.numChildren > 0) {
      _loc3_ = $as(this.prop.cartList.getChildAt(_loc4_), ShopCartItem);
      if (_loc3_.shopItemInfo == _loc2_) {
        break;
      }
      _loc4_++;
    }
    if (_loc3_) {
      _loc3_.removeEventListener(ShopCartItem.DELETE_ITEM, $m(this, "__deleteItem"));
      this.prop.cartList.removeChild(_loc3_);
    }
    this.prop.cartScroll.invalidateViewport();
  }

  __selectedColorChanged(param1: any): void {
    var _loc2_: any = new Object();
    if (this.prop.colorEditor.selectedType == ShopLeftView.COLOR) {
      this.setColorLayer(this.prop.colorEditor.selectedColor);
      _loc2_.color = this.prop.colorEditor.selectedColor;
    }
    else {
      this.setSkinColor(String(this.prop.colorEditor.selectedSkin));
      _loc2_.color = this.prop.colorEditor.selectedSkin;
    }
    _loc2_.item = this.prop.lastItem.shopItemInfo;
    _loc2_.type = this.prop.colorEditor.selectedType;
    this.dispatchEvent(new ShopEvent(ShopEvent.COLOR_SELECTED, _loc2_));
  }

  __topBtnClick(param1: MouseEvent = null): void {
    SoundManager.instance.play("008");
    this.adjustUpperView(this.prop.topBtnGroup.selectIndex);
  }

  __update(param1: ShopEvent): void {
    this.prop.leftMoneyPanelBuyBtn.enable = this._model.allItemsCount > 0;
    this.prop.purchaseBtn.enable = this._model.allItemsCount > 0;
    if (this.prop.purchaseBtn.enable) {
      this.prop.purchaseEffet.play();
    }
    else {
      this.prop.purchaseEffet.stop();
    }
    this.prop.presentBtn.enable = this._model.allItemsCount > 0;
    if (this.prop.presentBtn.enable) {
      this.prop.presentEffet.play();
    }
    else {
      this.prop.presentEffet.stop();
    }
    this.prop.costMedalTxt.setTextFormat(ComponentFactory.Instance.model.getSet("shop.DigitTF"));
    this.prop.costMoneyTxt.setTextFormat(ComponentFactory.Instance.model.getSet("shop.DigitTF"));
    this.prop.costGiftTxt.setTextFormat(ComponentFactory.Instance.model.getSet("shop.DigitTF"));
    this.prop.costMedalTxt.text = String(this._model.totalMedal);
    this.prop.costMoneyTxt.text = String(this._model.totalMoney);
    this.prop.costGiftTxt.text = String(this._model.totalGift);
    this.prop.currentCountTxt.text = String(this._model.allItemsCount);
    if (this._model.totalMedal > this._model.Self.medal) {
      this.prop.costMedalTxt.setTextFormat(ComponentFactory.Instance.model.getSet("shop.DigitWarningTF"));
    }
    if (this._model.totalMoney > this._model.Self.Money) {
      this.prop.costMoneyTxt.setTextFormat(ComponentFactory.Instance.model.getSet("shop.DigitWarningTF"));
    }
    if (this._model.totalGift > this._model.Self.Gift) {
      this.prop.costGiftTxt.setTextFormat(ComponentFactory.Instance.model.getSet("shop.DigitWarningTF"));
    }
  }

  __updateColorEditor(param1: ShopEvent = null): void {
    this.prop.colorEditor.skinEditable = false;
    if (this._model.canChangSkin()) {
      this.prop.colorEditor.selectedType = ShopLeftView.SKIN;
      if (this.prop.lastItem.shopItemInfo && this.prop.lastItem.shopItemInfo.CategoryID == EquipType.FACE) {
        this.prop.colorEditor.skinEditable = true;
      }
      this.setSkinColor(this._model.currentSkin);
      this.prop.colorEditor.editSkin(this.prop.colorEditor.selectedSkin);
    }
    else {
      this.prop.colorEditor.skinEditable = false;
      this.prop.colorEditor.resetSkin();
    }
    if (this.prop.lastItem.shopItemInfo && EquipType.isEditable(this.prop.lastItem.shopItemInfo.TemplateInfo)) {
      this.prop.colorEditor.selectedType = ShopLeftView.COLOR;
      this.prop.colorEditor.colorEditable = true;
      this.prop.colorEditor.editColor(int(this.prop.lastItem.shopItemInfo.colorValue));
    }
    else {
      this.prop.colorEditor.colorEditable = false;
    }
  }

  addCarEquip(param1: ShopCarItemInfo): void {
    var _loc2_: ShopCartItem = new ShopCartItem();
    _loc2_.shopItemInfo = param1;
    this.prop.cartList.addChild(_loc2_);
    _loc2_.addEventListener(ShopCartItem.DELETE_ITEM, $m(this, "__deleteItem"));
    _loc2_.addEventListener(ShopCartItem.CONDITION_CHANGE, $m(this, "__conditionChange"));
    this.prop.cartScroll.invalidateViewport(true);
  }

  checkShiner(param1: Event = null): void {
    if (this.prop.topBtnGroup.selectIndex == ShopLeftView.SHOW_DRESS && (this.prop.colorEditor.colorEditable || this.prop.colorEditor.skinEditable) && this.prop.lastItem.info != null) {
      this.prop.panelColorBtn.enable = true;
      if (this.prop.panelBtnGroup.selectIndex == ShopLeftView.SHOW_WEALTH && this.prop.canShine) {
        this.prop.colorEffet.play();
        this.prop.canShine = false;
      }
    }
    else {
      this.prop.panelColorBtn.enable = false;
      this.prop.colorEffet.stop();
    }
  }

  initEvent(): void {
    this.addEventListener(Event.ENTER_FRAME, $m(this, "checkShiner"));
    this.prop.colorEditor.addEventListener(Event.CHANGE, $m(this, "__selectedColorChanged"));
    this.prop.colorEditor.addEventListener(ColorEditor.REDUCTIVE_COLOR, $m(this, "__reductiveColor"));
    this.prop.lastItem.addEventListener(ShopEvent.ITEMINFO_CHANGE, $m(this, "__updateColorEditor"));
    this.prop.dressBtn.addEventListener(MouseEvent.CLICK, $m(this, "__topBtnClick"));
    this.prop.cartBtn.addEventListener(MouseEvent.CLICK, $m(this, "__topBtnClick"));
    this.prop.btnClearEquip.addEventListener(MouseEvent.CLICK, $m(this, "__clearClick"));
    this.prop.btnClearLastEquip.addEventListener(MouseEvent.CLICK, $m(this, "__clearLastClick"));
    this.prop.btnOriginEquip.addEventListener(MouseEvent.CLICK, $m(this, "__originClick"));
    this.prop.cbHideHat.addEventListener(Event.SELECT, $m(this, "__hideHatChange"));
    this.prop.cbHideGlasses.addEventListener(Event.SELECT, $m(this, "__hideGlassChange"));
    this.prop.cbHideSuit.addEventListener(Event.SELECT, $m(this, "__hideSuitesChange"));
    this.prop.cbHideWings.addEventListener(Event.SELECT, $m(this, "__hideWingClickHandler"));
    this._model.addEventListener(ShopEvent.ADD_TEMP_EQUIP, $m(this, "__addTempEquip"));
    this._model.addEventListener(ShopEvent.COST_UPDATE, $m(this, "__update"));
    this._model.addEventListener(ShopEvent.ADD_CAR_EQUIP, $m(this, "__addCarEquip"));
    this._model.addEventListener(ShopEvent.FITTINGMODEL_CHANGE, $m(this, "__fittingSexChanged"));
    this._model.addEventListener(ShopEvent.REMOVE_CAR_EQUIP, $m(this, "__removeCarEquip"));
    this._model.addEventListener(ShopEvent.SELECTEDEQUIP_CHANGE, $m(this, "__selectedEquipChange"));
    this._model.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
    this._model.addEventListener(ShopEvent.REMOVE_TEMP_EQUIP, $m(this, "__removeTempEquip"));
    this.prop.lastItem.addEventListener(ShopEvent.ITEMINFO_CHANGE, $m(this, "__itemInfoChange"));
    this.prop.panelCartBtn.addEventListener(MouseEvent.CLICK, $m(this, "__panelBtnClickHandler"));
    this.prop.panelColorBtn.addEventListener(MouseEvent.CLICK, $m(this, "__panelBtnClickHandler"));
    this.prop.presentBtn.addEventListener(MouseEvent.CLICK, $m(this, "__presentClick"));
    this.prop.purchaseBtn.addEventListener(MouseEvent.CLICK, $m(this, "__purchaseClick"));
    this.prop.leftMoneyPanelBuyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__purchaseClick"));
    this.prop.randomBtn.addEventListener(MouseEvent.CLICK, $m(this, "__random"));
    this.prop.saveFigureBtn.addEventListener(MouseEvent.CLICK, $m(this, "__saveFigureClick"));
    this._model.addEventListener(ShopEvent.UPDATE_CAR, $m(this, "__updateCar"));
    var _loc1_: number = 0;
    while (_loc1_ < this.prop.playerCells.length) {
      this.prop.playerCells[_loc1_].addEventListener(MouseEvent.CLICK, $m(this, "__cellClick"));
      _loc1_++;
    }
  }

  __cellClick(param1: MouseEvent): void {
    var _loc2_: ShopPlayerCell = $as(param1.currentTarget, ShopPlayerCell);
    if (_loc2_.locked) {
      return;
    }
    this._controller.setSelectedEquip(_loc2_.shopItemInfo);
    this.prop.lastItem.shopItemInfo = _loc2_.shopItemInfo;
  }

  __updateCar(param1: ShopEvent): void {
    var _loc5_: ShopCartItem = null;
    var _loc7_: number = 0;
    var _loc2_: ShopCarItemInfo = $as(param1.param, ShopCarItemInfo);
    var _loc3_: any[] = this._model.allItems;
    var _loc4_: any[] = new Array();
    var _loc6_: number = 0;
    while (_loc6_ < this.prop.cartList.numChildren) {
      _loc5_ = $as(this.prop.cartList.getChildAt(_loc6_), ShopCartItem);
      _loc4_.push(_loc5_.shopItemInfo);
      _loc6_++;
    }
    if (_loc4_.length < _loc3_.length) {
      this.addCarEquip(_loc2_);
    }
    else if (_loc4_.length == _loc3_.length) {
      _loc7_ = 0;
      while (_loc7_ < _loc4_.length) {
        if (_loc3_.indexOf(_loc4_[_loc7_]) < 0) {
          ($as(this.prop.cartList.getChildAt(_loc7_), ShopCartItem)).shopItemInfo = _loc2_;
          break;
        }
        _loc7_++;
      }
    }
    else if (_loc4_.length > _loc3_.length) {
      _loc7_ = 0;
      while (_loc7_ < _loc4_.length) {
        if (_loc3_.indexOf(_loc4_[_loc7_]) < 0) {
          _loc6_ = 0;
          while (_loc6_ < this.prop.cartList.numChildren) {
            _loc5_ = $as(this.prop.cartList.getChildAt(_loc6_), ShopCartItem);
            if (_loc5_.shopItemInfo == _loc4_[_loc7_]) {
              _loc5_.removeEventListener(ShopCartItem.DELETE_ITEM, $m(this, "__deleteItem"));
              _loc5_.removeEventListener(ShopCartItem.CONDITION_CHANGE, $m(this, "__conditionChange"));
              _loc5_.dispose();
              break;
            }
            _loc6_++;
          }
        }
        _loc7_++;
      }
    }
    this.prop.cartScroll.invalidateViewport();
  }

  removeEvents(): void {
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "checkShiner"));
    this.prop.colorEditor.removeEventListener(Event.CHANGE, $m(this, "__selectedColorChanged"));
    this.prop.colorEditor.removeEventListener(ColorEditor.REDUCTIVE_COLOR, $m(this, "__reductiveColor"));
    this.prop.lastItem.removeEventListener(ShopEvent.ITEMINFO_CHANGE, $m(this, "__updateColorEditor"));
    this.prop.dressBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__topBtnClick"));
    this.prop.cartBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__topBtnClick"));
    this.prop.btnClearEquip.removeEventListener(MouseEvent.CLICK, $m(this, "__clearClick"));
    this.prop.btnClearLastEquip.removeEventListener(MouseEvent.CLICK, $m(this, "__clearLastClick"));
    this.prop.btnOriginEquip.removeEventListener(MouseEvent.CLICK, $m(this, "__originClick"));
    this.prop.cbHideHat.removeEventListener(Event.SELECT, $m(this, "__hideHatChange"));
    this.prop.cbHideGlasses.removeEventListener(Event.SELECT, $m(this, "__hideGlassChange"));
    this.prop.cbHideSuit.removeEventListener(Event.SELECT, $m(this, "__hideSuitesChange"));
    this.prop.cbHideWings.removeEventListener(Event.SELECT, $m(this, "__hideWingClickHandler"));
    this._model.removeEventListener(ShopEvent.ADD_TEMP_EQUIP, $m(this, "__addTempEquip"));
    this._model.removeEventListener(ShopEvent.COST_UPDATE, $m(this, "__update"));
    this._model.removeEventListener(ShopEvent.ADD_CAR_EQUIP, $m(this, "__addCarEquip"));
    this._model.removeEventListener(ShopEvent.FITTINGMODEL_CHANGE, $m(this, "__fittingSexChanged"));
    this._model.removeEventListener(ShopEvent.REMOVE_CAR_EQUIP, $m(this, "__removeCarEquip"));
    this._model.removeEventListener(ShopEvent.SELECTEDEQUIP_CHANGE, $m(this, "__selectedEquipChange"));
    this._model.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
    this._model.removeEventListener(ShopEvent.REMOVE_TEMP_EQUIP, $m(this, "__removeTempEquip"));
    this.prop.lastItem.removeEventListener(ShopEvent.ITEMINFO_CHANGE, $m(this, "__itemInfoChange"));
    this.prop.panelCartBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__panelBtnClickHandler"));
    this.prop.panelColorBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__panelBtnClickHandler"));
    this.prop.presentBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__presentClick"));
    this.prop.purchaseBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__purchaseClick"));
    this.prop.leftMoneyPanelBuyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__purchaseClick"));
    this.prop.saveFigureBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__saveFigureClick"));
    this._model.removeEventListener(ShopEvent.UPDATE_CAR, $m(this, "__updateCar"));
    this.prop.randomBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__random"));
  }

  __purchaseClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if ((this._model.totalMoney > 0 || this._model.totalGift > 0 || this._model.totalMedal > 0) && PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    this.prop.checkOutPanel.setup(this._controller, this._model, this._model.allItems, ShopCheckOutView.PURCHASE);
    LayerManager.Instance.addToLayer(this.prop.checkOutPanel, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __random(param1: MouseEvent): void {
    if (getTimer() - this.latestRandom < 1500) {
      return;
    }
    this.latestRandom = getTimer();
    this.prop.cbHideGlasses.selected = false;
    this.prop.cbHideHat.selected = false;
    this.prop.cbHideSuit.selected = true;
    this.prop.cbHideWings.selected = false;
    this._controller.model.random();
  }

  __saveFigureClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.prop.checkOutPanel.setup(this._controller, this._model, this._model.currentTempList, ShopCheckOutView.SAVE);
    LayerManager.Instance.addToLayer(this.prop.checkOutPanel, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __presentClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._model.hasFreeItems()) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.ShopIIBtnPanel.message.free"));
      return;
    }
    var _loc2_: any[] = ShopManager.Instance.moneyGoods(this._model.allItems, this._model.Self);
    if (_loc2_.length > 0) {
      this.prop.checkOutPanel.setup(this._controller, this._model, _loc2_, ShopCheckOutView.PRESENT);
      LayerManager.Instance.addToLayer(this.prop.checkOutPanel, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.view.cantPresent"));
    }
  }

  __itemInfoChange(param1: Event): void {
    this.prop.canShine = true;
    this.__updateColorEditor();
  }

  __removeTempEquip(param1: ShopEvent): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: InventoryItemInfo = null;
    var _loc2_: ShopCarItemInfo = $as(param1.param, ShopCarItemInfo);
    if (this.prop.lastItem.shopItemInfo == _loc2_) {
      this.prop.lastItem.shopItemInfo = null;
    }
    this.__updateColorEditor();
    if (_loc2_.TemplateInfo.NeedSex == ShopLeftView.MALE) {
      if (this.prop.addedManNewEquip > 0) {
        --this.prop.addedManNewEquip;
      }
      else {
        this.prop.addedManNewEquip = 0;
      }
    }
    else if (_loc2_.TemplateInfo.NeedSex == ShopLeftView.FEMALE) {
      if (this.prop.addedWomanNewEquip > 0) {
        --this.prop.addedWomanNewEquip;
      }
      else {
        this.prop.addedWomanNewEquip = 0;
      }
    }
    if (param1.model == this._model.currentModel) {
      _loc3_ = _loc2_.place;
      _loc4_ = this._model.getBagItems(_loc3_, true);
      _loc5_ = this._model.currentModel.Bag.items.get(_loc3_);
      if (_loc5_) {
        this.prop.playerCells[_loc4_].info = _loc5_;
        this.prop.playerCells[_loc4_].locked = true;
      }
      else {
        this.prop.playerCells[_loc4_].info = null;
      }
      this.updateButtons();
    }
    this.__updateCar(param1);
  }

  __selectedEquipChange(param1: ShopEvent): void {
    this.prop.lastItem.shopItemInfo = $as(param1.param, ShopCarItemInfo);
    this.updateButtons();
    this.__updateColorEditor();
  }

  setColorLayer(param1: number): void {
    param1 |= 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: any[] = null;
    var _loc2_: ShopCarItemInfo = this.prop.lastItem.shopItemInfo;
    if (_loc2_ && EquipType.isEditable(_loc2_.TemplateInfo) && int(_loc2_.colorValue) != param1) {
      _loc3_ = this.prop.lastItem.editLayer - 1;
      _loc4_ = int(EquipType.CategeryIdToPlace(_loc2_.CategoryID)[0]);
      _loc5_ = _loc2_.Color.split("|");
      _loc5_[_loc3_] = String(param1);
      _loc2_.Color = _loc5_.join("|");
      this.prop.lastItem.setColor(_loc2_.Color);
      this._model.currentModel.setPartColor(_loc2_.CategoryID, _loc2_.Color);
    }
  }

  setSkinColor(param1: string): void {
    var _loc2_: ShopCarItemInfo = this.prop.lastItem.shopItemInfo;
    if (_loc2_ && _loc2_.CategoryID == EquipType.FACE) {
      _loc2_.skin = param1;
    }
    this.prop.lastItem.setSkinColor(param1);
    this._model.currentModel.Skin = param1;
  }

  __reductiveColor(param1: Event): void {
    var _loc2_: ShopCarItemInfo = this.prop.lastItem.shopItemInfo;
    if (this.prop.colorEditor.selectedType == ShopLeftView.COLOR) {
      if (_loc2_ && EquipType.isEditable(_loc2_.TemplateInfo)) {
        _loc2_.Color = "";
        this._model.currentModel.setPartColor(_loc2_.CategoryID, null);
      }
    }
    else {
      _loc2_.skin = "";
      this._model.currentModel.setSkinColor("");
    }
  }

  updateButtons(): void {
    this.prop.saveFigureBtn.enable = this._model.isSelfModel && this._model.currentTempList.length != 0;
    if (this.prop.saveFigureBtn.enable) {
      this.prop.saveFigureEffet.play();
    }
    else {
      this.prop.saveFigureEffet.stop();
    }
    this.prop.btnOriginEquip.enable = this._model.Self.Sex == this._model.fittingSex;
  }

  dispose(): void {
    this.removeEvents();
    this.prop.disposeAllChildrenFrom(this);
    this.prop = null;
    this._controller = null;
    this._model = null;
  }

}
$class(ShopLeftView, "shop.view.ShopLeftView", {
  implements: [Disposeable],
  fields(this: ShopLeftView) {
    this._controller ??= null;
    this._model ??= null;
    this.prop ??= null;
    this.latestRandom = 0;
  },
});
