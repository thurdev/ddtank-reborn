// Gerado de `ddt/manager/QuestionInfoMannager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { QuestionGoogsView } from "../view/common/QuestionGoogsView";
import type { QuestionInfoAnalyze } from "../data/analyze/QuestionInfoAnalyze";
import type { QuestionInfo } from "../data/QuestionInfo";

export class QuestionInfoMannager {
  declare _questionList: DictionaryData;
  declare _allQuestion: any[];
  declare _questionTotal: number;
  declare _questionCurrentNum: number;
  declare _correctQuestionNum: number;
  declare _questionCatalogID: number;
  declare _questionID: number;
  declare _questionGoogsView: QuestionGoogsView;
  declare _perKey: number;

  static _instance: QuestionInfoMannager = null;

  constructor() {
    $init(this);
    this._questionList = new DictionaryData();
  }

  static get Instance(): QuestionInfoMannager {
    if (QuestionInfoMannager._instance == null) {
      QuestionInfoMannager._instance = new QuestionInfoMannager();
    }
    return QuestionInfoMannager._instance;
  }

  setup(param1: QuestionInfoAnalyze): void {
    this._allQuestion = param1.allQuestion;
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ANSWERBOX_QUESTIN, $m(this, "__AnswerBoxQuestion"));
  }

  __AnswerBoxQuestion(param1: CrazyTankSocketEvent): void {
    this._questionCatalogID = param1.pkg.readInt();
    this._questionID = param1.pkg.readInt();
    this._questionTotal = param1.pkg.readInt();
    this._questionCurrentNum = param1.pkg.readInt();
    this._correctQuestionNum = param1.pkg.readInt();
    if (!this._questionGoogsView) {
      this._questionGoogsView = ComponentFactory.Instance.creatComponentByStylename("ddt.view.common.QuestionGoogsFrame");
      LayerManager.Instance.addToLayer(this._questionGoogsView, LayerManager.GAME_TOP_LAYER, false, LayerManager.BLCAK_BLOCKGOUND);
    }
    this._questionGoogsView.setQuestionInfo(this.getQuestionInfo(), this._questionTotal, this._questionCurrentNum, this._correctQuestionNum);
  }

  test(): void {
    this._questionGoogsView = ComponentFactory.Instance.creatComponentByStylename("ddt.view.common.QuestionGoogsFrame");
    LayerManager.Instance.addToLayer(this._questionGoogsView, LayerManager.GAME_TOP_LAYER, false, LayerManager.BLCAK_BLOCKGOUND);
  }

  getQuestionInfo(): QuestionInfo {
    return this._allQuestion[this._questionCatalogID][this._questionID];
  }

  sendRespond(param1: number): void {
    param1 |= 0;
    ++this._questionCurrentNum;
    SocketManager.Instance.out.sendQuestionReply(param1);
    this.hideQuestionFrame();
  }

  hideQuestionFrame(): void {
    if (this._questionCurrentNum == this._questionTotal) {
      if (this._questionGoogsView && this._questionGoogsView.parent) {
        this._questionGoogsView.parent.removeChild(this._questionGoogsView);
        this._questionGoogsView.dispose();
        this._questionGoogsView = null;
      }
    }
  }

}
$class(QuestionInfoMannager, "ddt.manager.QuestionInfoMannager", {
  fields(this: QuestionInfoMannager) {
    this._questionList ??= null;
    this._allQuestion ??= null;
    this._questionTotal ??= 0;
    this._questionCurrentNum ??= 0;
    this._correctQuestionNum ??= 0;
    this._questionCatalogID ??= 0;
    this._questionID ??= 0;
    this._questionGoogsView ??= null;
    this._perKey ??= 0;
  },
});
