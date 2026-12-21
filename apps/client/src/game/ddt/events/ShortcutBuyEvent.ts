// Gerado de `ddt/events/ShortcutBuyEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class ShortcutBuyEvent extends Event {
  declare _itemID: number;
  declare _itemNum: number;

  static readonly SHORTCUT_BUY: string = "shortcutBuy";
  static readonly SHORTCUT_BUY_MONEY_OK: string = "shortcutBuyMoneyOk";
  static readonly SHORTCUT_BUY_MONEY_CANCEL: string = "shortcutBuyMoneyCancel";

  constructor(param1: number, param2: number, param3: boolean = false, param4: boolean = false, param5: string = "shortcutBuy") {
    param1 |= 0; param2 |= 0;
    super(param5, param3, param4);
    $init(this);
    this._itemID = param1;
    this._itemNum = param2;
  }

  get ItemID(): number {
    return this._itemID;
  }

  get ItemNum(): number {
    return this._itemNum;
  }

}
$class(ShortcutBuyEvent, "ddt.events.ShortcutBuyEvent", {
  fields(this: ShortcutBuyEvent) {
    this._itemID ??= 0;
    this._itemNum ??= 0;
  },
  describe: "a:ItemID:int:readonly;a:ItemNum:int:readonly",
});
