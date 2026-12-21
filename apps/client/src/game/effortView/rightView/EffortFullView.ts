// Gerado de `effortView/rightView/EffortFullView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { EffortScaleStrip } from "./EffortScaleStrip";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { EffortCategoryTitleItem } from "../leftView/EffortCategoryTitleItem";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { EffortInfo } from "../../ddt/data/effort/EffortInfo";
import { EffortManager } from "../../ddt/manager/EffortManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { EffortFullItemView } from "./EffortFullItemView";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { EffortController } from "../EffortController";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Point } from "@ddt/flash/geom/Point";
import type { DictionaryData } from "../../road7th/data/DictionaryData";

export class EffortFullView extends Sprite {
  declare _recentlyList: VBox;
  declare _listArray: any[];
  declare _recentlyInfoArray: any[];
  declare _scheduleArray: any[];
  declare _fullScaleStrip: EffortScaleStrip;
  declare _integrationScaleStrip: EffortScaleStrip;
  declare _taskScaleStrip: EffortScaleStrip;
  declare _roleScaleStrip: EffortScaleStrip;
  declare _duplicateScaleStrip: EffortScaleStrip;
  declare _combatScaleStrip: EffortScaleStrip;
  declare _honorScaleStrip: EffortScaleStrip;
  declare fullArray: any[];
  declare integrationArray: any[];
  declare roleArray: any[];
  declare taskArray: any[];
  declare duplicateArray: any[];
  declare combatArray: any[];
  declare honorArray: any[];
  declare _controller: EffortController;
  declare _itemBg: ScaleBitmapImage;
  declare _scaleStripBg: ScaleBitmapImage;
  declare _titleText_01: Bitmap;
  declare _titleText_02: Bitmap;

  static readonly FULL_SIZE: any[] = [500, 28];
  static readonly COMMON_SIZE: any[] = [240, 28];
  static readonly X_OFFSET: number = 20;
  static readonly Y_OFFSET: number = 30;

  constructor(param1: EffortController) {
    var $pre__controller: EffortController = null;
    $pre__controller = param1;
    super(...$pre(new.target, { "_controller": $pre__controller }, []) as []);
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    var _loc1_: Point = null;
    _loc1_ = null;
    this._itemBg = ComponentFactory.Instance.creat("effortView.EffortFullView.EffortFullViewBG");
    this.addChild(this._itemBg);
    this._scaleStripBg = ComponentFactory.Instance.creat("effortView.EffortFullView.EffortFullViewBGII");
    this.addChild(this._scaleStripBg);
    this._titleText_01 = ComponentFactory.Instance.creat("asset.Effort.title_01");
    this.addChild(this._titleText_01);
    this._titleText_02 = ComponentFactory.Instance.creat("asset.Effort.title_02");
    this.addChild(this._titleText_02);
    this.updateItem();
    this.updateScheduleArray();
    this._fullScaleStrip = new EffortScaleStrip(this.fullArray.length, EffortCategoryTitleItem.FULL, EffortFullView.FULL_SIZE[0], EffortFullView.FULL_SIZE[1]);
    this._fullScaleStrip.setButtonMode(false);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("effortView.EffortFullView.ScaleStripPos");
    this._fullScaleStrip.x = _loc1_.x;
    this._fullScaleStrip.y = _loc1_.y;
    this.addChild(this._fullScaleStrip);
    this._roleScaleStrip = new EffortScaleStrip(this.roleArray.length, EffortCategoryTitleItem.PART, EffortFullView.COMMON_SIZE[0], EffortFullView.COMMON_SIZE[1]);
    this._roleScaleStrip.x = this._fullScaleStrip.x;
    this._roleScaleStrip.y = this._fullScaleStrip.y + EffortFullView.Y_OFFSET;
    this._roleScaleStrip.setButtonMode(true);
    this.addChild(this._roleScaleStrip);
    this._taskScaleStrip = new EffortScaleStrip(this.taskArray.length, EffortCategoryTitleItem.TASK, EffortFullView.COMMON_SIZE[0], EffortFullView.COMMON_SIZE[1]);
    this._taskScaleStrip.x = this._roleScaleStrip.x + this._roleScaleStrip.width + EffortFullView.X_OFFSET;
    this._taskScaleStrip.y = this._roleScaleStrip.y;
    this._taskScaleStrip.setButtonMode(true);
    this.addChild(this._taskScaleStrip);
    this._duplicateScaleStrip = new EffortScaleStrip(this.duplicateArray.length, EffortCategoryTitleItem.DUNGEON, EffortFullView.COMMON_SIZE[0], EffortFullView.COMMON_SIZE[1]);
    this._duplicateScaleStrip.x = this._roleScaleStrip.x;
    this._duplicateScaleStrip.y = this._roleScaleStrip.y + EffortFullView.Y_OFFSET;
    this._duplicateScaleStrip.setButtonMode(true);
    this.addChild(this._duplicateScaleStrip);
    this._combatScaleStrip = new EffortScaleStrip(this.combatArray.length, EffortCategoryTitleItem.FIGHT, EffortFullView.COMMON_SIZE[0], EffortFullView.COMMON_SIZE[1]);
    this._combatScaleStrip.x = this._duplicateScaleStrip.x + this._duplicateScaleStrip.width + EffortFullView.X_OFFSET;
    this._combatScaleStrip.y = this._duplicateScaleStrip.y;
    this._combatScaleStrip.setButtonMode(true);
    this.addChild(this._combatScaleStrip);
    this._integrationScaleStrip = new EffortScaleStrip(this.integrationArray.length, EffortCategoryTitleItem.INTEGRATION, EffortFullView.COMMON_SIZE[0], EffortFullView.COMMON_SIZE[1]);
    this._integrationScaleStrip.x = this._duplicateScaleStrip.x;
    this._integrationScaleStrip.y = this._duplicateScaleStrip.y + EffortFullView.Y_OFFSET;
    this._integrationScaleStrip.setButtonMode(true);
    this.addChild(this._integrationScaleStrip);
    this._honorScaleStrip = new EffortScaleStrip(this.integrationArray.length, EffortCategoryTitleItem.HONOR, EffortFullView.COMMON_SIZE[0], EffortFullView.COMMON_SIZE[1]);
    this._honorScaleStrip.x = this._integrationScaleStrip.x + this._integrationScaleStrip.width + EffortFullView.X_OFFSET;
    this._honorScaleStrip.y = this._integrationScaleStrip.y;
    this._honorScaleStrip.setButtonMode(true);
    this.addChild(this._honorScaleStrip);
    this.updateScaleStrip();
  }

  initEvent(): void {
    this._integrationScaleStrip.addEventListener(MouseEvent.CLICK, $m(this, "__scaleStripClick"));
    this._roleScaleStrip.addEventListener(MouseEvent.CLICK, $m(this, "__scaleStripClick"));
    this._taskScaleStrip.addEventListener(MouseEvent.CLICK, $m(this, "__scaleStripClick"));
    this._duplicateScaleStrip.addEventListener(MouseEvent.CLICK, $m(this, "__scaleStripClick"));
    this._combatScaleStrip.addEventListener(MouseEvent.CLICK, $m(this, "__scaleStripClick"));
    this._honorScaleStrip.addEventListener(MouseEvent.CLICK, $m(this, "__scaleStripClick"));
  }

  updateScheduleArray(): void {
    var _loc2_: EffortInfo = null;
    var _loc1_: DictionaryData = EffortManager.Instance.fullList;
    this.fullArray = [];
    this.integrationArray = [];
    this.roleArray = [];
    this.taskArray = [];
    this.duplicateArray = [];
    this.combatArray = [];
    this.honorArray = [];
    this.honorArray = EffortManager.Instance.getHonorEfforts();
    for (_loc2_ of $each(_loc1_)) {
      this.fullArray.push(_loc2_);
      switch (_loc2_.PlaceID) {
        case 0:
          this.integrationArray.push(_loc2_);
          break;
        case 1:
          this.roleArray.push(_loc2_);
          break;
        case 2:
          this.taskArray.push(_loc2_);
          break;
        case 3:
          this.duplicateArray.push(_loc2_);
          break;
        case 4:
          this.combatArray.push(_loc2_);
          break;
      }
    }
  }

  __scaleStripClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._roleScaleStrip:
        this._controller.currentRightViewType = 1;
        break;
      case this._taskScaleStrip:
        this._controller.currentRightViewType = 2;
        break;
      case this._duplicateScaleStrip:
        this._controller.currentRightViewType = 3;
        break;
      case this._combatScaleStrip:
        this._controller.currentRightViewType = 4;
        break;
      case this._integrationScaleStrip:
        this._controller.currentRightViewType = 5;
        break;
      case this._honorScaleStrip:
        this._controller.currentRightViewType = 6;
    }
  }

  getCurrentSchedule(param1: any[]): number {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc2_: number = 0;
    if (EffortManager.Instance.isSelf) {
      _loc3_ = 0;
      while (_loc3_ < param1.length) {
        if (($as(param1[_loc3_], EffortInfo)).CompleteStateInfo) {
          _loc2_++;
        }
        _loc3_++;
      }
    }
    else {
      _loc4_ = 0;
      while (_loc4_ < param1.length) {
        if (EffortManager.Instance.tempEffortIsComplete(($as(param1[_loc4_], EffortInfo)).ID)) {
          _loc2_++;
        }
        _loc4_++;
      }
    }
    return _loc2_;
  }

  updateScaleStrip(): void {
    this._fullScaleStrip.currentVlaue = this.getCurrentSchedule(this.fullArray);
    this._integrationScaleStrip.currentVlaue = this.getCurrentSchedule(this.integrationArray);
    this._roleScaleStrip.currentVlaue = this.getCurrentSchedule(this.roleArray);
    this._taskScaleStrip.currentVlaue = this.getCurrentSchedule(this.taskArray);
    this._duplicateScaleStrip.currentVlaue = this.getCurrentSchedule(this.duplicateArray);
    this._combatScaleStrip.currentVlaue = this.getCurrentSchedule(this.combatArray);
    this._honorScaleStrip.currentVlaue = this.getCurrentSchedule(this.honorArray);
  }

  updateItem(): void {
    var _loc1_: Point = null;
    var _loc3_: EffortFullItemView = null;
    this.cleanList();
    this._recentlyList = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortFullView.ItemList");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("effortView.EffortFullView.ItemListPos");
    this._recentlyList.x = _loc1_.x;
    this._recentlyList.y = _loc1_.y;
    this.addChild(this._recentlyList);
    if (EffortManager.Instance.isSelf) {
      this._recentlyInfoArray = EffortManager.Instance.getNewlyCompleteEffort();
    }
    else {
      this._recentlyInfoArray = EffortManager.Instance.getTempNewlyCompleteEffort();
    }
    var _loc2_: number = 0;
    while (_loc2_ < this._recentlyInfoArray.length) {
      if (_loc2_ > 3) {
        break;
      }
      _loc3_ = new EffortFullItemView(this._recentlyInfoArray[_loc2_]);
      this._recentlyList.addChild(_loc3_);
      _loc2_++;
    }
  }

  cleanList(): void {
    var _loc1_: number = 0;
    if (this._listArray) {
      _loc1_ = 0;
      while (_loc1_ < this._listArray.length) {
        this._listArray[_loc1_].dispose();
        _loc1_++;
      }
    }
    if (this._recentlyList && this._recentlyList.parent) {
      this._recentlyList.parent.removeChild(this._recentlyList);
    }
    this._recentlyList = null;
    this._listArray = [];
  }

  dispose(): void {
    this.cleanList();
    this._integrationScaleStrip.removeEventListener(MouseEvent.CLICK, $m(this, "__scaleStripClick"));
    this._roleScaleStrip.removeEventListener(MouseEvent.CLICK, $m(this, "__scaleStripClick"));
    this._taskScaleStrip.removeEventListener(MouseEvent.CLICK, $m(this, "__scaleStripClick"));
    this._duplicateScaleStrip.removeEventListener(MouseEvent.CLICK, $m(this, "__scaleStripClick"));
    this._combatScaleStrip.removeEventListener(MouseEvent.CLICK, $m(this, "__scaleStripClick"));
    if (this._fullScaleStrip) {
      this._fullScaleStrip.parent.removeChild(this._fullScaleStrip);
      this._fullScaleStrip.dispose();
      this._fullScaleStrip = null;
    }
    if (this._integrationScaleStrip) {
      this._integrationScaleStrip.parent.removeChild(this._integrationScaleStrip);
      this._integrationScaleStrip.dispose();
      this._integrationScaleStrip = null;
    }
    if (this._roleScaleStrip) {
      this._roleScaleStrip.parent.removeChild(this._roleScaleStrip);
      this._roleScaleStrip.dispose();
      this._roleScaleStrip = null;
    }
    if (this._taskScaleStrip) {
      this._taskScaleStrip.parent.removeChild(this._taskScaleStrip);
      this._taskScaleStrip.dispose();
      this._taskScaleStrip = null;
    }
    if (this._duplicateScaleStrip) {
      this._duplicateScaleStrip.parent.removeChild(this._duplicateScaleStrip);
      this._duplicateScaleStrip.dispose();
      this._duplicateScaleStrip = null;
    }
    if (this._combatScaleStrip) {
      this._combatScaleStrip.parent.removeChild(this._combatScaleStrip);
      this._combatScaleStrip.dispose();
      this._combatScaleStrip = null;
    }
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.removeChild(this);
    }
  }

}
$class(EffortFullView, "effortView.rightView.EffortFullView", {
  implements: [Disposeable],
  fields(this: EffortFullView) {
    this._recentlyList ??= null;
    this._listArray ??= null;
    this._recentlyInfoArray ??= null;
    this._scheduleArray ??= null;
    this._fullScaleStrip ??= null;
    this._integrationScaleStrip ??= null;
    this._taskScaleStrip ??= null;
    this._roleScaleStrip ??= null;
    this._duplicateScaleStrip ??= null;
    this._combatScaleStrip ??= null;
    this._honorScaleStrip ??= null;
    this.fullArray ??= null;
    this.integrationArray ??= null;
    this.roleArray ??= null;
    this.taskArray ??= null;
    this.duplicateArray ??= null;
    this.combatArray ??= null;
    this.honorArray ??= null;
    this._controller ??= null;
    this._itemBg ??= null;
    this._scaleStripBg ??= null;
    this._titleText_01 ??= null;
    this._titleText_02 ??= null;
  },
});
