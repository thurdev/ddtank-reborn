// Gerado de `quest/QuestBubbleMode.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { TaskManager } from "../ddt/manager/TaskManager";
import { QuestInfo } from "../ddt/data/quest/QuestInfo";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";

export class QuestBubbleMode {
  declare _questInfoCompleteArr: any[];
  declare _questInfoArr: any[];
  declare _questInfoTxtArr: any[];
  declare _isShowIn: boolean;

  constructor() {
    $init(this);
  }

  get questsInfo(): any[] {
    var _loc1_: any[] = [];
    this._questInfoCompleteArr = [];
    this._questInfoArr = [];
    _loc1_ = TaskManager.getAvailableQuests().list;
    return this._reseachComplete(_loc1_);
  }

  _addInfoToArr(param1: QuestInfo): void {
    if (param1.canViewWithProgress && this._questInfoArr.length < 5 && (!this._isShowIn || this._isShowIn && param1.isCompleted)) {
      this._questInfoArr.push(param1);
    }
  }

  _reseachComplete(param1: any[]): any[] {
    this._reseachInfoForId(param1);
    return this._setTxtInArr();
  }

  _setTxtInArr(): any[] {
    var _loc3_: number = 0;
    var _loc4_: number = NaN;
    var _loc5_: number = NaN;
    var _loc6_: number = 0;
    var _loc7_: any = null;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc1_: any[] = new Array();
    for (var _loc2_: number = 0; _loc2_ < this._questInfoArr.length; _loc2_++) {
      if ((this._questInfoArr[_loc2_] as QuestInfo).Type == 3) {
        if ((this._questInfoArr[_loc2_] as QuestInfo).id >= 2000 && (this._questInfoArr[_loc2_] as QuestInfo).id <= 2018) {
          continue;
        }
      }
      _loc3_ = 0;
      _loc4_ = Number((this._questInfoArr[_loc2_] as QuestInfo).progress[0]);
      _loc5_ = Number((this._questInfoArr[_loc2_] as QuestInfo)._conditions[0].target);
      _loc6_ = 1;
      while ((this._questInfoArr[_loc2_] as QuestInfo)._conditions[_loc6_]) {
        _loc8_ = int((this._questInfoArr[_loc2_] as QuestInfo).progress[_loc6_]);
        _loc9_ = int((this._questInfoArr[_loc2_] as QuestInfo)._conditions[_loc6_].target);
        if (_loc8_ != 0) {
          if (_loc8_ / _loc9_ < _loc4_ / _loc5_ || _loc4_ == 0) {
            _loc4_ = _loc8_;
            _loc5_ = _loc9_;
            _loc3_ = _loc6_;
          }
        }
        _loc6_++;
      }
      _loc7_ = new Object();
      switch ((this._questInfoArr[_loc2_] as QuestInfo).Type) {
        case 0:
          _loc7_.txtI = LanguageMgr.GetTranslation("tank.view.quest.bubble.TankLink");
          break;
        case 1:
          _loc7_.txtI = LanguageMgr.GetTranslation("tank.view.quest.bubble.BranchLine");
          break;
        case 2:
          _loc7_.txtI = LanguageMgr.GetTranslation("tank.view.quest.bubble.Daily");
          break;
        case 3:
          _loc7_.txtI = LanguageMgr.GetTranslation("tank.view.quest.bubble.Act");
          break;
        case 4:
          _loc7_.txtI = LanguageMgr.GetTranslation("tank.view.quest.bubble.VIP");
          break;
      }
      if ((this._questInfoArr[_loc2_] as QuestInfo).isCompleted) {
        _loc7_.txtI = "<font COLOR=\'#8be961\'>" + _loc7_.txtI + "</font>";
        _loc7_.txtII = "<font COLOR=\'#8be961\'>" + this._analysisStrIII((this._questInfoArr[_loc2_] as QuestInfo)) + "</font>";
        _loc7_.txtIII = "<font COLOR=\'#8be961\'>" + this._analysisStrIV((this._questInfoArr[_loc2_] as QuestInfo)) + "</font>";
      }
      else {
        _loc7_.txtII = this._analysisStrII((this._questInfoArr[_loc2_] as QuestInfo)._conditions[_loc3_].description);
        _loc7_.txtIII = (this._questInfoArr[_loc2_] as QuestInfo).conditionStatus[_loc3_];
      }
      _loc1_.push(_loc7_);
    }
    return _loc1_;
  }

  _analysisStrII(param1: string): string {
    var _loc2_: string = null;
    if (param1.length <= 6) {
      _loc2_ = param1;
    }
    else {
      _loc2_ = param1.substr(0, 6);
      _loc2_ += "...";
    }
    return _loc2_;
  }

  _analysisStrIII(param1: QuestInfo): string {
    var _loc2_: string = "";
    var _loc3_: number = 0;
    while (_loc3_ < param1._conditions.length) {
      if (param1.progress[_loc3_] <= 0) {
        return param1._conditions[_loc3_].description;
      }
      _loc3_++;
    }
    return _loc2_;
  }

  _analysisStrIV(param1: QuestInfo): string {
    var _loc2_: string = "";
    var _loc3_: number = 0;
    while (_loc3_ < param1._conditions.length) {
      if (param1.progress[_loc3_] <= 0) {
        return param1.conditionStatus[_loc3_];
      }
      _loc3_++;
    }
    return _loc2_;
  }

  _reseachInfoForId(param1: any[]): void {
    var _loc5_: number = NaN;
    var _loc6_: IndexObj = null;
    var _loc2_: any[] = new Array();
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      _loc5_ = (param1[_loc3_] as QuestInfo).questProgressNum;
      _loc6_ = new IndexObj(_loc3_, _loc5_);
      _loc2_.push(_loc6_);
      _loc3_++;
    }
    _loc2_.sortOn("progressNum", Array.NUMERIC);
    _loc3_ = 0;
    while (_loc3_ < _loc2_.length) {
      this._questInfoCompleteArr.push((param1[_loc2_[_loc3_].id] as QuestInfo));
      _loc3_++;
    }
    var _loc4_: number = 0;
    _loc3_ = 0;
    while (_loc3_ < this._questInfoCompleteArr.length) {
      if (this._questInfoCompleteArr[_loc3_].questProgressNum != this._questInfoCompleteArr[_loc4_].questProgressNum) {
        this._checkInfoArr(4, _loc4_, _loc3_);
        this._checkInfoArr(3, _loc4_, _loc3_);
        this._checkInfoArr(2, _loc4_, _loc3_);
        this._checkInfoArr(0, _loc4_, _loc3_);
        this._checkInfoArr(1, _loc4_, _loc3_);
        _loc4_ = _loc3_;
      }
      _loc3_++;
    }
    this._checkInfoArr(4, _loc4_, this._questInfoCompleteArr.length);
    this._checkInfoArr(3, _loc4_, this._questInfoCompleteArr.length);
    this._checkInfoArr(2, _loc4_, this._questInfoCompleteArr.length);
    this._checkInfoArr(0, _loc4_, this._questInfoCompleteArr.length);
    this._checkInfoArr(1, _loc4_, this._questInfoCompleteArr.length);
  }

  _checkInfoArr(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: number = param2;
    while (_loc4_ < param3) {
      if ((this._questInfoCompleteArr[_loc4_] as QuestInfo).Type == param1) {
        this._addInfoToArr(this._questInfoCompleteArr[_loc4_]);
      }
      _loc4_++;
    }
  }

  getQuestInfoById(param1: number): QuestInfo {
    param1 |= 0;
    return this._questInfoArr[param1];
  }

}
$class(QuestBubbleMode, "quest.QuestBubbleMode", {
  fields(this: QuestBubbleMode) {
    this._questInfoCompleteArr ??= null;
    this._questInfoArr ??= null;
    this._questInfoTxtArr ??= null;
    this._isShowIn ??= false;
  },
  describe: "a:questsInfo:Array:readonly",
});

class IndexObj {
  declare id: number;
  declare progressNum: number;

  constructor(param1: number, param2: number) {
    param1 |= 0; param2 = +param2;
    $init(this);
    this.id = param1;
    this.progressNum = param2;
  }

}
$class(IndexObj, "quest.IndexObj", {
  fields(this: IndexObj) {
    this.id ??= 0;
    this.progressNum ??= NaN;
  },
  describe: "v:id:int;v:progressNum:Number",
});
