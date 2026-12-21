// Gerado de `eliteGame/view/EliteGamePreview.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import type { EliteGameScoreRankView } from "./EliteGameScoreRankView";
import type { EliteGameRuleView } from "./EliteGameRuleView";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class EliteGamePreview extends Frame {
  declare _bg: Scale9CornerImage;
  declare _scoreRankBtn: SelectedButton;
  declare _ruleBtn: SelectedButton;
  declare _btnGroup: SelectedButtonGroup;
  declare _scoreRankView: EliteGameScoreRankView;
  declare _rule: EliteGameRuleView;

  static readonly SCORE_RANK: number = 0;
  static readonly ELITEGAME_RULE: number = 1;
  static readonly TYPE30_40: number = 0;
  static readonly TYPE41_50: number = 1;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("eliteGame.previewBg");
    this._scoreRankBtn = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreRankBtn");
    this._ruleBtn = ComponentFactory.Instance.creatComponentByStylename("eliteGame.ruleBtn");
    this.addToContent(this._bg);
    this.addToContent(this._scoreRankBtn);
    this.addToContent(this._ruleBtn);
    this._btnGroup = new SelectedButtonGroup();
    this._btnGroup.addSelectItem(this._scoreRankBtn);
    this._btnGroup.addSelectItem(this._ruleBtn);
    this._btnGroup.selectIndex = 1;
    this.showType(EliteGamePreview.ELITEGAME_RULE);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__btnChangeHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._btnGroup.removeEventListener(Event.CHANGE, $m(this, "__btnChangeHandler"));
  }

  __soundPlay(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  __btnChangeHandler(param1: Event): void {
    SoundManager.instance.play("008");
    this.showType(this._btnGroup.selectIndex);
  }

  showType(param1: number): void {
    param1 |= 0;
    switch (param1) {
      case EliteGamePreview.SCORE_RANK:
        if (this._scoreRankView == null) {
          this._scoreRankView = ComponentFactory.Instance.creatCustomObject("eliteGameScoreRankView");
          this.addToContent(this._scoreRankView);
        }
        this._scoreRankView.visible = true;
        if (this._rule) {
          this._rule.visible = false;
        }
        break;
      case EliteGamePreview.ELITEGAME_RULE:
        if (this._rule == null) {
          this._rule = ComponentFactory.Instance.creatCustomObject("eliteGameRuleView");
          this.addToContent(this._rule);
        }
        if (this._scoreRankView) {
          this._scoreRankView.visible = false;
        }
        this._rule.visible = true;
    }
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
    }
  }

  dispose(): void {
    this.removeEvent();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._scoreRankBtn) {
      ObjectUtils.disposeObject(this._scoreRankBtn);
    }
    this._scoreRankBtn = null;
    if (this._ruleBtn) {
      ObjectUtils.disposeObject(this._ruleBtn);
    }
    this._ruleBtn = null;
    if (this._scoreRankView) {
      this._scoreRankView.dispose();
    }
    this._scoreRankView = null;
    if (this._rule) {
      this._rule.dispose();
    }
    this._rule = null;
    super.dispose();
  }

}
$class(EliteGamePreview, "eliteGame.view.EliteGamePreview", {
  fields(this: EliteGamePreview) {
    this._bg ??= null;
    this._scoreRankBtn ??= null;
    this._ruleBtn ??= null;
    this._btnGroup ??= null;
    this._scoreRankView ??= null;
    this._rule ??= null;
  },
});
