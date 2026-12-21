// Gerado de `effortView/leftView/EffortTaskView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { QuestRewardCell } from "../../quest/QuestRewardCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { EffectManager } from "../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../com/pickgliss/effect/EffectTypes";
import { Point } from "@ddt/flash/geom/Point";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { TaskManager } from "../../ddt/manager/TaskManager";
import { QuestItemReward } from "../../ddt/data/quest/QuestItemReward";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TaskEvent } from "../../ddt/events/TaskEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { MovieImage } from "../../com/pickgliss/ui/image/MovieImage";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { QuestInfo } from "../../ddt/data/quest/QuestInfo";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { IEffect } from "../../com/pickgliss/effect/IEffect";

export class EffortTaskView extends Sprite {
  declare _bg: MovieImage;
  declare _rewardBtn: SimpleBitmapButton;
  declare _titleText: FilterFrameText;
  declare _valueText: FilterFrameText;
  declare _cell: QuestRewardCell;
  declare _questInfo: QuestInfo;
  declare _itemTemplateinfo: ItemTemplateInfo;
  declare _light: IEffect;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("asset.Effort.effortTaskBg");
    this.addChild(this._bg);
    this._rewardBtn = ComponentFactory.Instance.creat("effortView.EffortTaskView.EffortTaskViewRewardBtn");
    this.addChild(this._rewardBtn);
    this._titleText = ComponentFactory.Instance.creat("effortView.EffortTaskView.EffortTaskText_01");
    this.addChild(this._titleText);
    this._valueText = ComponentFactory.Instance.creat("effortView.EffortTaskView.EffortTaskText_02");
    this.addChild(this._valueText);
    this._light = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this._rewardBtn, "asset.Effort.RewardBtn", "asset.effort.light_mc", new Point(0, 0), new Point(-3, -3));
    this._light.play();
    this.initQuestInfo();
  }

  initQuestInfo(): void {
    var _loc1_: Point = null;
    var _loc3_: InventoryItemInfo = null;
    _loc1_ = null;
    _loc3_ = null;
    this._questInfo = TaskManager.achievementQuest;
    if (!this._questInfo) {
      return;
    }
    this._cell = new QuestRewardCell();
    this._cell.taskType = 1;
    this._cell.opitional = false;
    _loc1_ = ComponentFactory.Instance.creatCustomObject("effortView.EffortTaskView.CellPos");
    this._cell.x = _loc1_.x;
    this._cell.y = _loc1_.y;
    var _loc2_: QuestItemReward = new QuestItemReward(11408, 2, "", "true");
    _loc3_ = new InventoryItemInfo();
    _loc3_.ValidDate = _loc2_.ValidateTime;
    _loc3_.TemplateID = 11408;
    _loc3_.IsJudge = true;
    _loc3_.IsBinds = _loc2_.isBind;
    _loc3_.AttackCompose = _loc2_.AttackCompose;
    _loc3_.DefendCompose = _loc2_.DefendCompose;
    _loc3_.AgilityCompose = _loc2_.AgilityCompose;
    _loc3_.LuckCompose = _loc2_.LuckCompose;
    _loc3_.StrengthenLevel = _loc2_.StrengthenLevel;
    _loc3_.Count = _loc2_.count;
    if (_loc2_.IsCount && this._questInfo.data && this._questInfo.data.quality) {
      _loc3_.Count = _loc2_.count * this._questInfo.data.quality;
    }
    ItemManager.fill(_loc3_);
    if (_loc3_ && _loc3_.TemplateID != 0) {
      this._cell.visible = true;
      this._cell.info = _loc3_;
    }
    this.addChild(this._cell);
    this.updateText();
  }

  updateText(): void {
    if (!this._questInfo) {
      return;
    }
    this._titleText.text = this._questInfo.Detail;
    var _loc1_: number = int(this._questInfo._conditions[0].param2 - this._questInfo.data.progress[0]);
    _loc1_ = _loc1_ > this._questInfo._conditions[0].param2 ? int(int(_loc1_)) : int(int(this._questInfo._conditions[0].param2));
    var _loc2_: number = int(this._questInfo._conditions[0].param2 - this._questInfo.data.progress[0]);
    if (_loc2_ < 0) {
      _loc2_ = 0;
    }
    if (_loc2_ > 5) {
      _loc2_ = 5;
    }
    this._valueText.text = "(" + String(_loc2_) + "/" + String(this._questInfo._conditions[0].param2) + ")";
    this.btnEnable();
  }

  btnEnable(): void {
    if (!this._questInfo || !this._rewardBtn) {
      return;
    }
    if (this._questInfo.data.progress[0] <= 0) {
      this._rewardBtn.enable = true;
      this._light.play();
    }
    else {
      this._rewardBtn.enable = false;
      this._light.stop();
    }
  }

  initEvent(): void {
    this._rewardBtn.addEventListener(MouseEvent.CLICK, $m(this, "__btnClick"));
    TaskManager.addEventListener(TaskEvent.CHANGED, $m(this, "__update"));
  }

  __update(param1: TaskEvent): void {
    this.updateText();
    this.btnEnable();
  }

  __btnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._questInfo) {
      TaskManager.requestAchievementReward();
      this.updateText();
    }
  }

  dispose(): void {
    if (this._rewardBtn) {
      this._rewardBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__btnClick"));
    }
    TaskManager.removeEventListener(TaskEvent.CHANGED, $m(this, "__update"));
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._rewardBtn && this._rewardBtn.parent) {
      this._rewardBtn.parent.removeChild(this._rewardBtn);
      this._rewardBtn.dispose();
      this._rewardBtn = null;
    }
    if (this._titleText && this._titleText.parent) {
      this._titleText.parent.removeChild(this._titleText);
      this._titleText.dispose();
      this._titleText = null;
    }
    if (this._valueText && this._valueText.parent) {
      this._valueText.parent.removeChild(this._valueText);
      this._valueText.dispose();
      this._valueText = null;
    }
  }

}
$class(EffortTaskView, "effortView.leftView.EffortTaskView", {
  implements: [Disposeable],
  fields(this: EffortTaskView) {
    this._bg ??= null;
    this._rewardBtn ??= null;
    this._titleText ??= null;
    this._valueText ??= null;
    this._cell ??= null;
    this._questInfo ??= null;
    this._itemTemplateinfo ??= null;
    this._light ??= null;
  },
});
