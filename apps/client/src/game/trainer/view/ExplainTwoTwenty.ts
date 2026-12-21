// Gerado de `trainer/view/ExplainTwoTwenty.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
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
import type { Point } from "@ddt/flash/geom/Point";

export class ExplainTwoTwenty extends BaseExplainFrame {
  declare _bmpLine: Bitmap;
  declare _bmpTwo: Bitmap;
  declare _bmpTwenty: Bitmap;
  declare _bmpNameBgTwo: Bitmap;
  declare _bmpNameBgTwenty: Bitmap;
  declare _bmpTxtTwo: Bitmap;
  declare _bmpTxtTwenty: Bitmap;
  declare _txtTwo: FilterFrameText;
  declare _txtTwenty: FilterFrameText;
  declare _txtPs: FilterFrameText;

  constructor() {
    super();
    this.initView$ExplainTwoTwenty();
  }

  initView$ExplainTwoTwenty(): void {
    var _loc2_: Point = null;
    var _loc1_: Point = null;
    _loc2_ = null;
    this._bmpLine = ComponentFactory.Instance.creatBitmap("asset.explain.line");
    this.addChild(this._bmpLine);
    this._bmpTwo = ComponentFactory.Instance.creatBitmap("asset.explain.two");
    this.addChild(this._bmpTwo);
    this._bmpTwenty = ComponentFactory.Instance.creatBitmap("asset.explain.twenty");
    this.addChild(this._bmpTwenty);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("trainer.explain.posThreeBg");
    this._bmpNameBgTwo = ComponentFactory.Instance.creatBitmap("asset.explain.nameBgSmall");
    this._bmpNameBgTwo.x = _loc1_.x;
    this._bmpNameBgTwo.y = _loc1_.y;
    this.addChild(this._bmpNameBgTwo);
    _loc2_ = ComponentFactory.Instance.creatCustomObject("trainer.explain.posPowerBg");
    this._bmpNameBgTwenty = ComponentFactory.Instance.creatBitmap("asset.explain.nameBgSmall");
    this._bmpNameBgTwenty.x = _loc2_.x;
    this._bmpNameBgTwenty.y = _loc2_.y;
    this.addChild(this._bmpNameBgTwenty);
    this._bmpTxtTwo = ComponentFactory.Instance.creatBitmap("asset.explain.bmpTwo");
    this.addChild(this._bmpTxtTwo);
    this._bmpTxtTwenty = ComponentFactory.Instance.creatBitmap("asset.explain.bmpTwenty");
    this.addChild(this._bmpTxtTwenty);
    this._txtTwo = ComponentFactory.Instance.creat("trainer.explain.txtThree");
    this._txtTwo.text = LanguageMgr.GetTranslation("ddt.trainer.view.ExplainTwoTwenty.two");
    this.addChild(this._txtTwo);
    this._txtTwenty = ComponentFactory.Instance.creat("trainer.explain.txtPower");
    this._txtTwenty.text = LanguageMgr.GetTranslation("ddt.trainer.view.ExplainTwoTwenty.twenty");
    this.addChild(this._txtTwenty);
    this._txtPs = ComponentFactory.Instance.creat("trainer.explain.txtPsPowerThree");
    this._txtPs.text = LanguageMgr.GetTranslation("ddt.trainer.view.ExplainTwoTwenty.ps");
    this.addChild(this._txtPs);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, false, LayerManager.NONE_BLOCKGOUND);
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._bmpLine = null;
    this._bmpTwo = null;
    this._bmpTwenty = null;
    this._bmpNameBgTwo = null;
    this._bmpNameBgTwenty = null;
    this._bmpTxtTwo = null;
    this._bmpTxtTwenty = null;
    this._txtTwo = null;
    this._txtTwenty = null;
    this._txtPs = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

}
$class(ExplainTwoTwenty, "trainer.view.ExplainTwoTwenty", {
  fields(this: ExplainTwoTwenty) {
    this._bmpLine ??= null;
    this._bmpTwo ??= null;
    this._bmpTwenty ??= null;
    this._bmpNameBgTwo ??= null;
    this._bmpNameBgTwenty ??= null;
    this._bmpTxtTwo ??= null;
    this._bmpTxtTwenty ??= null;
    this._txtTwo ??= null;
    this._txtTwenty ??= null;
    this._txtPs ??= null;
  },
});
