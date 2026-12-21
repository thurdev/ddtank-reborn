// Gerado de `newTitle/event/NewTitleEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class NewTitleEvent extends Event {
  declare data: any[];

  static readonly NEWTITLE_OPENVIEW: string = "newTitleOpenView";
  static readonly NEWTITLE_HIDEVIEW: string = "newTitleHideView";
  static readonly TITLE_ITEM_CLICK: string = "titleItemClick";
  static readonly SELECT_TITLE: string = "selectTitle";
  static readonly SET_SELECT_TITLE: string = "setSelectTitle";

  constructor(type: string, obj: any[] = null) {
    super(type, undefined, undefined);
    $init(this);
    this.data = obj;
  }

}
$class(NewTitleEvent, "newTitle.event.NewTitleEvent", {
  fields(this: NewTitleEvent) {
    this.data ??= null;
  },
  describe: "v:data:Array",
});
