// Gerado de `tryonSystem/TryonCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { ShopItemCell } from "../shop/view/ShopItemCell";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { SoundManager } from "../ddt/manager/SoundManager";
import { TaskManager } from "../ddt/manager/TaskManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { ItemTemplateInfo } from "../ddt/data/goods/ItemTemplateInfo";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class TryonCell extends ShopItemCell {
  declare _background: Bitmap;

  constructor(param1: DisplayObject, param2: ItemTemplateInfo = null, param3: boolean = true, param4: boolean = true) {
    super(param1, param2, param3, param4);
  }

  init(): void {
    super.init();
    this._background = ComponentFactory.Instance.creatBitmap("asset.core.cellBG");
    this.addChildAt(this._background, 0);
    this.overBg = ComponentFactory.Instance.creatBitmap("asset.core.cellLight");
  }

  onMouseOut(param1: MouseEvent): void {
  }

  onMouseOver(param1: MouseEvent): void {
  }

  set selected(param1: boolean) {
    if (!this.overBg.visible && param1) {
      SoundManager.instance.play("008");
    }
    this.overBg.visible = param1;
    TaskManager.itemAwardSelected = this.info.TemplateID;
  }

  get selected(): boolean {
    return this.overBg.visible;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._background);
    this._background = null;
    super.dispose();
  }

}
$class(TryonCell, "tryonSystem.TryonCell", {
  fields(this: TryonCell) {
    this._background ??= null;
  },
  describe: "a:selected:Boolean:readwrite",
});
