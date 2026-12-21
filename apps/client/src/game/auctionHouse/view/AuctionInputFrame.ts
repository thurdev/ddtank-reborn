// Gerado de `auctionHouse/view/AuctionInputFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import type { ChurchRoomListController } from "../../church/controller/ChurchRoomListController";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class AuctionInputFrame extends BaseAlerFrame {
  declare _controller: ChurchRoomListController;
  declare _alertInfo: AlertInfo;
  declare _bg: Bitmap;

  constructor() {
    super();
    this.setView();
  }

  setView(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo(LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionBrowseView.buction"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
  }

}
$class(AuctionInputFrame, "auctionHouse.view.AuctionInputFrame", {
  fields(this: AuctionInputFrame) {
    this._controller ??= null;
    this._alertInfo ??= null;
    this._bg ??= null;
  },
});
