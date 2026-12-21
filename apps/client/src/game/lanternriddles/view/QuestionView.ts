// Gerado de `lanternriddles/view/QuestionView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { MovieImage } from "../../com/pickgliss/ui/image/MovieImage";
import { Timer } from "@ddt/flash/utils/Timer";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { LanternRiddlesManager } from "../LanternRiddlesManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { TextFieldAutoSize } from "@ddt/flash/text/TextFieldAutoSize";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { Event } from "@ddt/flash/events/Event";
import { TimeManager } from "../../ddt/manager/TimeManager";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { LanternInfo } from "../data/LanternInfo";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class QuestionView extends Sprite {
  declare _questionTitle: FilterFrameText;
  declare _questionCount: FilterFrameText;
  declare _cdTime: FilterFrameText;
  declare _question: FilterFrameText;
  declare _question2: FilterFrameText;
  declare _selectVec: MovieImage[];
  declare _grayFilters: any[];
  declare _countDownTime: number;
  declare _timer: Timer;
  declare _count: number;
  declare _info: LanternInfo;
  declare _resultMovie: MovieImage;

  static SELECT_NUM: number = 4;

  constructor() {
    super();
    $init(this);
    this.initData();
    this.initView();
    this.initEvent();
  }

  initData(): void {
    this._selectVec = [];
    this._grayFilters = ComponentFactory.Instance.creatFilters("grayFilter");
  }

  initView(): void {
    var _loc1_: MovieImage = null;
    var _loc2_: number = 0;
    this._questionTitle = ComponentFactory.Instance.creatComponentByStylename("lantern.view.questionTitle");
    this._questionTitle.text = LanguageMgr.GetTranslation("lanternRiddles.view.questionTitleText");
    this.addChild(this._questionTitle);
    this._questionCount = ComponentFactory.Instance.creatComponentByStylename("lantern.view.questionCount");
    this.addChild(this._questionCount);
    this._cdTime = ComponentFactory.Instance.creatComponentByStylename("lantern.view.questionCDTime");
    this._cdTime.text = LanguageMgr.GetTranslation("lanternRiddles.view.cdTime", 9);
    this.addChild(this._cdTime);
    this._question = ComponentFactory.Instance.creatComponentByStylename("lantern.view.question");
    this.addChild(this._question);
    this._question2 = ComponentFactory.Instance.creatComponentByStylename("lantern.view.question2");
    this.addChild(this._question2);
    _loc2_ = 0;
    while (_loc2_ < QuestionView.SELECT_NUM) {
      _loc1_ = ComponentFactory.Instance.creatComponentByStylename("lantern.view.selectMovie");
      _loc1_.buttonMode = true;
      _loc1_.movie.gotoAndStop(1);
      _loc1_.addEventListener(MouseEvent.CLICK, $m(this, "__onSelectClick"));
      PositionUtils.setPos(_loc1_, "lantern.view.selectPos" + _loc2_);
      this.addChild(_loc1_);
      this._selectVec.push(_loc1_);
      _loc2_++;
    }
  }

  initEvent(): void {
    LanternRiddlesManager.instance.addEventListener(CrazyTankSocketEvent.LANTERNRIDDLES_ANSWERRESULT, $m(this, "__onAnswerResult"));
  }

  __onAnswerResult(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: boolean = _loc2_.readBoolean();
    var _loc4_: boolean = _loc2_.readBoolean();
    var _loc5_: number = _loc2_.readInt();
    var _loc6_: string = _loc2_.readUTF();
    if (_loc4_) {
      this.setAnswerFlag(_loc5_);
    }
    if (_loc3_) {
      this._resultMovie = ComponentFactory.Instance.creat("lantern.view.correctMovie");
    }
    else {
      this._resultMovie = ComponentFactory.Instance.creat("lantern.view.errorMovie");
    }
    LayerManager.Instance.addToLayer(this._resultMovie, LayerManager.STAGE_TOP_LAYER, false, LayerManager.BLCAK_BLOCKGOUND);
    this._resultMovie.movie["result"]["awardText"].autoSize = TextFieldAutoSize.CENTER;
    this._resultMovie.movie["result"]["awardText"].text = _loc6_;
    this._resultMovie.x = (StageReferance.stage.stageWidth - this._resultMovie.width) / 2;
    this._resultMovie.y = 290;
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__onEnterFrame"));
  }

  __onEnterFrame(param1: Event): void {
    if (this._resultMovie && this._resultMovie.parent && this._resultMovie.movie.currentFrame == 40) {
      this._resultMovie.parent.removeChild(this._resultMovie);
      this._resultMovie.dispose();
      this._resultMovie = null;
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "__onEnterFrame"));
    }
  }

  set info(param1: LanternInfo) {
    this._info = param1;
    this.setQuestionCount(this._info.QuestionIndex);
    this.setQuestionInfo(param1);
    this.setCDTime(this._info.EndDate);
    this.setAnswerFlag(this._info.Option);
  }

  setQuestionCount(param1: number): void {
    param1 |= 0;
    this._questionCount.text = param1.toString() + "/" + this._count.toString();
  }

  setQuestionInfo(param1: LanternInfo): void {
    this._question.text = param1.QuestionContent;
    this._question2.text = LanguageMgr.GetTranslation("lanternRiddles.view.questionText", "\n", param1.Option1, param1.Option2, param1.Option3, param1.Option4);
  }

  setCDTime(param1: Date): void {
    this._countDownTime = param1.time - TimeManager.Instance.Now().time;
    if (this._countDownTime > 0) {
      this._countDownTime /= 1000;
      this._cdTime.visible = true;
      this._cdTime.text = LanguageMgr.GetTranslation("lanternRiddles.view.cdTime", this.transSecond(this._countDownTime));
      if (!this._timer) {
        this._timer = new Timer(1000);
        this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__onTimer"));
      }
      this._timer.start();
    }
    else {
      this._cdTime.visible = false;
      if (this._timer) {
        this._timer.stop();
        this._timer.reset();
      }
    }
  }

  __onTimer(param1: TimerEvent): void {
    --this._countDownTime;
    if (this._countDownTime < 0) {
      this._timer.stop();
      this._timer.reset();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__onTimer"));
      this._timer = null;
    }
    else if (this._cdTime) {
      this._cdTime.text = LanguageMgr.GetTranslation("lanternRiddles.view.cdTime", this.transSecond(this._countDownTime));
    }
  }

  transSecond(param1: number): string {
    param1 = +param1;
    return String("0" + Math.floor(param1 % 60)).substr(-2);
  }

  __onSelectClick(param1: MouseEvent): void {
    var _loc3_: number = 0;
    SoundManager.instance.playButtonSound();
    var _loc2_: MovieImage = $as(param1.currentTarget, MovieImage);
    _loc3_ = 0;
    while (_loc3_ < this._selectVec.length) {
      if (_loc2_ == this._selectVec[_loc3_]) {
        this._selectVec[_loc3_].movie.gotoAndStop(2);
        this._info.Option = _loc3_ + 1;
        SocketManager.Instance.out.sendLanternRiddlesAnswer(this._info.QuestionID, this._info.QuestionIndex, this._info.Option);
      }
      this._selectVec[_loc3_].filters = this._grayFilters;
      this._selectVec[_loc3_].removeEventListener(MouseEvent.CLICK, $m(this, "__onSelectClick"));
      _loc3_++;
    }
  }

  setAnswerFlag(param1: number): void {
    param1 |= 0;
    if (param1 > 0) {
      this.setSelectBtnEnable(false);
      this._selectVec[param1 - 1].movie.gotoAndStop(2);
    }
  }

  setSelectBtnEnable(param1: boolean): void {
    var _loc2_: number = 0;
    while (_loc2_ < this._selectVec.length) {
      this._selectVec[_loc2_].movie.gotoAndStop(1);
      if (param1) {
        this._selectVec[_loc2_].filters = null;
        this._selectVec[_loc2_].addEventListener(MouseEvent.CLICK, $m(this, "__onSelectClick"));
      }
      else {
        this._selectVec[_loc2_].filters = this._grayFilters;
        this._selectVec[_loc2_].removeEventListener(MouseEvent.CLICK, $m(this, "__onSelectClick"));
      }
      _loc2_++;
    }
  }

  removeEvent(): void {
    LanternRiddlesManager.instance.removeEventListener(CrazyTankSocketEvent.LANTERNRIDDLES_ANSWERRESULT, $m(this, "__onAnswerResult"));
  }

  dispose(): void {
    var _loc1_: number = 0;
    this.removeEvent();
    if (this._questionTitle) {
      this._questionTitle.dispose();
      this._questionTitle = null;
    }
    if (this._questionCount) {
      this._questionCount.dispose();
      this._questionCount = null;
    }
    if (this._question) {
      this._question.dispose();
      this._question = null;
    }
    if (this._question2) {
      this._question2.dispose();
      this._question2 = null;
    }
    if (this._cdTime) {
      this._cdTime.dispose();
      this._cdTime = null;
    }
    if (this._timer) {
      this._timer.stop();
      this._timer.reset();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__onTimer"));
      this._timer = null;
    }
    if (this._selectVec) {
      _loc1_ = 0;
      while (_loc1_ < this._selectVec.length) {
        this._selectVec[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__onSelectClick"));
        this._selectVec[_loc1_].dispose();
        this._selectVec[_loc1_] = null;
        _loc1_++;
      }
      this._selectVec.length = 0;
      this._selectVec = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set count(param1: number) {
    param1 |= 0;
    this._count = param1;
  }

  get info(): LanternInfo {
    return this._info;
  }

  get countDownTime(): number {
    return this._countDownTime;
  }

}
$class(QuestionView, "lanternriddles.view.QuestionView", {
  fields(this: QuestionView) {
    this._questionTitle ??= null;
    this._questionCount ??= null;
    this._cdTime ??= null;
    this._question ??= null;
    this._question2 ??= null;
    this._selectVec ??= null;
    this._grayFilters ??= null;
    this._countDownTime ??= NaN;
    this._timer ??= null;
    this._count ??= 0;
    this._info ??= null;
    this._resultMovie ??= null;
  },
  describe: "a:info:lanternriddles.data::LanternInfo:readwrite;a:count:int:writeonly;a:countDownTime:Number:readonly",
});
