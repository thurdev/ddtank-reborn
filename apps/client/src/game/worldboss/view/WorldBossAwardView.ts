// Gerado de `worldboss/view/WorldBossAwardView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { WorldBossAwardOptionLeftView } from "./WorldBossAwardOptionLeftView";
import { WorldBossAwardOptionRightView } from "./WorldBossAwardOptionRightView";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class WorldBossAwardView extends Sprite {
  declare _leftView: WorldBossAwardOptionLeftView;
  declare _rightView: WorldBossAwardOptionRightView;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._leftView = new WorldBossAwardOptionLeftView();
    this.addChild(this._leftView);
    this._rightView = new WorldBossAwardOptionRightView();
    this.addChild(this._rightView);
  }

  addEvent(): void {
    this._rightView.addEventListener(Event.CLOSE, $m(this, "__gotoBack"));
  }

  __gotoBack(param1: Event): void {
    this.dispose();
  }

  dispose(): void {
    if (this._leftView) {
      ObjectUtils.disposeObject(this._leftView);
    }
    this._leftView = null;
    if (this._rightView) {
      ObjectUtils.disposeObject(this._rightView);
    }
    this._rightView = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WorldBossAwardView, "worldboss.view.WorldBossAwardView", {
  implements: [Disposeable],
  fields(this: WorldBossAwardView) {
    this._leftView ??= null;
    this._rightView ??= null;
  },
});
