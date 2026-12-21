// Gerado de `ddt/view/edictum/EdictumFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import type { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class EdictumFrame extends BaseAlerFrame {
  declare _panel: ScrollPanel;
  declare _titleTxt: FilterFrameText;
  declare _contenTxt: FilterFrameText;

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  initView(): void {
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.submitLabel = LanguageMgr.GetTranslation("ok");
    _loc1_.showCancel = false;
    this.info = _loc1_;
    var _loc2_: Scale9CornerImage = ComponentFactory.Instance.creatComponentByStylename("edictum.edictumBGI");
    var _loc3_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.coreIcon.EdictumTitle");
    this._titleTxt = ComponentFactory.Instance.creatComponentByStylename("edictum.edictumTitle");
    this._contenTxt = ComponentFactory.Instance.creatComponentByStylename("edictum.edictumContent");
    this._panel = ComponentFactory.Instance.creatComponentByStylename("edictum.edictumPanel");
    this._panel.setView(this._contenTxt);
    this._panel.invalidateViewport();
    this.addToContent(_loc2_);
    this.addToContent(_loc3_);
    this.addToContent(this._titleTxt);
    this.addToContent(this._panel);
  }

  initEvents(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
  }

  removeEvents(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
  }

  __response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    ObjectUtils.disposeObject(this);
  }

  set data(param1: any) {
    this._titleTxt.text = param1["Title"];
    this._contenTxt.htmlText = param1["Text"];
    this._panel.invalidateViewport();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  dispose(): void {
    this.removeEvents();
    if (this._panel) {
      ObjectUtils.disposeObject(this._panel);
    }
    this._panel = null;
    if (this._titleTxt) {
      ObjectUtils.disposeObject(this._titleTxt);
    }
    this._titleTxt = null;
    if (this._contenTxt) {
      ObjectUtils.disposeObject(this._contenTxt);
    }
    this._contenTxt = null;
    super.dispose();
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(EdictumFrame, "ddt.view.edictum.EdictumFrame", {
  fields(this: EdictumFrame) {
    this._panel ??= null;
    this._titleTxt ??= null;
    this._contenTxt ??= null;
  },
  describe: "a:data:Object:writeonly",
});
