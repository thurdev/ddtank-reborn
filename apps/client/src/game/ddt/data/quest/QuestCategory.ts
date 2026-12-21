// Gerado de `ddt/data/quest/QuestCategory.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { TaskManager } from "../../manager/TaskManager";
import type { QuestInfo } from "./QuestInfo";

export class QuestCategory {
  declare _completedQuestArray: any[];
  declare _newQuestArray: any[];
  declare _questArray: any[];

  constructor() {
    $init(this);
    this._completedQuestArray = new Array();
    this._newQuestArray = new Array();
    this._questArray = new Array();
  }

  addNew(param1: QuestInfo): void {
    this._newQuestArray.push(param1);
  }

  addCompleted(param1: QuestInfo): void {
    this._completedQuestArray.push(param1);
  }

  addQuest(param1: QuestInfo): void {
    this._questArray.push(param1);
  }

  get list(): any[] {
    return this._completedQuestArray.concat(this._newQuestArray.concat(this._questArray));
  }

  get haveNew(): boolean {
    var _loc1_: QuestInfo = null;
    for (_loc1_ of $each(this._newQuestArray)) {
      if (_loc1_.data && _loc1_.data.isNew) {
        return true;
      }
    }
    return false;
  }

  get haveRecommend(): boolean {
    var _loc1_: number = 0;
    while (_loc1_ < this.list.length) {
      if (this.list[_loc1_].StarLev == 1) {
        return true;
      }
      _loc1_++;
    }
    return false;
  }

  get haveClickedNew(): boolean {
    var _loc1_: QuestInfo = null;
    for (_loc1_ of $each(this._newQuestArray)) {
      if (_loc1_ == TaskManager.currentNewQuest) {
        return true;
      }
    }
    return false;
  }

  get haveCompleted(): boolean {
    return this._completedQuestArray.length > 0;
  }

}
$class(QuestCategory, "ddt.data.quest.QuestCategory", {
  fields(this: QuestCategory) {
    this._completedQuestArray ??= null;
    this._newQuestArray ??= null;
    this._questArray ??= null;
  },
  describe: "a:list:Array:readonly;a:haveNew:Boolean:readonly;a:haveRecommend:Boolean:readonly;a:haveClickedNew:Boolean:readonly;a:haveCompleted:Boolean:readonly",
});
