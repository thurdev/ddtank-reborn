// Gerado de `trainer/view/ExplainTen.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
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

export class ExplainTen extends BaseExplainFrame {
  declare _bmpTen: Bitmap;
  declare _bmpNameBg: Bitmap;
  declare _bmpTxtTen: Bitmap;
  declare _txt: FilterFrameText;

  constructor() {
    super();
    this.initView$ExplainTen();
  }

  initView$ExplainTen(): void {
    this._bmpTen = ComponentFactory.Instance.creatBitmap("asset.explain.ten");
    this.addChild(this._bmpTen);
    this._bmpNameBg = ComponentFactory.Instance.creatBitmap("asset.explain.nameBg");
    this.addChild(this._bmpNameBg);
    this._bmpTxtTen = ComponentFactory.Instance.creatBitmap("asset.explain.txtTen");
    this.addChild(this._bmpTxtTen);
    this._txt = ComponentFactory.Instance.creat("trainer.explain.txtTenExplain");
    this._txt.text = LanguageMgr.GetTranslation("ddt.trainer.view.ExplainTen.explain");
    this.addChild(this._txt);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, false, LayerManager.NONE_BLOCKGOUND);
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._bmpTen = null;
    this._bmpNameBg = null;
    this._bmpTxtTen = null;
    this._txt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

}
$class(ExplainTen, "trainer.view.ExplainTen", {
  fields(this: ExplainTen) {
    this._bmpTen ??= null;
    this._bmpNameBg ??= null;
    this._bmpTxtTen ??= null;
    this._txt ??= null;
  },
});
