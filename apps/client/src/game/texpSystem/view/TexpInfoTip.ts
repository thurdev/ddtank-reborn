// Gerado de `texpSystem/view/TexpInfoTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ITransformableTip } from "../../com/pickgliss/ui/tip/ITransformableTip";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { TexpManager } from "../controller/TexpManager";
import { TexpType } from "../data/TexpType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { TexpInfo } from "../data/TexpInfo";

export class TexpInfoTip extends Sprite {
  declare NAME_COLOR: any[];
  declare _bg: ScaleBitmapImage;
  declare _line: ScaleBitmapImage;
  declare _txtTitle: FilterFrameText;
  declare _txtContent: FilterFrameText;
  declare _tipWidth: number;
  declare _tipHeight: number;
  declare _tipData: PlayerInfo;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("texpSystem.texpInfoTip.bg");
    this._line = ComponentFactory.Instance.creatComponentByStylename("texpSystem.texpInfoTip.line");
    this._txtTitle = ComponentFactory.Instance.creatComponentByStylename("texpSystem.texpInfoTip.title");
    this._txtContent = ComponentFactory.Instance.creatComponentByStylename("texpSystem.texpInfoTip.content");
    this._txtTitle.text = LanguageMgr.GetTranslation("texpSystem.view.TexpInfoTip.title");
    this.addChild(this._bg);
    this.addChild(this._line);
    this.addChild(this._txtTitle);
    this.addChild(this._txtContent);
  }

  get tipWidth(): number {
    return this._tipWidth;
  }

  set tipWidth(param1: number) {
    param1 |= 0;
    this._tipWidth = param1;
  }

  get tipHeight(): number {
    return this._tipHeight;
  }

  set tipHeight(param1: number) {
    param1 |= 0;
    this._tipHeight = param1;
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    var _loc2_: PlayerInfo = $as(param1, PlayerInfo);
    if (!_loc2_) {
      return;
    }
    this._tipData = _loc2_;
    this._txtContent.htmlText = this.getHtmlText(TexpManager.Instance.getInfo(TexpType.ATT, this._tipData.attTexpExp)) + "\n" + this.getHtmlText(TexpManager.Instance.getInfo(TexpType.DEF, this._tipData.defTexpExp)) + "\n" + this.getHtmlText(TexpManager.Instance.getInfo(TexpType.SPD, this._tipData.spdTexpExp)) + "\n" + this.getHtmlText(TexpManager.Instance.getInfo(TexpType.LUK, this._tipData.lukTexpExp)) + "\n" + this.getHtmlText(TexpManager.Instance.getInfo(TexpType.HP, this._tipData.hpTexpExp));
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  getHtmlText(param1: TexpInfo): string {
    return LanguageMgr.GetTranslation("texpSystem.view.TexpInfoTip.content", this.NAME_COLOR[param1.type], TexpManager.Instance.getName(param1.type), param1.currEffect, param1.lv);
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._line = null;
    this._txtTitle = null;
    this._txtContent = null;
    this._tipData = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TexpInfoTip, "texpSystem.view.TexpInfoTip", {
  implements: [ITransformableTip, Disposeable],
  fields(this: TexpInfoTip) {
    this.NAME_COLOR = ["#24e198", "#f33232", "#36baff", "#69e000", "#ffae00"];
    this._bg ??= null;
    this._line ??= null;
    this._txtTitle ??= null;
    this._txtContent ??= null;
    this._tipWidth ??= 0;
    this._tipHeight ??= 0;
    this._tipData ??= null;
  },
  describe: "a:tipWidth:int:readwrite;a:tipHeight:int:readwrite;a:tipData:Object:readwrite",
});
