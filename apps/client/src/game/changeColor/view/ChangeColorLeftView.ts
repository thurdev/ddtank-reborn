// Gerado de `changeColor/view/ChangeColorLeftView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { ColorEditCell } from "./ColorEditCell";
import { ColorEditor } from "../../ddt/view/ColorEditor";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { CharactoryFactory } from "../../ddt/view/character/CharactoryFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { StringHelper } from "../../road7th/utils/StringHelper";
import { EquipType } from "../../ddt/data/EquipType";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { ICharacter } from "../../ddt/view/character/ICharacter";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { ChangeColorModel } from "../ChangeColorModel";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";

export class ChangeColorLeftView extends Sprite {
  declare _bg: DisplayObject;
  declare _charaterBack: ScaleBitmapImage;
  declare _controlBack: DisplayObject;
  declare _title: DisplayObject;
  declare _charater: ICharacter;
  declare _hideHat: SelectedCheckButton;
  declare _hideGlass: SelectedCheckButton;
  declare _hideSuit: SelectedCheckButton;
  declare _hideWing: SelectedCheckButton;
  declare _cell: ColorEditCell;
  declare _colorEditor: ColorEditor;
  declare _model: ChangeColorModel;
  declare _itemChanged: boolean;

  constructor() {
    super();
    $init(this);
  }

  dispose(): void {
    this.removeEvents();
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._charaterBack = null;
    this._controlBack = null;
    this._cell = null;
    this._charater = null;
    this._colorEditor = null;
    this._model = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set model(param1: ChangeColorModel) {
    this._model = param1;
    this.dataUpdate();
  }

  reset(): void {
    if (this._model.currentItem == null) {
      return;
    }
    this.restoreItem();
    this.restoreCharacter();
    this._model.changed = false;
    this._model.currentItem = null;
  }

  setCurrentItem(param1: BagCell): void {
    SoundManager.instance.play("008");
    if (this._cell.bagCell == null && param1.info != null) {
      this._cell.bagCell = param1;
      param1.locked = true;
    }
    else {
      this._model.initColor = null;
      this._model.initSkinColor = null;
      this._cell.bagCell.locked = false;
      this._cell.bagCell = param1;
      param1.locked = true;
    }
    this.updateColorPanel();
  }

  __cellChangedHandler(param1: Event): void {
    if (($as(param1.target, BagCell)).info && this._model.currentItem == null) {
      this._model.currentItem = this._cell.bagCell.itemInfo;
      this.savaItemInfo();
      this.updateCharator();
    }
    else if (($as(param1.target, BagCell)).info == null) {
      this.reset();
    }
    this.updateColorPanel();
  }

  __hideGalssChange(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._model.self.setGlassHide(this._hideGlass.selected);
  }

  __hideHatChange(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._model.self.setHatHide(this._hideHat.selected);
  }

  __hideSuitChange(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._model.self.setSuiteHide(this._hideSuit.selected);
  }

  __hideWingChange(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._model.self.wingHide = this._hideWing.selected;
  }

  __setColor(param1: Event): void {
    if (this._model.currentItem) {
      if (this._colorEditor.selectedType == 2) {
        this.setItemSkin(this._model.currentItem, this._colorEditor.selectedSkin.toString());
      }
      else {
        this.setItemColor(this._model.currentItem, this._colorEditor.selectedColor.toString());
      }
      this._model.changed = true;
    }
  }

  dataUpdate(): void {
    this.initView();
    this.initEvents();
  }

  initEvents(): void {
    this._cell.addEventListener(Event.CHANGE, $m(this, "__cellChangedHandler"));
    this._colorEditor.addEventListener(Event.CHANGE, $m(this, "__setColor"));
    this._colorEditor.addEventListener(ColorEditor.REDUCTIVE_COLOR, $m(this, "__reductiveColor"));
    this._hideHat.addEventListener(MouseEvent.CLICK, $m(this, "__hideHatChange"));
    this._hideGlass.addEventListener(MouseEvent.CLICK, $m(this, "__hideGalssChange"));
    this._hideSuit.addEventListener(MouseEvent.CLICK, $m(this, "__hideSuitChange"));
    this._hideWing.addEventListener(MouseEvent.CLICK, $m(this, "__hideWingChange"));
  }

  initView(): void {
    var _loc1_: Rectangle = null;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("LeftBack");
    this.addChild(this._bg);
    this._charaterBack = ComponentFactory.Instance.creatComponentByStylename("CharacterBack");
    this.addChild(this._charaterBack);
    this._controlBack = ComponentFactory.Instance.creatBitmap("asset.changeColor.ControlBack");
    this.addChild(this._controlBack);
    this._title = ComponentFactory.Instance.creatBitmap("asset.changeColor.title");
    this.addChild(this._title);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("changeColor.leftViewBgImgRec");
    this._charater = CharactoryFactory.createCharacter(this._model.self);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("changeColor.charaterRec");
    ObjectUtils.copyPropertyByRectangle($as(this._charater, DisplayObject), _loc1_);
    this._charater.show(false, -1);
    this._charater.showGun = false;
    this.addChild($as(this._charater, DisplayObject));
    var _loc2_: Sprite = new Sprite();
    _loc2_.graphics.beginFill(0, 0);
    _loc2_.graphics.drawRect(0, 0, 90, 90);
    _loc2_.graphics.endFill();
    this._cell = new ColorEditCell(_loc2_);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("changeColor.colorEditCellRec");
    ObjectUtils.copyPropertyByRectangle($as(this._cell, DisplayObject), _loc1_);
    this.addChild(this._cell);
    this._colorEditor = ComponentFactory.Instance.creatCustomObject("changeColor.ColorEdit");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("changeColor.colorEditorRec");
    ObjectUtils.copyPropertyByRectangle($as(this._colorEditor, DisplayObject), _loc1_);
    this.addChild(this._colorEditor);
    this._hideHat = ComponentFactory.Instance.creatComponentByStylename("personanHideHatCheckBox");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("changeColor.hideHatRec");
    ObjectUtils.copyPropertyByRectangle($as(this._hideHat, DisplayObject), _loc1_);
    this._hideHat.text = LanguageMgr.GetTranslation("shop.ShopIITryDressView.hideHat");
    this._hideHat.selected = this._model.self.getHatHide();
    this.addChild(this._hideHat);
    this._hideGlass = ComponentFactory.Instance.creatComponentByStylename("personanHideHatCheckBox");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("changeColor.hideGlassRec");
    ObjectUtils.copyPropertyByRectangle($as(this._hideGlass, DisplayObject), _loc1_);
    this._hideGlass.text = LanguageMgr.GetTranslation("tank.view.changeColor.ChangeColorLeftView.glass");
    this._hideGlass.selected = this._model.self.getGlassHide();
    this.addChild(this._hideGlass);
    this._hideSuit = ComponentFactory.Instance.creatComponentByStylename("personanHideHatCheckBox");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("changeColor.hideSuitRec");
    ObjectUtils.copyPropertyByRectangle($as(this._hideSuit, DisplayObject), _loc1_);
    this._hideSuit.text = LanguageMgr.GetTranslation("tank.view.changeColor.ChangeColorLeftView.suit");
    this._hideSuit.selected = this._model.self.getSuitesHide();
    this.addChild(this._hideSuit);
    this._hideWing = ComponentFactory.Instance.creatComponentByStylename("personanHideWingCheckBox");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("changeColor.hideWingRec");
    ObjectUtils.copyPropertyByRectangle($as(this._hideWing, DisplayObject), _loc1_);
    this._hideWing.text = LanguageMgr.GetTranslation("tank.view.changeColor.ChangeColorLeftView.wing");
    this._hideWing.selected = this._model.self.wingHide;
    this.addChild(this._hideWing);
    this.updateColorPanel();
  }

  removeEvents(): void {
    this._cell.removeEventListener(Event.CHANGE, $m(this, "__cellChangedHandler"));
    this._colorEditor.removeEventListener(Event.CHANGE, $m(this, "__setColor"));
    this._colorEditor.removeEventListener(ColorEditor.REDUCTIVE_COLOR, $m(this, "__reductiveColor"));
  }

  restoreCharacter(): void {
    this._model.self.setPartStyle(this._model.currentItem.CategoryID, !!this._model.self.Sex ? int(int(1)) : int(int(2)), PlayerManager.Instance.Self.getPartStyle(this._model.currentItem.CategoryID), PlayerManager.Instance.Self.getPartColor(this._model.currentItem.CategoryID), true);
    this._model.self.setPartColor(this._model.currentItem.CategoryID, PlayerManager.Instance.Self.getPartColor(this._model.currentItem.CategoryID));
    this._model.self.setSkinColor(PlayerManager.Instance.Self.Skin);
  }

  restoreItem(): void {
    this._model.restoreItem();
  }

  savaItemInfo(): void {
    this._model.savaItemInfo();
  }

  setItemColor(param1: InventoryItemInfo, param2: string): void {
    if (param1.Color == "||") {
      param1.Color = "";
    }
    var _loc3_: any[] = param1.Color.split("|");
    _loc3_[this._cell.editLayer - 1] = String(param2);
    var _loc4_: string = _loc3_.join("|").replace(/\|$/, "");
    param1.Color = _loc4_;
    this._cell.setColor(_loc4_);
    this._model.self.setPartColor(this._model.currentItem.CategoryID, _loc4_);
    this._model.self.setSkinColor(this._model.self.getSkinColor());
  }

  setItemSkin(param1: InventoryItemInfo, param2: string): void {
    var _loc3_: any[] = param1.Color.split("|");
    _loc3_[1] = param2;
    var _loc4_: string = _loc3_.join("|");
    param1.Skin = param2;
    this._model.self.setSkinColor(param2);
  }

  setInitColor(): void {
    this._model.self.setPartColor(this._model.currentItem.CategoryID, this._model.initColor);
    this._cell.itemInfo.Color = this._model.initColor;
  }

  setInitSkinColor(): void {
    this._model.self.setSkinColor(this._model.initSkinColor);
    this._cell.itemInfo.Skin = this._model.initSkinColor;
  }

  checkColorChanged(param1: string, param2: string): boolean {
    var _loc7_: boolean = false;
    var _loc8_: boolean = false;
    var _loc3_: any[] = param1.split("|");
    var _loc4_: any[] = param2.split("|");
    var _loc5_: number = int(Math.max(_loc3_.length, _loc4_.length));
    var _loc6_: number = 0;
    while (_loc6_ < _loc5_) {
      _loc7_ = !StringHelper.isNullOrEmpty(_loc3_[_loc6_]) && _loc3_[_loc6_] != "undefined";
      _loc8_ = !StringHelper.isNullOrEmpty(_loc4_[_loc6_]) && _loc4_[_loc6_] != "undefined";
      if ((_loc7_ || _loc8_) && _loc3_[_loc6_] != _loc4_[_loc6_]) {
        return true;
      }
      _loc6_++;
    }
    return false;
  }

  __reductiveColor(param1: Event): void {
    var _loc2_: boolean = false;
    var _loc3_: boolean = false;
    if (this._colorEditor.selectedType == 1) {
      this.setItemColor(this._model.currentItem, "");
    }
    else {
      this.setItemSkin(this._model.currentItem, "");
    }
    if (this._cell.info) {
      _loc2_ = this.checkColorChanged(this._model.initColor, this._cell.itemInfo.Color);
      _loc3_ = this.checkColorChanged(this._model.initSkinColor, this._cell.itemInfo.Skin);
      if (_loc2_ || _loc3_) {
        this._model.changed = true;
      }
      else {
        this._model.changed = false;
      }
    }
    else {
      this._model.changed = false;
    }
  }

  updateCharator(): void {
    this._model.self.setPartStyle(this._model.currentItem.CategoryID, this._model.currentItem.NeedSex, this._model.currentItem.TemplateID, this._model.currentItem.Color);
    if (this._model.currentItem.CategoryID == EquipType.FACE || this._model.currentItem.Skin != "") {
      this._model.self.setSkinColor(this._cell.bagCell.itemInfo.Skin);
    }
    else {
      this._model.self.setSkinColor(this._model.self.getSkinColor());
    }
  }

  updateColorPanel(): void {
    var _loc1_: any[] = null;
    if (this._cell.info == null) {
      this._colorEditor.skinEditable = false;
      this._colorEditor.colorEditable = false;
    }
    else {
      this._colorEditor.reset();
      _loc1_ = this._cell.itemInfo.Color.split("|");
      this._colorEditor.colorRestorable = _loc1_.length > this._cell.editLayer - 1 && !StringHelper.isNullOrEmpty(_loc1_[this._cell.editLayer - 1]) && _loc1_[this._cell.editLayer - 1] != "undefined";
      this._colorEditor.skinRestorable = !StringHelper.isNullOrEmpty(this._cell.itemInfo.Skin) && this._cell.itemInfo.Skin != "undefined";
      this._itemChanged = this._colorEditor.colorRestorable || this._colorEditor.skinRestorable;
      if (this._cell.info.CategoryID == EquipType.FACE) {
        if (EquipType.isEditable(this._cell.info)) {
          this._colorEditor.colorEditable = true;
        }
        this._colorEditor.skinEditable = true;
      }
      else {
        this._colorEditor.colorEditable = true;
      }
      this._colorEditor.editColor();
      if (!this._model.initColor) {
        this._model.initColor = this._cell.itemInfo.Color;
      }
      if (!this._model.initSkinColor) {
        this._model.initSkinColor = this._cell.itemInfo.Skin;
      }
      if (this._colorEditor.selectedType == 2) {
        this._colorEditor.editSkin();
      }
    }
    if (this._colorEditor.skinEditable == false) {
      this._colorEditor.selectedType = 1;
    }
    if (!this._colorEditor.colorEditable && this._colorEditor.skinEditable) {
      this._colorEditor.selectedType = 2;
    }
  }

}
$class(ChangeColorLeftView, "changeColor.view.ChangeColorLeftView", {
  implements: [Disposeable],
  fields(this: ChangeColorLeftView) {
    this._bg ??= null;
    this._charaterBack ??= null;
    this._controlBack ??= null;
    this._title ??= null;
    this._charater ??= null;
    this._hideHat ??= null;
    this._hideGlass ??= null;
    this._hideSuit ??= null;
    this._hideWing ??= null;
    this._cell ??= null;
    this._colorEditor ??= null;
    this._model ??= null;
    this._itemChanged ??= false;
  },
  describe: "a:model:changeColor::ChangeColorModel:writeonly",
});
