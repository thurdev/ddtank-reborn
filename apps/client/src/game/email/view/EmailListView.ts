// Gerado de `email/view/EmailListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m } from "@ddt/flash/as3";
import { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import { EmailInfo } from "../data/EmailInfo";
import { EmailStrip } from "./EmailStrip";
import { MailManager } from "../manager/MailManager";
import { EmailStripSended } from "./EmailStripSended";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { EmailType } from "../data/EmailType";
import type { Event } from "@ddt/flash/events/Event";

export class EmailListView extends VBox {
  declare _strips: any[];

  constructor() {
    super();
    this._strips = new Array();
  }

  addEvent(): void {
  }

  removeEvent(): void {
  }

  update(emails: any[], isSendedMail: boolean = false): void {
    var $info: EmailInfo = null;
    var remain: number = NaN;
    var strip: EmailStrip = null;
    this.clearElements();
    for (var i: number = 0; i < emails.length; i++) {
      $info = $as(emails[i], EmailInfo);
      if ($info.Type == 59) {
        $info.ValidDate = 24 * 3;
      }
      remain = MailManager.Instance.calculateRemainTime($info.SendTime, $info.ValidDate);
      if (remain == -1) {
        this.clearElements();
        MailManager.Instance.changeSelected(null);
        MailManager.Instance.removeMail($info);
        return;
      }
      if (isSendedMail) {
        strip = new EmailStripSended();
      }
      else {
        strip = new EmailStrip();
      }
      strip.addEventListener(EmailStrip.SELECT, $m(this, "__select"));
      strip.info = $as(emails[i], EmailInfo);
      if (strip.info.Title == LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionCellView.Object") && strip.info.Type == 9) {
        if (strip.info.Annex1) {
          strip.info.Annex1.ValidDate = -1;
        }
      }
      this.addChild(strip);
      this._strips.push(strip);
    }
    this.refreshChildPos();
  }

  switchSeleted(): void {
    if (this.allHasSelected()) {
      this.changeAll(false);
      return;
    }
    this.changeAll(true);
  }

  allHasSelected(): boolean {
    for (var i: number = 0; i < this._strips.length; i++) {
      if (!((this._strips[i] as EmailStrip).info.Type == EmailType.ADVERT_MAIL || (this._strips[i] as EmailStrip).info.Type == EmailType.CONSORTIONQUIT_EMAIL)) {
        if (!(this._strips[i] as EmailStrip).selected) {
          return false;
        }
      }
    }
    return true;
  }

  changeAll(value: boolean): void {
    for (var i: number = 0; i < this._strips.length; i++) {
      (this._strips[i] as EmailStrip).selected = value;
    }
  }

  getSelectedMails(): any[] {
    var tempArr: any[] = [];
    for (var i: number = 0; i < this._strips.length; i++) {
      if ((this._strips[i] as EmailStrip).selected) {
        tempArr.push((this._strips[i] as EmailStrip).info);
      }
    }
    return tempArr;
  }

  updateInfo(info: EmailInfo): void {
    var strip: EmailStrip = null;
    if (info == null) {
      return;
    }
    for (strip of $each(this._strips)) {
      if (info == strip.info) {
        strip.info = info;
        break;
      }
    }
  }

  clearElements(): void {
    for (var i: number = 0; i < this._strips.length; i++) {
      this._strips[i].removeEventListener(EmailStrip.SELECT, $m(this, "__select"));
      this._strips[i].dispose();
      this._strips[i] = null;
    }
    this._strips = new Array();
  }

  __select(event: Event): void {
    var i: EmailStrip = null;
    var strip: EmailStrip = $as(event.target, EmailStrip);
    for (i of $each(this._strips)) {
      if (i != strip) {
        i.isReading = false;
      }
    }
  }

  canChangePage(): boolean {
    var i: EmailStrip = null;
    for (i of $each(this._strips)) {
      if (i.emptyItem) {
        return false;
      }
    }
    return true;
  }

}
$class(EmailListView, "email.view.EmailListView", {
  fields(this: EmailListView) {
    this._strips ??= null;
  },
});
