// Gerado de `ddt/manager/VoteManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { VoteView } from "../view/vote/VoteView";
import { Event } from "@ddt/flash/events/Event";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { SharedManager } from "./SharedManager";
import { PlayerManager } from "./PlayerManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "./PathManager";
import { VoteSubmitResultAnalyzer } from "../data/analyze/VoteSubmitResultAnalyzer";
import { MessageTipManager } from "./MessageTipManager";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { VoteQuestionInfo } from "../data/vote/VoteQuestionInfo";
import type { VoteInfoAnalyzer } from "../data/analyze/VoteInfoAnalyzer";

export class VoteManager extends EventDispatcher {
  declare loadOver: boolean;
  declare showVote: boolean;
  declare count: number;
  declare questionLength: number;
  declare awardArr: any[];
  declare voteView: VoteView;
  declare list: Dictionary;
  declare firstQuestionID: string;
  declare completeMessage: string;
  declare voteId: string;
  declare allAnswer: string;
  declare nowVoteQuestionInfo: VoteQuestionInfo;

  static LOAD_COMPLETED: string = "loadCompleted";
  static vote: VoteManager = null;

  constructor() {
    super();
    $init(this);
  }

  static get Instance(): VoteManager {
    if (VoteManager.vote == null) {
      VoteManager.vote = new VoteManager();
    }
    return VoteManager.vote;
  }

  loadCompleted(param1: VoteInfoAnalyzer): void {
    this.loadOver = true;
    this.list = param1.list;
    this.voteId = param1.voteId;
    this.firstQuestionID = param1.firstQuestionID;
    this.completeMessage = param1.completeMessage;
    this.questionLength = param1.questionLength;
    this.awardArr = param1.awardArr;
    this.dispatchEvent(new Event(VoteManager.LOAD_COMPLETED));
  }

  openVote(): void {
    this.voteView = ComponentFactory.Instance.creatComponentByStylename("vote.VoteView");
    this.voteView.addEventListener(VoteView.OK_CLICK, $m(this, "__chosed"));
    this.voteView.addEventListener(VoteView.VOTEVIEW_CLOSE, $m(this, "__voteViewCLose"));
    if (SharedManager.Instance.voteData.get("userId") == PlayerManager.Instance.Self.ID) {
      this.count = int(SharedManager.Instance.voteData.get("voteProgress") - 1);
      this.nextQuetion(SharedManager.Instance.voteData.get("voteQuestionID"));
      this.allAnswer = SharedManager.Instance.voteData.get("voteAnswer");
    }
    else {
      this.nextQuetion(this.firstQuestionID);
    }
  }

  __chosed(param1: Event): void {
    this.allAnswer += this.voteView.selectAnswer;
    this.nextQuetion(this.nowVoteQuestionInfo.nextQuestionID);
  }

  nextQuetion(param1: string): void {
    ++this.count;
    if (param1 != "0") {
      this.voteView.visible = false;
      this.nowVoteQuestionInfo = this.list.get(param1);
      this.voteView.info = this.nowVoteQuestionInfo;
      this.voteView.visible = true;
      LayerManager.Instance.addToLayer(this.voteView, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
    else {
      this.closeVote();
    }
  }

  closeVote(): void {
    this.loadOver = false;
    this.showVote = false;
    this.voteView.removeEventListener(VoteView.OK_CLICK, $m(this, "__chosed"));
    this.voteView.dispose();
    this.sendToServer();
  }

  sendToServer(): void {
    var _loc1_: URLVariables = new URLVariables();
    $dset(_loc1_, "userId", PlayerManager.Instance.Self.ID);
    $dset(_loc1_, "voteId", this.voteId);
    $dset(_loc1_, "answerContent", this.allAnswer);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("VoteSubmitResult.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.analyzer = new VoteSubmitResultAnalyzer($m(this, "getResult"));
    LoaderManager.Instance.startLoad(_loc2_);
  }

  getResult(param1: VoteSubmitResultAnalyzer): void {
    if (param1.result == 1) {
      MessageTipManager.getInstance().show(this.completeMessage);
    }
    else {
      MessageTipManager.getInstance().show("Falha ao votar!");
    }
  }

  __voteViewCLose(param1: Event): void {
    this.loadOver = false;
    this.showVote = false;
    SharedManager.Instance.voteData.set("voteAnswer", this.allAnswer);
    SharedManager.Instance.voteData.set("voteProgress", this.count);
    SharedManager.Instance.voteData.set("voteQuestionID", this.nowVoteQuestionInfo.questionID);
    SharedManager.Instance.voteData.set("userId", PlayerManager.Instance.Self.ID);
    SharedManager.Instance.save();
  }

}
$class(VoteManager, "ddt.manager.VoteManager", {
  fields(this: VoteManager) {
    this.loadOver = false;
    this.showVote = true;
    this.count = 0;
    this.questionLength = 0;
    this.awardArr ??= null;
    this.voteView ??= null;
    this.list ??= null;
    this.firstQuestionID ??= null;
    this.completeMessage ??= null;
    this.voteId ??= null;
    this.allAnswer = "";
    this.nowVoteQuestionInfo ??= null;
  },
  describe: "v:loadOver:Boolean;v:showVote:Boolean;v:count:int;v:questionLength:int;v:awardArr:Array",
});
