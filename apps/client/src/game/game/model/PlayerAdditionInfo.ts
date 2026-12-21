// Gerado de `game/model/PlayerAdditionInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class PlayerAdditionInfo {
  declare _auncherExperienceAddition: number;
  declare _gmExperienceAdditionType: number;
  declare _gmOfferAddition: number;
  declare _auncherOfferAddition: number;
  declare _gmRichesAddition: number;
  declare _auncherRichesAddition: number;

  constructor() {
    $init(this);
  }

  get AuncherExperienceAddition(): number {
    return this._auncherExperienceAddition;
  }

  set AuncherExperienceAddition(param1: number) {
    param1 = +param1;
    this._auncherExperienceAddition = param1;
  }

  get GMExperienceAdditionType(): number {
    return this._gmExperienceAdditionType;
  }

  set GMExperienceAdditionType(param1: number) {
    param1 = +param1;
    this._gmExperienceAdditionType = param1;
  }

  get GMOfferAddition(): number {
    return this._gmOfferAddition;
  }

  set GMOfferAddition(param1: number) {
    param1 = +param1;
    this._gmOfferAddition = param1;
  }

  get AuncherOfferAddition(): number {
    return this._auncherOfferAddition;
  }

  set AuncherOfferAddition(param1: number) {
    param1 = +param1;
    this._auncherOfferAddition = param1;
  }

  get GMRichesAddition(): number {
    return this._gmRichesAddition;
  }

  set GMRichesAddition(param1: number) {
    param1 = +param1;
    this._gmRichesAddition = param1;
  }

  get AuncherRichesAddition(): number {
    return this._auncherRichesAddition;
  }

  set AuncherRichesAddition(param1: number) {
    param1 = +param1;
    this._auncherRichesAddition = param1;
  }

  resetAddition(): void {
    this._auncherExperienceAddition = 1;
    this._gmExperienceAdditionType = 1;
    this._gmOfferAddition = 1;
    this._auncherOfferAddition = 1;
    this._gmRichesAddition = 1;
    this._auncherRichesAddition = 1;
  }

}
$class(PlayerAdditionInfo, "game.model.PlayerAdditionInfo", {
  fields(this: PlayerAdditionInfo) {
    this._auncherExperienceAddition = 1;
    this._gmExperienceAdditionType = 1;
    this._gmOfferAddition = 1;
    this._auncherOfferAddition = 1;
    this._gmRichesAddition = 1;
    this._auncherRichesAddition = 1;
  },
  describe: "a:AuncherExperienceAddition:Number:readwrite;a:GMExperienceAdditionType:Number:readwrite;a:GMOfferAddition:Number:readwrite;a:AuncherOfferAddition:Number:readwrite;a:GMRichesAddition:Number:readwrite;a:AuncherRichesAddition:Number:readwrite",
});
