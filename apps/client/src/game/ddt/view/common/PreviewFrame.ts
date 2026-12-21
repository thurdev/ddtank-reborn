// Gerado de `ddt/view/common/PreviewFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class PreviewFrame extends BaseAlerFrame {
  declare _previewBitmap: DisplayObject;
  declare _scroll: ScrollPanel;
  declare _titleTxt: string;
  declare _previewBitmapStyle: string;
  declare _scrollStyle: string;
  declare _submitFunction: Function;
  declare _submitEnable: boolean;
  declare _previewBmp: Bitmap;

  constructor() {
    super();
  }

  setStyle(param1: string, param2: string, param3: string, param4: Function = null, param5: boolean = true, param6: Bitmap = null): void {
    this._titleTxt = param1;
    this._previewBitmapStyle = param2;
    this._scrollStyle = param3;
    this._submitFunction = param4;
    this._submitEnable = param5;
    this._previewBmp = param6;
    this.initContent();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  initContent(): void {
    if (this._previewBitmapStyle != "") {
      this._previewBitmap = ComponentFactory.Instance.creat(this._previewBitmapStyle);
    }
    else {
      this._previewBitmap = this._previewBmp;
    }
    this._scroll = ComponentFactory.Instance.creatComponentByStylename(this._scrollStyle);
    var _loc1_: AlertInfo = new AlertInfo(this._titleTxt, LanguageMgr.GetTranslation("ok"));
    _loc1_.autoDispose = false;
    _loc1_.moveEnable = false;
    _loc1_.showCancel = false;
    _loc1_.bottomGap = 8;
    this.info = _loc1_;
    this.submitButtonEnable = this._submitEnable;
    this._scroll.setView(this._previewBitmap);
    this.addToContent(this._scroll);
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
  }

  __frameEvent(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        if (this._submitFunction != null && this._submitEnable) {
          this._submitFunction();
        }
        this.dispose();
        break;
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.CANCEL_CLICK:
        this.dispose();
    }
  }

  dispose(): void {
    super.dispose();
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    this._previewBmp = null;
    if (this._previewBitmap && this._previewBitmap.parent) {
      this._previewBitmap.parent.removeChild(this._previewBitmap);
    }
    if (this._previewBitmap) {
      ObjectUtils.disposeObject(this._previewBitmap);
      this._previewBitmap = null;
    }
    if (this._scroll) {
      this._scroll.dispose();
    }
    this._scroll = null;
  }

}
$class(PreviewFrame, "ddt.view.common.PreviewFrame", {
  implements: [Disposeable],
  fields(this: PreviewFrame) {
    this._previewBitmap ??= null;
    this._scroll ??= null;
    this._titleTxt ??= null;
    this._previewBitmapStyle ??= null;
    this._scrollStyle ??= null;
    this._submitFunction ??= null;
    this._submitEnable ??= false;
    this._previewBmp ??= null;
  },
});
