// Gerado de `shop/view/ShopBugleViewItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ISelectable } from "../../com/pickgliss/ui/controls/ISelectable";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { ShopItemCell } from "./ShopItemCell";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class ShopBugleViewItem extends Sprite {
  declare _bg: ScaleFrameImage;
  declare _cell: ShopItemCell;
  declare _count: string;
  declare _money: number;
  declare _countTxt: FilterFrameText;
  declare _moneyTxt: FilterFrameText;
  declare _type: number;

  constructor(param1: number = 0, param2: string = "", param3: number = 0, param4: ShopItemCell = null) {
    param1 |= 0; param3 |= 0;
    super();
    $init(this);
    this.buttonMode = true;
    this._type = param1;
    this._count = param2;
    this._money = param3;
    this._cell = param4;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("shop.BugleViewBg");
    this._countTxt = ComponentFactory.Instance.creatComponentByStylename("shop.BugleViewCountText");
    this._moneyTxt = ComponentFactory.Instance.creatComponentByStylename("shop.BugleViewMoneyText");
    this._moneyTxt.mouseEnabled = false;
    this._countTxt.mouseEnabled = false;
    this._countTxt.text = this._count;
    this._moneyTxt.text = String(this._money) + LanguageMgr.GetTranslation("money");
    this._bg.setFrame(1);
    this.addChild(this._bg);
    this.addChild(this._cell);
    this.addChild(this._countTxt);
    this.addChild(this._moneyTxt);
  }

  set autoSelect(param1: boolean) {
  }

  get selected(): boolean {
    return this._bg.getFrame == 2;
  }

  set selected(param1: boolean) {
    this._bg.setFrame(!!param1 ? int(int(2)) : int(int(1)));
  }

  asDisplayObject(): DisplayObject {
    return $as(this, DisplayObject);
  }

  get type(): number {
    return this._type;
  }

  get count(): string {
    return this._count;
  }

  get money(): number {
    return this._money;
  }

  dispose(): void {
    this._bg.dispose();
    this._bg = null;
    this._cell.dispose();
    this._cell = null;
    this._countTxt.dispose();
    this._countTxt = null;
    this._moneyTxt.dispose();
    this._moneyTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ShopBugleViewItem, "shop.view.ShopBugleViewItem", {
  implements: [ISelectable, Disposeable],
  fields(this: ShopBugleViewItem) {
    this._bg ??= null;
    this._cell ??= null;
    this._count ??= null;
    this._money ??= 0;
    this._countTxt ??= null;
    this._moneyTxt ??= null;
    this._type ??= 0;
  },
  describe: "a:autoSelect:Boolean:writeonly;a:selected:Boolean:readwrite;a:type:int:readonly;a:count:String:readonly;a:money:int:readonly",
});
