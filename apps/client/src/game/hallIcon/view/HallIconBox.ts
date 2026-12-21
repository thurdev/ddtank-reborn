// Gerado de `hallIcon/view/HallIconBox.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class HallIconBox extends Sprite {
  declare _iconSprite: Sprite;
  declare _iconSpriteBg: ScaleBitmapImage;

  constructor() {
    super();
    $init(this);
    this._iconSpriteBg = ComponentFactory.Instance.creatComponentByStylename("hallIconPanel.iconSpriteBg");
    super.addChild(this._iconSpriteBg);
    this._iconSprite = new Sprite();
    super.addChild(this._iconSprite);
  }

  addChild<T extends DisplayObject>(child: T): T {
    return this._iconSprite.addChild(child);
  }

  getChildIndex(child: DisplayObject): number {
    return this._iconSprite.getChildIndex(child);
  }

  removeChildAt(index: number): DisplayObject {
    index |= 0;
    return this._iconSprite.removeChildAt(index);
  }

  set x(value: number) {
    value = +value;
    super.x = value;
    this.updateBg();
  }

  set y(value: number) {
    value = +value;
    super.y = value;
    this.updateBg();
  }

  get numChildren(): number {
    return this._iconSprite.numChildren;
  }

  updateBg(): void {
    this._iconSpriteBg.width = this._iconSprite.width + 12;
    this._iconSpriteBg.height = this._iconSprite.height + 10;
    this._iconSpriteBg.x = this._iconSprite.x - 12;
    this._iconSpriteBg.y = this._iconSprite.y - 10;
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this._iconSprite);
    ObjectUtils.disposeObject(this._iconSprite);
    this._iconSprite = null;
    ObjectUtils.disposeObject(this._iconSpriteBg);
    this._iconSpriteBg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get x(): any { return super.x; }
  get y(): any { return super.y; }
}
$class(HallIconBox, "hallIcon.view.HallIconBox", {
  implements: [Disposeable],
  fields(this: HallIconBox) {
    this._iconSprite ??= null;
    this._iconSpriteBg ??= null;
  },
  describe: "a:x:Number:writeonly;a:y:Number:writeonly;a:numChildren:int:readonly",
});
