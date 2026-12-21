// Gerado de `baglocked/BagLockedController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { BagLockedInfo } from "./data/BagLockedInfo";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { SocketManager } from "../ddt/manager/SocketManager";
import type { ExplainFrame } from "./ExplainFrame";
import type { SetPassFrame1 } from "./SetPassFrame1";
import type { SetPassFrame2 } from "./SetPassFrame2";
import type { SetPassFrame3 } from "./SetPassFrame3";
import type { SetPassFrameNew } from "./SetPassFrameNew";
import type { DelPassFrame } from "./DelPassFrame";
import type { BagLockedGetFrame } from "./BagLockedGetFrame";
import type { UpdatePassFrame } from "./UpdatePassFrame";

export class BagLockedController extends EventDispatcher {
  declare _explainFrame: ExplainFrame;
  declare _setPassFrame1: SetPassFrame1;
  declare _setPassFrame2: SetPassFrame2;
  declare _setPassFrame3: SetPassFrame3;
  declare _setPassFrameNew: SetPassFrameNew;
  declare _delPassFrame: DelPassFrame;
  declare _bagLockedGetFrame: BagLockedGetFrame;
  declare _updatePassFrame: UpdatePassFrame;
  declare _visible: boolean;
  declare _bagLockedInfo: BagLockedInfo;
  declare _currentFn: Function;

  static TEMP_PWD: string = "";
  static PWD: string = "";

  constructor() {
    super();
    $init(this);
  }

  set bagLockedInfo(param1: BagLockedInfo) {
    this._bagLockedInfo = param1;
  }

  get bagLockedInfo(): BagLockedInfo {
    if (!this._bagLockedInfo) {
      this._bagLockedInfo = new BagLockedInfo();
    }
    return this._bagLockedInfo;
  }

  loadUi(param1: Function): void {
    this._currentFn = param1;
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__uiProgress"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__uiComplete"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.BAGLOCKED);
  }

  __onClose(param1: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__uiProgress"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__uiComplete"));
  }

  __uiProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.BAGLOCKED) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  __uiComplete(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.BAGLOCKED) {
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__uiProgress"));
      param1.currentTarget.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__uiComplete"));
      UIModuleSmallLoading.Instance.hide();
      if (this._currentFn != null) {
        this._currentFn();
      }
      this._currentFn = null;
    }
  }

  show(): void {
    this.loadUi($m(this, "onShow"));
  }

  onShow(): void {
    if (!this._explainFrame) {
      this._explainFrame = ComponentFactory.Instance.creat("baglocked.explainFrame");
      this._explainFrame.bagLockedController = this;
      this._explainFrame.show();
    }
    else {
      this.close();
    }
  }

  closeExplainFrame(): void {
    ObjectUtils.disposeObject(this._explainFrame);
    this._explainFrame = null;
  }

  openSetPassFrame1(): void {
    this._setPassFrame1 = ComponentFactory.Instance.creat("baglocked.setPassFrame1");
    this._setPassFrame1.bagLockedController = this;
    this._setPassFrame1.show();
  }

  closeSetPassFrame1(): void {
    ObjectUtils.disposeObject(this._setPassFrame1);
    this._setPassFrame1 = null;
  }

  openSetPassFrame2(): void {
    this._setPassFrame2 = ComponentFactory.Instance.creat("baglocked.setPassFrame2");
    this._setPassFrame2.bagLockedController = this;
    this._setPassFrame2.show();
  }

  closeSetPassFrame2(): void {
    ObjectUtils.disposeObject(this._setPassFrame2);
    this._setPassFrame2 = null;
  }

  openSetPassFrame3(): void {
    this._setPassFrame3 = ComponentFactory.Instance.creat("baglocked.setPassFrame3");
    this._setPassFrame3.bagLockedController = this;
    this._setPassFrame3.show();
  }

  closeSetPassFrame3(): void {
    ObjectUtils.disposeObject(this._setPassFrame3);
    this._setPassFrame3 = null;
  }

  setPassComplete(): void {
    SocketManager.Instance.out.sendBagLocked(this._bagLockedInfo.psw, 1, "", this._bagLockedInfo.questionOne, this._bagLockedInfo.answerOne, this._bagLockedInfo.questionTwo, this._bagLockedInfo.answerTwo);
    this._bagLockedInfo = null;
  }

  openBagLockedGetFrame(): void {
    this.loadUi($m(this, "onOpenBagLockedGetFrame"));
  }

  onOpenBagLockedGetFrame(): void {
    if (this._bagLockedGetFrame == null) {
      this._bagLockedGetFrame = ComponentFactory.Instance.creat("baglocked.bagLockedGetFrame");
      this._bagLockedGetFrame.bagLockedController = this;
    }
    this._bagLockedGetFrame.show();
  }

  BagLockedGetFrameController(): void {
    SocketManager.Instance.out.sendBagLocked(this._bagLockedInfo.psw, 2);
    this._bagLockedInfo = null;
  }

  closeBagLockedGetFrame(): void {
    this.close();
  }

  openUpdatePassFrame(): void {
    this._updatePassFrame = ComponentFactory.Instance.creat("baglocked.updatePassFrame");
    this._updatePassFrame.bagLockedController = this;
    this._updatePassFrame.show();
  }

  updatePassFrameController(): void {
    SocketManager.Instance.out.sendBagLocked(this._bagLockedInfo.psw, 3, this._bagLockedInfo.newPwd);
    this._bagLockedInfo = null;
  }

  closeUpdatePassFrame(): void {
    this.close();
  }

  openDelPassFrame(): void {
    this._delPassFrame = ComponentFactory.Instance.creat("baglocked.delPassFrame");
    this._delPassFrame.bagLockedController = this;
    this._delPassFrame.show();
  }

  delPassFrameController(): void {
    SocketManager.Instance.out.sendBagLocked("", 4, "", this._bagLockedInfo.questionOne, this._bagLockedInfo.answerOne, this._bagLockedInfo.questionTwo, this._bagLockedInfo.answerTwo);
    this._bagLockedInfo = null;
  }

  closeDelPassFrame(): void {
    this.close();
  }

  openSetPassFrameNew(): void {
    this._setPassFrameNew = ComponentFactory.Instance.creat("baglocked.setPassFrameNew");
    this._setPassFrameNew.bagLockedController = this;
    this._setPassFrameNew.show();
  }

  setPassFrameNewController(): void {
    SocketManager.Instance.out.sendBagLocked(this._bagLockedInfo.psw, 1);
    this._bagLockedInfo = null;
  }

  closeSetPassFrameNew(): void {
    this.close();
  }

  close(): void {
    if (this._updatePassFrame) {
      ObjectUtils.disposeObject(this._updatePassFrame);
      this._updatePassFrame = null;
    }
    if (this._bagLockedGetFrame) {
      ObjectUtils.disposeObject(this._bagLockedGetFrame);
      this._bagLockedGetFrame = null;
    }
    if (this._delPassFrame) {
      ObjectUtils.disposeObject(this._delPassFrame);
      this._delPassFrame = null;
    }
    if (this._setPassFrameNew) {
      ObjectUtils.disposeObject(this._setPassFrameNew);
      this._setPassFrameNew = null;
    }
    if (this._setPassFrame3) {
      ObjectUtils.disposeObject(this._setPassFrame3);
      this._setPassFrame3 = null;
    }
    if (this._setPassFrame2) {
      ObjectUtils.disposeObject(this._setPassFrame2);
      this._setPassFrame2 = null;
    }
    if (this._setPassFrame1) {
      ObjectUtils.disposeObject(this._setPassFrame1);
      this._setPassFrame1 = null;
    }
    if (this._explainFrame) {
      ObjectUtils.disposeObject(this._explainFrame);
      this._explainFrame = null;
    }
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

}
$class(BagLockedController, "baglocked.BagLockedController", {
  fields(this: BagLockedController) {
    this._explainFrame ??= null;
    this._setPassFrame1 ??= null;
    this._setPassFrame2 ??= null;
    this._setPassFrame3 ??= null;
    this._setPassFrameNew ??= null;
    this._delPassFrame ??= null;
    this._bagLockedGetFrame ??= null;
    this._updatePassFrame ??= null;
    this._visible = false;
    this._bagLockedInfo ??= null;
    this._currentFn ??= null;
  },
  describe: "a:bagLockedInfo:baglocked.data::BagLockedInfo:readwrite",
});
