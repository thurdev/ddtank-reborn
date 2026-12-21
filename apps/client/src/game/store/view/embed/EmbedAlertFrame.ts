// Gerado de `store/view/embed/EmbedAlertFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class EmbedAlertFrame extends BaseAlerFrame {
  static readonly ADDFrameHeight: number = 60;

  constructor() {
    super();
  }

  show(param1: DisplayObject): void {
    var _loc2_: AlertInfo = new AlertInfo();
    _loc2_.title = LanguageMgr.GetTranslation("AlertDialog.Info");
    _loc2_.submitLabel = LanguageMgr.GetTranslation("ok");
    _loc2_.cancelLabel = LanguageMgr.GetTranslation("cancel");
    _loc2_.data = param1;
    this.info = _loc2_;
    this.addToContent(param1);
    this.width = param1.width + this._containerX * 2;
    this.height = param1.height + this._containerY + EmbedAlertFrame.ADDFrameHeight;
    this.moveEnable = false;
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  dispose(): void {
    super.dispose();
  }

}
$class(EmbedAlertFrame, "store.view.embed.EmbedAlertFrame");
