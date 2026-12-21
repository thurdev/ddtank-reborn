// Gerado de `ddt/view/caddyII/reader/CaddyReadAwardsView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { ReadAwardsView } from "./ReadAwardsView";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";

export class CaddyReadAwardsView extends ReadAwardsView {
  constructor() {
    super();
  }

  initView(): void {
    this._bg2 = ComponentFactory.Instance.creatComponentByStylename("caddy.caddyreadAwardsBGII");
    this._list = ComponentFactory.Instance.creatComponentByStylename("caddy.readVBox");
    this._panel = ComponentFactory.Instance.creatComponentByStylename("caddy.CaddyReaderScrollpanel");
    this._panel.setView(this._list);
    this._panel.invalidateViewport();
    this.addChild(this._bg2);
    this.addChild(this._panel);
    this._goodTipPos = new Point();
    this._panel.invalidateViewport(true);
  }

}
$class(CaddyReadAwardsView, "ddt.view.caddyII.reader.CaddyReadAwardsView");
