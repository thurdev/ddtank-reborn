// Gerado de `petsBag/view/item/AddPetItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Component } from "../../../com/pickgliss/ui/core/Component";
import { PetSmallIcon } from "./PetSmallIcon";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PetBagController } from "../../controller/PetBagController";
import { Event } from "@ddt/flash/events/Event";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { AdoptItem } from "./AdoptItem";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { PetInfo } from "../../../pet/date/PetInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { StarBar } from "./StarBar";

export class AddPetItem extends Component {
  declare _bg: DisplayObject;
  declare _info: PetInfo;
  declare _petIcon: PetSmallIcon;
  declare _icon: Bitmap;
  declare _star: StarBar;

  constructor(param1: PetInfo) {
    super();
    this._info = param1;
    this.initView();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("assets.bag.petPnlBg");
    this.addChild(this._bg);
    if (this._info) {
      this._petIcon = new PetSmallIcon(PetBagController.instance().getPicStrByLv(this._info));
      this._petIcon.addEventListener(Event.COMPLETE, $m(this, "__petIconLoadComplete"));
      this._petIcon.startLoad();
      this._star = ComponentFactory.Instance.creat("bagAndInfo.starBar.petStar");
      this.addChild(this._star);
      this._star.starNum(this._info.StarLevel, "assets.bag.star");
    }
  }

  __petIconLoadComplete(param1: Event): void {
    this._petIcon.removeEventListener(Event.COMPLETE, $m(this, "__petIconLoadComplete"));
    this._icon = this._petIcon.icon;
    if (this._icon) {
      PositionUtils.setPos(this._icon, "farm.bagAndInfo.iconPos");
      this.addChild(this._icon);
      this._icon.width = AdoptItem.ADOPT_PET_ITEM_WIDTH;
      this._icon.height = AdoptItem.ADOPT_PET_ITEM_WIDTH;
    }
  }

  dispose(): void {
    if (this._star) {
      ObjectUtils.disposeObject(this._star);
      this._star = null;
    }
    if (this._icon) {
      ObjectUtils.disposeObject(this._icon);
      this._icon = null;
    }
    if (this._petIcon) {
      ObjectUtils.disposeObject(this._petIcon);
      this._petIcon = null;
    }
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    this._info = null;
    super.dispose();
  }

}
$class(AddPetItem, "petsBag.view.item.AddPetItem", {
  fields(this: AddPetItem) {
    this._bg ??= null;
    this._info ??= null;
    this._petIcon ??= null;
    this._icon ??= null;
    this._star ??= null;
  },
});
