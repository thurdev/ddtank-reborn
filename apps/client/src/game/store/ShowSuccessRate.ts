// Gerado de `store/ShowSuccessRate.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { StripTip } from "../ddt/command/StripTip";

export class ShowSuccessRate extends Sprite {
  declare _bg: ScaleFrameImage;
  declare _showTxtI: FilterFrameText;
  declare _showTxtII: FilterFrameText;
  declare _showTxtIII: FilterFrameText;
  declare _showTxtIV: FilterFrameText;
  declare _showTxtVIP: FilterFrameText;
  declare _showStripI: StripTip;
  declare _showStripII: StripTip;
  declare _showStripIII: StripTip;
  declare _showStripIV: StripTip;
  declare _showStripVIP: StripTip;

  constructor() {
    super();
    $init(this);
    this._init();
  }

  _init(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("store.showSuccessBg");
    this._bg.setFrame(1);
    this._showTxtI = ComponentFactory.Instance.creatComponentByStylename("store.showSuccessRateTxtV");
    this._showTxtI.text = "0%";
    this._showTxtII = ComponentFactory.Instance.creatComponentByStylename("store.showSuccessRateTxtVI");
    this._showTxtII.text = "0%";
    this._showTxtIII = ComponentFactory.Instance.creatComponentByStylename("store.showSuccessRateTxtVII");
    this._showTxtIII.text = "0%";
    this._showTxtIV = ComponentFactory.Instance.creatComponentByStylename("store.showSuccessRateTxtVIII");
    this._showTxtIV.text = "0%";
    this._showStripI = ComponentFactory.Instance.creatCustomObject("store.view.basallevelStrip");
    this._showStripII = ComponentFactory.Instance.creatCustomObject("store.view.luckyStrip");
    this._showStripIII = ComponentFactory.Instance.creatCustomObject("store.view.consortiaStrip");
    this._showStripIV = ComponentFactory.Instance.creatCustomObject("store.view.percentageStrip");
    this.addChild(this._bg);
    this.addChild(this._showTxtI);
    this.addChild(this._showTxtII);
    this.addChild(this._showTxtIII);
    this.addChild(this._showTxtIV);
    this.addChild(this._showStripI);
    this.addChild(this._showStripII);
    this.addChild(this._showStripIII);
    this.addChild(this._showStripIV);
  }

  showVIPRate(): void {
    this._bg.setFrame(2);
    this._showTxtVIP = ComponentFactory.Instance.creatComponentByStylename("store.showSuccessRateTxtVIP");
    this._showTxtVIP.text = "0%";
    this._showStripVIP = ComponentFactory.Instance.creatCustomObject("store.view.VIPStrip");
    PositionUtils.setPos(this._showTxtI, "store.showSuccessRateTxtIPos");
    PositionUtils.setPos(this._showTxtII, "store.showSuccessRateTxtIIPos");
    PositionUtils.setPos(this._showTxtIII, "store.showSuccessRateTxtIIIPos");
    PositionUtils.setPos(this._showTxtIV, "store.showSuccessRateTxtIVPos");
    PositionUtils.setPos(this._showStripI, "store.view.showStripIPos");
    this._showStripI.width -= 10;
    PositionUtils.setPos(this._showStripII, "store.view.showStripIIPos");
    this._showStripII.width -= 10;
    PositionUtils.setPos(this._showStripIII, "store.view.showStripIIIPos");
    this._showStripIII.width -= 10;
    PositionUtils.setPos(this._showStripIV, "store.view.showStripIVPos");
    this._showStripIV.width -= 10;
    this.addChild(this._showTxtVIP);
    this.addChild(this._showStripVIP);
  }

  showAllTips(param1: string, param2: string, param3: string, param4: string): void {
    this._showStripI.tipData = param1;
    this._showStripII.tipData = param2;
    this._showStripIII.tipData = param3;
    this._showStripIV.tipData = param4;
  }

  showVIPTip(param1: string): void {
    this._showStripVIP.tipData = param1;
  }

  showAllNum(param1: number, param2: number, param3: number, param4: number): void {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    this._showTxtI.text = String(param1) + "%";
    this._showTxtII.text = String(param2) + "%";
    this._showTxtIII.text = String(param3) + "%";
    this._showTxtIV.text = String(param4) + "%";
  }

  showVIPNum(param1: number): void {
    param1 = +param1;
    this._showTxtVIP.text = String(param1) + "%";
  }

  dispose(): void {
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    if (this._showTxtI) {
      ObjectUtils.disposeObject(this._showTxtI);
    }
    if (this._showTxtII) {
      ObjectUtils.disposeObject(this._showTxtII);
    }
    if (this._showTxtIII) {
      ObjectUtils.disposeObject(this._showTxtIII);
    }
    if (this._showTxtIV) {
      ObjectUtils.disposeObject(this._showTxtIV);
    }
    if (this._showTxtVIP) {
      ObjectUtils.disposeObject(this._showTxtVIP);
    }
    if (this._showStripI) {
      ObjectUtils.disposeObject(this._showStripI);
    }
    if (this._showStripII) {
      ObjectUtils.disposeObject(this._showStripII);
    }
    if (this._showStripIII) {
      ObjectUtils.disposeObject(this._showStripIII);
    }
    if (this._showStripIV) {
      ObjectUtils.disposeObject(this._showStripIV);
    }
    if (this._showStripVIP) {
      ObjectUtils.disposeObject(this._showStripVIP);
    }
    this._bg = null;
    this._showTxtI = null;
    this._showTxtII = null;
    this._showTxtIII = null;
    this._showTxtIV = null;
    this._showTxtVIP = null;
    this._showStripI = null;
    this._showStripII = null;
    this._showStripIII = null;
    this._showStripIV = null;
    this._showStripVIP = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ShowSuccessRate, "store.ShowSuccessRate", {
  fields(this: ShowSuccessRate) {
    this._bg ??= null;
    this._showTxtI ??= null;
    this._showTxtII ??= null;
    this._showTxtIII ??= null;
    this._showTxtIV ??= null;
    this._showTxtVIP ??= null;
    this._showStripI ??= null;
    this._showStripII ??= null;
    this._showStripIII ??= null;
    this._showStripIV ??= null;
    this._showStripVIP ??= null;
  },
});
