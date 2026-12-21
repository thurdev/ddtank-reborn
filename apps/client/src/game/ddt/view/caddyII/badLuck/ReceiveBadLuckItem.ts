// Gerado de `ddt/view/caddyII/badLuck/ReceiveBadLuckItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { Shape } from "@ddt/flash/display/Shape";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseCell } from "../../../../bagAndInfo/cell/BaseCell";
import type { InventoryItemInfo } from "../../../data/goods/InventoryItemInfo";

export class ReceiveBadLuckItem extends Sprite {
  declare _bg: ScaleFrameImage;
  declare _RsortTxt: FilterFrameText;
  declare _RnameTxt: FilterFrameText;
  declare _RgoosTxt: FilterFrameText;
  declare _topThteeBit: ScaleFrameImage;
  declare _cell: BaseCell;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("caddy.badLuck.RbadLuckItemBG");
    this._RsortTxt = ComponentFactory.Instance.creatComponentByStylename("caddy.badLuck.RsortTxt");
    this._RnameTxt = ComponentFactory.Instance.creatComponentByStylename("caddy.badLuck.RNameTxt");
    this._RgoosTxt = ComponentFactory.Instance.creatComponentByStylename("caddy.badLuck.RgoodsTxt");
    this._topThteeBit = ComponentFactory.Instance.creatComponentByStylename("caddy.RBadTopThreeRink");
    var _loc1_: Shape = new Shape();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 28, 28);
    _loc1_.graphics.endFill();
    this._cell = ComponentFactory.Instance.creatCustomObject("badLuck.itemCell", [_loc1_]);
    this.addChild(this._bg);
    this.addChild(this._RsortTxt);
    this.addChild(this._RnameTxt);
    this.addChild(this._RgoosTxt);
    this.addChild(this._topThteeBit);
    this.addChild(this._cell);
  }

  update(param1: number, param2: string, param3: InventoryItemInfo): void {
    param1 |= 0;
    this._bg.setFrame(param1 % 2 + 1);
    this._RsortTxt.text = param1 + 1 + "th";
    this._topThteeBit.setFrame(param1 < 3 ? int(int(param1 + 1)) : int(int(1)));
    this._topThteeBit.visible = param1 < 3;
    this._RsortTxt.visible = param1 >= 3;
    this._RnameTxt.text = param2;
    this._RgoosTxt.text = param3.Name;
    this._cell.info = param3;
  }

  get height(): number {
    return 34;
  }

  dispose(): void {
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._RsortTxt) {
      ObjectUtils.disposeObject(this._RsortTxt);
    }
    this._RsortTxt = null;
    if (this._RnameTxt) {
      ObjectUtils.disposeObject(this._RnameTxt);
    }
    this._RnameTxt = null;
    if (this._RgoosTxt) {
      ObjectUtils.disposeObject(this._RgoosTxt);
    }
    this._RgoosTxt = null;
    if (this._topThteeBit) {
      ObjectUtils.disposeObject(this._topThteeBit);
    }
    this._topThteeBit = null;
    if (this._cell) {
      ObjectUtils.disposeObject(this._cell);
    }
    this._cell = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(ReceiveBadLuckItem, "ddt.view.caddyII.badLuck.ReceiveBadLuckItem", {
  implements: [Disposeable],
  fields(this: ReceiveBadLuckItem) {
    this._bg ??= null;
    this._RsortTxt ??= null;
    this._RnameTxt ??= null;
    this._RgoosTxt ??= null;
    this._topThteeBit ??= null;
    this._cell ??= null;
  },
  describe: "a:height:Number:readonly",
});
