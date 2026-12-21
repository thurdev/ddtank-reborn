// Gerado de `ddt/view/caddyII/RightView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { SelectedCheckButton } from "../../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { InventoryItemInfo } from "../../data/goods/InventoryItemInfo";

export class RightView extends Sprite {
  declare _item: ItemTemplateInfo;
  declare _type: number;
  declare _autoCheck: SelectedCheckButton;

  static readonly START_TURN: string = "caddy_start_turn";
  static readonly START_MOVE_AFTER_TURN: string = "start_move_after_turn";

  constructor() {
    super();
    $init(this);
  }

  again(): void {
  }

  setSelectGoodsInfo(param1: InventoryItemInfo): void {
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._autoCheck);
    this._autoCheck = null;
  }

  get item(): ItemTemplateInfo {
    return this._item;
  }

  set item(param1: ItemTemplateInfo) {
    this._item = param1;
  }

  setType(param1: number): void {
    param1 |= 0;
    this._type = param1;
  }

  get openBtnEnable(): boolean {
    return false;
  }

}
$class(RightView, "ddt.view.caddyII.RightView", {
  implements: [Disposeable],
  fields(this: RightView) {
    this._item ??= null;
    this._type = 0;
    this._autoCheck ??= null;
  },
  describe: "a:item:ddt.data.goods::ItemTemplateInfo:readwrite;a:openBtnEnable:Boolean:readonly",
});
