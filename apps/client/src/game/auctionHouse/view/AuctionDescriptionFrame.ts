// Gerado de `auctionHouse/view/AuctionDescriptionFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { Sprite } from "@ddt/flash/display/Sprite";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class AuctionDescriptionFrame extends Frame {
  declare _view: Sprite;
  declare _submitButton: TextButton;

  constructor() {
    super();
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._view = new Sprite();
    this.titleText = LanguageMgr.GetTranslation("ddt.auctionHouse.notesTitle");
    var _loc1_: Scale9CornerImage = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.helpBg");
    this._view.addChild(_loc1_);
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.NotesContent");
    this._view.addChild(_loc2_);
    this._submitButton = ComponentFactory.Instance.creat("auctionHouse.NotesFrameEnter");
    this._submitButton.text = LanguageMgr.GetTranslation("ok");
    this._view.addChild(this._submitButton);
    this.addToContent(this._view);
    this.enterEnable = true;
    this.escEnable = true;
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    this._submitButton.addEventListener(MouseEvent.CLICK, $m(this, "_submit"));
  }

  _submit(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.close();
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.close();
    }
  }

  close(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    this._submitButton.removeEventListener(MouseEvent.CLICK, $m(this, "_submit"));
    ObjectUtils.disposeObject(this._view);
    ObjectUtils.disposeObject(this);
  }

  dispose(): void {
    super.dispose();
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    if (this._submitButton) {
      this._submitButton.removeEventListener(MouseEvent.CLICK, $m(this, "_submit"));
      ObjectUtils.disposeObject(this._submitButton);
    }
    this._submitButton = null;
    if (this._view) {
      ObjectUtils.disposeObject(this._view);
    }
    this._view = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AuctionDescriptionFrame, "auctionHouse.view.AuctionDescriptionFrame", {
  fields(this: AuctionDescriptionFrame) {
    this._view ??= null;
    this._submitButton ??= null;
  },
});
