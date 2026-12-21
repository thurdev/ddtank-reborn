// Gerado de `store/events/ChoosePanelEvnet.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class ChoosePanelEvnet extends Event {
  declare _currentPanel: number;

  static readonly CHOOSEPANELEVENT: string = "ChoosePanelEvent";

  constructor(param1: number) {
    param1 |= 0;
    var $pre__currentPanel: number = 0;
    $pre__currentPanel = param1;
    super(...$pre(new.target, { "_currentPanel": $pre__currentPanel }, [ChoosePanelEvnet.CHOOSEPANELEVENT, true]) as [any, any]);
    $init(this);
  }

  get currentPanle(): number {
    return this._currentPanel;
  }

}
$class(ChoosePanelEvnet, "store.events.ChoosePanelEvnet", {
  fields(this: ChoosePanelEvnet) {
    this._currentPanel ??= 0;
  },
  describe: "a:currentPanle:int:readonly",
});
