// Gerado de `consortion/ConsortiaLevelTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { BaseTip } from "../com/pickgliss/ui/tip/BaseTip";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";

export class ConsortiaLevelTip extends BaseTip {
  declare _tempData: string[];
  declare _bg: ScaleBitmapImage;
  declare _explainText: FilterFrameText;
  declare _explainText2: FilterFrameText;
  declare _nextLevelText: FilterFrameText;
  declare _nextLevelText2: FilterFrameText;
  declare _requirementsText: FilterFrameText;
  declare _requirementsText2: FilterFrameText;
  declare _consumptionText: FilterFrameText;
  declare _consumptionText2: FilterFrameText;
  declare _explain: string;
  declare _nextLevel: string;
  declare _requirements: string;
  declare _consumption: string;

  constructor() {
    super();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creat("core.GoodsTipBg");
    this._explainText = ComponentFactory.Instance.creatComponentByStylename("consortia.tipText1");
    this._explainText2 = ComponentFactory.Instance.creatComponentByStylename("consortia.tipText2");
    this._nextLevelText = ComponentFactory.Instance.creatComponentByStylename("consortia.tipText1");
    this._nextLevelText2 = ComponentFactory.Instance.creatComponentByStylename("consortia.tipText2");
    this._requirementsText = ComponentFactory.Instance.creatComponentByStylename("consortia.tipText1");
    this._requirementsText2 = ComponentFactory.Instance.creatComponentByStylename("consortia.tipText2");
    this._consumptionText = ComponentFactory.Instance.creatComponentByStylename("consortia.tipText1");
    this._consumptionText2 = ComponentFactory.Instance.creatComponentByStylename("consortia.tipText2");
    this._explainText.text = LanguageMgr.GetTranslation("ddt.consortion.levelTip.explain");
    this._nextLevelText.text = LanguageMgr.GetTranslation("ddt.consortion.levelTip.nextLevel");
    this._requirementsText.text = LanguageMgr.GetTranslation("ddt.consortion.levelTip.requirements");
    this._consumptionText.text = LanguageMgr.GetTranslation("ddt.consortion.levelTip.consumption");
    this.tipbackgound = this._bg;
  }

  addChildren(): void {
    super.addChildren();
    this.mouseChildren = false;
    this.mouseEnabled = false;
    this.addChild(this._explainText);
    this.addChild(this._explainText2);
    this.addChild(this._nextLevelText);
    this.addChild(this._nextLevelText2);
    this.addChild(this._requirementsText);
    this.addChild(this._requirementsText2);
    this.addChild(this._consumptionText);
    this.addChild(this._consumptionText2);
  }

  get tipData(): any {
    return this._tempData;
  }

  set tipData(param1: any) {
    this._tempData = $as(param1, "Vector");
    this._explainText2.text = param1[0] == null ? "" : param1[0];
    this._nextLevelText.y = this._nextLevelText2.y = this._explainText2.y + this._explainText2.textHeight + 5;
    this._nextLevelText2.text = param1[1] == null ? "" : param1[1];
    this._requirementsText.y = this._requirementsText2.y = this._nextLevelText2.y + this._nextLevelText2.textHeight + 5;
    this._requirementsText2.htmlText = param1[2] == null ? "" : param1[2];
    this._consumptionText.y = this._consumptionText2.y = this._requirementsText2.y + this._requirementsText2.textHeight + 5;
    this._consumptionText2.htmlText = param1[3] == null ? "" : param1[3];
    this.drawBG();
  }

  reset(): void {
    this._bg.height = 0;
    this._bg.width = 0;
  }

  drawBG(param1: number = 0): void {
    param1 |= 0;
    this.reset();
    this._bg.width = 286;
    this._bg.height = this._consumptionText2.y + this._consumptionText2.textHeight + 10;
    this._width = this._bg.width;
    this._height = this._bg.height;
  }

  dispose(): void {
    super.dispose();
    ObjectUtils.disposeAllChildren(this);
    this._tempData = null;
    this._bg = null;
    this._explainText = null;
    this._explainText2 = null;
    this._nextLevelText = null;
    this._nextLevelText2 = null;
    this._requirementsText = null;
    this._requirementsText2 = null;
    this._consumptionText = null;
    this._consumptionText2 = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortiaLevelTip, "consortion.ConsortiaLevelTip", {
  fields(this: ConsortiaLevelTip) {
    this._tempData ??= null;
    this._bg ??= null;
    this._explainText ??= null;
    this._explainText2 ??= null;
    this._nextLevelText ??= null;
    this._nextLevelText2 ??= null;
    this._requirementsText ??= null;
    this._requirementsText2 ??= null;
    this._consumptionText ??= null;
    this._consumptionText2 ??= null;
    this._explain ??= null;
    this._nextLevel ??= null;
    this._requirements ??= null;
    this._consumption ??= null;
  },
  describe: "a:tipData:Object:readwrite",
});
