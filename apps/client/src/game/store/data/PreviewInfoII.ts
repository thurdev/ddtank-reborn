// Gerado de `store/data/PreviewInfoII.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { getTimer } from "@ddt/flash/utils/functions";

export class PreviewInfoII {
  declare _info: InventoryItemInfo;
  declare _rate: number;

  constructor() {
    $init(this);
    this._info = new InventoryItemInfo();
  }

  data(param1: number, param2: number = 7): void {
    param1 |= 0; param2 = +param2;
    this._info.TemplateID = param1;
    ItemManager.fill(this._info);
    this._info.BeginDate = String(getTimer());
    this._info.ValidDate = param2;
    this._info.IsJudge = true;
  }

  setComposeProperty(param1: number, param2: number, param3: number, param4: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    this._info.AgilityCompose = param1;
    this._info.AttackCompose = param2;
    this._info.DefendCompose = param3;
    this._info.LuckCompose = param4;
  }

  get info(): InventoryItemInfo {
    return this._info;
  }

  set rate(param1: number) {
    param1 |= 0;
    this._rate = param1;
  }

  get rate(): number {
    return this._rate;
  }

}
$class(PreviewInfoII, "store.data.PreviewInfoII", {
  fields(this: PreviewInfoII) {
    this._info ??= null;
    this._rate ??= 0;
  },
  describe: "a:info:ddt.data.goods::InventoryItemInfo:readonly;a:rate:int:readwrite",
});
