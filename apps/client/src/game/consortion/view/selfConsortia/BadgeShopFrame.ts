// Gerado de `consortion/view/selfConsortia/BadgeShopFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { BadgeShopPanel } from "./BadgeShopPanel";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";

export class BadgeShopFrame extends Frame {
  declare _panel: BadgeShopPanel;

  constructor() {
    super();
    this.titleText = LanguageMgr.GetTranslation("consortion.buyBadgeFrameTitle");
    this.escEnable = true;
  }

  init(): void {
    super.init();
    this._panel = new BadgeShopPanel();
    PositionUtils.setPos(this._panel, "consortiaBadgePanel.pos");
    this.addToContent(this._panel);
  }

  onResponse(param1: number): void {
    param1 |= 0;
    switch (param1) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.CANCEL_CLICK:
        SoundManager.instance.playButtonSound();
        this.dispose();
    }
    SoundManager.instance.playButtonSound();
    this.dispose();
  }

  dispose(): void {
    this._panel.dispose();
    this._panel = null;
    super.dispose();
  }

}
$class(BadgeShopFrame, "consortion.view.selfConsortia.BadgeShopFrame", {
  fields(this: BadgeShopFrame) {
    this._panel ??= null;
  },
});
