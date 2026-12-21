// Gerado de `tryonSystem/TryonPanelView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { RoomCharacter } from "../ddt/view/character/RoomCharacter";
import { SimpleTileList } from "../com/pickgliss/ui/controls/container/SimpleTileList";
import { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import { TryonCell } from "./TryonCell";
import { GlowFilterAnimation } from "../equipretrieve/effect/GlowFilterAnimation";
import { PersonalInfoCell } from "../bagAndInfo/cell/PersonalInfoCell";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { CharactoryFactory } from "../ddt/view/character/CharactoryFactory";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { AnimationControl } from "../equipretrieve/effect/AnimationControl";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { SoundManager } from "../ddt/manager/SoundManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { TryonSystemController } from "./TryonSystemController";
import type { TryonModel } from "./TryonModel";
import type { Scale9CornerImage } from "../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SelectedCheckButton } from "../com/pickgliss/ui/controls/SelectedCheckButton";
import type { DictionaryData } from "../road7th/data/DictionaryData";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { MovieImage } from "../com/pickgliss/ui/image/MovieImage";

export class TryonPanelView extends Sprite {
  declare _controller: TryonSystemController;
  declare _model: TryonModel;
  declare _bg: Scale9CornerImage;
  declare _bg1: Scale9CornerImage;
  declare _tryTxt: Bitmap;
  declare _chBg: Bitmap;
  declare _hideTxt: Bitmap;
  declare _hideBg: Bitmap;
  declare _hideHatBtn: SelectedCheckButton;
  declare _hideGlassBtn: SelectedCheckButton;
  declare _hideSuitBtn: SelectedCheckButton;
  declare _hideWingBtn: SelectedCheckButton;
  declare _bagItems: DictionaryData;
  declare _character: RoomCharacter;
  declare _itemList: SimpleTileList;
  declare _cells: any[];
  declare _bagCells: any[];
  declare _nickName: FilterFrameText;
  declare _effect: MovieClip;

  static readonly CELL_PLACE: any[] = [0, 1, 2, 3, 4, 5, 11, 13];

  constructor(param1: TryonSystemController) {
    super();
    $init(this);
    this._controller = param1;
    this._model = this._controller.model;
    this._cells = [];
    this.initView();
    this.initEvents();
  }

  initView(): void {
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: number = 0;
    var _loc4_: Sprite = null;
    var _loc5_: TryonCell = null;
    var _loc6_: MovieImage = null;
    var _loc7_: GlowFilterAnimation = null;
    var _loc8_: PersonalInfoCell = null;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("core.tryOnBigBg");
    this.addChild(this._bg);
    this._bg1 = ComponentFactory.Instance.creatComponentByStylename("core.tryOnSmallBg");
    this.addChild(this._bg1);
    this._tryTxt = ComponentFactory.Instance.creatBitmap("asset.tryOnTxtImage");
    this.addChild(this._tryTxt);
    this._chBg = ComponentFactory.Instance.creatBitmap("asset.core.tryonCharaterBgAsset");
    this.addChild(this._chBg);
    this._hideBg = ComponentFactory.Instance.creatBitmap("asset.core.hideBgAsset");
    this.addChild(this._hideBg);
    this._hideTxt = ComponentFactory.Instance.creatBitmap("asset.core.hideTxtAsset");
    this.addChild(this._hideTxt);
    this._hideGlassBtn = ComponentFactory.Instance.creatComponentByStylename("tryon.HideHatCheckBox");
    this.addChild(this._hideGlassBtn);
    this._hideHatBtn = ComponentFactory.Instance.creatComponentByStylename("tryon.HideGlassCheckBox");
    this.addChild(this._hideHatBtn);
    this._hideSuitBtn = ComponentFactory.Instance.creatComponentByStylename("tryon.HideSuitCheckBox");
    this.addChild(this._hideSuitBtn);
    this._hideWingBtn = ComponentFactory.Instance.creatComponentByStylename("tryon.HideWingCheckBox");
    this.addChild(this._hideWingBtn);
    this._hideHatBtn.text = LanguageMgr.GetTranslation("shop.ShopIITryDressView.hideHat");
    this._hideGlassBtn.text = LanguageMgr.GetTranslation("tank.view.changeColor.ChangeColorLeftView.glass");
    this._hideSuitBtn.text = LanguageMgr.GetTranslation("tank.view.changeColor.ChangeColorLeftView.suit");
    this._hideWingBtn.text = LanguageMgr.GetTranslation("tank.view.changeColor.ChangeColorLeftView.wing");
    this._hideGlassBtn.selected = this._model.playerInfo.getGlassHide();
    this._hideSuitBtn.selected = this._model.playerInfo.getSuitesHide();
    this._hideWingBtn.selected = this._model.playerInfo.wingHide;
    this._character = $as(CharactoryFactory.createCharacter(this._model.playerInfo, "room"), RoomCharacter);
    this._character.x = 160;
    this._character.y = 26;
    this.addChild(this._character);
    this._character.show(false, -1);
    this._effect = ComponentFactory.Instance.creat("asset.core.tryonEffect");
    PositionUtils.setPos(this._effect, "tryonSystem.TryonPanelView.effectPos");
    this._effect.stop();
    this.addChild(this._effect);
    this._itemList = new SimpleTileList(2);
    this._itemList.vSpace = 50;
    this._itemList.hSpace = 50;
    this._itemList.x = 219;
    this._itemList.y = 32;
    var _loc1_: AnimationControl = new AnimationControl();
    _loc1_.addEventListener(Event.COMPLETE, $m(this, "_cellLightComplete"));
    for (_loc2_ of $each(this._model.items)) {
      _loc4_ = new Sprite();
      _loc4_.graphics.beginFill(16777215, 0);
      _loc4_.graphics.drawRect(0, 0, 43, 43);
      _loc4_.graphics.endFill();
      _loc5_ = new TryonCell(_loc4_);
      _loc5_.info = _loc2_;
      _loc5_.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
      _loc5_.buttonMode = true;
      this._itemList.addChild(_loc5_);
      this._cells.push(_loc5_);
      if (_loc2_.CategoryID == 3) {
        this._hideHatBtn.selected = true;
        this._model.playerInfo.setHatHide(this._hideHatBtn.selected);
      }
      else {
        this._hideHatBtn.selected = this._model.playerInfo.getHatHide();
      }
      _loc6_ = ComponentFactory.Instance.creatComponentByStylename("asset.core.itemBigShinelight");
      _loc6_.movie.play();
      _loc5_.addChildAt(_loc6_, 1);
      _loc7_ = new GlowFilterAnimation();
      _loc7_.start(_loc6_, false, 16763955, 0, 0);
      _loc7_.addMovie(0, 0, 19, 0);
      _loc1_.addMovies(_loc7_);
    }
    this.addChild(this._itemList);
    this._bagItems = this._model.bagItems;
    this._bagCells = [];
    _loc3_ = 0;
    while (_loc3_ < 8) {
      _loc8_ = new PersonalInfoCell(_loc3_, $as(this._bagItems.get(TryonPanelView.CELL_PLACE[_loc3_]), InventoryItemInfo), true);
      this._bagCells.push(_loc8_);
      _loc3_++;
    }
    this._nickName = ComponentFactory.Instance.creatComponentByStylename("tryonNickNameText");
    this.addChild(this._nickName);
    this._nickName.text = PlayerManager.Instance.Self.NickName;
    _loc1_.startMovie();
  }

  _cellLightComplete(param1: Event): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: MovieImage = null;
    param1.currentTarget.removeEventListener(Event.COMPLETE, $m(this, "_cellLightComplete"));
    if (this._cells) {
      _loc2_ = this._cells.length;
      _loc3_ = 0;
      while (_loc3_ < _loc2_) {
        _loc4_ = this._cells[_loc3_].removeChildAt(1);
        _loc4_.dispose();
        _loc3_++;
      }
    }
  }

  initEvents(): void {
    this._hideGlassBtn.addEventListener(MouseEvent.CLICK, $m(this, "__hideGlassClickHandler"));
    this._hideHatBtn.addEventListener(MouseEvent.CLICK, $m(this, "__hideHatClickHandler"));
    this._hideSuitBtn.addEventListener(MouseEvent.CLICK, $m(this, "__hideSuitClickHandler"));
    this._hideWingBtn.addEventListener(MouseEvent.CLICK, $m(this, "__hideWingClickHandler"));
    this._model.addEventListener(Event.CHANGE, $m(this, "__onchange"));
  }

  removeEvents(): void {
    this._hideGlassBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__hideGlassClickHandler"));
    this._hideHatBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__hideHatClickHandler"));
    this._hideSuitBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__hideSuitClickHandler"));
    this._hideWingBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__hideWingClickHandler"));
    this._model.removeEventListener(Event.CHANGE, $m(this, "__onchange"));
  }

  __onchange(param1: Event): void {
    var _loc2_: number = 0;
    while (_loc2_ < 8) {
      this._bagCells[_loc2_].info = $as(this._bagItems.get(TryonPanelView.CELL_PLACE[_loc2_]), InventoryItemInfo);
      _loc2_++;
    }
  }

  __hideWingClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._model.playerInfo.wingHide = this._hideWingBtn.selected;
  }

  __hideSuitClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._model.playerInfo.setSuiteHide(this._hideSuitBtn.selected);
  }

  __hideHatClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._model.playerInfo.setHatHide(this._hideHatBtn.selected);
  }

  __hideGlassClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._model.playerInfo.setGlassHide(this._hideGlassBtn.selected);
  }

  __onClick(param1: MouseEvent): void {
    var _loc2_: TryonCell = null;
    SoundManager.instance.play("008");
    for (_loc2_ of $each(this._cells)) {
      _loc2_.selected = false;
    }
    (param1.currentTarget as TryonCell).selected = true;
    this._model.selectedItem = $as((param1.currentTarget as TryonCell).info, InventoryItemInfo);
    if (this._effect) {
      this._effect.play();
    }
  }

  dispose(): void {
    var _loc1_: TryonCell = null;
    var _loc2_: PersonalInfoCell = null;
    this.removeEvents();
    for (_loc1_ of $each(this._cells)) {
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
      _loc1_.dispose();
    }
    this._cells = null;
    for (_loc2_ of $each(this._bagCells)) {
      _loc2_.dispose();
    }
    this._bagCells = null;
    if (this._effect) {
      if (this._effect.parent) {
        this._effect.parent.removeChild(this._effect);
      }
      this._effect = null;
    }
    this._bg1.dispose();
    this._bg1 = null;
    this._bg.dispose();
    this._bg = null;
    ObjectUtils.disposeObject(this._tryTxt);
    this._tryTxt = null;
    ObjectUtils.disposeObject(this._chBg);
    this._chBg = null;
    ObjectUtils.disposeObject(this._hideBg);
    this._hideBg = null;
    ObjectUtils.disposeObject(this._hideTxt);
    this._hideTxt = null;
    ObjectUtils.disposeObject(this._hideGlassBtn);
    this._hideGlassBtn = null;
    ObjectUtils.disposeObject(this._hideSuitBtn);
    this._hideSuitBtn = null;
    ObjectUtils.disposeObject(this._hideWingBtn);
    this._hideWingBtn = null;
    ObjectUtils.disposeObject(this._nickName);
    this._nickName = null;
    this._character.dispose();
    this._character = null;
    this._itemList.dispose();
    this._itemList = null;
    this._bagItems = null;
    this._model = null;
    this._controller = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TryonPanelView, "tryonSystem.TryonPanelView", {
  implements: [Disposeable],
  fields(this: TryonPanelView) {
    this._controller ??= null;
    this._model ??= null;
    this._bg ??= null;
    this._bg1 ??= null;
    this._tryTxt ??= null;
    this._chBg ??= null;
    this._hideTxt ??= null;
    this._hideBg ??= null;
    this._hideHatBtn ??= null;
    this._hideGlassBtn ??= null;
    this._hideSuitBtn ??= null;
    this._hideWingBtn ??= null;
    this._bagItems ??= null;
    this._character ??= null;
    this._itemList ??= null;
    this._cells ??= null;
    this._bagCells ??= null;
    this._nickName ??= null;
    this._effect ??= null;
  },
});
