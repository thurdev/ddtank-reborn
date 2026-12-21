// Gerado de `ddt/view/caddyII/CaddyEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { Point } from "@ddt/flash/geom/Point";
import type { InventoryItemInfo } from "../../data/goods/InventoryItemInfo";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";

export class CaddyEvent extends Event {
  declare point: Point;
  declare lastTime: string;
  declare info: InventoryItemInfo;
  declare itemTemplateInfo: ItemTemplateInfo;
  declare dataList: any[];

  static readonly UPDATE_BADLUCK: string = "update_badLuck";

  constructor(param1: string, param2: boolean = false, param3: boolean = false) {
    super(param1, param2, param3);
    $init(this);
  }

}
$class(CaddyEvent, "ddt.view.caddyII.CaddyEvent", {
  fields(this: CaddyEvent) {
    this.point ??= null;
    this.lastTime ??= null;
    this.info ??= null;
    this.itemTemplateInfo ??= null;
    this.dataList ??= null;
  },
  describe: "v:point:flash.geom::Point;v:lastTime:String;v:info:ddt.data.goods::InventoryItemInfo;v:itemTemplateInfo:ddt.data.goods::ItemTemplateInfo;v:dataList:__AS3__.vec::Vector.<Object>",
});
