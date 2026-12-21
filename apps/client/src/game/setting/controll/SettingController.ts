// Gerado de `setting/controll/SettingController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { UIModuleSmallLoading } from "../../ddt/view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../../ddt/data/UIModuleTypes";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { SettingView } from "../view/SettingView";

export class SettingController {
  declare _settingView: SettingView;

  static _instance: SettingController = null;

  constructor() {
    $init(this);
  }

  static get Instance(): SettingController {
    if (!SettingController._instance) {
      SettingController._instance = new SettingController();
    }
    return SettingController._instance;
  }

  switchVisible(): void {
    if (this._settingView && this._settingView.parent) {
      this.hide();
    }
    else {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.SETTING);
    }
  }

  showSetingView(): void {
    if (!SharedManager.Instance.isSetingMovieClip) {
      return;
    }
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onComplete"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.SETTING);
  }

  __onProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.SETTING) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  __onClose(param1: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
  }

  dispose(): void {
    this._settingView.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._settingView = null;
  }

  show(): void {
    if (!this._settingView) {
      this._settingView = ComponentFactory.Instance.creatComponentByStylename("setting.mainFrame");
      this._settingView.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    }
    LayerManager.Instance.addToLayer(this._settingView, LayerManager.GAME_DYNAMIC_LAYER, false, LayerManager.ALPHA_BLOCKGOUND);
  }

  hide(): void {
    if (this._settingView) {
      this._settingView.dispose();
    }
    this._settingView = null;
  }

  __onUIModuleComplete(param1: UIModuleEvent): void {
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    if (param1.module == UIModuleTypes.SETTING) {
      UIModuleSmallLoading.Instance.hide();
      this.show();
    }
  }

  __onComplete(param1: UIModuleEvent): void {
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onComplete"));
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    if (param1.module == UIModuleTypes.SETTING) {
      UIModuleSmallLoading.Instance.hide();
      if (!this._settingView) {
        this._settingView = ComponentFactory.Instance.creat("setting.mainFrame");
        this._settingView.setShowSettingMovie();
        this._settingView.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
        SharedManager.Instance.isSetingMovieClip = false;
        SharedManager.Instance.save();
      }
      LayerManager.Instance.addToLayer(this._settingView, LayerManager.GAME_DYNAMIC_LAYER, false, LayerManager.ALPHA_BLOCKGOUND);
    }
  }

  __responseHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this._settingView.doCancel();
        this.hide();
        break;
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this._settingView.doConfirm();
        this.hide();
    }
  }

  get isShow(): boolean {
    if (!this._settingView) {
      return false;
    }
    return true;
  }

}
$class(SettingController, "setting.controll.SettingController", {
  fields(this: SettingController) {
    this._settingView ??= null;
  },
  describe: "a:isShow:Boolean:readonly",
});
