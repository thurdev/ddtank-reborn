// Gerado de `quest/RewardSelectedEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { QuestRewardCell } from "./QuestRewardCell";

export class RewardSelectedEvent extends Event {
  declare _itemCell: QuestRewardCell;

  static ITEM_SELECTED: string = "ItemSelected";

  constructor(param1: QuestRewardCell, param2: string = "ItemSelected", param3: boolean = false, param4: boolean = false) {
    super(param2, param3, param4);
    $init(this);
    this._itemCell = param1;
  }

  get itemCell(): QuestRewardCell {
    return this._itemCell;
  }

}
$class(RewardSelectedEvent, "quest.RewardSelectedEvent", {
  fields(this: RewardSelectedEvent) {
    this._itemCell ??= null;
  },
  describe: "a:itemCell:quest::QuestRewardCell:readonly",
});
