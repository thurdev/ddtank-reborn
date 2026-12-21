// Gerado de `consortion/view/selfConsortia/ConsortionSkillCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ITransformableTipedDisplay } from "../../../com/pickgliss/ui/core/ITransformableTipedDisplay";
import { ConsortionSkillInfo } from "../../data/ConsortionSkillInfo";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ConsortionSkillCell extends Sprite {
  declare _info: ConsortionSkillInfo;
  declare _bg: Bitmap;

  constructor() {
    super();
    $init(this);
    this.buttonMode = true;
    ShowTipManager.Instance.addTip(this);
  }

  dispose(): void {
    ShowTipManager.Instance.removeTip(this);
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get tipData(): any {
    if (this._info.isOpen) {
      return LanguageMgr.GetTranslation("civil.register.NicknameLabel") + this._info.name + "\n" + LanguageMgr.GetTranslation("ddt.view.skillFrame.effect") + this._info.descript.replace("{0}", String(this._info.value)) + "\n" + LanguageMgr.GetTranslation("ddt.consortion.skillTip.validity", this._info.validity);
    }
    return LanguageMgr.GetTranslation("civil.register.NicknameLabel") + this._info.name + "\n" + LanguageMgr.GetTranslation("ddt.view.skillFrame.effect") + this._info.descript.replace("{0}", String(this._info.value));
  }

  get info(): ConsortionSkillInfo {
    return this._info;
  }

  set tipData(param1: any) {
    this._info = $as(param1, ConsortionSkillInfo);
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.consortion.skillIcon." + this._info.pic);
    this.addChild(this._bg);
    this._bg.smoothing = true;
    if (!this._info.isOpen) {
      this.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    }
    else {
      this.filters = null;
    }
  }

  contentRect(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._bg.width = param1;
    this._bg.height = param2;
  }

  setGray(param1: boolean): void {
    if (!param1) {
      this.filters = null;
    }
  }

  get tipDirctions(): string {
    return "0";
  }

  set tipDirctions(param1: string) {
  }

  get tipGapH(): number {
    return 0;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
  }

  get tipGapV(): number {
    return 0;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
  }

  get tipStyle(): string {
    return "ddt.view.tips.MultipleLineTip";
  }

  set tipStyle(param1: string) {
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  get tipWidth(): number {
    return 200;
  }

  set tipWidth(param1: number) {
    param1 |= 0;
  }

  get tipHeight(): number {
    return -1;
  }

  set tipHeight(param1: number) {
    param1 |= 0;
  }

}
$class(ConsortionSkillCell, "consortion.view.selfConsortia.ConsortionSkillCell", {
  implements: [Disposeable, ITransformableTipedDisplay],
  fields(this: ConsortionSkillCell) {
    this._info ??= null;
    this._bg ??= null;
  },
  describe: "a:tipData:Object:readwrite;a:info:consortion.data::ConsortionSkillInfo:readonly;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite;a:tipWidth:int:readwrite;a:tipHeight:int:readwrite",
});
