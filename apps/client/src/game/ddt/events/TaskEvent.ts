// Gerado de `ddt/events/TaskEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { QuestInfo } from "../data/quest/QuestInfo";
import type { QuestDataInfo } from "../data/quest/QuestDataInfo";

export class TaskEvent extends Event {
  declare _info: QuestInfo;
  declare _data: QuestDataInfo;

  static readonly INIT = "init";
  static readonly CHANGED: string = "changed";
  static readonly ADD: string = "add";
  static readonly REMOVE: string = "remove";
  static readonly FINISH: string = "finish";

  constructor(param1: string, param2: QuestInfo, param3: QuestDataInfo) {
    var $pre__info: QuestInfo = null;
    $pre__info = param2;
    var $pre__data: QuestDataInfo = null;
    $pre__data = param3;
    super(...$pre(new.target, { "_info": $pre__info, "_data": $pre__data }, [param1, false, false]) as [any, any, any]);
    $init(this);
  }

  get info(): QuestInfo {
    return this._info;
  }

  get data(): QuestDataInfo {
    return this._data;
  }

}
$class(TaskEvent, "ddt.events.TaskEvent", {
  fields(this: TaskEvent) {
    this._info ??= null;
    this._data ??= null;
  },
  describe: "a:info:ddt.data.quest::QuestInfo:readonly;a:data:ddt.data.quest::QuestDataInfo:readonly",
});
