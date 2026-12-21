// Gerado de `times/data/TimesEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { TimesPicInfo } from "./TimesPicInfo";

export class TimesEvent extends Event {
  declare info: TimesPicInfo;
  declare params: any[];

  static readonly PURCHASE: string = "purchase";
  static readonly PLAY_SOUND: string = "playSound";
  static readonly GOTO_HOME_PAGE: string = "gotoHomepage";
  static readonly GOTO_CONTENT: string = "gotoContent";
  static readonly GOTO_PRE_CONTENT: string = "gotoPreContent";
  static readonly GOTO_NEXT_CONTENT: string = "gotoNextContent";
  static readonly PUSH_TIP_ITEMS: string = "pushTipItems";
  static readonly PUSH_TIP_CELLS: string = "pushTipCells";
  static readonly THUMBNAIL_LOAD_COMPLETE: string = "thumbnailLoadComplete";
  static readonly CLOSE_VIEW: string = "closeView";
  static readonly GOT_EGG: string = "gotEgg";

  constructor(param1: string, param2: TimesPicInfo = null, param3: any[] = null, param4: boolean = false, param5: boolean = false) {
    var $pre_info: TimesPicInfo = null;
    $pre_info = param2;
    var $pre_params: any[] = null;
    $pre_params = param3;
    super(...$pre(new.target, { "info": $pre_info, "params": $pre_params }, [param1, param4, param5]) as [any, any, any]);
    $init(this);
  }

}
$class(TimesEvent, "times.data.TimesEvent", {
  fields(this: TimesEvent) {
    this.info ??= null;
    this.params ??= null;
  },
  describe: "v:info:times.data::TimesPicInfo;v:params:Array",
});
