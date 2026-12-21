// Gerado de `trainer/view/ExplainOne.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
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

export class ExplainOne extends BaseExplainFrame {
  declare _bmpOne: Bitmap;
  declare _bmpNameBg: Bitmap;
  declare _bmpTxtOne: Bitmap;
  declare _txt: FilterFrameText;

  constructor() {
    super();
    this.initView$ExplainOne();
  }

  initView$ExplainOne(): void {
    this._bmpOne = ComponentFactory.Instance.creatBitmap("asset.explain.one");
    this.addChild(this._bmpOne);
    this._bmpNameBg = ComponentFactory.Instance.creatBitmap("asset.explain.nameBg");
    this.addChild(this._bmpNameBg);
    this._bmpTxtOne = ComponentFactory.Instance.creatBitmap("asset.explain.txtOne");
    this.addChild(this._bmpTxtOne);
    this._txt = ComponentFactory.Instance.creat("trainer.explain.txtOneExplain");
    this._txt.text = LanguageMgr.GetTranslation("ddt.trainer.view.ExplainOne.explain");
    this.addChild(this._txt);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_UI_LAYER, false, LayerManager.NONE_BLOCKGOUND);
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._bmpOne = null;
    this._bmpNameBg = null;
    this._bmpTxtOne = null;
    this._txt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

}
$class(ExplainOne, "trainer.view.ExplainOne", {
  fields(this: ExplainOne) {
    this._bmpOne ??= null;
    this._bmpNameBg ??= null;
    this._bmpTxtOne ??= null;
    this._txt ??= null;
  },
});
