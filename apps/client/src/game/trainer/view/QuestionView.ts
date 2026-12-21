// Gerado de `trainer/view/QuestionView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Question } from "./Question";
import { QuestionItemView } from "./QuestionItemView";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TaskMainFrame } from "../../quest/TaskMainFrame";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { TrainerEvent } from "../../game/gametrainer/TrainerEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { QuestRewardCell } from "../../quest/QuestRewardCell";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";

export class QuestionView extends Question {
  declare _bmpTransparentBg: Bitmap;
  declare _bmpAnswer: Bitmap;
  declare _bmpNpc: Bitmap;
  declare _mcDot: MovieClip;
  declare _index: number;
  declare _answer: number;
  declare _cell: QuestRewardCell;
  declare _item1: QuestionItemView;
  declare _item2: QuestionItemView;

  constructor() {
    super();
    this.initView$QuestionView();
  }

  dispose(): void {
    this._item1.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._item2.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    ObjectUtils.disposeAllChildren(this);
    this._bmpTransparentBg = null;
    this._mcDot = null;
    this._bmpAnswer = null;
    this._bmpNpc = null;
    this._cell = null;
    this._item1 = null;
    this._item2 = null;
    super.dispose();
  }

  setData(param1: number, param2: any[], param3: number, param4: InventoryItemInfo = null): void {
    param1 |= 0; param3 |= 0;
    this._index = param1;
    this._answer = param3;
    this.txtTitle.text = param2[0];
    this._item1.setData(1, param2[1]);
    this._item2.setData(2, param2[2]);
    this._cell.info = param4;
    if (this._cell.info) {
      this.addToContent(this._cell);
    }
    else if (this._cell.parent) {
      this._cell.parent.removeChild(this._cell);
    }
  }

  initView$QuestionView(): void {
    this.titleText = LanguageMgr.GetTranslation("tank.gametrainer.view.freshmanQustion");
    this.txtTip.text = LanguageMgr.GetTranslation("trainer.view.QuestionView.tip");
    this.txtAward.text = LanguageMgr.GetTranslation("trainer.view.QuestionView.award");
    this._bmpTransparentBg = ComponentFactory.Instance.creatBitmap("asset.trainer.question.transparentBg");
    this.addToContent(this._bmpTransparentBg);
    this._mcDot = ComponentFactory.Instance.creatCustomObject("trainer.question.dot");
    this.addToContent(this._mcDot);
    this._bmpAnswer = ComponentFactory.Instance.creatBitmap("asset.trainer.question.answer");
    this.addToContent(this._bmpAnswer);
    this._bmpNpc = ComponentFactory.Instance.creatBitmap("asset.trainer.question.npc");
    this.addToContent(this._bmpNpc);
    this._cell = ComponentFactory.Instance.creat("trainer.question.rewardCell");
    this._cell.taskType = TaskMainFrame.NORMAL;
    this._item1 = ComponentFactory.Instance.creatCustomObject("trainer.question.questionItemView");
    this._item1.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this.vbox.addChild(this._item1);
    this._item2 = ComponentFactory.Instance.creatCustomObject("trainer.question.questionItemView");
    this._item2.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this.vbox.addChild(this._item2);
  }

  __clickHandler(param1: MouseEvent): void {
    var _loc2_: QuestionItemView = $as(param1.currentTarget, QuestionItemView);
    SoundManager.instance.play("008");
    if (this._answer == _loc2_.index) {
      SoundManager.instance.play("1001");
      this.dispatchEvent(new TrainerEvent(TrainerEvent.CLOSE_FRAME));
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.gametrainer.view.wrongAnwser"));
    }
  }

}
$class(QuestionView, "trainer.view.QuestionView", {
  fields(this: QuestionView) {
    this._bmpTransparentBg ??= null;
    this._bmpAnswer ??= null;
    this._bmpNpc ??= null;
    this._mcDot ??= null;
    this._index ??= 0;
    this._answer ??= 0;
    this._cell ??= null;
    this._item1 ??= null;
    this._item2 ??= null;
  },
});
