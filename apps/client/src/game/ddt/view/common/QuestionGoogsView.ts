// Gerado de `ddt/view/common/QuestionGoogsView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { QuestionItemView } from "../../../trainer/view/QuestionItemView";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../manager/SoundManager";
import { QuestionInfoMannager } from "../../manager/QuestionInfoMannager";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { QuestionInfo } from "../../data/QuestionInfo";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";

export class QuestionGoogsView extends Frame {
  declare _choiceBg: ScaleBitmapImage;
  declare _questionText: FilterFrameText;
  declare _answersText: FilterFrameText;
  declare _explanationText: FilterFrameText;
  declare _txtAward: FilterFrameText;
  declare _imgBg: ScaleBitmapImage;
  declare _progressText: FilterFrameText;
  declare _list: VBox;
  declare _currentQuestion: QuestionInfo;
  declare _questionTotal: number;
  declare _questionCurrentNum: number;
  declare _correctQuestionNum: number;
  declare _questionCatalogID: number;
  declare _questionID: number;
  declare _nextBtn: SimpleBitmapButton;
  declare _itemArray: any[];
  declare _perKey: number;

  constructor() {
    super();
    this.initContent();
  }

  initContent(): void {
    this.titleText = LanguageMgr.GetTranslation("ddt.view.common.QuestionGoogsView.title");
    this._imgBg = ComponentFactory.Instance.creatComponentByStylename("common.QuestionGoogsFrame.bg");
    this.addToContent(this._imgBg);
    this._choiceBg = ComponentFactory.Instance.creatComponentByStylename("common.QuestionGoogsFrame.choiceBg");
    this.addToContent(this._choiceBg);
    this._explanationText = ComponentFactory.Instance.creatComponentByStylename("common.QuestionGoogsFrame.explanationText");
    this._explanationText.text = LanguageMgr.GetTranslation("ddt.view.common.QuestionGoogsView.questionDescription");
    this.addToContent(this._explanationText);
    this._questionText = ComponentFactory.Instance.creatComponentByStylename("common.QuestionGoogsFrame.questionText");
    this.addToContent(this._questionText);
    this._progressText = ComponentFactory.Instance.creat("common.QuestionGoogsFrame.progressText");
    this.addToContent(this._progressText);
    this._list = ComponentFactory.Instance.creatComponentByStylename("trainer.question.ItemList");
    this.addToContent(this._list);
    this.initItem();
  }

  initItem(): void {
    var _loc2_: QuestionItemView = null;
    _loc2_ = null;
    this._itemArray = [];
    var _loc1_: number = 0;
    while (_loc1_ < 4) {
      _loc2_ = new QuestionItemView();
      _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      _loc2_.visible = false;
      this._list.addChild(_loc2_);
      this._itemArray.push(_loc2_);
      _loc1_++;
    }
  }

  __itemClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    QuestionInfoMannager.Instance.sendRespond(($as(param1.target, QuestionItemView)).index);
  }

  update(): void {
    this._questionText.text = this._currentQuestion.QuestionContent;
    this._progressText.text = LanguageMgr.GetTranslation("ddt.view.common.QuestionGoogsView.questionCorrect") + String(this._correctQuestionNum) + "/" + String(this._questionTotal);
    this.updateItem();
  }

  updateItem(): void {
    if (this._currentQuestion.Option1 != "") {
      this._itemArray[0].visible = true;
      this._itemArray[0].setData(1, this._currentQuestion.Option1);
    }
    else {
      this._itemArray[0].visible = false;
    }
    if (this._currentQuestion.Option2 != "") {
      this._itemArray[1].visible = true;
      this._itemArray[1].setData(2, this._currentQuestion.Option2);
    }
    else {
      this._itemArray[1].visible = false;
    }
    if (this._currentQuestion.Option3 != "") {
      this._itemArray[2].visible = true;
      this._itemArray[2].setData(3, this._currentQuestion.Option3);
    }
    else {
      this._itemArray[2].visible = false;
    }
    if (this._currentQuestion.Option4 != "") {
      this._itemArray[3].visible = true;
      this._itemArray[3].setData(4, this._currentQuestion.Option4);
    }
    else {
      this._itemArray[3].visible = false;
    }
  }

  setQuestionInfo(param1: QuestionInfo, param2: number, param3: number, param4: number): void {
    param2 |= 0; param3 |= 0; param4 |= 0;
    this._currentQuestion = param1;
    this._questionTotal = param2;
    this._questionCurrentNum = param3;
    this._correctQuestionNum = param4;
    this.update();
  }

  getPerKeyStr(param1: number): string {
    param1 |= 0;
    switch (param1) {
      case 1:
        return "A";
      case 2:
        return "B";
      case 3:
        return "C";
      case 4:
        return "D";
      default:
        return "";
    }
  }

  cleanItem(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._itemArray.length) {
      ($as(this._itemArray[_loc1_], QuestionItemView)).removeEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      ($as(this._itemArray[_loc1_], QuestionItemView)).dispose();
      _loc1_++;
    }
    this._list.disposeAllChildren();
    this._itemArray = [];
  }

  dispose(): void {
    this.cleanItem();
    if (this._choiceBg && this._choiceBg.parent) {
      this._choiceBg.parent.removeChild(this._choiceBg);
      this._choiceBg.dispose();
      this._choiceBg = null;
    }
    if (this._questionText && this._questionText.parent) {
      this._questionText.parent.removeChild(this._questionText);
      this._questionText.dispose();
      this._questionText = null;
    }
    if (this._answersText && this._answersText.parent) {
      this._answersText.parent.removeChild(this._answersText);
      this._answersText.dispose();
      this._answersText = null;
    }
    if (this._explanationText && this._explanationText.parent) {
      this._explanationText.parent.removeChild(this._explanationText);
      this._explanationText.dispose();
      this._explanationText = null;
    }
    if (this._imgBg && this._imgBg.parent) {
      this._imgBg.parent.removeChild(this._imgBg);
      this._imgBg.dispose();
      this._imgBg = null;
    }
    if (this._progressText && this._progressText.parent) {
      this._progressText.parent.removeChild(this._progressText);
      this._progressText.dispose();
      this._progressText = null;
    }
    if (this._list && this._list.parent) {
      this._list.parent.removeChild(this._list);
      this._list.dispose();
      this._list = null;
    }
    super.dispose();
  }

}
$class(QuestionGoogsView, "ddt.view.common.QuestionGoogsView", {
  fields(this: QuestionGoogsView) {
    this._choiceBg ??= null;
    this._questionText ??= null;
    this._answersText ??= null;
    this._explanationText ??= null;
    this._txtAward ??= null;
    this._imgBg ??= null;
    this._progressText ??= null;
    this._list ??= null;
    this._currentQuestion ??= null;
    this._questionTotal ??= 0;
    this._questionCurrentNum ??= 0;
    this._correctQuestionNum ??= 0;
    this._questionCatalogID ??= 0;
    this._questionID ??= 0;
    this._nextBtn ??= null;
    this._itemArray ??= null;
    this._perKey ??= 0;
  },
});
