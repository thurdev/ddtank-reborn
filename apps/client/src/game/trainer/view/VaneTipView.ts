// Gerado de `trainer/view/VaneTipView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { Step } from "../data/Step";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class VaneTipView extends BaseAlerFrame {
  declare _vane: Bitmap;

  constructor() {
    super();
    this.initView();
  }

  initView(): void {
    this.info = new AlertInfo(LanguageMgr.GetTranslation("AlertDialog.Info"));
    this._info.moveEnable = false;
    this._info.showCancel = false;
    this._vane = ComponentFactory.Instance.creatBitmap("asset.trainer.vane");
    this.addToContent(this._vane);
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.syncWeakStep(Step.VANE_TIP);
    this.dispose();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  dispose(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    ObjectUtils.disposeAllChildren(this);
    this._vane = null;
    super.dispose();
  }

}
$class(VaneTipView, "trainer.view.VaneTipView", {
  fields(this: VaneTipView) {
    this._vane ??= null;
  },
});
