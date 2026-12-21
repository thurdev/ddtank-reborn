// Gerado de `trainer/view/GhostTipFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";

export class GhostTipFrame extends Frame {
  declare content: Bitmap;
  declare _titleStr: string;
  declare _okStr: string;
  declare _okBtn: TextButton;

  constructor() {
    super();
    this.initView();
  }

  initView(): void {
    this.content = ComponentFactory.Instance.creat("asset.trainer.ghostTip");
    this._titleStr = LanguageMgr.GetTranslation("tank.view.common.DeadTipDialog.title");
    this.titleText = this._titleStr;
    this._okStr = LanguageMgr.GetTranslation("tank.view.common.DeadTipDialog.btn");
    this._okBtn = ComponentFactory.Instance.creatComponentByStylename("core.simplebt");
    this._okBtn.text = this._okStr;
    this._okBtn.x = this.content.width / 2 - this._okBtn.width / 2;
    this._okBtn.y = 185 - this._okBtn.height;
    this._okBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onClickOK"));
    this.addToContent(this.content);
    this.addToContent(this._okBtn);
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_frameEventHandler"));
  }

  __onClickOK(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  dispose(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_frameEventHandler"));
    this._okBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onClickOK"));
    this._okBtn.dispose();
    super.dispose();
  }

  _frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        SoundManager.instance.play("008");
        this.dispose();
    }
  }

}
$class(GhostTipFrame, "trainer.view.GhostTipFrame", {
  fields(this: GhostTipFrame) {
    this.content ??= null;
    this._titleStr ??= null;
    this._okStr ??= null;
    this._okBtn ??= null;
  },
});
