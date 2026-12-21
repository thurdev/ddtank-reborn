// Gerado de `email/manager/MailManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $m } from "@ddt/flash/as3";
import { EmailModel } from "../model/EmailModel";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { RequestVairableCreater } from "../../ddt/utils/RequestVairableCreater";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { SelectListManager } from "../../ddt/manager/SelectListManager";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { AllEmailAnalyzer } from "../analyze/AllEmailAnalyzer";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { SendedEmailAnalyze } from "../analyze/SendedEmailAnalyze";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { RoomManager } from "../../room/RoomManager";
import { MainToolBar } from "../../ddt/view/MainToolBar";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { EmailEvent } from "../view/EmailEvent";
import { UIModuleSmallLoading } from "../../ddt/view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../../ddt/data/UIModuleTypes";
import { EmailState } from "../data/EmailState";
import { BagAndInfoManager } from "../../bagAndInfo/BagAndInfoManager";
import { BagAndGiftFrame } from "../../bagAndInfo/BagAndGiftFrame";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { EmailType } from "../data/EmailType";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { TaskManager } from "../../ddt/manager/TaskManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { ShopItemAnalyzer } from "../../ddt/data/analyze/ShopItemAnalyzer";
import { TimeManager } from "../../ddt/manager/TimeManager";
import type { EmailView } from "../view/EmailView";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { WritingView } from "../view/WritingView";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { EmailInfo } from "../data/EmailInfo";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class MailManager {
  declare NUM_OF_WRITING_DIAMONDS: number;
  declare _model: EmailModel;
  declare _view: EmailView;
  declare _isShow: boolean;
  declare args: URLVariables;
  declare isOpenFromBag: boolean;
  declare _write: WritingView;
  declare _name: string;

  static useFirst: boolean = true;
  static loadComplete: boolean = false;
  static _instance: MailManager = null;

  constructor() {
    $init(this);
    this._model = new EmailModel();
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.SEND_EMAIL, $m(this, "__sendEmail"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.DELETE_MAIL, $m(this, "__deleteMail"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GET_MAIL_ATTACHMENT, $m(this, "__getMailToBag"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MAIL_CANCEL, $m(this, "__mailCancel"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MAIL_RESPONSE, $m(this, "__responseMail"));
  }

  static get Instance(): MailManager {
    if (MailManager._instance == null) {
      MailManager._instance = new MailManager();
    }
    return MailManager._instance;
  }

  get Model(): EmailModel {
    return this._model;
  }

  getAllEmailLoader(): BaseLoader {
    var args: URLVariables = RequestVairableCreater.creatWidthKey(true);
    if (PlayerManager.Instance.Self.consortiaInfo.ChairmanID) {
      $dset(args, "chairmanID", PlayerManager.Instance.Self.consortiaInfo.ChairmanID);
    }
    else {
      $dset(args, "chairmanID", SelectListManager.Instance.currentLoginRole.ChairmanID);
    }
    var _loaderAll: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("LoadUserMail.ashx"), BaseLoader.COMPRESS_REQUEST_LOADER, args);
    _loaderAll.loadErrorMessage = LanguageMgr.GetTranslation("tank.view.emailII.LoadMailAllInfoError");
    _loaderAll.analyzer = new AllEmailAnalyzer($m(this, "stepAllEmail"));
    _loaderAll.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loaderAll;
  }

  getSendedEmailLoader(): BaseLoader {
    var args: URLVariables = RequestVairableCreater.creatWidthKey(true);
    var _loaderSended: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("MailSenderList.ashx"), BaseLoader.COMPRESS_REQUEST_LOADER, args);
    _loaderSended.loadErrorMessage = LanguageMgr.GetTranslation("tank.view.emailII.LoadSendInfoError");
    _loaderSended.analyzer = new SendedEmailAnalyze($m(this, "stepSendedEmails"));
    _loaderSended.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loaderSended;
  }

  __onLoadError(event: LoaderEvent): void {
    var msg: string = event.loader.loadErrorMessage;
    if (event.loader.analyzer) {
      msg = event.loader.loadErrorMessage + "\n" + event.loader.analyzer.message;
    }
    var alert: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), event.loader.loadErrorMessage, LanguageMgr.GetTranslation("tank.view.bagII.baglocked.sure"));
    alert.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  __onAlertResponse(event: FrameEvent): void {
    event.currentTarget.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    ObjectUtils.disposeObject(event.currentTarget);
    LeavePageManager.leaveToLoginPath();
  }

  loadMail(type: number): void {
    type >>>= 0;
    switch (type) {
      case 1:
        LoaderManager.Instance.startLoad(this.getAllEmailLoader());
        break;
      case 2:
        LoaderManager.Instance.startLoad(this.getSendedEmailLoader());
        break;
      case 3:
        LoaderManager.Instance.startLoad(this.getAllEmailLoader());
        LoaderManager.Instance.startLoad(this.getSendedEmailLoader());
    }
  }

  get isShow(): boolean {
    return this._isShow;
  }

  stepAllEmail(analyzer: AllEmailAnalyzer): void {
    this._model.emails = analyzer.list;
    this.changeSelected(null);
    if (this._model.hasUnReadEmail() && (RoomManager.Instance.current != null && !RoomManager.Instance.current.started)) {
      MainToolBar.Instance.unReadEmail = true;
    }
  }

  stepSendedEmails(analyzer: SendedEmailAnalyze): void {
    this._model.sendedMails = analyzer.list;
  }

  show(): void {
    if (MailManager.loadComplete) {
      this._view = null;
      this._view = ComponentFactory.Instance.creatCustomObject("emailView");
      this._view.setup(this, this._model);
      this._view.addEventListener(EmailEvent.ESCAPE_KEY, $m(this, "__escapeKeyDown"));
      this._isShow = true;
      this._view.show();
    }
    else if (MailManager.useFirst) {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.EMAIL);
      MailManager.useFirst = false;
    }
  }

  __onClose(event: Event): void {
    MailManager.useFirst = true;
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
  }

  __onUIModuleComplete(event: UIModuleEvent): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
    MailManager.loadComplete = true;
    if (event.module == UIModuleTypes.EMAIL) {
      this.show();
    }
  }

  hide(): void {
    MainToolBar.Instance.unReadEmail = false;
    if (this._view) {
      this._model.selectEmail = null;
      this._model.mailType = EmailState.ALL;
      this._view.removeEventListener(EmailEvent.ESCAPE_KEY, $m(this, "__escapeKeyDown"));
      this._view.dispose();
      this._view = null;
    }
    this._isShow = false;
    if (this.isOpenFromBag) {
      BagAndInfoManager.Instance.showBagAndInfo(BagAndGiftFrame.GIFTVIEW);
    }
    this.isOpenFromBag = false;
  }

  __escapeKeyDown(evt: EmailEvent): void {
    if (this._write && this._write.parent) {
      this._write.removeEventListener(EmailEvent.ESCAPE_KEY, $m(this, "__escapeKeyDown"));
      this._write.removeEventListener(EmailEvent.CLOSE_WRITING_FRAME, $m(this, "__closeWritingFrame"));
      ObjectUtils.disposeObject(this._write);
      this._write = null;
    }
    if (this._view) {
      if (this._view.writeView && this._view.writeView.parent) {
        this._view.writeView.closeWin();
      }
      else {
        this.hide();
      }
    }
  }

  switchVisible(): void {
    if (this._view && this._view.parent) {
      this.hide();
    }
    else {
      this.show();
    }
  }

  changeState(state: string): void {
    this._model.state = state;
  }

  showWriting(value: string = null): void {
    this._name = value;
    if (MailManager.loadComplete) {
      this.creatWriteView();
    }
    else {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onWriteUIModuleComplete"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.EMAIL);
    }
  }

  __onWriteUIModuleComplete(event: UIModuleEvent): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
    MailManager.loadComplete = true;
    if (event.module == UIModuleTypes.EMAIL) {
      this.creatWriteView();
    }
  }

  creatWriteView(): void {
    if (this._write != null) {
      this._write = null;
    }
    this._write = ComponentFactory.Instance.creat("email.writingView");
    this._write.type = 0;
    PositionUtils.setPos(this._write, "EmailView.Pos_2");
    this._write.selectInfo = this._model.selectEmail;
    LayerManager.Instance.addToLayer(this._write, LayerManager.GAME_DYNAMIC_LAYER, false, LayerManager.BLCAK_BLOCKGOUND);
    if (StageReferance.stage && StageReferance.stage.focus) {
      StageReferance.stage.focus == this._write;
    }
    this._write.reset();
    if (this._name != null) {
      this._write.setName(this._name);
    }
    this._write.addEventListener(EmailEvent.CLOSE_WRITING_FRAME, $m(this, "__closeWritingFrame"));
    this._write.addEventListener(FrameEvent.RESPONSE, $m(this, "__closeWriting"));
    this._write.addEventListener(EmailEvent.ESCAPE_KEY, $m(this, "__escapeKeyDown"));
    this._write.addEventListener(EmailEvent.DISPOSED, $m(this, "__onDispose"));
  }

  __closeWriting(event: FrameEvent): void {
    if (this._write) {
      this._write.closeWin();
    }
  }

  __closeWritingFrame(event: EmailEvent): void {
    if (this._write) {
      this._write.removeEventListener(FrameEvent.RESPONSE, $m(this, "__closeWriting"));
      this._write.removeEventListener(EmailEvent.ESCAPE_KEY, $m(this, "__escapeKeyDown"));
      this._write.removeEventListener(EmailEvent.CLOSE_WRITING_FRAME, $m(this, "__closeWritingFrame"));
      ObjectUtils.disposeObject(this._write);
      this._write = null;
    }
  }

  __onDispose(event: EmailEvent): void {
    if (this._write) {
      try {
        this._write.removeEventListener(FrameEvent.RESPONSE, $m(this, "__closeWriting"));
        this._write.removeEventListener(EmailEvent.ESCAPE_KEY, $m(this, "__escapeKeyDown"));
        this._write.removeEventListener(EmailEvent.CLOSE_WRITING_FRAME, $m(this, "__closeWritingFrame"));
        ObjectUtils.disposeObject(this._write);
      } catch (e: any) {
      }
    }
    this._write = null;
  }

  changeType(type: string): void {
    if (this._model.mailType == type) {
      return;
    }
    this.updateNoReadMails();
    this._model.mailType = type;
  }

  changeSelected(info: EmailInfo): void {
    this._model.selectEmail = info;
  }

  updateNoReadMails(): void {
    this._model.getNoReadMails();
  }

  getAnnexToBag(info: EmailInfo, type: number): void {
    type |= 0;
    if (!this.HasAtLeastOneDiamond(info)) {
      return;
    }
    SocketManager.Instance.out.sendGetMail(info.ID, type);
  }

  HasAtLeastOneDiamond(info: EmailInfo): boolean {
    if (info.Gold > 0) {
      return true;
    }
    if (info.Money > 0) {
      return true;
    }
    if (info.GiftToken > 0) {
      return true;
    }
    if (info.Medal > 0) {
      return true;
    }
    for (var i: number = 1; i <= 5; i++) {
      if (info["Annex" + i]) {
        return true;
      }
    }
    return false;
  }

  deleteEmail(info: EmailInfo): void {
    var arr: any[] = null;
    if (info) {
      if (info.Type == EmailType.CONSORTION_EMAIL) {
        if (SharedManager.Instance.deleteMail.get(PlayerManager.Instance.Self.ID)) {
          arr = $as(SharedManager.Instance.deleteMail.get(PlayerManager.Instance.Self.ID), "Array");
          if (arr.indexOf(info.ID) < 0) {
            arr.push(info.ID);
          }
        }
        else {
          SharedManager.Instance.deleteMail.set(PlayerManager.Instance.Self.ID, [info.ID]);
        }
        SharedManager.Instance.save();
      }
      SocketManager.Instance.out.sendDeleteMail(info.ID);
    }
  }

  readEmail(info: EmailInfo): void {
    if (this._model.mailType != EmailState.NOREAD) {
      this._model.removeFromNoRead(info);
    }
    SocketManager.Instance.out.sendUpdateMail(info.ID);
  }

  setPage(pre: boolean, canChangePane: boolean = true): void {
    if (!pre && !canChangePane) {
      this._model.currentPage = this._model.currentPage;
      return;
    }
    if (pre) {
      if (this._model.currentPage - 1 > 0) {
        this._model.currentPage -= 1;
      }
    }
    else if (this._model.currentPage + 1 <= this._model.totalPage) {
      this._model.currentPage += 1;
    }
    else if (this._model.mailType == EmailState.NOREAD && this._model.totalPage == 1) {
      this._model.currentPage = 1;
    }
  }

  sendEmail(value: any): void {
    SocketManager.Instance.out.sendEmail(value);
  }

  onSendAnnex(annexArr: any[]): void {
    TaskManager.onSendAnnex(annexArr);
  }

  untreadEmail(id: number): void {
    id |= 0;
    SocketManager.Instance.out.untreadEmail(id);
  }

  __getMailToBag(event: CrazyTankSocketEvent): void {
    var type: number = 0;
    var pkg: PackageIn = event.pkg;
    var id: number = pkg.readInt();
    var count: number = pkg.readInt();
    var currentMail: EmailInfo = this._model.getMailByID(id);
    if (!currentMail) {
      return;
    }
    if (currentMail.Type > 100 && currentMail.Money > 0) {
      currentMail.ValidDate = 72;
      currentMail.Money = 0;
    }
    for (var i: number = 0; i < count; i++) {
      type = pkg.readInt();
      this.deleteMailDiamond(currentMail, type);
    }
    this._model.changeEmail(currentMail);
  }

  deleteMailDiamond(mail: EmailInfo, type: number): void {
    type |= 0;
    var i: number = 0;
    switch (type) {
      case 6:
        mail.Gold = 0;
        break;
      case 7:
        mail.Money = 0;
        break;
      case 8:
        mail.GiftToken = 0;
        break;
      case 9:
        mail.Medal = 0;
        break;
      default:
        for (i = 1; i <= 5; i++) {
          if (type == i) {
            $dset(mail, "Annex" + i, null);
            break;
          }
        }
    }
  }

  __deleteMail(event: CrazyTankSocketEvent): void {
    var id: number = event.pkg.readInt();
    var isSuccess: boolean = event.pkg.readBoolean();
    if (isSuccess) {
      this.removeMail(this._model.getMailByID(id));
      this.changeSelected(null);
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.manager.MailManager.delete"));
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.manager.MailManager.false"));
    }
  }

  removeMail(info: EmailInfo): void {
    this._model.removeEmail(info);
  }

  __sendEmail(event: CrazyTankSocketEvent): void {
    if (event.pkg.readBoolean()) {
      if (this._view) {
        this._view.resetWrite();
      }
      if (this._write) {
        this._write.reset();
      }
    }
  }

  __mailCancel(event: CrazyTankSocketEvent): void {
    var cancelID: number = event.pkg.readInt();
    if (event.pkg.readBoolean()) {
      this._model.removeEmail(this._model.selectEmail);
      this.changeSelected(null);
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.manager.MailManager.back"));
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.manager.MailManager.return"));
    }
  }

  __responseMail(event: CrazyTankSocketEvent): void {
    var args: URLVariables = null;
    var loader: BaseLoader = null;
    var id: number = event.pkg.readInt();
    var type: number = event.pkg.readInt();
    if (type == 4) {
      SocketManager.Instance.out.sendReloadGift();
      type = 1;
    }
    this.loadMail(type);
    if (type != 2) {
      MainToolBar.Instance.unReadEmail = true;
    }
    if (type == 5) {
      args = RequestVairableCreater.creatWidthKey(true);
      $dset(args, "timeTick", Math.random());
      loader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ShopItemList.xml"), BaseLoader.COMPRESS_TEXT_LOADER, args);
      loader.analyzer = new ShopItemAnalyzer($m(ShopManager.Instance, "updateShopGoods"));
      LoaderManager.Instance.startLoad(loader);
    }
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
    if (remain > validHours) {
      return validHours;
    }
    return remain;
  }

}
$class(MailManager, "email.manager.MailManager", {
  fields(this: MailManager) {
    this.NUM_OF_WRITING_DIAMONDS = 4;
    this._model ??= null;
    this._view ??= null;
    this._isShow ??= false;
    this.args ??= null;
    this.isOpenFromBag = false;
    this._write ??= null;
    this._name ??= null;
  },
  describe: "c:NUM_OF_WRITING_DIAMONDS:uint;v:isOpenFromBag:Boolean;a:Model:email.model::EmailModel:readonly;a:isShow:Boolean:readonly",
});
