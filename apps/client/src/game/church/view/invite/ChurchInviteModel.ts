// Gerado de `church/view/invite/ChurchInviteModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Event } from "@ddt/flash/events/Event";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class ChurchInviteModel extends EventDispatcher {
  declare _type: number;
  declare _currentList: any[];

  static readonly LIST_UPDATE: string = "listupdate";

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  setList(param1: number, param2: any[]): void {
    param1 |= 0;
    this._type = param1;
    this._currentList = param2;
    this.dispatchEvent(new Event(ChurchInviteModel.LIST_UPDATE));
  }

  get currentList(): any[] {
    return this._currentList;
  }

  get type(): number {
    return this._type;
  }

  dispose(): void {
  }

}
$class(ChurchInviteModel, "church.view.invite.ChurchInviteModel", {
  fields(this: ChurchInviteModel) {
    this._type ??= 0;
    this._currentList ??= null;
  },
  describe: "a:currentList:Array:readonly;a:type:int:readonly",
});
