// Gerado de `feedback/FeedbackManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { FeedbackInfo } from "./data/FeedbackInfo";
import { DictionaryEvent } from "../road7th/data/DictionaryEvent";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { PathManager } from "../ddt/manager/PathManager";
import { RequestVairableCreater } from "../ddt/utils/RequestVairableCreater";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { DateUtils } from "../road7th/utils/DateUtils";
import { FeedbackReplyInfo } from "./data/FeedbackReplyInfo";
import { FeedbackEvent } from "./FeedbackEvent";
import { DailyButtunBar } from "../ddt/view/DailyButtunBar";
import { TimeManager } from "../ddt/manager/TimeManager";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { URLRequestMethod } from "@ddt/flash/net/URLRequestMethod";
import type { DictionaryData } from "../road7th/data/DictionaryData";
import type { FeedbackSubmitFrame } from "./view/FeedbackSubmitFrame";
import type { FeedbackReplyFrame } from "./view/FeedbackReplyFrame";
import type { LoadFeedbackReplyAnalyzer } from "./analyze/LoadFeedbackReplyAnalyzer";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { PackageIn } from "../road7th/comm/PackageIn";

export class FeedbackManager extends EventDispatcher {
  declare _feedbackInfo: FeedbackInfo;
  declare _feedbackTime: Date;
  declare _currentTime: Date;
  declare _currentOpenInt: number;
  declare _feedbackReplyData: DictionaryData;
  declare _isReply: boolean;
  declare _feedbackSubmitFrame: FeedbackSubmitFrame;
  declare _feedbackReplyFrame: FeedbackReplyFrame;
  declare _isSubmitTime: boolean;
  declare _removeFeedbackInfoId: string;

  static _instance: FeedbackManager = null;

  constructor() {
    super();
    $init(this);
  }

  static get instance(): FeedbackManager {
    if (FeedbackManager._instance == null) {
      FeedbackManager._instance = new FeedbackManager();
    }
    return FeedbackManager._instance;
  }

  get feedbackInfo(): FeedbackInfo {
    if (!this._feedbackInfo) {
      this._feedbackInfo = new FeedbackInfo();
    }
    return this._feedbackInfo;
  }

  get feedbackReplyData(): DictionaryData {
    return this._feedbackReplyData;
  }

  set feedbackReplyData(param1: DictionaryData) {
    if (this._feedbackReplyData) {
      this._feedbackReplyData.removeEventListener(DictionaryEvent.ADD, $m(this, "feedbackReplyDataAdd"));
      this._feedbackReplyData.removeEventListener(DictionaryEvent.REMOVE, $m(this, "feedbackReplyDataRemove"));
    }
    this._feedbackReplyData = param1;
    this._feedbackReplyData.addEventListener(DictionaryEvent.ADD, $m(this, "feedbackReplyDataAdd"));
    this._feedbackReplyData.addEventListener(DictionaryEvent.REMOVE, $m(this, "feedbackReplyDataRemove"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.FEEDBACK_REPLY, $m(this, "feedbackReplyBySocket"));
    this.checkFeedbackReplyData();
  }

  setupFeedbackData(param1: LoadFeedbackReplyAnalyzer): void {
    if (PathManager.solveFeedbackEnable()) {
      this.feedbackReplyData = param1.listData;
    }
    var _loc2_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc2_, "userid", PlayerManager.Instance.Self.ID);
    var _loc3_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("AdvanceQuestTime.ashx"), BaseLoader.REQUEST_LOADER, _loc2_);
    _loc3_.addEventListener(LoaderEvent.COMPLETE, $m(this, "__loaderComplete"));
    LoaderManager.Instance.startLoad(_loc3_);
  }

  __loaderComplete(param1: LoaderEvent): void {
    param1.currentTarget.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__loaderComplete"));
    if (param1.loader.content == 0) {
      return;
    }
    var _loc2_: any[] = String(param1.loader.content).split(",");
    if (_loc2_[0]) {
      if (_loc2_[0] == 0) {
        this._feedbackTime = null;
      }
      else {
        this._feedbackTime = DateUtils.getDateByStr(_loc2_[0]);
      }
    }
    if (_loc2_[1]) {
      this._currentTime = DateUtils.getDateByStr(_loc2_[1]);
    }
    if (_loc2_[2]) {
      this._currentOpenInt = int(Number(_loc2_[2]));
    }
  }

  feedbackReplyBySocket(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: FeedbackReplyInfo = new FeedbackReplyInfo();
    _loc3_.questionId = _loc2_.readUTF();
    _loc3_.replyId = _loc2_.readInt();
    _loc3_.occurrenceDate = _loc2_.readUTF();
    _loc3_.questionTitle = _loc2_.readUTF();
    _loc3_.questionContent = _loc2_.readUTF();
    _loc3_.replyContent = _loc2_.readUTF();
    _loc3_.stopReply = _loc2_.readUTF();
    this._feedbackReplyData.add(_loc3_.questionId + "_" + _loc3_.replyId, _loc3_);
    this.stopReplyEvt(_loc3_.stopReply);
  }

  stopReplyEvt(param1: string): void {
    var _loc2_: any = new Object();
    _loc2_.stopReply = param1;
    var _loc3_: FeedbackEvent = new FeedbackEvent(FeedbackEvent.FEEDBACK_StopReply, _loc2_);
    this.dispatchEvent(_loc3_);
  }

  feedbackReplyDataAdd(param1: DictionaryEvent): void {
    this.checkFeedbackReplyData();
  }

  feedbackReplyDataRemove(param1: DictionaryEvent): void {
    this.checkFeedbackReplyData();
  }

  checkFeedbackReplyData(): void {
    if (this._feedbackReplyData.length <= 0) {
      this._isReply = false;
      DailyButtunBar.Insance.setComplainGlow(false);
    }
    else {
      this._isReply = true;
      DailyButtunBar.Insance.setComplainGlow(true);
    }
  }

  examineTime(): boolean {
    var _loc1_: Date = TimeManager.Instance.Now();
    if (!this._feedbackTime) {
      return true;
    }
    if (_loc1_.time - this._feedbackTime.time >= 1000 * 60 * 35) {
      return true;
    }
    return false;
  }

  show(): void {
    if (!this._isReply) {
      if (this._currentOpenInt >= 5) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.MaxReferTimes"));
        return;
      }
      if (!this._currentTime && !this._feedbackTime) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("BaseStateCreator.LoadingTip"));
        return;
      }
      if (this.examineTime()) {
        this.openFeedbackSubmitView();
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.SystemsAnalysis"));
      }
    }
    else {
      this.openFeedbackReplyView();
    }
  }

  openFeedbackSubmitView(): void {
    if (!this._feedbackSubmitFrame) {
      this._feedbackSubmitFrame = ComponentFactory.Instance.creatComponentByStylename("feedback.feedbackSubmitFrame");
      this._feedbackSubmitFrame.show();
      return;
    }
    this.closeFrame();
  }

  openFeedbackReplyView(): void {
    if (!this._feedbackReplyFrame) {
      this._feedbackReplyFrame = ComponentFactory.Instance.creatComponentByStylename("feedback.feedbackReplyFrame");
      this._feedbackReplyFrame.show();
      this._feedbackReplyFrame.setup($as(this._feedbackReplyData.list[0], FeedbackReplyInfo));
      return;
    }
    this.closeFrame();
  }

  closeFrame(): void {
    this._feedbackInfo = null;
    if (this._feedbackSubmitFrame) {
      this._feedbackSubmitFrame.dispose();
      this._feedbackSubmitFrame = null;
    }
    if (this._feedbackReplyFrame) {
      this._feedbackReplyFrame.dispose();
      this._feedbackReplyFrame = null;
    }
  }

  submitFeedbackInfo(param1: FeedbackInfo): void {
    var _loc2_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    _loc2_.user_id = PlayerManager.Instance.Self.ID.toString();
    _loc2_.user_name = PlayerManager.Instance.Self.LoginName;
    _loc2_.user_nick_name = PlayerManager.Instance.Self.NickName;
    _loc2_.question_title = param1.question_title;
    _loc2_.question_content = param1.question_content;
    _loc2_.occurrence_date = param1.occurrence_date;
    _loc2_.question_type = param1.question_type.toString();
    _loc2_.goods_get_method = param1.goods_get_method;
    _loc2_.goods_get_date = param1.goods_get_date;
    _loc2_.charge_order_id = param1.charge_order_id;
    _loc2_.charge_method = param1.charge_method;
    _loc2_.charge_moneys = param1.charge_moneys.toString();
    _loc2_.activity_is_error = param1.activity_is_error.toString();
    _loc2_.activity_name = param1.activity_name;
    _loc2_.report_user_name = param1.report_user_name;
    _loc2_.report_url = param1.report_url;
    _loc2_.user_full_name = param1.user_full_name;
    _loc2_.user_phone = param1.user_phone;
    _loc2_.complaints_title = param1.complaints_title;
    _loc2_.complaints_source = param1.complaints_source;
    var _loc3_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("AdvanceQuestion.ashx"), BaseLoader.REQUEST_LOADER, _loc2_, URLRequestMethod.POST);
    _loc3_.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadFreeBackComplete"));
    LoaderManager.Instance.startLoad(_loc3_);
    this.closeFrame();
    this._isSubmitTime = true;
  }

  continueSubmit(param1: string, param2: number, param3: string): void {
    // The legacy reply endpoint requires a shared credential.
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.SystemBusy"));
  }

  delPosts(param1: string, param2: number, param3: number, param4: string): void {
    // The legacy reply endpoint requires a shared credential.
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.SystemBusy"));
  }

  __onLoadFreeBackComplete(param1: LoaderEvent): void {
    if (param1.loader.content == 1) {
      if (this._isSubmitTime) {
        this._feedbackTime = TimeManager.Instance.Now();
        ++this._currentOpenInt;
      }
      if (this._removeFeedbackInfoId) {
        this._feedbackReplyData.remove(this._removeFeedbackInfoId);
        this._removeFeedbackInfoId = null;
      }
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.ThankReferQuestion"));
    }
    else if (param1.loader.content == -1) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.MaxReferTimes"));
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.SystemBusy"));
    }
    this._isSubmitTime = false;
  }

}
$class(FeedbackManager, "feedback.FeedbackManager", {
  fields(this: FeedbackManager) {
    this._feedbackInfo ??= null;
    this._feedbackTime ??= null;
    this._currentTime ??= null;
    this._currentOpenInt ??= 0;
    this._feedbackReplyData ??= null;
    this._isReply ??= false;
    this._feedbackSubmitFrame ??= null;
    this._feedbackReplyFrame ??= null;
    this._isSubmitTime ??= false;
    this._removeFeedbackInfoId ??= null;
  },
  describe: "a:feedbackInfo:feedback.data::FeedbackInfo:readonly;a:feedbackReplyData:road7th.data::DictionaryData:readwrite",
});
