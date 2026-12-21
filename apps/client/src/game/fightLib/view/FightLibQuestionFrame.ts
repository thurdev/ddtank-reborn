// Gerado de `fightLib/view/FightLibQuestionFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { getTimer } from "@ddt/flash/utils/functions";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { FightLibManager } from "../../ddt/manager/FightLibManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Point } from "@ddt/flash/geom/Point";

export class FightLibQuestionFrame extends Frame {
  declare _reAnswerBtn: TextButton;
  declare _viewTutorialBtn: TextButton;
  declare _answerBtn1: BaseButton;
  declare _answerBtn2: BaseButton;
  declare _answerBtn3: BaseButton;
  declare _hasAnswered: number;
  declare _needAnswer: number;
  declare _totalQuestion: number;
  declare _question: string;
  declare _answer1: string;
  declare _answer2: string;
  declare _answer3: string;
  declare _timeLimit: number;
  declare _questionInfoField: FilterFrameText;
  declare _questionField: FilterFrameText;
  declare _timeField: FilterFrameText;
  declare _answerBack: Bitmap;
  declare _answerField1: FilterFrameText;
  declare _answerField2: FilterFrameText;
  declare _answerField3: FilterFrameText;
  declare _answerPosField1: FilterFrameText;
  declare _answerPosField2: FilterFrameText;
  declare _answerPosField3: FilterFrameText;
  declare _markStart: boolean;
  declare _elapsed: number;
  declare _markBlank: number;
  declare _startTime: number;

  static readonly MarkRate: number = 1000;

  constructor(param1: number, param2: string = "", param3: number = 0, param4: number = 0, param5: number = 0, param6: string = "", param7: string = "", param8: string = "", param9: string = "", param10: number = 30) {
    param1 |= 0; param3 |= 0; param4 |= 0; param5 |= 0; param10 |= 0;
    super();
    this._id = param1;
    this.titleText = param2;
    this._hasAnswered = param3;
    this._needAnswer = param4;
    this._totalQuestion = param5;
    this._question = param6;
    this._answer1 = param7;
    this._answer2 = param8;
    this._answer3 = param9;
    this._timeLimit = param10 + 1;
    this.updateInfo();
  }

  updateInfo(): void {
    var _loc1_: Point = null;
    this._questionInfoField.text = LanguageMgr.GetTranslation("tank.fightLib.questionInfo", this._totalQuestion, this._needAnswer, this._hasAnswered, this._totalQuestion - this.id);
    this._questionField.text = this._question;
    this._answerField1.text = this._answer1;
    this._answerField2.text = this._answer2;
    this._answerField3.text = this._answer3;
    _loc1_ = ComponentFactory.Instance.creatCustomObject("fightLib.Question.Time.TopRight");
    this._timeField.text = String(this._timeLimit) + LanguageMgr.GetTranslation("second");
    this._timeField.x = _loc1_.x - this._timeField.width;
    this._timeField.y = _loc1_.y;
  }

  configUI(): void {
    this._answerBack = ComponentFactory.Instance.creatBitmap("tank.view.fightLib.AnswerBack");
    this._container.addChild(this._answerBack);
    this._questionInfoField = ComponentFactory.Instance.creatComponentByStylename("fightLib.Question.InfoField");
    this._container.addChild(this._questionInfoField);
    this._questionField = ComponentFactory.Instance.creatComponentByStylename("fightLib.Question.QuestionField");
    this._container.addChild(this._questionField);
    this._timeField = ComponentFactory.Instance.creatComponentByStylename("fightLib.Question.TimeField");
    this._container.addChild(this._timeField);
    this._reAnswerBtn = ComponentFactory.Instance.creatComponentByStylename("fightLib.Question.ReAnswerButton");
    this._reAnswerBtn.text = LanguageMgr.GetTranslation("tank.fightLib.FightLibQuestionFrame.reAnswer");
    this._container.addChild(this._reAnswerBtn);
    this._viewTutorialBtn = ComponentFactory.Instance.creatComponentByStylename("fightLib.Question.ViewTutorialButton");
    this._viewTutorialBtn.text = LanguageMgr.GetTranslation("tank.fightLib.FightLibQuestionFrame.viewTutorial");
    this._container.addChild(this._viewTutorialBtn);
    this._answerBtn1 = ComponentFactory.Instance.creatComponentByStylename("fightLib.Question.Answer1");
    this._container.addChild(this._answerBtn1);
    this._answerPosField1 = ComponentFactory.Instance.creatComponentByStylename("fightLib.Question.Answer.PositionField");
    this._answerPosField1.text = "A";
    this._answerBtn1.addChild(this._answerPosField1);
    this._answerField1 = ComponentFactory.Instance.creatComponentByStylename("fightLib.Question.AnswerField");
    this._answerBtn1.addChild(this._answerField1);
    this._answerBtn2 = ComponentFactory.Instance.creatComponentByStylename("fightLib.Question.Answer2");
    this._container.addChild(this._answerBtn2);
    this._answerPosField2 = ComponentFactory.Instance.creatComponentByStylename("fightLib.Question.Answer.PositionField");
    this._answerPosField2.text = "B";
    this._answerBtn2.addChild(this._answerPosField2);
    this._answerField2 = ComponentFactory.Instance.creatComponentByStylename("fightLib.Question.AnswerField");
    this._answerBtn2.addChild(this._answerField2);
    this._answerBtn3 = ComponentFactory.Instance.creatComponentByStylename("fightLib.Question.Answer3");
    this._container.addChild(this._answerBtn3);
    this._answerPosField3 = ComponentFactory.Instance.creatComponentByStylename("fightLib.Question.Answer.PositionField");
    this._answerPosField3.text = "C";
    this._answerBtn3.addChild(this._answerPosField3);
    this._answerField3 = ComponentFactory.Instance.creatComponentByStylename("fightLib.Question.AnswerField");
    this._answerBtn3.addChild(this._answerField3);
  }

  init(): void {
    super.init();
    this.configUI();
    this.addEvent();
  }

  addEvent(): void {
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addedToStage"));
    this._answerBtn1.addEventListener(MouseEvent.CLICK, $m(this, "__selectAnswer"));
    this._answerBtn2.addEventListener(MouseEvent.CLICK, $m(this, "__selectAnswer"));
    this._answerBtn3.addEventListener(MouseEvent.CLICK, $m(this, "__selectAnswer"));
    this._reAnswerBtn.addEventListener(MouseEvent.CLICK, $m(this, "__reAnswer"));
    this._viewTutorialBtn.addEventListener(MouseEvent.CLICK, $m(this, "__viewTutorial"));
  }

  removeEvent(): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addedToStage"));
    if (this._answerBtn1) {
      this._answerBtn1.removeEventListener(MouseEvent.CLICK, $m(this, "__selectAnswer"));
    }
    if (this._answerBtn2) {
      this._answerBtn2.removeEventListener(MouseEvent.CLICK, $m(this, "__selectAnswer"));
    }
    if (this._answerBtn3) {
      this._answerBtn3.removeEventListener(MouseEvent.CLICK, $m(this, "__selectAnswer"));
    }
    if (this._reAnswerBtn) {
      this._reAnswerBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__reAnswer"));
    }
    if (this._viewTutorialBtn) {
      this._viewTutorialBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__viewTutorial"));
    }
  }

  __addedToStage(param1: Event): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addedToStage"));
    this.startupMark();
  }

  startupMark(): void {
    if (!this._markStart) {
      this._startTime = getTimer();
      this._elapsed = 0;
      this._markBlank = 0;
      StageReferance.stage.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
      this._markStart = true;
    }
  }

  shutdownMark(): void {
    StageReferance.stage.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
    this._markStart = false;
  }

  __enterFrame(param1: Event): void {
    var _loc2_: number = getTimer();
    var _loc3_: number = _loc2_ - this._elapsed;
    this._elapsed = _loc2_ - this._startTime;
    if (this._elapsed >= this._timeLimit * 1000) {
      this.shutdownMark();
      this.markComplete();
    }
    else {
      this._markBlank += _loc3_;
      if (this._markBlank >= FightLibQuestionFrame.MarkRate) {
        if (this._timeField) {
          this._timeField.text = String(int(this._timeLimit - this._elapsed / 1000)) + LanguageMgr.GetTranslation("second");
        }
        this._markBlank = 0;
      }
    }
  }

  markComplete(): void {
    GameInSocketOut.sendFightLibAnswer(this._id, -1);
    GameInSocketOut.sendGameSkipNext(int(this._elapsed / 1000));
    this.close();
  }

  __selectAnswer(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._answerBtn1.enable = this._answerBtn2.enable = this._answerBtn3.enable = false;
    if (param1.currentTarget == this._answerBtn1) {
      GameInSocketOut.sendFightLibAnswer(this._id, 0);
    }
    else if (param1.currentTarget == this._answerBtn2) {
      GameInSocketOut.sendFightLibAnswer(this._id, 1);
    }
    else {
      GameInSocketOut.sendFightLibAnswer(this._id, 2);
    }
    GameInSocketOut.sendGameSkipNext(int(this._elapsed / 1000));
    this.close();
  }

  __reAnswer(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    GameInSocketOut.sendFightLibReanswer();
    --FightLibManager.Instance.reAnswerNum;
  }

  __viewTutorial(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    FightLibManager.Instance.script.restart();
    GameInSocketOut.sendClientScriptStart();
    this.close();
  }

  dispose(): void {
    this.removeEvent();
    if (this._reAnswerBtn) {
      this._reAnswerBtn.dispose();
      this._reAnswerBtn = null;
    }
    if (this._viewTutorialBtn) {
      this._viewTutorialBtn.dispose();
      this._viewTutorialBtn = null;
    }
    if (this._answerField1) {
      ObjectUtils.disposeObject(this._answerField1);
    }
    this._answerField1 = null;
    if (this._answerField2) {
      ObjectUtils.disposeObject(this._answerField2);
    }
    this._answerField2 = null;
    if (this._answerField3) {
      ObjectUtils.disposeObject(this._answerField3);
    }
    this._answerField3 = null;
    if (this._answerPosField1) {
      ObjectUtils.disposeObject(this._answerPosField1);
    }
    this._answerPosField1 = null;
    if (this._answerPosField2) {
      ObjectUtils.disposeObject(this._answerPosField2);
    }
    this._answerPosField2 = null;
    if (this._answerPosField3) {
      ObjectUtils.disposeObject(this._answerPosField3);
    }
    this._answerPosField3 = null;
    if (this._answerBack) {
      ObjectUtils.disposeObject(this._answerBack);
    }
    this._answerBack = null;
    if (this._timeField) {
      ObjectUtils.disposeObject(this._timeField);
    }
    this._timeField = null;
    super.dispose();
  }

  close(): void {
    if (this._markStart) {
      this.shutdownMark();
    }
    ObjectUtils.disposeObject(this);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_UI_LAYER, true);
  }

}
$class(FightLibQuestionFrame, "fightLib.view.FightLibQuestionFrame", {
  fields(this: FightLibQuestionFrame) {
    this._reAnswerBtn ??= null;
    this._viewTutorialBtn ??= null;
    this._answerBtn1 ??= null;
    this._answerBtn2 ??= null;
    this._answerBtn3 ??= null;
    this._hasAnswered ??= 0;
    this._needAnswer ??= 0;
    this._totalQuestion ??= 0;
    this._question ??= null;
    this._answer1 ??= null;
    this._answer2 ??= null;
    this._answer3 ??= null;
    this._timeLimit ??= 0;
    this._questionInfoField ??= null;
    this._questionField ??= null;
    this._timeField ??= null;
    this._answerBack ??= null;
    this._answerField1 ??= null;
    this._answerField2 ??= null;
    this._answerField3 ??= null;
    this._answerPosField1 ??= null;
    this._answerPosField2 ??= null;
    this._answerPosField3 ??= null;
    this._markStart = false;
    this._elapsed = 0;
    this._markBlank = 0;
    this._startTime = 0;
  },
});
