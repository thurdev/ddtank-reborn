// Gerado de `room/view/RoomPlayerItemPet.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { BitmapLoaderProxy } from "../../ddt/display/BitmapLoaderProxy";
import { PathManager } from "../../ddt/manager/PathManager";
import { PetBagController } from "../../petsBag/controller/PetBagController";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { PetInfo } from "../../pet/date/PetInfo";
import type { Event } from "@ddt/flash/events/Event";

export class RoomPlayerItemPet extends Sprite {
  declare _petLevel: FilterFrameText;
  declare _petInfo: PetInfo;
  declare _headPetWidth: number;
  declare _headPetHight: number;
  declare _excursion: number;
  declare _icons: Dictionary;

  constructor(param1: number = 0, param2: number = 0) {
    param1 = +param1; param2 = +param2;
    super();
    $init(this);
    this._headPetWidth = param1;
    this._headPetHight = param2;
    this._icons = new Dictionary();
    this._petLevel = ComponentFactory.Instance.creatComponentByStylename("asset.ddtroom.playerItem.petLevelTxt");
    this.addChild(this._petLevel);
  }

  createPetIcon(): void {
    var _loc1_: BitmapLoaderProxy = new BitmapLoaderProxy(PathManager.solvePetIconUrl(PetBagController.instance().getPicStrByLv(this._petInfo)), null, true);
    _loc1_.addEventListener(BitmapLoaderProxy.LOADING_FINISH, $m(this, "__iconLoadingFinish"));
    this._icons.set(this._petInfo.ID, _loc1_);
  }

  updateView(param1: PetInfo): void {
    this._petInfo = param1;
    this.iconvisible();
    if (this._petInfo) {
      if (this._icons.get(this._petInfo.ID)) {
        this._icons.get(this._petInfo.ID).visible = true;
      }
      else {
        this.createPetIcon();
      }
      this._petLevel.text = "LV:" + this._petInfo.Level;
    }
    else {
      this._petLevel.text = "";
    }
  }

  iconvisible(): void {
    var _loc1_: BitmapLoaderProxy = null;
    for (_loc1_ of $each(this._icons)) {
      if (_loc1_) {
        _loc1_.visible = false;
      }
    }
  }

  __iconLoadingFinish(param1: Event): void {
    var _loc2_: BitmapLoaderProxy = null;
    _loc2_ = null;
    _loc2_ = $as(param1.target, BitmapLoaderProxy);
    _loc2_.removeEventListener(BitmapLoaderProxy.LOADING_FINISH, $m(this, "__iconLoadingFinish"));
    _loc2_.scaleX = 0.7;
    _loc2_.scaleY = 0.7;
    _loc2_.x = (this._headPetWidth - _loc2_.width) / 2 + this._excursion;
    _loc2_.y = (this._headPetHight - _loc2_.height) / 2;
    this.addChildAt(_loc2_, 0);
    this._petLevel.x = _loc2_.x + (_loc2_.width - this._petLevel.width) / 2;
    this._petLevel.y = this._headPetHight - this._petLevel.height;
  }

  dispose(): void {
    var _loc1_: BitmapLoaderProxy = null;
    if (this._petLevel) {
      ObjectUtils.disposeObject(this._petLevel);
    }
    this._petLevel = null;
    for (_loc1_ of $each(this._icons)) {
      if (_loc1_) {
        ObjectUtils.disposeObject(_loc1_);
      }
      _loc1_ = null;
    }
    this._icons = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomPlayerItemPet, "room.view.RoomPlayerItemPet", {
  implements: [Disposeable],
  fields(this: RoomPlayerItemPet) {
    this._petLevel ??= null;
    this._petInfo ??= null;
    this._headPetWidth ??= NaN;
    this._headPetHight ??= NaN;
    this._excursion = 3;
    this._icons ??= null;
  },
});
