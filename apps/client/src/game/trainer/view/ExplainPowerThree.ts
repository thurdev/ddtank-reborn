// Gerado de `trainer/view/ExplainPowerThree.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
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

export class ExplainPowerThree extends BaseExplainFrame {
  declare _bmpLine: Bitmap;
  declare _bmpThree: Bitmap;
  declare _bmpPower: Bitmap;
  declare _bmpNameBgThree: Bitmap;
  declare _bmpNameBgPower: Bitmap;
  declare _bmpTxtThere: Bitmap;
  declare _bmpTxtPower: Bitmap;
  declare _txtThree: FilterFrameText;
  declare _txtPower: FilterFrameText;
  declare _txtPs: FilterFrameText;

  constructor() {
    super();
    this.initView$ExplainPowerThree();
  }

  initView$ExplainPowerThree(): void {
    var _loc2_: Point = null;
    var _loc1_: Point = null;
    _loc2_ = null;
    this._bmpLine = ComponentFactory.Instance.creatBitmap("asset.explain.line");
    this.addChild(this._bmpLine);
    this._bmpThree = ComponentFactory.Instance.creatBitmap("asset.explain.three");
    this.addChild(this._bmpThree);
    this._bmpPower = ComponentFactory.Instance.creatBitmap("asset.explain.power");
    this.addChild(this._bmpPower);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("trainer.explain.posThreeBg");
    this._bmpNameBgThree = ComponentFactory.Instance.creatBitmap("asset.explain.nameBgSmall");
    this._bmpNameBgThree.x = _loc1_.x;
    this._bmpNameBgThree.y = _loc1_.y;
    this.addChild(this._bmpNameBgThree);
    _loc2_ = ComponentFactory.Instance.creatCustomObject("trainer.explain.posPowerBg");
    this._bmpNameBgPower = ComponentFactory.Instance.creatBitmap("asset.explain.nameBgSmall");
    this._bmpNameBgPower.x = _loc2_.x;
    this._bmpNameBgPower.y = _loc2_.y;
    this.addChild(this._bmpNameBgPower);
    this._bmpTxtThere = ComponentFactory.Instance.creatBitmap("asset.explain.bmpThree");
    this.addChild(this._bmpTxtThere);
    this._bmpTxtPower = ComponentFactory.Instance.creatBitmap("asset.explain.bmpPower");
    this.addChild(this._bmpTxtPower);
    this._txtThree = ComponentFactory.Instance.creat("trainer.explain.txtThree");
    this._txtThree.text = LanguageMgr.GetTranslation("ddt.trainer.view.ExplainPowerThree.three");
    this.addChild(this._txtThree);
    this._txtPower = ComponentFactory.Instance.creat("trainer.explain.txtPower");
    this._txtPower.text = LanguageMgr.GetTranslation("ddt.trainer.view.ExplainPowerThree.power");
    this.addChild(this._txtPower);
    this._txtPs = ComponentFactory.Instance.creat("trainer.explain.txtPsPowerThree");
    this._txtPs.text = LanguageMgr.GetTranslation("ddt.trainer.view.ExplainPowerThree.ps");
    this.addChild(this._txtPs);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, false, LayerManager.NONE_BLOCKGOUND);
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._bmpLine = null;
    this._bmpThree = null;
    this._bmpPower = null;
    this._bmpNameBgThree = null;
    this._bmpNameBgPower = null;
    this._bmpTxtThere = null;
    this._bmpTxtPower = null;
    this._txtThree = null;
    this._txtPower = null;
    this._txtPs = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

}
$class(ExplainPowerThree, "trainer.view.ExplainPowerThree", {
  fields(this: ExplainPowerThree) {
    this._bmpLine ??= null;
    this._bmpThree ??= null;
    this._bmpPower ??= null;
    this._bmpNameBgThree ??= null;
    this._bmpNameBgPower ??= null;
    this._bmpTxtThere ??= null;
    this._bmpTxtPower ??= null;
    this._txtThree ??= null;
    this._txtPower ??= null;
    this._txtPs ??= null;
  },
});
