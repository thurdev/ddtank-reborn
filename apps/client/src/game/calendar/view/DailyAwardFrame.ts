// Gerado de `calendar/view/DailyAwardFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class DailyAwardFrame extends BaseAlerFrame {
  declare _goodBg: Scale9CornerImage;
  declare _good: Bitmap;

  constructor() {
    super();
  }

  init(): void {
    super.init();
    this._goodBg = ComponentFactory.Instance.creatComponentByStylename("Calendar.DailyFrameGoodsBg");
    this._good = ComponentFactory.Instance.creatBitmap("Calendar.DailyGoodInfo");
    var _loc1_: AlertInfo = new AlertInfo(LanguageMgr.GetTranslation("tank.calendar.DailyAwardTitle"));
    _loc1_.moveEnable = false;
    this.info = _loc1_;
    this.addToContent(this._goodBg);
    this.addToContent(this._good);
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._goodBg);
    this._goodBg = null;
    ObjectUtils.disposeObject(this._good);
    this._good = null;
    super.dispose();
  }

}
$class(DailyAwardFrame, "calendar.view.DailyAwardFrame", {
  fields(this: DailyAwardFrame) {
    this._goodBg ??= null;
    this._good ??= null;
  },
});
