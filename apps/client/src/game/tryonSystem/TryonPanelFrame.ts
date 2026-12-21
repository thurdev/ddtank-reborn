// Gerado de `tryonSystem/TryonPanelFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { TryonPanelView } from "./TryonPanelView";
import { AlertInfo } from "../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import type { TryonSystemController } from "./TryonSystemController";

export class TryonPanelFrame extends BaseAlerFrame {
  declare _control: TryonSystemController;
  declare _view: TryonPanelView;

  constructor() {
    super();
    var _loc1_: AlertInfo = new AlertInfo(LanguageMgr.GetTranslation("ddt.tryonSystem.title"), "", "", true, false);
    _loc1_.submitLabel = LanguageMgr.GetTranslation("ok");
    _loc1_.moveEnable = false;
    this.info = _loc1_;
  }

  set controller(param1: TryonSystemController) {
    this._control = param1;
    this.initView();
  }

  initView(): void {
    this._view = new TryonPanelView(this._control);
    this._view.x = -8;
    this._view.y = -6;
    this.addToContent(this._view);
  }

  dispose(): void {
    this._view.dispose();
    this._view = null;
    this._control = null;
    super.dispose();
  }

}
$class(TryonPanelFrame, "tryonSystem.TryonPanelFrame", {
  fields(this: TryonPanelFrame) {
    this._control ??= null;
    this._view ??= null;
  },
  describe: "a:controller:tryonSystem::TryonSystemController:writeonly",
});
