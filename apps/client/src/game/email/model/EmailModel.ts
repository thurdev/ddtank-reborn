// Gerado de `email/model/EmailModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { EmailInfo } from "../data/EmailInfo";
import { EmailState } from "../data/EmailState";
import { EmailEvent } from "../view/EmailEvent";
import { MailManager } from "../manager/MailManager";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { TimeManager } from "../../ddt/manager/TimeManager";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { EmailInfoOfSended } from "../data/EmailInfoOfSended";

export class EmailModel extends EventDispatcher {
  declare isLoaded: boolean;
  declare _sendedMails: any[];
  declare _noReadMails: any[];
  declare _emails: any[];
  declare _mailType: string;
  declare _currentDate: any[];
  declare _state: string;
  declare _currentPage: number;
  declare _selectEmail: EmailInfo;

  constructor(target: IEventDispatcher = null) {
    super(target);
    $init(this);
  }

  set sendedMails(value: any[]) {
    this._sendedMails = value;
    if (this._mailType == EmailState.SENDED) {
      this.dispatchEvent(new EmailEvent(EmailEvent.INIT_EMAIL));
    }
  }

  get sendedMails(): any[] {
    return this._sendedMails;
  }

  get noReadMails(): any[] {
    return this._noReadMails;
  }

  get emails(): any[] {
    return this._emails.slice(0);
  }

  set emails(value: any[]) {
    var remain: number = NaN;
    this._emails = [];
    for (var i: number = 0; i < value.length; i++) {
      remain = this.calculateRemainTime(value[i].SendTime, value[i].ValidDate);
      if (remain > -1) {
        this._emails.push(value[i]);
      }
    }
    this.getNoReadMails();
    this.isLoaded = true;
    this.dispatchEvent(new EmailEvent(EmailEvent.INIT_EMAIL));
  }

  getValidateMails(arr: any[]): any[] {
    var ei: EmailInfo = null;
    var result: any[] = [];
    for (var i: number = 0; i < arr.length; i++) {
      ei = $as(arr[i], EmailInfo);
      if (ei) {
        if (MailManager.Instance.calculateRemainTime(ei.SendTime, ei.ValidDate) > 0) {
          result.push(ei);
        }
      }
    }
    return result;
  }

  set mailType(value: string) {
    this._mailType = value;
    this.resetModel();
    this.dispatchEvent(new EmailEvent(EmailEvent.CHANGE_TYPE));
  }

  get mailType(): string {
    return this._mailType;
  }

  get currentDate(): any[] {
    switch (this._mailType) {
      case EmailState.ALL:
        this._currentDate = this._emails;
        break;
      case EmailState.NOREAD:
        this._currentDate = this._noReadMails;
        break;
      case EmailState.SENDED:
        this._currentDate = this._sendedMails;
        break;
      default:
        this._currentDate = this._emails;
    }
    return this._currentDate;
  }

  set state(value: string) {
    this._state = value;
    this.dispatchEvent(new EmailEvent(EmailEvent.CHANE_STATE));
  }

  get state(): string {
    return this._state;
  }

  resetModel(): void {
    this._currentPage = 1;
    this.selectEmail = null;
  }

  get totalPage(): number {
    if (this.currentDate) {
      if (this.currentDate.length == 0) {
        return 1;
      }
      return int(Math.ceil(this.currentDate.length / 7));
    }
    return 1;
  }

  get currentPage(): number {
    if (this._currentPage > this.totalPage) {
      this._currentPage = this.totalPage;
    }
    return this._currentPage;
  }

  set currentPage(value: number) {
    value |= 0;
    this._currentPage = value;
    this.dispatchEvent(new EmailEvent(EmailEvent.CHANE_PAGE));
  }

  getNoReadMails(): void {
    var info: EmailInfo = null;
    this._noReadMails = [];
    for (info of $each(this._emails)) {
      if (SharedManager.Instance.spacialReadedMail.get(PlayerManager.Instance.Self.ID) && SharedManager.Instance.spacialReadedMail.get(PlayerManager.Instance.Self.ID).indexOf(info.ID) > -1) {
        info.IsRead = true;
      }
      if (!info.IsRead) {
        this._noReadMails.push(info);
      }
    }
  }

  getMailByID(id: number): EmailInfo {
    id |= 0;
    var le: number = this._emails.length;
    for (var i: number = 0; i < le; i++) {
      if (($as(this._emails[i], EmailInfo)).ID == id) {
        return $as(this._emails[i], EmailInfo);
      }
    }
    return null;
  }

  getViewData(): any[] {
    var begin: number = 0;
    var end: number = 0;
    if (this._mailType == EmailState.NOREAD) {
      this.getNoReadMails();
    }
    var result: any[] = new Array();
    if (this.currentDate) {
      begin = this.currentPage * 7 - 7;
      end = begin + 7 > this.currentDate.length ? int(int(int(this.currentDate.length))) : int(int(int(begin + 7)));
      result = this.currentDate.slice(begin, end);
    }
    return result;
  }

  calculateRemainTime(startTime: string, validHours: number): number {
    validHours = +validHours;
    var str: string = startTime;
    var startDate: Date = new Date(Number(str.substr(0, 4)), Number(str.substr(5, 2)) - 1, Number(str.substr(8, 2)), Number(str.substr(11, 2)), Number(str.substr(14, 2)), Number(str.substr(17, 2)));
    var nowDate: Date = TimeManager.Instance.Now();
    var remain: number = validHours - (nowDate.time - startDate.time) / (60 * 60 * 1000);
    if (remain < 0) {
      return -1;
    }
    return remain;
  }

  get selectEmail(): EmailInfo {
    return this._selectEmail;
  }

  set selectEmail(value: EmailInfo) {
    if (value) {
      if (this._emails.indexOf(value) <= -1 && this._sendedMails.indexOf(value) <= -1) {
        this._selectEmail = null;
      }
      else {
        this._selectEmail = value;
      }
    }
    else {
      this._selectEmail = null;
    }
    this.dispatchEvent(new EmailEvent(EmailEvent.SELECT_EMAIL, this._selectEmail));
  }

  addEmail(info: EmailInfo): void {
    this._emails.push(info);
    this.dispatchEvent(new EmailEvent(EmailEvent.ADD_EMAIL, info));
  }

  addEmailToSended(info: EmailInfoOfSended): void {
    this._sendedMails.unshift(info);
    if (this._sendedMails.length > 21) {
      this._sendedMails.pop();
    }
  }

  removeFromNoRead(info: EmailInfo): void {
    var index: number = this._noReadMails.indexOf(info);
    if (index > -1) {
      this._noReadMails.splice(index, 1);
    }
  }

  removeEmail(info: EmailInfo): void {
    var index: number = this._emails.indexOf(info);
    if (index > -1) {
      this._emails.splice(index, 1);
      this.getNoReadMails();
      this.dispatchEvent(new EmailEvent(EmailEvent.REMOVE_EMAIL, info));
    }
  }

  changeEmail(info: EmailInfo): void {
    var index: number = this._emails.indexOf(info);
    info.IsRead = true;
    if (index > -1) {
      this.dispatchEvent(new EmailEvent(EmailEvent.SELECT_EMAIL, info));
    }
  }

  clearEmail(): void {
    this._emails = new Array();
    this.dispatchEvent(new EmailEvent(EmailEvent.CLEAR_EMAIL));
  }

  dispose(): void {
    this._emails = new Array();
  }

  hasUnReadEmail(): boolean {
    var info: EmailInfo = null;
    for (info of $each(this._emails)) {
      if (!info.IsRead) {
        return true;
      }
    }
    return false;
  }

  hasUnReadGiftEmail(): boolean {
    var info: EmailInfo = null;
    for (info of $each(this._emails)) {
      if (!info.IsRead && info.MailType == 1) {
        return true;
      }
    }
    return false;
  }

}
$class(EmailModel, "email.model.EmailModel", {
  fields(this: EmailModel) {
    this.isLoaded = false;
    this._sendedMails ??= null;
    this._noReadMails ??= null;
    this._emails ??= null;
    this._mailType = "all mails";
    this._currentDate ??= null;
    this._state = "read";
    this._currentPage = 1;
    this._selectEmail ??= null;
    this._sendedMails = [];
    this._emails = [];
  },
  describe: "v:isLoaded:Boolean;a:sendedMails:Array:readwrite;a:noReadMails:Array:readonly;a:emails:Array:readwrite;a:mailType:String:readwrite;a:currentDate:Array:readonly;a:state:String:readwrite;a:totalPage:int:readonly;a:currentPage:int:readwrite;a:selectEmail:email.data::EmailInfo:readwrite",
});
