// Gerado de `game/view/prop/UsedPropBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { Living } from "../../model/Living";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class UsedPropBar extends Sprite {
  declare _container: DisplayObjectContainer;
  declare _living: Living;
  declare _cells: DisplayObject[];

  constructor() {
    super();
    $init(this);
  }

  clearCells(): void {
  }

  setInfo(param1: Living): void {
    this.clearCells();
    var _loc2_: Living = this._living;
    this._living = this._living;
    this.addEventToLiving(this._living);
    if (_loc2_ != null) {
      this.removeEventFromLiving(_loc2_);
    }
  }

  addEventToLiving(param1: Living): void {
    param1.addEventListener(LivingEvent.USING_ITEM, $m(this, "__usingItem"));
  }

  __usingItem(param1: LivingEvent): void {
  }

  removeEventFromLiving(param1: Living): void {
    param1.removeEventListener(LivingEvent.USING_ITEM, $m(this, "__usingItem"));
  }

  dispose(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(UsedPropBar, "game.view.prop.UsedPropBar", {
  implements: [Disposeable],
  fields(this: UsedPropBar) {
    this._container ??= null;
    this._living ??= null;
    this._cells ??= null;
  },
});
