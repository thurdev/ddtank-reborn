// Gerado de `hotSpring/view/HotSpringAlertFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";

export class HotSpringAlertFrame extends Frame {
  declare _scrollPanel: ScrollPanel;
  declare _bg: Bitmap;
  declare _okBtn: TextButton;

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this.titleText = LanguageMgr.GetTranslation("tank.hall.ChooseHallView.hotWellAlert");
    this._scrollPanel = ComponentFactory.Instance.creatComponentByStylename("hall.hotSpringAlertPanel");
    this._okBtn = ComponentFactory.Instance.creatComponentByStylename("hall.hotSpringBtn");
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
    SoundManager.instance.play("008");
    this.dispose();
  }

  removeEvents(): void {
    this._okBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
  }

  dispose(): void {
    this.removeEvents();
    super.dispose();
  }

}
$class(HotSpringAlertFrame, "hotSpring.view.HotSpringAlertFrame", {
  fields(this: HotSpringAlertFrame) {
    this._scrollPanel ??= null;
    this._bg ??= null;
    this._okBtn ??= null;
  },
});
