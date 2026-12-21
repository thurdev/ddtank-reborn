// Gerado de `gotopage/view/GotoPageController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { UIModuleSmallLoading } from "../../ddt/view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../../ddt/data/UIModuleTypes";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { GotoPageView } from "./GotoPageView";

export class GotoPageController {
  declare _gotoPageView: GotoPageView;
  declare isShow: boolean;

  static _instance: GotoPageController = null;

  constructor() {
    $init(this);
  }

  static get Instance(): GotoPageController {
    if (GotoPageController._instance == null) {
      GotoPageController._instance = new GotoPageController();
    }
    return GotoPageController._instance;
  }

  switchVisible(): void {
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.GOTOPAGE);
  }

  __onUIModuleComplete(param1: UIModuleEvent): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
    if (param1.module == UIModuleTypes.GOTOPAGE) {
      UIModuleSmallLoading.Instance.hide();
      if (this.isShow) {
        this.hide();
      }
      else {
        this.show();
      }
    }
  }

  __onClose(param1: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
  }

  hide(): void {
    this.isShow = false;
    if (this._gotoPageView) {
      this._gotoPageView.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
      this._gotoPageView.dispose();
    }
    this._gotoPageView = null;
  }

  show(): void {
    this.isShow = true;
    if (this._gotoPageView == null) {
      this._gotoPageView = ComponentFactory.Instance.creatComponentByStylename("gotopage.mainFrame");
      this._gotoPageView.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    }
    LayerManager.Instance.addToLayer(this._gotoPageView, LayerManager.GAME_DYNAMIC_LAYER, false, LayerManager.ALPHA_BLOCKGOUND);
    StageReferance.stage.focus = this._gotoPageView;
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.hide();
    }
  }

}
$class(GotoPageController, "gotopage.view.GotoPageController", {
  fields(this: GotoPageController) {
    this._gotoPageView ??= null;
    this.isShow ??= false;
  },
  describe: "v:_gotoPageView:gotopage.view::GotoPageView;v:isShow:Boolean",
});
