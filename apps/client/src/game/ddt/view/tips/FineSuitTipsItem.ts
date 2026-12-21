// Gerado de `ddt/view/tips/FineSuitTipsItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";

export class FineSuitTipsItem extends Sprite {
  declare _title: FilterFrameText;
  declare _text: FilterFrameText;
  declare _image: ScaleFrameImage;
  declare _type: number;

  constructor() {
    super();
    $init(this);
    this._title = ComponentFactory.Instance.creatComponentByStylename("fineSuit.tips.item");
    this.addChild(this._title);
    this._text = ComponentFactory.Instance.creatComponentByStylename("fineSuit.tips.itemProperty");
    this.addChild(this._text);
    this._image = ComponentFactory.Instance.creatComponentByStylename("fineSuit.tips.image");
    this.addChild(this._image);
  }

  set type(param1: number) {
    param1 |= 0;
    this._type = param1;
    this._image.setFrame(param1);
    this._title.setFrame(param1);
    this._text.setFrame(param1);
  }

  set complete(param1: boolean) {
    if (!param1) {
      return;
    }
    this._text.setFrame(6);
  }

  set titleText(param1: string) {
    this._title.text = param1;
  }

  set text(param1: string) {
    this._text.text = param1;
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
  }

}
$class(FineSuitTipsItem, "ddt.view.tips.FineSuitTipsItem", {
  implements: [Disposeable],
  fields(this: FineSuitTipsItem) {
    this._title ??= null;
    this._text ??= null;
    this._image ??= null;
    this._type ??= 0;
  },
  describe: "a:type:int:writeonly;a:complete:Boolean:writeonly;a:titleText:String:writeonly;a:text:String:writeonly",
});
