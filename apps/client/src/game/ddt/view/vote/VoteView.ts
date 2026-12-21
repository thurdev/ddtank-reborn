// Gerado de `ddt/view/vote/VoteView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $keys, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { SelectedButtonGroup } from "../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ItemManager } from "../../manager/ItemManager";
import { VoteManager } from "../../manager/VoteManager";
import { SelectedCheckButton } from "../../../com/pickgliss/ui/controls/SelectedCheckButton";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../manager/SoundManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MessageTipManager } from "../../manager/MessageTipManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { VoteQuestionInfo } from "../../data/vote/VoteQuestionInfo";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BoxAwardsCell } from "../bossbox/BoxAwardsCell";

export class VoteView extends Frame {
  declare _voteInfo: VoteQuestionInfo;
  declare _choseAnswerID: number;
  declare _itemArr: any[];
  declare _answerIDArr: any[];
  declare _answerGroup: SelectedButtonGroup;
  declare _okBtn: TextButton;
  declare _questionBG: Scale9CornerImage;
  declare _answerBG: Scale9CornerImage;
  declare _questionContent: FilterFrameText;
  declare _voteProgress: FilterFrameText;
  declare _awardBG: Scale9CornerImage;
  declare _awardWord: Bitmap;
  declare _cell1: BoxAwardsCell;
  declare _cell2: BoxAwardsCell;

  static OK_CLICK: string = "Ok_click";
  static VOTEVIEW_CLOSE: string = "voteView_close";
  static CELL_1_GOODS: number = 11904;
  static CELL_2_GOODS: number = 11032;
  static TWOLINEHEIGHT: number = 31;
  static questionBGHeight_2line: number = 188;
  static questionBGY_2line: number = 143;
  static questionContentY_2line: number = 158;

  constructor() {
    super();
    this.addEvent();
  }

  get choseAnswerID(): number {
    return this._choseAnswerID;
  }

  init(): void {
    super.init();
    this._itemArr = new Array();
    this.escEnable = true;
    this.titleText = LanguageMgr.GetTranslation("ddt.view.vote.title");
    this._questionBG = ComponentFactory.Instance.creatComponentByStylename("vote.questionBG");
    this._answerBG = ComponentFactory.Instance.creatComponentByStylename("vote.answerBG");
    this._questionContent = ComponentFactory.Instance.creat("vote.questionContent");
    this._voteProgress = ComponentFactory.Instance.creat("vote.progress");
    this._okBtn = ComponentFactory.Instance.creatComponentByStylename("vote.okBtn");
    this._awardBG = ComponentFactory.Instance.creatComponentByStylename("vote.awardBG");
    this._awardWord = ComponentFactory.Instance.creatBitmap("asset.vote.awardWord");
    this._cell1 = ComponentFactory.Instance.creatCustomObject("bossbox.BoxAwardsCell");
    this._cell2 = ComponentFactory.Instance.creatCustomObject("bossbox.BoxAwardsCell");
    this._cell1.info = ItemManager.Instance.getTemplateById(parseInt(VoteManager.Instance.awardArr[0]));
    this._cell2.info = ItemManager.Instance.getTemplateById(parseInt(VoteManager.Instance.awardArr[1]));
    this._cell1.count = 1;
    this._cell2.count = 1;
    this.addToContent(this._questionBG);
    this.addToContent(this._answerBG);
    this.addToContent(this._questionContent);
    this.addToContent(this._voteProgress);
    this.addToContent(this._okBtn);
    this.addToContent(this._awardBG);
    this.addToContent(this._awardWord);
    this._awardBG.addChild(this._cell1);
    this._awardBG.addChild(this._cell2);
    this._cell2.y = 17;
    this._cell1.y = 17;
    this._cell1.x = 24;
    this._cell2.x = 233;
    this._okBtn.text = LanguageMgr.GetTranslation("ok");
  }

  set info(param1: VoteQuestionInfo) {
    this._voteInfo = param1;
    this.update();
  }

  update(): void {
    var _loc2_: any = null;
    var _loc3_: SelectedCheckButton = null;
    this.clear();
    this._voteProgress.text = "Progresso " + VoteManager.Instance.count + "/" + VoteManager.Instance.questionLength;
    this._answerGroup = new SelectedButtonGroup();
    this._itemArr = new Array();
    this._answerIDArr = new Array();
    var _loc1_: number = 0;
    this._questionContent.text = "    " + this._voteInfo.question;
    for (_loc2_ of $keys(this._voteInfo.answer)) {
      _loc1_++;
      _loc3_ = ComponentFactory.Instance.creatComponentByStylename("vote.answer.selectedBtn");
      _loc3_.text = _loc1_ + "、" + this._voteInfo.answer.get(_loc2_);
      this._answerBG.addChild(_loc3_);
      this._answerGroup.addSelectItem(_loc3_);
      _loc3_.addEventListener(MouseEvent.CLICK, $m(this, "__playSound"));
      _loc3_.y = (_loc3_.height + 10) * (_loc1_ - 1) + 15;
      this._itemArr.push(_loc3_);
      this._answerIDArr.push(_loc2_);
    }
    if (this._questionContent.textHeight < VoteView.TWOLINEHEIGHT) {
      this._questionBG.height = VoteView.questionBGHeight_2line - 25;
      this._questionBG.y = VoteView.questionBGY_2line + 25;
      this._questionContent.y = VoteView.questionContentY_2line + 20;
    }
    else {
      this._questionBG.height = VoteView.questionBGHeight_2line;
      this._questionBG.y = VoteView.questionBGY_2line;
      this._questionContent.y = VoteView.questionContentY_2line;
    }
  }

  __playSound(param1: Event): void {
    SoundManager.instance.play("008");
  }

  clear(): void {
    this._questionContent.text = "";
    this._voteProgress.text = "";
    if (this._answerGroup) {
      this._answerGroup.dispose();
    }
    this._answerGroup = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._itemArr.length) {
      this._itemArr[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__playSound"));
      this._itemArr[_loc1_].dispose();
      this._itemArr[_loc1_] = null;
      _loc1_++;
    }
    this._itemArr = null;
    this._answerIDArr = null;
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._okBtn.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
  }

  __clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: boolean = false;
    var _loc3_: number = 0;
    while (_loc3_ < this._itemArr.length) {
      if (($as(this._itemArr[_loc3_], SelectedCheckButton)).selected) {
        _loc2_ = true;
        break;
      }
      _loc3_++;
    }
    if (!_loc2_) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.view.vote.choseOne"));
      return;
    }
    this.dispatchEvent(new Event(VoteView.OK_CLICK));
  }

  get selectAnswer(): string {
    var _loc1_: string = "";
    var _loc2_: number = 0;
    while (_loc2_ < this._itemArr.length) {
      if (($as(this._itemArr[_loc2_], SelectedCheckButton)).selected) {
        _loc1_ = _loc1_ + this._answerIDArr[_loc2_] + ",";
      }
      _loc2_++;
    }
    return _loc1_;
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._okBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        this.dispose();
        this.dispatchEvent(new Event(VoteView.VOTEVIEW_CLOSE));
    }
  }

  dispose(): void {
    this.removeEvent();
    this.clear();
    super.dispose();
    if (this._answerBG) {
      ObjectUtils.disposeObject(this._answerBG);
    }
    this._answerBG = null;
    if (this._answerGroup) {
      ObjectUtils.disposeObject(this._answerGroup);
    }
    this._answerGroup = null;
    if (this._okBtn) {
      ObjectUtils.disposeObject(this._okBtn);
    }
    this._okBtn = null;
    if (this._questionBG) {
      ObjectUtils.disposeObject(this._questionBG);
    }
    this._questionBG = null;
    if (this._questionContent) {
      ObjectUtils.disposeObject(this._questionContent);
    }
    this._questionContent = null;
    if (this._voteProgress) {
      ObjectUtils.disposeObject(this._voteProgress);
    }
    this._voteProgress = null;
    if (this._awardBG) {
      ObjectUtils.disposeObject(this._awardBG);
    }
    this._awardBG = null;
    if (this._awardWord) {
      ObjectUtils.disposeObject(this._awardWord);
    }
    this._awardWord = null;
    if (this._cell1) {
      this._cell1.dispose();
    }
    this._cell1 = null;
    if (this._cell2) {
      this._cell2.dispose();
    }
    this._cell2 = null;
    this._itemArr = null;
    this._answerIDArr = null;
    this._voteInfo = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(VoteView, "ddt.view.vote.VoteView", {
  fields(this: VoteView) {
    this._voteInfo ??= null;
    this._choseAnswerID ??= 0;
    this._itemArr ??= null;
    this._answerIDArr ??= null;
    this._answerGroup ??= null;
    this._okBtn ??= null;
    this._questionBG ??= null;
    this._answerBG ??= null;
    this._questionContent ??= null;
    this._voteProgress ??= null;
    this._awardBG ??= null;
    this._awardWord ??= null;
    this._cell1 ??= null;
    this._cell2 ??= null;
  },
  describe: "a:choseAnswerID:int:readonly;a:info:ddt.data.vote::VoteQuestionInfo:writeonly;a:selectAnswer:String:readonly",
});
