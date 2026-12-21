// Gerado de `ddt/data/goods/ShopCarItemInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { ShopItemInfo } from "./ShopItemInfo";
import { Event } from "@ddt/flash/events/Event";
import type { ItemPrice } from "./ItemPrice";

export class ShopCarItemInfo extends ShopItemInfo {
  declare _currentBuyType: number;
  declare _color: string;
  declare dressing: boolean;
  declare ModelSex: boolean;
  declare colorValue: string;
  declare place: number;
  declare skin: string;

  constructor(param1: number, param2: number, param3: number = 0) {
    param1 |= 0; param2 |= 0; param3 |= 0;
    super(param1, param2);
    this.currentBuyType = 1;
    if (param3 == 14) {
      this.currentBuyType = 2;
    }
    this.dressing = false;
  }

  set Property8(param1: string) {
    super.TemplateInfo.Property8 = param1;
    var _loc2_: number = 0;
    while (_loc2_ < param1.length - 1) {
      this._color += "|";
      _loc2_++;
    }
  }

  get Property8(): string {
    return super.TemplateInfo.Property8;
  }

  get CategoryID(): number {
    return int(this.TemplateInfo.CategoryID);
  }

  get Color(): string {
    return this._color;
  }

  set Color(param1: string) {
    if (this._color != param1) {
      this._color = param1;
      this.dispatchEvent(new Event(Event.CHANGE));
    }
  }

  set currentBuyType(param1: number) {
    param1 |= 0;
    this._currentBuyType = param1;
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  get currentBuyType(): number {
    return this._currentBuyType;
  }

  getCurrentPrice(): ItemPrice {
    return this.getItemPrice(this._currentBuyType);
  }

}
$class(ShopCarItemInfo, "ddt.data.goods.ShopCarItemInfo", {
  fields(this: ShopCarItemInfo) {
    this._currentBuyType = 1;
    this._color = "";
    this.dressing ??= false;
    this.ModelSex ??= false;
    this.colorValue = "";
    this.place ??= 0;
    this.skin = "";
  },
  describe: "v:dressing:Boolean;v:ModelSex:Boolean;v:colorValue:String;v:place:int;v:skin:String;a:Property8:String:readwrite;a:CategoryID:int:readonly;a:Color:String:readwrite;a:currentBuyType:int:readwrite",
});
