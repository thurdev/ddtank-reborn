// Gerado de `petsBag/petsAdvanced/PetAttributeTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PetGrowUpTip } from "../view/item/PetGrowUpTip";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";

export class PetAttributeTip extends PetGrowUpTip {
  constructor() {
    super();
  }

  updateView(): void {
    this._name.text = LanguageMgr.GetTranslation("ddt.petsBag.eatPets.tipsNameLv", this._info.Name, String(this._info.Level));
    this._attackTxt.text = String(this._info.Attack);
    this._defenceTxt.text = String(this._info.Defence);
    this._agilityTxt.text = String(this._info.Agility);
    this._luckTxt.text = String(this._info.Luck);
    this._HPTxt.text = String(this._info.Blood);
    this.fixPos();
    this._bg.width = this._container.width + 10;
    this._bg.height = this._container.height + 20;
    this._width = this._bg.width;
    this._height = this._bg.height;
  }

}
$class(PetAttributeTip, "petsBag.petsAdvanced.PetAttributeTip");
