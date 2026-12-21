// Gerado de `petsBag/view/item/PetSmallItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Component } from "../../../com/pickgliss/ui/core/Component";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { BitmapLoaderProxy } from "../../../ddt/display/BitmapLoaderProxy";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PathManager } from "../../../ddt/manager/PathManager";
import { PetBagController } from "../../controller/PetBagController";
import { Event } from "@ddt/flash/events/Event";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { PetInfo } from "../../../pet/date/PetInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class PetSmallItem extends Component {
  declare _bg: DisplayObject;
  declare _info: PetInfo;
  declare _petIcon: BitmapLoaderProxy;
  declare _isFight: boolean;
  declare _fightIcon: Bitmap;
  declare _isSelect: boolean;
  declare _shiner: DisplayObject;

  static readonly PET_ITEM_WIDTH: number = 78;

  constructor(param1: PetInfo = null) {
    super();
    this._info = param1;
    this.initView();
    this.initEvent();
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "clickHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "clickHandler"));
  }

  clickHandler(param1: MouseEvent): void {
    this.selected = !this.selected;
  }

  get info(): PetInfo {
    return this._info;
  }

  set info(param1: PetInfo) {
    if (this._petIcon) {
      this._petIcon.removeEventListener(BitmapLoaderProxy.LOADING_FINISH, $m(this, "__fixPetIconPostion"));
      this._petIcon.dispose();
      this._petIcon = null;
    }
    this.isFight = false;
    this._shiner.visible = false;
    this._info = param1;
    if (this._info) {
      this._petIcon = new BitmapLoaderProxy(PathManager.solvePetIconUrl(PetBagController.instance().getPicStrByLv(this._info)), null, true);
      this._petIcon.addEventListener(BitmapLoaderProxy.LOADING_FINISH, $m(this, "__fixPetIconPostion"));
      this.addChildAt(this._petIcon, 2);
      this.isFight = this._info.IsEquip;
    }
  }

  __fixPetIconPostion(param1: Event): void {
    if (this._petIcon) {
      this._petIcon.x = 64 - this._petIcon.width >> 1;
      this._petIcon.y = 59 - this._petIcon.height >> 1;
    }
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("assets.petsBag.petPnlBg");
    this.addChildAt(this._bg, 0);
    this._shiner = ComponentFactory.Instance.creat("petsBag.light");
    this.addChild(this._shiner);
    this._shiner.visible = false;
    if (this._info) {
      this._petIcon = new BitmapLoaderProxy(PathManager.solvePetIconUrl(PetBagController.instance().getPicStrByLv(this._info)), null, true);
      this._petIcon.addEventListener(BitmapLoaderProxy.LOADING_FINISH, $m(this, "__fixPetIconPostion"));
      this.addChild(this._petIcon);
      this.isFight = this._info.IsEquip;
    }
    this._fightIcon = ComponentFactory.Instance.creatBitmap("assets.petsBag.fight2");
    this.addChild(this._fightIcon);
    this._fightIcon.visible = false;
  }

  set isFight(param1: boolean) {
    this._isFight = param1;
    this._fightIcon.visible = this._isFight;
    this.addChild(this._fightIcon);
  }

  set selected(param1: boolean) {
    this._isSelect = param1;
    this._shiner.visible = this._isSelect;
    this.dispatchEvent(new Event("selected"));
  }

  get selected(): boolean {
    return this._isSelect;
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    if (this._shiner) {
      ObjectUtils.disposeObject(this._shiner);
      this._shiner = null;
    }
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    if (this._petIcon) {
      this._petIcon.removeEventListener(BitmapLoaderProxy.LOADING_FINISH, $m(this, "__fixPetIconPostion"));
      ObjectUtils.disposeObject(this._petIcon);
      this._petIcon = null;
    }
    if (this._fightIcon) {
      ObjectUtils.disposeObject(this._fightIcon);
      this._fightIcon = null;
    }
    this._info = null;
    if (this._shiner) {
      ObjectUtils.disposeObject(this._shiner);
      this._shiner = null;
    }
    ObjectUtils.disposeAllChildren(this);
  }

}
$class(PetSmallItem, "petsBag.view.item.PetSmallItem", {
  implements: [Disposeable],
  fields(this: PetSmallItem) {
    this._bg ??= null;
    this._info ??= null;
    this._petIcon ??= null;
    this._isFight = false;
    this._fightIcon ??= null;
    this._isSelect = false;
    this._shiner ??= null;
  },
  describe: "a:info:pet.date::PetInfo:readwrite;a:isFight:Boolean:writeonly;a:selected:Boolean:readwrite",
});
