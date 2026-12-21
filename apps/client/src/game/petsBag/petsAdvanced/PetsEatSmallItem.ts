// Gerado de `petsBag/petsAdvanced/PetsEatSmallItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PetSmallItem } from "../view/item/PetSmallItem";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { PetInfo } from "../../pet/date/PetInfo";

export class PetsEatSmallItem extends PetSmallItem {
  declare starMc: MovieClip;

  constructor(param1: PetInfo = null) {
    super(param1);
  }

  initTips(): void {
    this.tipStyle = "petsBag.petsAdvanced.PetAttributeTip";
    this.tipDirctions = "6";
  }

  initView(): void {
    super.initView();
    this.starMc = ComponentFactory.Instance.creat("assets.PetsBag.eatPets.starMc");
    this.starMc.x = 31;
    this.starMc.y = 67;
    this.addChild(this.starMc);
    this.starMc.gotoAndStop(1);
  }

  set info(param1: PetInfo) {
    super.info = param1;
    this.tipData = param1;
    this.starMc.gotoAndStop(this._info.StarLevel);
  }

  dispose(): void {
    super.dispose();
    if (this.starMc) {
      ObjectUtils.disposeObject(this.starMc);
      this.starMc = null;
    }
  }

  get info(): any { return super.info; }
}
$class(PetsEatSmallItem, "petsBag.petsAdvanced.PetsEatSmallItem", {
  implements: [Disposeable],
  fields(this: PetsEatSmallItem) {
    this.starMc ??= null;
  },
  describe: "a:info:pet.date::PetInfo:writeonly",
});
