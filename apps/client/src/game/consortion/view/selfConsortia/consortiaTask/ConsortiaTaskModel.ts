// Gerado de `consortion/view/selfConsortia/consortiaTask/ConsortiaTaskModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { ConsortiaTaskInfo } from "./ConsortiaTaskInfo";
import { SocketManager } from "../../../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../../../ddt/events/CrazyTankSocketEvent";
import { PackageIn } from "../../../../road7th/comm/PackageIn";
import { ConsortiaTaskEvent } from "./ConsortiaTaskEvent";
import { MessageTipManager } from "../../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { ConsortiaReleaseTaskFrame } from "./ConsortiaReleaseTaskFrame";

export class ConsortiaTaskModel extends EventDispatcher {
  declare taskInfo: ConsortiaTaskInfo;
  declare isHaveTask_noRelease: boolean;

  static readonly RELEASE_TASK: number = 0;
  static readonly RESET_TASK: number = 1;
  static readonly SUMBIT_TASK: number = 2;
  static readonly GET_TASKINFO: number = 3;
  static readonly UPDATE_TASKINFO: number = 4;
  static readonly SUCCESS_FAIL: number = 5;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
    this.initEvents();
  }

  initEvents(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.CONSORTIA_TASK_RELEASE, $m(this, "__releaseTaskCallBack"));
  }

  __releaseTaskCallBack(param1: CrazyTankSocketEvent): void {
    var _loc5_: boolean = false;
    var _loc6_: boolean = false;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc10_: number = 0;
    var _loc11_: number = 0;
    var _loc12_: number = 0;
    var _loc13_: string = null;
    var _loc14_: number = 0;
    var _loc15_: number = 0;
    var _loc16_: number = 0;
    var _loc17_: number = 0;
    var _loc18_: string = null;
    var _loc19_: number = 0;
    var _loc20_: number = 0;
    var _loc21_: number = 0;
    var _loc2_: PackageIn = $as(param1.pkg, PackageIn);
    var _loc3_: number = _loc2_.readByte();
    if (_loc3_ == ConsortiaTaskModel.SUMBIT_TASK) {
      _loc5_ = _loc2_.readBoolean();
      if (!_loc5_) {
        this.taskInfo = null;
      }
    }
    else if (_loc3_ == ConsortiaTaskModel.SUCCESS_FAIL) {
      _loc6_ = _loc2_.readBoolean();
      this.taskInfo = null;
    }
    else if (_loc3_ == ConsortiaTaskModel.UPDATE_TASKINFO) {
      _loc7_ = _loc2_.readInt();
      _loc8_ = _loc2_.readInt();
      _loc9_ = _loc2_.readInt();
      if (this.taskInfo != null) {
        this.taskInfo.updateItemData(_loc7_, _loc8_, _loc9_);
      }
    }
    else if (_loc3_ == ConsortiaTaskModel.RELEASE_TASK || _loc3_ == ConsortiaTaskModel.RESET_TASK) {
      _loc10_ = _loc2_.readInt();
      this.taskInfo = new ConsortiaTaskInfo();
      _loc11_ = 0;
      while (_loc11_ < _loc10_) {
        _loc12_ = _loc2_.readInt();
        _loc13_ = _loc2_.readUTF();
        this.taskInfo.addItemData(_loc12_, _loc13_);
        _loc11_++;
      }
    }
    else {
      _loc14_ = _loc2_.readInt();
      if (_loc14_ > 0) {
        this.taskInfo = new ConsortiaTaskInfo();
        _loc15_ = 0;
        while (_loc15_ < _loc14_) {
          _loc16_ = _loc2_.readInt();
          _loc17_ = _loc2_.readInt();
          _loc18_ = _loc2_.readUTF();
          _loc19_ = _loc2_.readInt();
          _loc20_ = _loc2_.readInt();
          _loc21_ = _loc2_.readInt();
          this.taskInfo.addItemData(_loc16_, _loc18_, _loc17_, _loc19_, _loc20_, _loc21_);
          _loc15_++;
        }
        this.taskInfo.sortItem();
        this.taskInfo.exp = _loc2_.readInt();
        this.taskInfo.offer = _loc2_.readInt();
        this.taskInfo.riches = _loc2_.readInt();
        this.taskInfo.buffID = _loc2_.readInt();
        this.taskInfo.beginTime = _loc2_.readDate();
        this.taskInfo.time = _loc2_.readInt();
      }
      else if (_loc14_ == -1) {
        this.taskInfo = null;
        this.isHaveTask_noRelease = true;
      }
      else {
        this.taskInfo = null;
      }
    }
    var _loc4_: ConsortiaTaskEvent = new ConsortiaTaskEvent(ConsortiaTaskEvent.GETCONSORTIATASKINFO);
    _loc4_.value = _loc3_;
    this.dispatchEvent(_loc4_);
  }

  showReleaseFrame(): void {
    if (this.taskInfo != null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("consortia.task.released"));
      return;
    }
    if (this.isHaveTask_noRelease) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("consortia.task.havetaskNoRelease"));
    }
    var _loc1_: ConsortiaReleaseTaskFrame = ComponentFactory.Instance.creatComponentByStylename("ConsortiaReleaseTaskFrame");
    LayerManager.Instance.addToLayer(_loc1_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

}
$class(ConsortiaTaskModel, "consortion.view.selfConsortia.consortiaTask.ConsortiaTaskModel", {
  fields(this: ConsortiaTaskModel) {
    this.taskInfo ??= null;
    this.isHaveTask_noRelease = false;
  },
  describe: "v:taskInfo:consortion.view.selfConsortia.consortiaTask::ConsortiaTaskInfo;v:isHaveTask_noRelease:Boolean",
});
