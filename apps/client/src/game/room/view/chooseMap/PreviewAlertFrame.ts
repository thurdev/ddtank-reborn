// Gerado de `room/view/chooseMap/PreviewAlertFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import type { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";

export class PreviewAlertFrame extends Frame {
  declare _scrollPanel: ScrollPanel;
  declare _bg: Bitmap;
  declare _okBtn: TextButton;

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this._scrollPanel = ComponentFactory.Instance.creatComponentByStylename("room.PreviewScrollPanel");
    this._bg = ComponentFactory.Instance.creatBitmap("asset.room.fifthPreviewAsset");
    this._okBtn = ComponentFactory.Instance.creatComponentByStylename("room.PreviewBtn");
    this.titleText = LanguageMgr.GetTranslation("tank.room.DungeonSneak");
    this.addToContent(this._scrollPanel);
    this._scrollPanel.setView(this._bg);
    this._okBtn.text = LanguageMgr.GetTranslation("ok");
    this.addToContent(this._okBtn);
    this.escEnable = true;
  }

  initEvents(): void {
    this._okBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
  }

  __onClick(param1: MouseEvent): void {
    this.dispose();
  }

  __onCloseClick(param1: MouseEvent): void {
    super.__onCloseClick(param1);
  }

  removeEvents(): void {
    this._okBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
  }

  dispose(): void {
    SoundManager.instance.play("008");
    this.removeEvents();
    super.dispose();
  }

}
$class(PreviewAlertFrame, "room.view.chooseMap.PreviewAlertFrame", {
  fields(this: PreviewAlertFrame) {
    this._scrollPanel ??= null;
    this._bg ??= null;
    this._okBtn ??= null;
  },
});
