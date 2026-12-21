// Gerado de `ddt/view/ColorEditor.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SimpleTileList } from "../../com/pickgliss/ui/controls/container/SimpleTileList";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ColorEnum } from "../data/ColorEnum";
import { PositionUtils } from "../utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ColorItem } from "./ColorItem";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../manager/SoundManager";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class ColorEditor extends Sprite {
  declare _colors: any[];
  declare _skins: any[];
  declare _colorsArr: any[];
  declare _skinsArr: any[];
  declare _colorlist: SimpleTileList;
  declare _skincolorlist: SimpleTileList;
  declare _colorBtn: SelectedButton;
  declare _textureBtn: SelectedButton;
  declare _restoreColorBtn: BaseButton;
  declare _colorPanelMask: Bitmap;
  declare _colorPanelBg: Bitmap;
  declare _btnGroup: SelectedButtonGroup;
  declare _ciGroup: SelectedButtonGroup;
  declare _siGroup: SelectedButtonGroup;
  declare _colorRestorable: boolean;
  declare _skinRestorable: boolean;
  declare _selectedColor: number;
  declare _selectedSkin: number;

  static readonly REDUCTIVE_COLOR: string = "reductiveColor";

  constructor() {
    super();
    $init(this);
    this._selectedColor = -1;
    this._selectedSkin = -1;
    this._btnGroup = new SelectedButtonGroup();
    this._colorBtn = ComponentFactory.Instance.creatComponentByStylename("shop.ColorBtn");
    this._textureBtn = ComponentFactory.Instance.creatComponentByStylename("shop.TextureBtn");
    this._restoreColorBtn = ComponentFactory.Instance.creatComponentByStylename("shop.ReductiveColorBtn");
    this._colorPanelBg = ComponentFactory.Instance.creatBitmap("asset.shop.ColorChoosePanel");
    this._colorPanelMask = ComponentFactory.Instance.creatBitmap("asset.shop.ColorMask");
    this._colors = ColorEnum.COLORS;
    this._skins = ColorEnum.SKIN_COLORS;
    this._colorsArr = new Array();
    this._skinsArr = new Array();
    this._colorlist = new SimpleTileList(14);
    this._skincolorlist = new SimpleTileList(14);
    this._colorlist.vSpace = this._colorlist.hSpace = this._skincolorlist.vSpace = this._skincolorlist.hSpace = 1;
    this._btnGroup.addSelectItem(this._colorBtn);
    this._btnGroup.addSelectItem(this._textureBtn);
    PositionUtils.setPos(this._colorlist, "shop.ColorPanelPos");
    PositionUtils.setPos(this._skincolorlist, "shop.ColorPanelPos");
    this.addChild(this._colorPanelBg);
    this.addChild(this._colorBtn);
    this.addChild(this._textureBtn);
    this.addChild(this._restoreColorBtn);
    this.addChild(this._colorlist);
    this.addChild(this._skincolorlist);
    this._colorBtn.addEventListener(MouseEvent.CLICK, $m(this, "__colorEditClick"));
    this._textureBtn.addEventListener(MouseEvent.CLICK, $m(this, "__skinEditClick"));
    this._restoreColorBtn.addEventListener(MouseEvent.CLICK, $m(this, "__restoreColorBtnClick"));
    this.colorEditable = true;
    this.skinEditable = false;
    this._ciGroup = new SelectedButtonGroup(true);
    this._siGroup = new SelectedButtonGroup(true);
    this.initColors();
    this.addChild(this._colorPanelMask);
  }

  initColors(): void {
    var _loc3_: ColorItem = null;
    var _loc4_: ColorItem = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._colors.length) {
      _loc3_ = ComponentFactory.Instance.creatComponentByStylename("shop.ColorItem");
      _loc3_.setup(this._colors[_loc1_]);
      this._colorsArr.push(_loc3_);
      this._colorlist.addChild(_loc3_);
      this._ciGroup.addSelectItem(_loc3_);
      _loc3_.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__colorItemClick"));
      _loc1_++;
    }
    var _loc2_: number = 0;
    while (_loc2_ < this._skins.length) {
      _loc4_ = ComponentFactory.Instance.creatComponentByStylename("shop.ColorItem");
      _loc4_.setup(this._skins[_loc2_]);
      this._skinsArr.push(_loc4_);
      this._skincolorlist.addChild(_loc4_);
      this._siGroup.addSelectItem(_loc4_);
      _loc4_.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__skinItemClick"));
      _loc2_++;
    }
  }

  reset(): void {
    this._selectedColor = -1;
    this._selectedSkin = -1;
    this._ciGroup.selectIndex = -1;
    this._siGroup.selectIndex = -1;
    this._colorRestorable = false;
    this._skinRestorable = false;
  }

  get colorRestorable(): boolean {
    return this._colorRestorable;
  }

  set colorRestorable(param1: boolean) {
    this._colorRestorable = param1;
    if (this.colorEditable && this.selectedType == 1) {
      this._restoreColorBtn.enable = this._colorRestorable;
    }
  }

  get skinRestorable(): boolean {
    return this._skinRestorable;
  }

  set skinRestorable(param1: boolean) {
    this._skinRestorable = param1;
    if (this.skinEditable && this.selectedType == 2) {
      this._restoreColorBtn.enable = this._skinRestorable;
    }
  }

  set restorable(param1: boolean) {
    this._restoreColorBtn.visible = param1;
  }

  get colorEditable(): boolean {
    return this._colorBtn.enable;
  }

  set colorEditable(param1: boolean) {
    if (this._colorBtn.enable != param1) {
      this._colorBtn.enable = param1;
      if (!param1 && this._colorlist.visible) {
        this._colorlist.visible = false;
        this._colorPanelMask.visible = true;
      }
    }
    this.updateReductiveColorBtn();
  }

  get skinEditable(): boolean {
    return this._textureBtn.enable;
  }

  set skinEditable(param1: boolean) {
    if (this._textureBtn.enable != param1) {
      this._textureBtn.enable = param1;
      if (!param1 && this._skincolorlist.visible) {
        this._skincolorlist.visible = false;
        this._colorPanelMask.visible = true;
      }
    }
    this.updateReductiveColorBtn();
  }

  updateReductiveColorBtn(): void {
    if (!this.colorEditable && !this.skinEditable) {
      this._restoreColorBtn.enable = false;
    }
    else {
      this._restoreColorBtn.enable = true;
    }
  }

  editColor(param1: number = -1): void {
    param1 |= 0;
    if (this.colorEditable) {
      this.selectedColor = param1;
      this._colorlist.visible = true;
      this._restoreColorBtn.enable = this._selectedColor != -1 || this._colorRestorable;
      this._skincolorlist.visible = false;
      this._colorPanelMask.visible = false;
      if (param1 == -1) {
        this._ciGroup.selectIndex = -1;
      }
    }
  }

  editSkin(param1: number = -1): void {
    param1 |= 0;
    if (this.skinEditable) {
      this.selectedSkin = param1;
      this._colorlist.visible = false;
      this._restoreColorBtn.enable = this._selectedSkin != -1 || this._skinRestorable;
      this._skincolorlist.visible = true;
      this._colorPanelMask.visible = false;
      if (param1 == -1) {
        this._siGroup.selectIndex = -1;
      }
    }
  }

  get selectedType(): number {
    return this._btnGroup.selectIndex + 1;
  }

  set selectedType(param1: number) {
    param1 |= 0;
    this._btnGroup.selectIndex = param1 - 1;
    if (this._btnGroup.selectIndex) {
      this.editColor(this.selectedColor);
    }
    else {
      this.editSkin(this.selectedSkin);
    }
  }

  get selectedColor(): number {
    return this._selectedColor;
  }

  set selectedColor(param1: number) {
    param1 |= 0;
    if (param1 != this._selectedColor && this.colorEditable) {
      this._selectedColor = param1;
      this._colorlist.selectedIndex = this._colors.indexOf(param1);
      this.updateReductiveColorBtn();
      this.dispatchEvent(new Event(Event.CHANGE));
    }
  }

  get selectedSkin(): number {
    return this._selectedSkin;
  }

  set selectedSkin(param1: number) {
    param1 |= 0;
    if (param1 != this._selectedSkin && this.skinEditable) {
      this._selectedSkin = param1;
      this._skincolorlist.selectedIndex = this._skins.indexOf(param1);
      this.updateReductiveColorBtn();
      this.dispatchEvent(new Event(Event.CHANGE));
    }
  }

  resetColor(): void {
    this._selectedColor = -1;
    this._colorRestorable = false;
  }

  resetSkin(): void {
    this._selectedSkin = -1;
    this._skinRestorable = false;
    this._skincolorlist.selectedIndex = this._skins.indexOf(this._selectedSkin);
  }

  __colorItemClick(param1: Event): void {
    SoundManager.instance.play("047");
    var _loc2_: ColorItem = $as(param1.currentTarget, ColorItem);
    this.selectedColor = _loc2_.getColor();
  }

  __skinItemClick(param1: Event): void {
    SoundManager.instance.play("047");
    var _loc2_: ColorItem = $as(param1.currentTarget, ColorItem);
    this.selectedSkin = _loc2_.getColor();
  }

  __colorEditClick(param1: Event): void {
    SoundManager.instance.play("047");
    this.editColor(this.selectedColor);
  }

  __skinEditClick(param1: Event): void {
    SoundManager.instance.play("047");
    this.editSkin(this.selectedSkin);
  }

  __restoreColorBtnClick(param1: MouseEvent): void {
    if (this.selectedType == 1) {
      this.resetColor();
    }
    else {
      this.resetSkin();
    }
    this._restoreColorBtn.enable = false;
    SoundManager.instance.play("008");
    this.dispatchEvent(new Event(ColorEditor.REDUCTIVE_COLOR));
  }

  dispose(): void {
    this._colorBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__colorEditClick"));
    this._textureBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__skinEditClick"));
    this._restoreColorBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__restoreColorBtnClick"));
    this._colorBtn = null;
    this._textureBtn = null;
    this._restoreColorBtn = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._colors.length) {
      this._colorsArr[_loc1_].removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__colorItemClick"));
      this._colorsArr[_loc1_].dispose();
      this._colorsArr[_loc1_] = null;
      _loc1_++;
    }
    var _loc2_: number = 0;
    while (_loc2_ < this._skinsArr.length) {
      this._skinsArr[_loc2_].removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__skinItemClick"));
      this._skinsArr[_loc2_].dispose();
      this._skinsArr[_loc2_] = null;
      _loc2_++;
    }
    if (this._colorlist) {
      if (this._colorlist.parent) {
        this._colorlist.parent.removeChild(this._colorlist);
      }
      this._colorlist.disposeAllChildren();
    }
    this._colorlist = null;
    if (this._skincolorlist) {
      if (this._skincolorlist.parent) {
        this._skincolorlist.parent.removeChild(this._skincolorlist);
      }
      this._skincolorlist.disposeAllChildren();
    }
    this._skincolorlist = null;
    this._colors = null;
    this._skins = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ColorEditor, "ddt.view.ColorEditor", {
  implements: [Disposeable],
  fields(this: ColorEditor) {
    this._colors ??= null;
    this._skins ??= null;
    this._colorsArr ??= null;
    this._skinsArr ??= null;
    this._colorlist ??= null;
    this._skincolorlist ??= null;
    this._colorBtn ??= null;
    this._textureBtn ??= null;
    this._restoreColorBtn ??= null;
    this._colorPanelMask ??= null;
    this._colorPanelBg ??= null;
    this._btnGroup ??= null;
    this._ciGroup ??= null;
    this._siGroup ??= null;
    this._colorRestorable ??= false;
    this._skinRestorable ??= false;
    this._selectedColor ??= 0;
    this._selectedSkin ??= 0;
  },
  describe: "a:colorRestorable:Boolean:readwrite;a:skinRestorable:Boolean:readwrite;a:restorable:Boolean:writeonly;a:colorEditable:Boolean:readwrite;a:skinEditable:Boolean:readwrite;a:selectedType:int:readwrite;a:selectedColor:int:readwrite;a:selectedSkin:int:readwrite",
});
