// Gerado de `consortion/view/selfConsortia/BuildingLevelItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../../com/pickgliss/ui/core/ITipedDisplay";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { ConsortionModel } from "../../ConsortionModel";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class BuildingLevelItem extends Sprite {
  declare _type: number;
  declare _tipData: any;
  declare _background: Bitmap;
  declare _level: FilterFrameText;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._type = param1;
    this.initView();
  }

  initView(): void {
    ShowTipManager.Instance.addTip(this);
    switch (this._type) {
      case ConsortionModel.SHOP:
        this._background = ComponentFactory.Instance.creatBitmap("asset.consortion.shop");
        break;
      case ConsortionModel.STORE:
        this._background = ComponentFactory.Instance.creatBitmap("asset.consortion.store");
        break;
      case ConsortionModel.BANK:
        this._background = ComponentFactory.Instance.creatBitmap("asset.consortion.bank");
        break;
      case ConsortionModel.SKILL:
        this._background = ComponentFactory.Instance.creatBitmap("asset.consortion.skill");
    }
    this._level = ComponentFactory.Instance.creatComponentByStylename("consortion.buildLevel");
    this.addChild(this._background);
    this.addChild(this._level);
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    this._tipData = ConsortionModelControl.Instance.model.getLevelString(this._type, $as(param1, "int"));
    this._level.text = "Lv." + param1;
  }

  get tipDirctions(): string {
    return "3";
  }

  set tipDirctions(param1: string) {
  }

  get tipGapH(): number {
    return 0;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
  }

  get tipGapV(): number {
    return 0;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
  }

  get tipStyle(): string {
    return "consortion.ConsortiaLevelTip";
  }

  set tipStyle(param1: string) {
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    ShowTipManager.Instance.removeTip(this);
    ObjectUtils.disposeAllChildren(this);
    this._background = null;
    this._level = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BuildingLevelItem, "consortion.view.selfConsortia.BuildingLevelItem", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: BuildingLevelItem) {
    this._type = 0;
    this._tipData ??= null;
    this._background ??= null;
    this._level ??= null;
  },
  describe: "a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
