// Gerado de `socialContact/SocialContactManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import type { MicrocobolFrame } from "./microcobol/MicrocobolFrame";
import type { Event } from "@ddt/flash/events/Event";

export class SocialContactManager {
  declare _view: MicrocobolFrame;

  static _instance: SocialContactManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): SocialContactManager {
    if (SocialContactManager._instance == null) {
      SocialContactManager._instance = new SocialContactManager();
    }
    return SocialContactManager._instance;
  }

  showView(): void {
    this._view = ComponentFactory.Instance.creatComponentByStylename("MicrocobolFrame");
    this._view.show();
    this._view.addEventListener("submit", $m(this, "_submitExit"));
  }

  _submitExit(param1: Event): void {
  }

}
$class(SocialContactManager, "socialContact.SocialContactManager", {
  fields(this: SocialContactManager) {
    this._view ??= null;
  },
});
