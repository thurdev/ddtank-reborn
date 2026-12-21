// Gerado de `farm/viewx/newPet/NewPetShowItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { AdoptItem } from "../../../petsBag/view/item/AdoptItem";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { PetInfo } from "../../../pet/date/PetInfo";

export class NewPetShowItem extends AdoptItem {
  constructor(param1: PetInfo) {
    super(param1);
  }

  initView(): void {
    this.buttonMode = true;
    if (this._info && this._info.StarLevel == 4) {
      this._bg = ComponentFactory.Instance.creatBitmap("assets.farm.unSelectpetPnlBgFourStar");
      this.addChild(this._bg);
    }
    else {
      this._bg = ComponentFactory.Instance.creatBitmap("assets.farm.petPnlBg");
      this.addChild(this._bg);
    }
    if (this._info) {
      this._petMovieItem = ComponentFactory.Instance.creat("petsBag.petMovieItem");
      this._petMovieItem.scaleY = 0.7;
      this._petMovieItem.scaleX = 0.7;
      this._petMovieItem.x = 45;
      this._petMovieItem.y = 68;
      this._petMovieItem.info = this._info;
      this.addChild(this._petMovieItem);
      this._star = ComponentFactory.Instance.creat("farm.starBar.petStar");
      this.addChild(this._star);
      this._star.starNum(this._info.StarLevel, "assets.farm.star");
    }
  }

  initEvent(): void {
  }

  removeEvent(): void {
  }

}
$class(NewPetShowItem, "farm.viewx.newPet.NewPetShowItem");
