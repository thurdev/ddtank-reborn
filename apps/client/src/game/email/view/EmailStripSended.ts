// Gerado de `email/view/EmailStripSended.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { EmailStrip } from "./EmailStrip";
import { EmailType } from "../data/EmailType";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { EmailInfoOfSended } from "../data/EmailInfoOfSended";

export class EmailStripSended extends EmailStrip {
  constructor() {
    super();
  }

  initView(): void {
    super.initView();
    this._checkBox.visible = false;
    this._payImg.visible = false;
    this._unReadImg.visible = false;
    this._deleteBtn.visible = false;
    this._emailType.visible = false;
  }

  update(): void {
    this._topicTxt.text = this._info.Title;
    this._payIMGII.visible = this._info.Type == 101;
    if (this._info.Type == EmailType.CONSORTION_EMAIL) {
      this._senderTxt.text = LanguageMgr.GetTranslation("tank.view.emailII.EmailIIStripSended.sender_txtMember");
    }
    else {
      this._senderTxt.text = LanguageMgr.GetTranslation("tank.view.emailII.EmailIIStripSended.sender_txt") + ($as(this._info, EmailInfoOfSended)).Receiver;
    }
    if (this._isReading) {
      this._emailStripBg.setFrame(2);
    }
    else {
      this._emailStripBg.setFrame(1);
    }
    this._cell.centerMC.visible = true;
    this._cell.centerMC.setFrame(5);
  }

}
$class(EmailStripSended, "email.view.EmailStripSended");
