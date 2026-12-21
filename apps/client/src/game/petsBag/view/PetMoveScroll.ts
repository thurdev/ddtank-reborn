// Gerado de `petsBag/view/PetMoveScroll.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { PetSmallItem } from "./item/PetSmallItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PetBagController } from "../controller/PetBagController";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { HBox } from "../../com/pickgliss/ui/controls/container/HBox";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { PetInfo } from "../../pet/date/PetInfo";

export class PetMoveScroll extends Sprite {
  declare itemContainer: HBox;
  declare SPACE: number;
  declare SHOW_PET_COUNT: number;
  declare _currentShowIndex: number;
  declare _isMove: boolean;
  declare _petsImgVec: PetSmallItem[];
  declare currentPet: PetSmallItem;
  declare _leftBtn: SimpleBitmapButton;
  declare _rightBtn: SimpleBitmapButton;
  declare _petBg: Sprite;
  declare _petBg2: DisplayObject;
  declare _petBg0: DisplayObject;
  declare _infoPlayer: PlayerInfo;
  declare _selectedIndex: number;
  declare _currentPage: number;
  declare _totlePage: number;

  static readonly PET_MOVE: string = "PetMove";

  constructor() {
    super();
    $init(this);
    this._petsImgVec = [];
    this.initView();
    this.initEvent();
  }

  set infoPlayer(param1: PlayerInfo) {
    this._infoPlayer = param1;
    if (!this._infoPlayer) {
      return;
    }
    this.upCells(this._currentPage);
    this.updateSelect();
  }

  refreshPetInfo(param1: PetInfo, param2: number = 0): void {
    param2 |= 0;
    if (param2 == 0 || param2 == 1) {
      this._infoPlayer.pets.set(param1.Place, param1);
    }
    this.upCells(this._currentPage);
    if (param2 == 2) {
      this.removePetPageUpdate();
    }
    this.updateSelect();
  }

  removePetPageUpdate(): void {
    var _loc2_: PetSmallItem = null;
    var _loc1_: number = 0;
    for (_loc2_ of $each(this._petsImgVec)) {
      if (_loc2_.info) {
        _loc1_++;
      }
    }
    if (_loc1_ == 0) {
      this._currentPage = this._currentPage - 1 < 0 ? int(int(0)) : int(int(this._currentPage - 1));
      //this._totlePage = this._infoPlayer.pets.length % 5 == 0 ? int(int(this._infoPlayer.pets.length / 5 - 1)) : int(int(this._infoPlayer.pets.length / 5));
      this._totlePage = 4;
      this.upCells(this._currentPage);
    }
  }

  initView(): void {
    var _loc2_: PetSmallItem = null;
    this._petBg0 = ComponentFactory.Instance.creat("petsBag.petMoveScroll.bottomBg0");
    this.addChild(this._petBg0);
    this._petBg2 = ComponentFactory.Instance.creat("petsBag.petMoveScroll.bottomBg");
    this.addChild(this._petBg2);
    this._petBg = ComponentFactory.Instance.creat("petsBag.sprite.moveScroll");
    this.addChild(this._petBg);
    this._leftBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.button.left");
    this._leftBtn.transparentEnable = true;
    this.addChild(this._leftBtn);
    this._rightBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.button.right");
    this.addChild(this._rightBtn);
    this.itemContainer = ComponentFactory.Instance.creatComponentByStylename("petsBag.petItemContainer");
    this.addChild(this.itemContainer);
    this.itemContainer.strictSize = 74;
    var _loc1_: number = 0;
    while (_loc1_ < this.SHOW_PET_COUNT) {
      _loc2_ = new PetSmallItem();
      this._petsImgVec.push(this.itemContainer.addChild(_loc2_));
      _loc1_++;
    }
  }

  initEvent(): void {
    var _loc1_: PetSmallItem = null;
    this._leftBtn.addEventListener(MouseEvent.CLICK, $m(this, "__left"));
    this._rightBtn.addEventListener(MouseEvent.CLICK, $m(this, "__right"));
    for (_loc1_ of $each(this._petsImgVec)) {
      _loc1_.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
  }

  __onClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: PetSmallItem = $as(param1.currentTarget, PetSmallItem);
    if (_loc2_.info) {
      PetBagController.instance().petModel.currentPetInfo = _loc2_.info;
      this._selectedIndex = this._petsImgVec.indexOf(_loc2_);
    }
  }

  updateSelect(): void {
    var _loc2_: PetSmallItem = null;
    var _loc1_: PetInfo = PetBagController.instance().petModel.currentPetInfo;
    for (_loc2_ of $each(this._petsImgVec)) {
      if (_loc2_.info) {
        _loc2_.selected = _loc1_ && _loc1_.ID == _loc2_.info.ID;
        if (_loc2_.selected) {
          this._selectedIndex = this._petsImgVec.indexOf(_loc2_);
        }
      }
    }
  }

  get selectedIndex(): number {
    return this._selectedIndex;
  }

  get currentPage(): number {
    return this._currentPage;
  }

  removeEvent(): void {
    this._leftBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__left"));
    this._rightBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__right"));
  }

  __left(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    //this._totlePage = this._infoPlayer.pets.length % 5 == 0 ? int(int(this._infoPlayer.pets.length / 5 - 1)) : int(int(this._infoPlayer.pets.length / 5));
    this._totlePage = 4;
    this._currentPage = this._currentPage - 1 < 0 ? int(int(0)) : int(int(this._currentPage - 1));
    this.upCells(this._currentPage);
  }

  __right(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    //this._totlePage = this._infoPlayer.pets.length % 5 == 0 ? int(int(this._infoPlayer.pets.length / 5 - 1)) : int(int(this._infoPlayer.pets.length / 5));
    this._totlePage = 4;
    this._currentPage = this._currentPage + 1 > this._totlePage ? int(int(this._totlePage)) : int(int(this._currentPage + 1));
    this.upCells(this._currentPage);
  }

  upCells(param1: number = 0): void {
    param1 |= 0;
    this._currentPage = param1;
    var _loc2_: number = param1 * 5;
    var _loc3_: number = 0;
    while (_loc3_ < 5) {
      if (this._infoPlayer.pets.get(_loc3_ + _loc2_)) {
        this._petsImgVec[_loc3_].info = this._infoPlayer.pets.get(_loc3_ + _loc2_);
      }
      else {
        this._petsImgVec[_loc3_].info = null;
      }
      _loc3_++;
    }
  }

  dispose(): void {
    this.removeEvent();
    if (this.currentPet) {
      ObjectUtils.disposeObject(this.currentPet);
      this.currentPet = null;
    }
    if (this._leftBtn) {
      ObjectUtils.disposeObject(this._leftBtn);
      this._leftBtn = null;
    }
    if (this._rightBtn) {
      ObjectUtils.disposeObject(this._rightBtn);
      this._rightBtn = null;
    }
    if (this._petBg) {
      ObjectUtils.disposeObject(this._petBg);
      this._petBg = null;
    }
    if (this._petBg2) {
      ObjectUtils.disposeObject(this._petBg2);
      this._petBg2 = null;
    }
    if (this._petBg0) {
      ObjectUtils.disposeObject(this._petBg0);
      this._petBg0 = null;
    }
    this._infoPlayer = null;
    ObjectUtils.disposeAllChildren(this);
  }

}
$class(PetMoveScroll, "petsBag.view.PetMoveScroll", {
  implements: [Disposeable],
  fields(this: PetMoveScroll) {
    this.itemContainer ??= null;
    this.SPACE = 5;
    this.SHOW_PET_COUNT = 5;
    this._currentShowIndex = 0;
    this._isMove = false;
    this._petsImgVec ??= null;
    this.currentPet ??= null;
    this._leftBtn ??= null;
    this._rightBtn ??= null;
    this._petBg ??= null;
    this._petBg2 ??= null;
    this._petBg0 ??= null;
    this._infoPlayer ??= null;
    this._selectedIndex = -1;
    this._currentPage ??= 0;
    this._totlePage ??= 0;
  },
  describe: "v:currentPet:petsBag.view.item::PetSmallItem;a:infoPlayer:ddt.data.player::PlayerInfo:writeonly;a:selectedIndex:int:readonly;a:currentPage:int:readonly",
});
