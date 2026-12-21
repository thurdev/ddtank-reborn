// Gerado de `newChickenBox/model/NewChickenBoxModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import type { NewChickenBoxItem } from "../view/NewChickenBoxItem";

export class NewChickenBoxModel extends EventDispatcher {
  declare _templateIDList: any[];
  declare _changedItem: NewChickenBoxItem;
  declare canOpenCounts: number;
  declare openCardPrice: any[];
  declare canEagleEyeCounts: number;
  declare eagleEyePrice: any[];
  declare flushPrice: number;
  declare boxCount: number;
  declare _canclickEnable: boolean;
  declare clickEagleEye: boolean;
  declare AlertFlush: boolean;
  declare alertEye: boolean;
  declare alertOpenCard: boolean;
  declare countEye: number;
  declare currentEyePrice: number;
  declare currentCardPrice: number;
  declare isShowAll: boolean;
  declare lastFlushTime: Date;
  declare freeFlushTime: number;
  declare countTime: number;
  declare itemList: any[];
  declare firstEnterHelp: boolean;
  declare freeOpenCardCount: number;
  declare freeEyeCount: number;
  declare freeRefreshBoxCount: number;
  declare endTime: Date;

  static _instance: NewChickenBoxModel = null;

  constructor() {
    super();
    $init(this);
    if (this._templateIDList == null) {
      this._templateIDList = new Array();
      this.openCardPrice = new Array();
      this.eagleEyePrice = new Array();
      this.itemList = new Array();
    }
  }

  static get instance(): NewChickenBoxModel {
    if (NewChickenBoxModel._instance == null) {
      NewChickenBoxModel._instance = new NewChickenBoxModel();
    }
    return NewChickenBoxModel._instance;
  }

  get canclickEnable(): boolean {
    return this._canclickEnable;
  }

  set canclickEnable(param1: boolean) {
    this._canclickEnable = param1;
  }

  get changedItem(): NewChickenBoxItem {
    return this._changedItem;
  }

  set changedItem(param1: NewChickenBoxItem) {
    this._changedItem = param1;
  }

  get templateIDList(): any[] {
    return this._templateIDList;
  }

  set templateIDList(param1: any[]) {
    this._templateIDList = param1;
  }

}
$class(NewChickenBoxModel, "newChickenBox.model.NewChickenBoxModel", {
  fields(this: NewChickenBoxModel) {
    this._templateIDList ??= null;
    this._changedItem ??= null;
    this.canOpenCounts ??= 0;
    this.openCardPrice ??= null;
    this.canEagleEyeCounts ??= 0;
    this.eagleEyePrice ??= null;
    this.flushPrice ??= 0;
    this.boxCount ??= 0;
    this._canclickEnable = false;
    this.clickEagleEye = false;
    this.AlertFlush = true;
    this.alertEye = true;
    this.alertOpenCard = true;
    this.countEye = 0;
    this.currentEyePrice ??= 0;
    this.currentCardPrice ??= 0;
    this.isShowAll ??= false;
    this.lastFlushTime ??= null;
    this.freeFlushTime ??= 0;
    this.countTime = 0;
    this.itemList ??= null;
    this.firstEnterHelp = true;
    this.freeOpenCardCount = 0;
    this.freeEyeCount = 0;
    this.freeRefreshBoxCount = 0;
    this.endTime ??= null;
  },
  describe: "v:canOpenCounts:int;v:openCardPrice:Array;v:canEagleEyeCounts:int;v:eagleEyePrice:Array;v:flushPrice:int;v:boxCount:int;v:clickEagleEye:Boolean;v:AlertFlush:Boolean;v:alertEye:Boolean;v:alertOpenCard:Boolean;v:countEye:int;v:currentEyePrice:int;v:currentCardPrice:int;v:isShowAll:Boolean;v:lastFlushTime:Date;v:freeFlushTime:int;v:countTime:int;v:itemList:Array;v:firstEnterHelp:Boolean;v:freeOpenCardCount:int;v:freeEyeCount:int;v:freeRefreshBoxCount:int;v:endTime:Date;a:canclickEnable:Boolean:readwrite;a:changedItem:newChickenBox.view::NewChickenBoxItem:readwrite;a:templateIDList:Array:readwrite",
});
