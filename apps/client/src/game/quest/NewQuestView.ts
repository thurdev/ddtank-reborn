// Gerado de `quest/NewQuestView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $m } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { VBox } from "../com/pickgliss/ui/controls/container/VBox";
import { TaskManager } from "../ddt/manager/TaskManager";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { TaskPannelStripView } from "./TaskPannelStripView";
import { SoundManager } from "../ddt/manager/SoundManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../com/pickgliss/ui/image/Scale9CornerImage";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { ScrollPanel } from "../com/pickgliss/ui/controls/ScrollPanel";
import type { TaskMainFrame } from "./TaskMainFrame";
import type { TextButton } from "../com/pickgliss/ui/controls/TextButton";
import type { QuestInfo } from "../ddt/data/quest/QuestInfo";

export class NewQuestView extends Frame {
  declare contentBG: Scale9CornerImage;
  declare subTitle: FilterFrameText;
  declare frameTitle: FilterFrameText;
  declare itemList: VBox;
  declare scroll: ScrollPanel;
  declare mainFrame: TaskMainFrame;
  declare _questList: any[];
  declare _okBtn: TextButton;

  constructor() {
    super();
    this.mainFrame = TaskManager.MainFrame;
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.contentBG = ComponentFactory.Instance.creat("asset.quest.NewQuestFrameBG");
    this.addToContent(this.contentBG);
    this.frameTitle = ComponentFactory.Instance.creat("core.quest.NewQuestTitleText");
    this.frameTitle.text = LanguageMgr.GetTranslation("tank.view.quest.newquest.Title");
    this.addToContent(this.frameTitle);
    this.subTitle = ComponentFactory.Instance.creat("core.quest.NewQuestSubTitleText");
    this.subTitle.text = LanguageMgr.GetTranslation("tank.view.quest.newquest.Subtitle");
    this.addToContent(this.subTitle);
    this.itemList = new VBox();
    this.scroll = ComponentFactory.Instance.creat("core.quest.NewQuestScrollP");
    this.addToContent(this.scroll);
    this.scroll.setView(this.itemList);
    this._okBtn = ComponentFactory.Instance.creatComponentByStylename("core.simplebt");
    this._okBtn.text = LanguageMgr.GetTranslation("ok");
    this._okBtn.x = 150 - this._okBtn.width / 2;
    this._okBtn.y = 272;
    this._okBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onClickOK"));
    this.addToContent(this._okBtn);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        this.__onClickOK(null);
        break;
    }
  }

  update(): void {
    this.clearList();
    this.initData();
  }

  clearList(): void {
    this.itemList.disposeAllChildren();
  }

  initData(): void {
    var _loc2_: QuestInfo = null;
    var _loc3_: QuestInfo = null;
    var _loc4_: TaskPannelStripView = null;
    this._questList = new Array();
    var _loc1_: any[] = TaskManager.newQuests;
    for (_loc2_ of $each(_loc1_)) {
      if (_loc2_.Type != 2) {
        this._questList.push(_loc2_);
      }
    }
    for (_loc3_ of $each(this._questList)) {
      _loc4_ = new TaskPannelStripView(_loc3_);
      _loc4_.addEventListener(MouseEvent.CLICK, $m(this, "__questStripClicked"));
      this.itemList.addChild(_loc4_);
    }
  }

  __questStripClicked(param1: MouseEvent): void {
    if (this.mainFrame.parent) {
      return;
    }
    this.clearList();
    TaskManager.selectedQuest = param1.target.info;
    this.mainFrame.switchVisible();
  }

  __onClickOK(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  dispose(): void {
    var _loc1_: TaskPannelStripView = null;
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    for (_loc1_ of $each(this.itemList)) {
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "__questStripClicked"));
      _loc1_.dispose();
      _loc1_ = null;
    }
    ObjectUtils.disposeObject(this.itemList);
    this.itemList = null;
    ObjectUtils.disposeObject(this.scroll);
    this.scroll = null;
    ObjectUtils.disposeObject(this.subTitle);
    this.subTitle = null;
    ObjectUtils.disposeObject(this.contentBG);
    this.contentBG = null;
    ObjectUtils.disposeObject(this.frameTitle);
    this.frameTitle = null;
    ObjectUtils.disposeObject(this._okBtn);
    this._okBtn = null;
    super.dispose();
  }

}
$class(NewQuestView, "quest.NewQuestView", {
  fields(this: NewQuestView) {
    this.contentBG ??= null;
    this.subTitle ??= null;
    this.frameTitle ??= null;
    this.itemList ??= null;
    this.scroll ??= null;
    this.mainFrame ??= null;
    this._questList ??= null;
    this._okBtn ??= null;
  },
});
