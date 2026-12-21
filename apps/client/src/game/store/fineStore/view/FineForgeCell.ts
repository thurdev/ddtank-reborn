// Gerado de `store/fineStore/view/FineForgeCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, $pre } from "@ddt/flash/as3";
import { BaseCell } from "../../../bagAndInfo/cell/BaseCell";
import { ISelectable } from "../../../com/pickgliss/ui/controls/ISelectable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { GoodTipInfo } from "../../../ddt/view/tips/GoodTipInfo";
import { UICreatShortcut } from "../../../com/pickgliss/ui/UICreatShortcut";
import { Point } from "@ddt/flash/geom/Point";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class FineForgeCell extends BaseCell {
  declare _select: boolean;
  declare _shine: Bitmap;
  declare _text: FilterFrameText;
  declare _type: number;
  declare _name: string;

  constructor(param1: number, param2: string = "", param3: ItemTemplateInfo = null, param4: boolean = true, param5: boolean = true) {
    param1 |= 0;
    var $pre__type: number = 0;
    $pre__type = param1;
    var $pre__name: string = null;
    $pre__name = param2;
    var _loc6_: DisplayObject = ComponentFactory.Instance.creatBitmap("store.fineforge.cellBg" + $pre__type);
    super(...$pre(new.target, { "_type": $pre__type, "_name": $pre__name }, [_loc6_, param3, param4, param5]) as [any, any, any, any]);
  }

  set info(param1: ItemTemplateInfo) {
    super.info = param1;
    if (this._tipData && $is(this._tipData, GoodTipInfo)) {
      (this._tipData as GoodTipInfo).suitIcon = true;
    }
  }

  createChildren(): void {
    super.createChildren();
    this._text = UICreatShortcut.creatTextAndAdd("storeFine.cell.text", this._name, this);
    this._shine = UICreatShortcut.creatAndAdd("store.fineforge.cellShine", this);
    this._shine.visible = false;
    this.PicPos = new Point(5, 6);
  }

  set bgType(param1: number) {
    param1 |= 0;
    if (this._type == param1) {
      return;
    }
    this._type = param1;
    ObjectUtils.disposeObject(this._bg);
    this._bg = ComponentFactory.Instance.creatBitmap("store.fineforge.cellBg" + this._type);
    this.addChildAt(this._bg, 0);
  }

  get type(): number {
    return this._type;
  }

  get cellName(): string {
    return this._name;
  }

  set selected(param1: boolean) {
    if (this._select == param1) {
      return;
    }
    this._select = param1;
    this._shine.visible = param1;
  }

  get selected(): boolean {
    return this._select;
  }

  set autoSelect(param1: boolean) {
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._text);
    this._text = null;
    ObjectUtils.disposeObject(this._shine);
    this._shine = null;
    super.dispose();
  }

  get info(): any { return super.info; }
}
$class(FineForgeCell, "store.fineStore.view.FineForgeCell", {
  implements: [ISelectable],
  fields(this: FineForgeCell) {
    this._select ??= false;
    this._shine ??= null;
    this._text ??= null;
    this._type ??= 0;
    this._name ??= null;
  },
  describe: "a:info:ddt.data.goods::ItemTemplateInfo:writeonly;a:bgType:int:writeonly;a:type:int:readonly;a:cellName:String:readonly;a:selected:Boolean:readwrite;a:autoSelect:Boolean:writeonly",
});
