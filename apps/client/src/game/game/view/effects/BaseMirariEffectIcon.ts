// Gerado de `game/view/effects/BaseMirariEffectIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { Living } from "../../model/Living";

export class BaseMirariEffectIcon {
  declare _icon: Bitmap;
  declare _iconClass: string;
  declare _executed: boolean;
  declare src: number;

  static readonly MIRARI_TYPE: number = 0;

  constructor() {
    $init(this);
    this._icon = $as(ComponentFactory.Instance.creatBitmap(this._iconClass), Bitmap);
  }

  get single(): boolean {
    return false;
  }

  get mirariType(): number {
    return 0;
  }

  getEffectIcon(): Bitmap {
    return this._icon;
  }

  excuteEffect(param1: Living): void {
    this.excuteEffectImp(param1);
  }

  excuteEffectImp(param1: Living): void {
    this._executed = true;
  }

  unExcuteEffect(param1: Living): void {
  }

  dispose(): void {
    this._icon = null;
  }

}
$class(BaseMirariEffectIcon, "game.view.effects.BaseMirariEffectIcon", {
  fields(this: BaseMirariEffectIcon) {
    this._icon ??= null;
    this._iconClass ??= null;
    this._executed = true;
    this.src = -1;
  },
  describe: "v:src:int;a:single:Boolean:readonly;a:mirariType:int:readonly",
});
