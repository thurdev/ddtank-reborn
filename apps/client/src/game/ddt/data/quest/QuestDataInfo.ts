// Gerado de `ddt/data/quest/QuestDataInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";

export class QuestDataInfo {
  declare repeatLeft: number;
  declare hadChecked: boolean;
  declare quality: number;
  declare _questID: number;
  declare _progress: any[];
  declare CompleteDate: Date;
  declare _isAchieved: boolean;
  declare _isNew: boolean;
  declare _informed: boolean;
  declare _isExist: boolean;

  constructor(param1: number) {
    param1 |= 0;
    $init(this);
    this._questID = param1;
    this.hadChecked = false;
    this._isNew = false;
    this._informed = false;
  }

  set isExist(param1: boolean) {
    this._isExist = param1;
  }

  get isExist(): boolean {
    return this._isExist;
  }

  get id(): number {
    return this._questID;
  }

  set isNew(param1: boolean) {
    this._isNew = param1;
  }

  get isNew(): boolean {
    return this._isNew;
  }

  set informed(param1: boolean) {
    this._informed = param1;
  }

  get needInformed(): boolean {
    if (!this._informed && this._isNew) {
      return true;
    }
    return false;
  }

  get isAchieved(): boolean {
    return this._isAchieved;
  }

  set isAchieved(param1: boolean) {
    this._isAchieved = param1;
  }

  setProgress(param1: number, param2: number = 0, param3: number = 0, param4: number = 0): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    if (!this._progress) {
      this._progress = new Array();
    }
    this._progress[0] = param1;
    this._progress[1] = param2;
    this._progress[2] = param3;
    this._progress[3] = param4;
  }

  get progress(): any[] {
    return this._progress;
  }

  get isCompleted(): boolean {
    if (!this._progress) {
      return false;
    }
    if (this._progress[0] <= 0 && this._progress[1] <= 0 && this._progress[2] <= 0 && this._progress[3] <= 0) {
      return true;
    }
    return false;
  }

  get ConditionCount(): number {
    if (this._progress[0]) {
      return int(this._progress[0]);
    }
    return 0;
  }

  set ConditionCount(param1: number) {
    param1 |= 0;
  }

}
$class(QuestDataInfo, "ddt.data.quest.QuestDataInfo", {
  fields(this: QuestDataInfo) {
    this.repeatLeft ??= 0;
    this.hadChecked ??= false;
    this.quality ??= 0;
    this._questID ??= 0;
    this._progress ??= null;
    this.CompleteDate ??= null;
    this._isAchieved ??= false;
    this._isNew ??= false;
    this._informed ??= false;
    this._isExist ??= false;
  },
  describe: "v:repeatLeft:int;v:hadChecked:Boolean;v:quality:int;v:CompleteDate:Date;a:isExist:Boolean:readwrite;a:id:int:readonly;a:isNew:Boolean:readwrite;a:informed:Boolean:writeonly;a:needInformed:Boolean:readonly;a:isAchieved:Boolean:readwrite;a:progress:Array:readonly;a:isCompleted:Boolean:readonly;a:ConditionCount:int:readwrite",
});
