// Gerado de `ddt/view/academyCommon/graduate/ApprenticeGraduate.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, $statics } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../manager/SoundManager";
import { AcademyManager } from "../../../manager/AcademyManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextFormat } from "@ddt/flash/text/TextFormat";
import type { Point } from "@ddt/flash/geom/Point";

export class ApprenticeGraduate extends BaseAlerFrame {
  declare _textBG: Bitmap;
  declare _alertInfo: AlertInfo;
  declare _explainText: FilterFrameText;
  declare _tieleText: FilterFrameText;
  declare _nameLabel: TextFormat;

  declare static BEGIN_AND_END_INDEX: Point;
  declare static BEGIN_AND_END_INDEX_II: Point;

  constructor() {
    super();
    this.initContent();
    this.initEvent();
  }

  initContent(): void {
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("ddt.view.academyCommon.graduate.ApprenticeGraduate");
    this._alertInfo.submitLabel = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyRequest.AcademyRequestApprenticeFrame.submitLabel");
    this._alertInfo.showCancel = false;
    this.info = this._alertInfo;
    this._textBG = ComponentFactory.Instance.creatBitmap("asset.academyCommon.Graduate.graduateTitle");
    this.addToContent(this._textBG);
    this._tieleText = ComponentFactory.Instance.creatComponentByStylename("academyCommon.graduate.ApprenticeGraduate.titleText");
    this._tieleText.text = LanguageMgr.GetTranslation("ddt.view.academyCommon.graduate.ApprenticeGraduate.title");
    this.addToContent(this._tieleText);
    this._explainText = ComponentFactory.Instance.creatComponentByStylename("academyCommon.graduate.ApprenticeGraduate.explainText");
    this._explainText.text = LanguageMgr.GetTranslation("ddt.view.academyCommon.graduate.ApprenticeGraduate.explain");
    this.addToContent(this._explainText);
    this._nameLabel = ComponentFactory.Instance.model.getSet("academyCommon.graduate.ApprenticeGraduate.explainTextLabelTF");
    this.update();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, false, LayerManager.ALPHA_BLOCKGOUND);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
  }

  update(): void {
    this._explainText.setTextFormat(this._nameLabel, ApprenticeGraduate.BEGIN_AND_END_INDEX.x, ApprenticeGraduate.BEGIN_AND_END_INDEX.y);
    this._explainText.setTextFormat(this._nameLabel, ApprenticeGraduate.BEGIN_AND_END_INDEX_II.x, ApprenticeGraduate.BEGIN_AND_END_INDEX_II.y);
  }

  __frameEvent(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        AcademyManager.Instance.recommends();
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.CANCEL_CLICK:
        this.dispose();
    }
  }

  dispose(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    if (this._textBG) {
      ObjectUtils.disposeObject(this._textBG);
      this._textBG = null;
    }
    if (this._explainText) {
      this._explainText.dispose();
      this._explainText = null;
    }
    if (this._tieleText) {
      this._tieleText.dispose();
      this._tieleText = null;
    }
    this._nameLabel = null;
    super.dispose();
  }

}
$class(ApprenticeGraduate, "ddt.view.academyCommon.graduate.ApprenticeGraduate", {
  implements: [Disposeable],
  fields(this: ApprenticeGraduate) {
    this._textBG ??= null;
    this._alertInfo ??= null;
    this._explainText ??= null;
    this._tieleText ??= null;
    this._nameLabel ??= null;
  },
});
$statics(ApprenticeGraduate, ["BEGIN_AND_END_INDEX","BEGIN_AND_END_INDEX_II"], () => {
  ApprenticeGraduate.BEGIN_AND_END_INDEX = ComponentFactory.Instance.creatCustomObject("beginAndEndIndex");
  ApprenticeGraduate.BEGIN_AND_END_INDEX_II = ComponentFactory.Instance.creatCustomObject("beginAndEndIndexII");
});
