// Gerado de `ddt/view/tips/PetTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseTip } from "../../../com/pickgliss/ui/tip/BaseTip";
import { BitmapLoaderProxy } from "../../display/BitmapLoaderProxy";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../utils/PositionUtils";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { PathManager } from "../../manager/PathManager";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Image } from "../../../com/pickgliss/ui/image/Image";

export class PetTip extends BaseTip {
  declare _petName: FilterFrameText;
  declare _petIcon: BitmapLoaderProxy;
  declare _petIconContainer: Sprite;
  declare _petLevel: FilterFrameText;
  declare _bg: Image;

  static readonly PET_ICON_SIZE: number = 35;

  constructor() {
    super();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipBg");
    this._petName = ComponentFactory.Instance.creatComponentByStylename("petTip.PetName");
    this._petLevel = ComponentFactory.Instance.creatComponentByStylename("petTip.PetLevel");
    this._petIconContainer = new Sprite();
    PositionUtils.setPos(this._petIconContainer, "petTip.PetIconPos");
    super.init();
    super.tipbackgound = this._bg;
  }

  addChildren(): void {
    super.addChildren();
    this.addChild(this._petName);
    this.addChild(this._petLevel);
    this.addChild(this._petIconContainer);
  }

  set tipData(param1: any) {
    if (param1) {
      if (this._petIcon) {
        ObjectUtils.disposeObject(this._petIcon);
      }
      this._tipData = param1;
      this._petName.text = String(param1["petName"]);
      this._petLevel.text = "Lv." + String(param1["petLevel"]);
      this._petIcon = new BitmapLoaderProxy(PathManager.solvePetIconUrl(String(param1["petIconUrl"])), new Rectangle(0, 0, PetTip.PET_ICON_SIZE, PetTip.PET_ICON_SIZE), true);
      this._petIconContainer.addChild(this._petIcon);
      this.updateWH();
    }
  }

  dispose(): void {
    super.dispose();
    ObjectUtils.disposeObject(this._petName);
    this._petName = null;
    ObjectUtils.disposeObject(this._petLevel);
    this._petLevel = null;
    ObjectUtils.disposeObject(this._petIcon);
    this._petIcon = null;
    ObjectUtils.disposeObject(this._petIconContainer);
    this._petIconContainer = null;
  }

  updateWH(): void {
    this._bg.width = this.width = 170;
    this._bg.height = this.height = 70;
  }

  get tipData(): any { return super.tipData; }
}
$class(PetTip, "ddt.view.tips.PetTip", {
  fields(this: PetTip) {
    this._petName ??= null;
    this._petIcon ??= null;
    this._petIconContainer ??= null;
    this._petLevel ??= null;
    this._bg ??= null;
  },
  describe: "a:tipData:Object:writeonly",
});
