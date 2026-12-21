// Gerado de `roomLoading/view/RoomLoadingTipsItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class RoomLoadingTipsItem extends Sprite {
  declare _bg: Bitmap;
  declare _txtField: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.roomLoading.TipsItemBg");
    this._txtField = ComponentFactory.Instance.creatComponentByStylename("roomLoading.TipsItemContentTxt");
    this._txtField.text = LanguageMgr.GetTranslation("ddt.roomLoading.tips" + String(int(Math.random() * 3)));
    this._txtField.x = (this._bg.width - this._txtField.textWidth) / 2 - 4;
    this._txtField.y = (this._bg.height - this._txtField.textHeight) / 2 + 7;
    this.addChild(this._bg);
    this.addChild(this._txtField);
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomLoadingTipsItem, "roomLoading.view.RoomLoadingTipsItem", {
  implements: [Disposeable],
  fields(this: RoomLoadingTipsItem) {
    this._bg ??= null;
    this._txtField ??= null;
  },
});
