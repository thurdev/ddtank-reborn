// Gerado de `exitPrompt/ExitPromptModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init } from "@ddt/flash/as3";
import { TaskManager } from "../ddt/manager/TaskManager";
import { MailManager } from "../email/manager/MailManager";
import { QuestInfo } from "../ddt/data/quest/QuestInfo";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";

export class ExitPromptModel {
  declare _list0Arr: any[];
  declare _list1Arr: any[];
  declare _list2Num: number;

  constructor() {
    $init(this);
    this._init();
  }

  _init(): void {
    this._list0Arr = new Array();
    this._list1Arr = new Array();
    if (TaskManager.getAvailableQuests(2).list && TaskManager.getAvailableQuests(3).list) {
      this._list0Arr = this._returnList0Arr(TaskManager.getAvailableQuests(2).list);
      this._list1Arr = this._returnList1Arr(TaskManager.getAvailableQuests(3).list);
    }
    if (MailManager.Instance.Model && MailManager.Instance.Model.noReadMails) {
      this._list2Num = MailManager.Instance.Model.noReadMails.length;
    }
  }

  _returnList0Arr(param1: any[]): any[] {
    var _loc2_: any[] = new Array();
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      _loc2_[_loc3_] = new Array();
      $dset(_loc2_[_loc3_], 0, (param1[_loc3_] as QuestInfo).Title);
      if ((param1[_loc3_] as QuestInfo).RepeatMax > 50) {
        $dset(_loc2_[_loc3_], 1, LanguageMgr.GetTranslation("ddt.exitPrompt.alotofTask"));
      }
      else if ((param1[_loc3_] as QuestInfo).RepeatMax == 1) {
        $dset(_loc2_[_loc3_], 1, "0" + "/" + String((param1[_loc3_] as QuestInfo).RepeatMax));
      }
      else {
        $dset(_loc2_[_loc3_], 1, String((param1[_loc3_] as QuestInfo).RepeatMax - (param1[_loc3_] as QuestInfo).data.repeatLeft) + "/" + String((param1[_loc3_] as QuestInfo).RepeatMax));
      }
      _loc3_++;
    }
    return _loc2_;
  }

  _returnList1Arr(param1: any[]): any[] {
    var _loc2_: any[] = new Array();
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      _loc2_[_loc3_] = new Array();
      $dset(_loc2_[_loc3_], 0, (param1[_loc3_] as QuestInfo).Title);
      if ((param1[_loc3_] as QuestInfo).RepeatMax > 50) {
        $dset(_loc2_[_loc3_], 1, LanguageMgr.GetTranslation("ddt.exitPrompt.alotofTask"));
      }
      else if ((param1[_loc3_] as QuestInfo).RepeatMax == 1) {
        $dset(_loc2_[_loc3_], 1, "0" + "/" + String((param1[_loc3_] as QuestInfo).RepeatMax));
      }
      else {
        $dset(_loc2_[_loc3_], 1, String((param1[_loc3_] as QuestInfo).RepeatMax - (param1[_loc3_] as QuestInfo).data.repeatLeft) + "/" + String((param1[_loc3_] as QuestInfo).RepeatMax));
      }
      _loc3_++;
    }
    return _loc2_;
  }

  get list0Arr(): any[] {
    return this._list0Arr;
  }

  get list1Arr(): any[] {
    return this._list1Arr;
  }

  get list2Num(): number {
    return this._list2Num;
  }

}
$class(ExitPromptModel, "exitPrompt.ExitPromptModel", {
  fields(this: ExitPromptModel) {
    this._list0Arr ??= null;
    this._list1Arr ??= null;
    this._list2Num ??= 0;
  },
  describe: "a:list0Arr:Array:readonly;a:list1Arr:Array:readonly;a:list2Num:int:readonly",
});
