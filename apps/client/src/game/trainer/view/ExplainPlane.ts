// Gerado de `trainer/view/ExplainPlane.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseExplainFrame } from "./BaseExplainFrame";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class ExplainPlane extends BaseExplainFrame {
  declare _bmpPlane: Bitmap;
  declare _bmpNameBg: Bitmap;
  declare _bmpTxtPlane: Bitmap;
  declare _txt: FilterFrameText;

  constructor() {
    super();
    this.initView$ExplainPlane();
  }

  initView$ExplainPlane(): void {
    this._bmpPlane = ComponentFactory.Instance.creatBitmap("asset.explain.plane");
    this.addChild(this._bmpPlane);
    this._bmpNameBg = ComponentFactory.Instance.creatBitmap("asset.explain.nameBg");
    this.addChild(this._bmpNameBg);
    this._bmpTxtPlane = ComponentFactory.Instance.creatBitmap("asset.explain.bmpPlane");
    this.addChild(this._bmpTxtPlane);
    this._txt = ComponentFactory.Instance.creat("trainer.explain.txtPlane");
    this._txt.text = LanguageMgr.GetTranslation("ddt.trainer.view.ExplainPlane.explain");
    this.addChild(this._txt);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, false, LayerManager.NONE_BLOCKGOUND);
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._bmpPlane = null;
    this._bmpNameBg = null;
    this._bmpTxtPlane = null;
    this._txt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

}
$class(ExplainPlane, "trainer.view.ExplainPlane", {
  fields(this: ExplainPlane) {
    this._bmpPlane ??= null;
    this._bmpNameBg ??= null;
    this._bmpTxtPlane ??= null;
    this._txt ??= null;
  },
});
