// Gerado de `store/view/storeBag/StoreBagbgbmp.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IBagDrag } from "./IBagDrag";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { DragManager } from "../../../ddt/manager/DragManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { IDragable } from "../../../ddt/interfaces/IDragable";

export class StoreBagbgbmp extends Sprite {
  declare bg: Scale9CornerImage;

  constructor() {
    super();
    $init(this);
    this.bg = ComponentFactory.Instance.creat("store.bagScaleBGAsset");
    this.addChild(this.bg);
  }

  dragDrop(param1: DragEffect): void {
    var _loc2_: InventoryItemInfo = null;
    if (PlayerManager.Instance.Self.bagLocked) {
      return;
    }
    if ($is(param1.data, InventoryItemInfo)) {
      _loc2_ = $as(param1.data, InventoryItemInfo);
      param1.action = DragEffect.NONE;
      DragManager.acceptDrag(this);
    }
  }

  dragStop(param1: DragEffect): void {
  }

  getSource(): IDragable {
    return this;
  }

  dispose(): void {
    if (this.bg) {
      ObjectUtils.disposeObject(this.bg);
    }
    this.bg = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StoreBagbgbmp, "store.view.storeBag.StoreBagbgbmp", {
  implements: [IBagDrag],
  fields(this: StoreBagbgbmp) {
    this.bg ??= null;
  },
});
