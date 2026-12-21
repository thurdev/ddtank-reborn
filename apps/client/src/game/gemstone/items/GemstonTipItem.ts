// Gerado de `gemstone/items/GemstonTipItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { GemstoneManager } from "../GemstoneManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class GemstonTipItem extends Sprite {
  declare txt: FilterFrameText;
  declare bitMap: Bitmap;

  constructor() {
    super();
    $init(this);
  }

  setInfo(param1: any): void {
    if (this.bitMap) {
      ObjectUtils.disposeObject(this.bitMap);
    }
    if (this.txt) {
      ObjectUtils.disposeObject(this.txt);
    }
    switch (param1.id) {
      case GemstoneManager.ID1:
        this.txt = ComponentFactory.Instance.creatComponentByStylename("gemstone.redTxt");
        this.bitMap = ComponentFactory.Instance.creatBitmap("gemstone.redIcon");
        break;
      case GemstoneManager.ID2:
        this.txt = ComponentFactory.Instance.creatComponentByStylename("gemstone.bluTxt");
        this.bitMap = ComponentFactory.Instance.creatBitmap("gemstone.bulIcon");
        break;
      case GemstoneManager.ID3:
        this.txt = ComponentFactory.Instance.creatComponentByStylename("gemstone.greTxt");
        this.bitMap = ComponentFactory.Instance.creatBitmap("gemstone.greIcon");
        break;
      case GemstoneManager.ID4:
        this.txt = ComponentFactory.Instance.creatComponentByStylename("gemstone.yelTxt");
        this.bitMap = ComponentFactory.Instance.creatBitmap("gemstone.yelIcon");
        break;
      case GemstoneManager.ID5:
        this.txt = ComponentFactory.Instance.creatComponentByStylename("gemstone.purpleTxt");
        this.bitMap = ComponentFactory.Instance.creatBitmap("gemstone.purpleIcon");
    }
    this.addChild(this.txt);
    this.addChild(this.bitMap);
    this.txt.x = this.bitMap.width + 10;
    this.txt.y = this.txt.y + 4;
    this.txt.text = param1.str;
  }

  dispose(): void {
    while (this.numChildren) {
      ObjectUtils.disposeObject(this.getChildAt(0));
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GemstonTipItem, "gemstone.items.GemstonTipItem", {
  fields(this: GemstonTipItem) {
    this.txt ??= null;
    this.bitMap ??= null;
  },
});
