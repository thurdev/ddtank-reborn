// Gerado de `trainer/view/ExplainThreeFourFive.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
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

export class ExplainThreeFourFive extends BaseExplainFrame {
  declare _bmpThree: Bitmap;
  declare _bmpFour: Bitmap;
  declare _bmpFive: Bitmap;
  declare _bmpNameBg1: Bitmap;
  declare _bmpNameBg2: Bitmap;
  declare _bmpNameBg3: Bitmap;
  declare _bmpTxtThree: Bitmap;
  declare _bmpTxtFour: Bitmap;
  declare _bmpTxtFive: Bitmap;
  declare _txtTip: FilterFrameText;
  declare _txtPs: FilterFrameText;

  constructor() {
    super();
    this.initView$ExplainThreeFourFive();
  }

  initView$ExplainThreeFourFive(): void {
    var _loc2_: Point = null;
    var _loc1_: Point = null;
    var _loc3_: Point = null;
    _loc2_ = null;
    this._bmpThree = ComponentFactory.Instance.creatBitmap("asset.explain.threeUp");
    this.addChild(this._bmpThree);
    this._bmpFour = ComponentFactory.Instance.creatBitmap("asset.explain.four");
    this.addChild(this._bmpFour);
    this._bmpFour = ComponentFactory.Instance.creatBitmap("asset.explain.five");
    this.addChild(this._bmpFour);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("trainer.explain.posThreeUpBg");
    this._bmpNameBg1 = ComponentFactory.Instance.creatBitmap("asset.explain.nameBg1");
    this._bmpNameBg1.x = _loc1_.x;
    this._bmpNameBg1.y = _loc1_.y;
    this.addChild(this._bmpNameBg1);
    _loc2_ = ComponentFactory.Instance.creatCustomObject("trainer.explain.posFourBg");
    this._bmpNameBg2 = ComponentFactory.Instance.creatBitmap("asset.explain.nameBg1");
    this._bmpNameBg2.x = _loc2_.x;
    this._bmpNameBg2.y = _loc2_.y;
    this.addChild(this._bmpNameBg2);
    _loc3_ = ComponentFactory.Instance.creatCustomObject("trainer.explain.posFiveBg");
    this._bmpNameBg3 = ComponentFactory.Instance.creatBitmap("asset.explain.nameBg1");
    this._bmpNameBg3.x = _loc3_.x;
    this._bmpNameBg3.y = _loc3_.y;
    this.addChild(this._bmpNameBg3);
    this._bmpTxtThree = ComponentFactory.Instance.creatBitmap("asset.explain.bmpThreeUp");
    this.addChild(this._bmpTxtThree);
    this._bmpTxtFour = ComponentFactory.Instance.creatBitmap("asset.explain.bmpFour");
    this.addChild(this._bmpTxtFour);
    this._bmpTxtFive = ComponentFactory.Instance.creatBitmap("asset.explain.bmpFive");
    this.addChild(this._bmpTxtFive);
    this._txtTip = ComponentFactory.Instance.creat("trainer.explain.txtThreeFourFive");
    this._txtTip.text = LanguageMgr.GetTranslation("ddt.trainer.view.ExplainThreeFourFive.tip");
    this.addChild(this._txtTip);
    this._txtPs = ComponentFactory.Instance.creat("trainer.explain.txtPsThreeFourFive");
    this._txtPs.text = LanguageMgr.GetTranslation("ddt.trainer.view.ExplainThreeFourFive.ps");
    this.addChild(this._txtPs);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, false, LayerManager.NONE_BLOCKGOUND);
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._bmpThree = null;
    this._bmpFour = null;
    this._bmpFive = null;
    this._bmpNameBg1 = null;
    this._bmpNameBg2 = null;
    this._bmpNameBg3 = null;
    this._bmpTxtThree = null;
    this._bmpTxtFour = null;
    this._bmpTxtFive = null;
    this._txtTip = null;
    this._txtPs = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

}
$class(ExplainThreeFourFive, "trainer.view.ExplainThreeFourFive", {
  fields(this: ExplainThreeFourFive) {
    this._bmpThree ??= null;
    this._bmpFour ??= null;
    this._bmpFive ??= null;
    this._bmpNameBg1 ??= null;
    this._bmpNameBg2 ??= null;
    this._bmpNameBg3 ??= null;
    this._bmpTxtThree ??= null;
    this._bmpTxtFour ??= null;
    this._bmpTxtFive ??= null;
    this._txtTip ??= null;
    this._txtPs ??= null;
  },
});
