// Gerado de `times/TimesController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $each, $init, $is, $keys, $m, Class, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { TimesModel } from "./data/TimesModel";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Point } from "@ddt/flash/geom/Point";
import { TimesPicInfo } from "./data/TimesPicInfo";
import { TimesEvent } from "./data/TimesEvent";
import { getDefinitionByName } from "@ddt/flash/utils/functions";
import { Sprite } from "@ddt/flash/display/Sprite";
import { TimesUtils } from "./utils/TimesUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { InteractiveObject } from "@ddt/flash/display/InteractiveObject";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ComponentSetting } from "../com/pickgliss/ui/ComponentSetting";
import { DisplayUtils } from "../com/pickgliss/utils/DisplayUtils";
import { LoaderQueue } from "../com/pickgliss/loader/LoaderQueue";
import { Event } from "@ddt/flash/events/Event";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import type { TimesView } from "./view/TimesView";
import type { TimesThumbnailView } from "./view/TimesThumbnailView";
import type { TimesContentView } from "./view/TimesContentView";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { TimesAnalyzer } from "./data/TimesAnalyzer";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class TimesController extends EventDispatcher {
  declare _currentPointer: number;
  declare _model: TimesModel;
  declare _thumbnailLoaders: any[];
  declare _extraDisplays: Dictionary;
  declare _tipCurrentKey: string;
  declare _tipItemMcs: Dictionary;
  declare _timesView: TimesView;
  declare _thumbnailView: TimesThumbnailView;
  declare _contentViews: TimesContentView[];
  declare _statisticsInstance: any;
  declare _egg: MovieClip;
  declare _eggLoc: Point;

  static _instance: TimesController = null;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
    this.init();
  }

  static get Instance(): TimesController {
    if (TimesController._instance == null) {
      TimesController._instance = new TimesController();
    }
    return TimesController._instance;
  }

  get currentPointer(): number {
    return this._currentPointer;
  }

  set currentPointer(param1: number) {
    param1 |= 0;
    this._currentPointer = param1;
  }

  setup(param1: TimesAnalyzer): void {
    this._model.smallPicInfos = param1.smallPicInfos;
    this._model.bigPicInfos = param1.bigPicInfos;
    this._model.contentInfos = param1.contentInfos;
    this._model.edition = param1.edition;
    this._model.editor = param1.editor;
    this._model.nextDate = param1.nextDate;
    this.loadThumbnail();
  }

  get model(): TimesModel {
    return this._model;
  }

  init(): void {
    this._model = new TimesModel();
    this._tipItemMcs = new Dictionary();
  }

  initView(param1: TimesView, param2: TimesThumbnailView, param3: TimesContentView[]): void {
    this._timesView = param1;
    this._thumbnailView = param2;
    this._contentViews = param3;
    var _loc4_: TimesPicInfo = new TimesPicInfo();
    _loc4_.type = "category0";
    _loc4_.targetCategory = 0;
    _loc4_.targetPage = 0;
    this.__gotoContent(new TimesEvent(TimesEvent.GOTO_CONTENT, _loc4_));
  }

  initEvent(): void {
    TimesController.Instance.addEventListener(TimesEvent.PUSH_TIP_ITEMS, $m(this, "__pushTipItems"));
    TimesController.Instance.addEventListener(TimesEvent.GOTO_CONTENT, $m(this, "__gotoContent"));
    TimesController.Instance.addEventListener(TimesEvent.GOTO_PRE_CONTENT, $m(this, "__gotoPreContent"));
    TimesController.Instance.addEventListener(TimesEvent.GOTO_NEXT_CONTENT, $m(this, "__gotoNextContent"));
    TimesController.Instance.addEventListener(TimesEvent.PUSH_TIP_CELLS, $m(this, "__pushTipCells"));
  }

  removeEvent(): void {
    TimesController.Instance.removeEventListener(TimesEvent.PUSH_TIP_ITEMS, $m(this, "__pushTipItems"));
    TimesController.Instance.removeEventListener(TimesEvent.GOTO_CONTENT, $m(this, "__gotoContent"));
    TimesController.Instance.removeEventListener(TimesEvent.GOTO_PRE_CONTENT, $m(this, "__gotoPreContent"));
    TimesController.Instance.removeEventListener(TimesEvent.GOTO_NEXT_CONTENT, $m(this, "__gotoNextContent"));
    TimesController.Instance.removeEventListener(TimesEvent.PUSH_TIP_CELLS, $m(this, "__pushTipCells"));
  }

  __pushTipCells(param1: TimesEvent): void {
    this.addTip(param1.info.category, param1.info.page, param1.params);
  }

  __gotoContent(param1: TimesEvent): void {
    var _loc3_: any = undefined;
    var _loc2_: TimesPicInfo = param1.info;
    this.currentPointer = _loc2_.targetCategory;
    this._timesView.menuSelected(this.currentPointer);
    this._contentViews[this.currentPointer].frame = _loc2_.targetPage;
    this.tryRemoveAllViews();
    this._timesView.addChild(this._contentViews[this.currentPointer]);
    this.tryShowTipDisplay(this.currentPointer, _loc2_.targetPage);
    this.tryShowEgg();
    this.updateGuildViewPoint(this.currentPointer, _loc2_.targetPage);
    if (this._statisticsInstance) {
      this._statisticsInstance.startTick();
    }
    else {
      _loc3_ = $as(getDefinitionByName("times.TimesManager"), "Class");
      if (_loc3_) {
        this._statisticsInstance = _loc3_.Instance.statistics;
        this._statisticsInstance.startTick();
      }
    }
  }

  __gotoNextContent(param1: TimesEvent): void {
    var _loc2_: any = undefined;
    this.currentPointer = this.currentPointer < 3 ? int(int(this.currentPointer + 1)) : int(int(0));
    this._timesView.menuSelected(this.currentPointer);
    this.tryRemoveAllViews();
    this._contentViews[this.currentPointer].frame = 0;
    this._timesView.addChild(this._contentViews[this.currentPointer]);
    this.tryShowTipDisplay(this.currentPointer, 0);
    this.tryShowEgg();
    this.updateGuildViewPoint(this.currentPointer, 0);
    if (this._statisticsInstance) {
      this._statisticsInstance.startTick();
    }
    else {
      _loc2_ = $as(getDefinitionByName("times.TimesManager"), "Class");
      if (_loc2_) {
        this._statisticsInstance = _loc2_.Instance.statistics;
        this._statisticsInstance.startTick();
      }
    }
  }

  __gotoPreContent(param1: TimesEvent): void {
    var _loc2_: any = undefined;
    this.currentPointer = this.currentPointer > 0 ? int(int(this.currentPointer - 1)) : int(int(this._contentViews.length - 1));
    this._timesView.menuSelected(this.currentPointer);
    this.tryRemoveAllViews();
    this._contentViews[this.currentPointer].frame = this._contentViews[this.currentPointer].maxIdx - 1;
    this._timesView.addChild(this._contentViews[this.currentPointer]);
    this.tryShowTipDisplay(this.currentPointer, this._contentViews[this.currentPointer].maxIdx - 1);
    this.tryShowEgg();
    this.updateGuildViewPoint(this.currentPointer, this._contentViews[this.currentPointer].maxIdx - 1);
    if (this._statisticsInstance) {
      this._statisticsInstance.startTick();
    }
    else {
      _loc2_ = $as(getDefinitionByName("times.TimesManager"), "Class");
      if (_loc2_) {
        this._statisticsInstance = _loc2_.Instance.statistics;
        this._statisticsInstance.startTick();
      }
    }
  }

  __pushTipItems(param1: TimesEvent): void {
    var _loc5_: any[] = null;
    var _loc2_: TimesPicInfo = $as(param1.info, TimesPicInfo);
    var _loc3_: MovieClip = $as(param1.params[0], MovieClip);
    var _loc4_: string = String(_loc2_.category) + String(_loc2_.page);
    if (this._tipItemMcs.get(_loc4_)) {
      _loc5_ = this._tipItemMcs.get(_loc4_);
    }
    else {
      _loc5_ = [];
    }
    _loc5_.push(_loc3_);
    this._tipItemMcs.set(_loc4_, _loc5_);
  }

  updateGuildViewPoint(param1: number = -1, param2: number = -1): void {
    param1 |= 0; param2 |= 0;
    var _loc5_: number = 0;
    var _loc6_: TimesPicInfo = null;
    var _loc3_: number = 0;
    if (param1 == -1 && param2 == -1) {
      this._thumbnailView.pointIdx = _loc3_;
      return;
    }
    var _loc4_: number = 0;
    while (_loc4_ < this._model.contentInfos.length) {
      _loc5_ = 0;
      while (_loc5_ < this._model.contentInfos[_loc4_].length) {
        _loc6_ = this._model.contentInfos[_loc4_][_loc5_];
        if (param1 == _loc6_.category && param2 == _loc6_.page) {
          this._thumbnailView.pointIdx = _loc3_;
          return;
        }
        _loc3_++;
        _loc5_++;
      }
      _loc4_++;
    }
  }

  tryRemoveAllViews(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._contentViews.length) {
      if (this._contentViews[_loc1_] && this._timesView.contains(this._contentViews[_loc1_])) {
        this._timesView.removeChild(this._contentViews[_loc1_]);
      }
      _loc1_++;
    }
  }

  addTip(param1: number, param2: number, param3: any[]): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: string = String(param1) + String(param2);
    var _loc5_: Sprite = new Sprite();
    TimesUtils.setPos(_loc5_, "times.ContentBigPicPos");
    var _loc6_: number = 0;
    while (_loc6_ < param3.length) {
      _loc5_.addChild(param3[_loc6_]);
      param3[_loc6_].addEventListener(MouseEvent.ROLL_OVER, $m(this, "__playEffect"));
      param3[_loc6_].addEventListener(MouseEvent.ROLL_OUT, $m(this, "__stopEffect"));
      _loc6_++;
    }
    if (this._extraDisplays == null) {
      this._extraDisplays = new Dictionary();
    }
    this._extraDisplays.set(_loc4_, _loc5_);
  }

  __stopEffect(param1: MouseEvent): void {
    if (this._extraDisplays == null) {
      param1.currentTarget.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__playEffect"));
      param1.currentTarget.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__stopEffect"));
      return;
    }
    var _loc2_: number = int(this._extraDisplays.get(this._tipCurrentKey).getChildIndex(param1.currentTarget));
    this._tipItemMcs.get(this._tipCurrentKey)[_loc2_].gotoAndStop(1);
  }

  __playEffect(param1: MouseEvent): void {
    if (this._extraDisplays == null) {
      param1.currentTarget.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__playEffect"));
      param1.currentTarget.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__stopEffect"));
      return;
    }
    var _loc2_: number = int(this._extraDisplays.get(this._tipCurrentKey).getChildIndex(param1.currentTarget));
    this._tipItemMcs.get(this._tipCurrentKey)[_loc2_].gotoAndStop(2);
  }

  clearExtraObjects(): void {
    var _loc1_: any[] = null;
    var _loc2_: MovieClip = null;
    for (_loc1_ of $each(this._tipItemMcs)) {
      while (_loc1_.length > 0) {
        _loc2_ = _loc1_.shift();
        _loc2_ = null;
      }
      _loc1_ = null;
    }
    this._tipItemMcs = new Dictionary();
    if (this._egg) {
      this._egg.stop();
      ObjectUtils.disposeObject(this._egg);
      this._egg = null;
    }
    this.deleteTipDisplay();
  }

  tryShowTipDisplay(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this.removeTipDisplay();
    this._tipCurrentKey = String(param1) + String(param2);
    if (this._extraDisplays && this._extraDisplays.get(this._tipCurrentKey)) {
      this._timesView.addChild(this._extraDisplays.get(this._tipCurrentKey));
      if (this._egg && this._timesView.contains(this._egg)) {
        this._timesView.addChild(this._egg);
      }
    }
  }

  removeTipDisplay(): void {
    var _loc1_: any = null;
    for (_loc1_ of $keys(this._extraDisplays)) {
      if (this._extraDisplays.get(_loc1_).parent) {
        this._extraDisplays.get(_loc1_).parent.removeChild(this._extraDisplays.get(_loc1_));
      }
    }
  }

  deleteTipDisplay(): void {
    var _loc1_: any = null;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: DisplayObject = null;
    this.removeTipDisplay();
    for (_loc1_ of $keys(this._extraDisplays)) {
      _loc2_ = int(this._extraDisplays.get(_loc1_));
      _loc3_ = 0;
      while (_loc3_ < _loc2_) {
        _loc4_ = this._extraDisplays.get(_loc1_).getChildAt(_loc3_);
        if ($is(_loc4_, InteractiveObject)) {
          _loc4_.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__playEffect"));
          _loc4_.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__stopEffect"));
        }
        _loc3_++;
      }
      this._extraDisplays.delete(_loc1_);
    }
    this._extraDisplays = null;
  }

  tryShowEgg(): void {
    var __eggClick: Function = null;
    __eggClick = null;
    var initialize: Function = (): void => {
      this._egg = ComponentFactory.Instance.creat("times.Egg");
      this._egg.buttonMode = true;
      this._egg.addEventListener(MouseEvent.CLICK, __eggClick);
      this._eggLoc.x = this._currentPointer;
      this._eggLoc.y = this._contentViews[this._currentPointer].frame;
      this._timesView.addChild(this._egg);
    };
    __eggClick = (param1: MouseEvent): void => {
      ComponentSetting.SEND_USELOG_ID(145);
      TimesController.Instance.dispatchEvent(new TimesEvent(TimesEvent.GOT_EGG));
      eggDispose();
    };
    var bingo: Function = (): boolean => {
      var _loc1_: number = Math.random() * 5;
      return _loc1_ > 4;
    };
    var eggDispose: Function = (): void => {
      if (this._egg && this._egg.parent) {
        this._egg.parent.removeChild(this._egg);
        this._egg.removeEventListener(MouseEvent.CLICK, __eggClick);
      }
      this._egg = null;
      this._eggLoc = null;
    };
    if (!this._egg && this._model.isShowEgg && bingo()) {
      initialize();
    }
    if (this._egg) {
      if (this._currentPointer == this._eggLoc.x && this._contentViews[this._currentPointer].frame == this._eggLoc.y) {
        this._timesView.addChild(this._egg);
      }
      else {
        DisplayUtils.removeDisplay(this._egg);
      }
    }
  }

  get thumbnailLoaders(): any[] {
    return this._thumbnailLoaders;
  }

  loadThumbnail(): void {
    var _queue: LoaderQueue = null;
    _queue = null;
    var __onQueueComplete: Function = null;
    var arr: any[] = null;
    var j: number = 0;
    var info: TimesPicInfo = null;
    __onQueueComplete = (param1: Event): void => {
      _queue.dispose();
      _queue = null;
      TimesController.Instance.dispatchEvent(new TimesEvent(TimesEvent.THUMBNAIL_LOAD_COMPLETE));
    };
    this._thumbnailLoaders = new Array();
    _queue = new LoaderQueue();
    _queue.addEventListener(Event.COMPLETE, __onQueueComplete);
    var i: number = 0;
    while (i < this._model.contentInfos.length) {
      arr = new Array();
      j = 0;
      while (j < this._model.contentInfos[i].length) {
        info = this._model.contentInfos[i][j];
        if (info.thumbnailPath && info.thumbnailPath != "null" && info.thumbnailPath != "") {
          arr.push(LoaderManager.Instance.creatLoader(this._model.webPath + info.thumbnailPath, BaseLoader.BITMAP_LOADER));
          _queue.addLoader(arr[j]);
        }
        j++;
      }
      this._thumbnailLoaders.push(arr);
      i++;
    }
    _queue.start();
  }

  dispose(): void {
    var _loc2_: DisplayObject = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    this._model.dispose();
    var _loc1_: number = 0;
    while (_loc1_ < this._thumbnailLoaders.length) {
      _loc4_ = 0;
      while (_loc4_ < this._thumbnailLoaders[_loc1_].length) {
        ObjectUtils.disposeObject(this._thumbnailLoaders[_loc1_][_loc4_]);
        $dset(this._thumbnailLoaders[_loc1_], _loc4_, null);
        _loc4_++;
      }
      _loc1_++;
    }
    this._thumbnailLoaders = null;
    for (_loc2_ of $each(this._extraDisplays)) {
      if (_loc2_) {
        ObjectUtils.disposeObject(_loc2_);
        _loc2_ = null;
      }
    }
    this._extraDisplays = null;
    for (const clips of $each(this._tipItemMcs)) {
      for (const clip of clips ?? []) {
        clip?.parent?.removeChild(clip);
        clip?.loaderInfo?.loader?.unloadAndStop();
      }
    }
    if (this._statisticsInstance) {
      this._statisticsInstance.dispose();
    }
    this._tipItemMcs = null;
    this._timesView = null;
    this._contentViews = null;
  }

}
$class(TimesController, "times.TimesController", {
  fields(this: TimesController) {
    this._currentPointer ??= 0;
    this._model ??= null;
    this._thumbnailLoaders ??= null;
    this._extraDisplays ??= null;
    this._tipCurrentKey ??= null;
    this._tipItemMcs ??= null;
    this._timesView ??= null;
    this._thumbnailView ??= null;
    this._contentViews ??= null;
    this._statisticsInstance ??= undefined;
    this._egg ??= null;
    this._eggLoc ??= null;
    this._eggLoc = new Point(-1, -1);
  },
  describe: "a:currentPointer:int:readwrite;a:model:times.data::TimesModel:readonly;a:thumbnailLoaders:Array:readonly",
});
