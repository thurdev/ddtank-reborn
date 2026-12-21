// Gerado de `bagAndInfo/changeSex/ChangeSexAlertFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { SimpleAlert } from "../../com/pickgliss/ui/controls/alert/SimpleAlert";

export class ChangeSexAlertFrame extends SimpleAlert {
  declare _bagType: number;
  declare _place: number;

  constructor() {
    super();
  }

  get bagType(): number {
    return this._bagType;
  }

  set bagType(param1: number) {
    param1 |= 0;
    this._bagType = param1;
  }

  get place(): number {
    return this._place;
  }

  set place(param1: number) {
    param1 |= 0;
    this._place = param1;
  }

}
$class(ChangeSexAlertFrame, "bagAndInfo.changeSex.ChangeSexAlertFrame", {
  fields(this: ChangeSexAlertFrame) {
    this._bagType ??= 0;
    this._place ??= 0;
  },
  describe: "a:bagType:int:readwrite;a:place:int:readwrite",
});
