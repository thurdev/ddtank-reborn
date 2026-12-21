// Gerado de `guildMemberWeek/view/GuildMemberWeekFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { Sprite } from "@ddt/flash/display/Sprite";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { GuildMemberWeekManager } from "../manager/GuildMemberWeekManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GuildMemberWeekFrameRight } from "./mainFrame/GuildMemberWeekFrameRight";
import type { GuildMemberWeekFrameLeft } from "./mainFrame/GuildMemberWeekFrameLeft";
import type { SelfInfo } from "../../ddt/data/player/SelfInfo";
import type { GuildMemberWeekHelpFrame } from "./GuildMemberWeekHelpFrame";

export class GuildMemberWeekFrame extends Frame {
  declare _helpBtn: BaseButton;
  declare _AddRankingBtn: BaseButton;
  declare _AddRankingSprite: Sprite;
  declare _AddRankingBg: Bitmap;
  declare _AddRankingReadyShow: DisplayObject;
  declare _runkingBG: ScaleFrameImage;
  declare _runkingSG: ScaleFrameImage;
  declare _AddRecordBG: ScaleFrameImage;
  declare _TenMBG: ScaleFrameImage;
  declare _panel: ScrollPanel;
  declare _upDataTimeTxt: FilterFrameText;
  declare _upExplainText: FilterFrameText;
  declare _dataTitleRankingText: FilterFrameText;
  declare _dataTitleNameText: FilterFrameText;
  declare _dataTitleContributeText: FilterFrameText;
  declare _dataTitleRankingGiftText: FilterFrameText;
  declare _dataTitleAddRankingGiftText: FilterFrameText;
  declare _ActivityStartTimeShowText: FilterFrameText;
  declare _ActivityEndTimeShowText: FilterFrameText;
  declare _ShowMyRankingText: FilterFrameText;
  declare _ShowMyContributeText: FilterFrameText;
  declare _AddRanking: GuildMemberWeekFrameRight;
  declare _TopTenShowSprite: GuildMemberWeekFrameLeft;
  declare _selfInfo: SelfInfo;

  constructor() {
    super();
    this.initView();
    this.initEvent();
    this.initText();
  }

  get TopTenShowSprite(): GuildMemberWeekFrameLeft {
    return this._TopTenShowSprite;
  }

  initView(): void {
    this.titleText = LanguageMgr.GetTranslation("guildMemberWeek.MainFrame.guildMemberWeek.title");
    this._runkingBG = ComponentFactory.Instance.creat("asset.guildmemberweek.MainrunkingBG.png");
    this._runkingSG = ComponentFactory.Instance.creat("asset.guildmemberweek.MainrunkingSG.png");
    this._AddRecordBG = ComponentFactory.Instance.creat("asset.guildmemberweek.MainRecordBG.png");
    this._TenMBG = ComponentFactory.Instance.creat("asset.guildmemberweek.MainTenMBG.png");
    this._AddRanking = ComponentFactory.Instance.creatCustomObject("guildmemberweek.MainFrame.GuildMemberWeekFrameRight");
    this._TopTenShowSprite = ComponentFactory.Instance.creatCustomObject("guildmemberweek.MainFrame.GuildMemberWeekFrameLeft");
    this._helpBtn = ComponentFactory.Instance.creat("guildmemberweek.help.btn");
    this._AddRankingBg = ComponentFactory.Instance.creatBitmap("asset.guildmemberweek.Main.AddPointBookText.png");
    this._AddRankingReadyShow = ComponentFactory.Instance.creat("asset.guildmemberweek.Main.AddPointBookBtnCartoon.png");
    this._AddRankingReadyShow.x = -10;
    this._AddRankingReadyShow.y = -16;
    if (PlayerManager.Instance.Self.DutyLevel <= 3) {
      this._AddRankingReadyShow.visible = true;
    }
    else {
      this._AddRankingReadyShow.visible = false;
    }
    this._AddRankingSprite = new Sprite();
    this._AddRankingSprite.addChild(this._AddRankingBg);
    this._AddRankingSprite.addChild(this._AddRankingReadyShow);
    this._AddRankingBtn = GuildMemberWeekManager.instance.returnComponentBnt(this._AddRankingSprite, false);
    this._AddRankingBtn.x = 420;
    this._AddRankingBtn.y = 410;
    this._upDataTimeTxt = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.upDataTimeTxt");
    this._upExplainText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.upExplainTxt");
    this._ActivityStartTimeShowText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.activityStartTimeTxt");
    this._ActivityEndTimeShowText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.activityEndTimeTxt");
    this._dataTitleRankingText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.dataTitleRankingTxt");
    this._dataTitleNameText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.dataTitleNameTxt");
    this._dataTitleContributeText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.dataTitleContributeTxt");
    this._dataTitleRankingGiftText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.dataTitleRankingGiftTxt");
    this._dataTitleAddRankingGiftText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.dataTitleAddRankingGiftTxt");
    this._ShowMyRankingText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.ShowMyRankingTxt");
    this._ShowMyContributeText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.ShowMyContributeTxt");
    this.addToContent(this._runkingBG);
    this.addToContent(this._runkingSG);
    this.addToContent(this._AddRecordBG);
    this.addToContent(this._TenMBG);
    this.addToContent(this._AddRanking);
    this.addToContent(this._TopTenShowSprite);
    this.addToContent(this._helpBtn);
    this.addToContent(this._AddRankingBtn);
    this.addToContent(this._upDataTimeTxt);
    this.addToContent(this._upExplainText);
    this.addToContent(this._ActivityStartTimeShowText);
    this.addToContent(this._ActivityEndTimeShowText);
    this.addToContent(this._dataTitleRankingText);
    this.addToContent(this._dataTitleNameText);
    this.addToContent(this._dataTitleContributeText);
    this.addToContent(this._dataTitleRankingGiftText);
    this.addToContent(this._dataTitleAddRankingGiftText);
    this.addToContent(this._ShowMyRankingText);
    this.addToContent(this._ShowMyContributeText);
  }

  upDataTimeTxt(): void {
    if (GuildMemberWeekManager.instance.model.upData != "no record...") {
      this._upDataTimeTxt.text = LanguageMgr.GetTranslation("guildMemberWeek.MainFrame.upData") + "  " + GuildMemberWeekManager.instance.model.upData;
    }
    else {
      this._upDataTimeTxt.text = "";
    }
  }

  initText(): void {
    this.upDataTimeTxt();
    this._upExplainText.text = LanguageMgr.GetTranslation("guildMemberWeek.MainFrame.upExplain");
    this._dataTitleRankingText.text = LanguageMgr.GetTranslation("guildMemberWeek.MainDataLabel.RankingLabel");
    this._dataTitleNameText.text = LanguageMgr.GetTranslation("guildMemberWeek.MainDataLabel.NameLabel");
    this._dataTitleContributeText.text = LanguageMgr.GetTranslation("guildMemberWeek.MainDataLabel.ContributeLabel");
    this._dataTitleRankingGiftText.text = LanguageMgr.GetTranslation("guildMemberWeek.MainDataLabel.RankingGiftLabel");
    this._dataTitleAddRankingGiftText.text = LanguageMgr.GetTranslation("guildMemberWeek.MainDataLabel.AddRankingGiftLabel");
    this._ActivityStartTimeShowText.text = LanguageMgr.GetTranslation("guildMemberWeek.ActivityStartTimeShow") + GuildMemberWeekManager.instance.model.ActivityStartTime;
    this._ActivityEndTimeShowText.text = LanguageMgr.GetTranslation("guildMemberWeek.ActivityEndTimeShow") + GuildMemberWeekManager.instance.model.ActivityEndTime;
    this.UpMyRanking();
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._helpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onClickHelpHandler"));
    this._AddRankingBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onClickAddRankingHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    if (this._helpBtn) {
      this._helpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onClickHelpHandler"));
    }
    if (this._AddRankingBtn) {
      this._AddRankingBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onClickAddRankingHandler"));
    }
  }

  __onClickHelpHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: DisplayObject = ComponentFactory.Instance.creat("guildmemberweek.HelpPrompt");
    var _loc3_: GuildMemberWeekHelpFrame = ComponentFactory.Instance.creat("guildmemberweek.HelpFrame");
    _loc3_.setView(_loc2_);
    _loc3_.titleText = LanguageMgr.GetTranslation("guildMemberWeek.MainFrame.guildMemberWeek.readme");
    LayerManager.Instance.addToLayer(_loc3_, LayerManager.STAGE_DYANMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __onClickAddRankingHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (PlayerManager.Instance.Self.Money < 100) {
      LeavePageManager.showFillFrame();
      return;
    }
    GuildMemberWeekManager.instance.doOpenaddRankingFrame();
  }

  UpMyRanking(): void {
    this._ShowMyRankingText.text = String(GuildMemberWeekManager.instance.model.MyRanking);
    this._ShowMyContributeText.text = String(GuildMemberWeekManager.instance.model.MyContribute);
  }

  ClearRecord(): void {
    this._AddRanking.ClearRecord();
  }

  UpRecord(): void {
    this._AddRanking.UpRecord();
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      GuildMemberWeekManager.instance.disposeAllFrame();
    }
  }

  dispose(): void {
    if (GuildMemberWeekManager.instance.model) {
      GuildMemberWeekManager.instance.model.PlayerAddPointBook = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    }
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    ObjectUtils.disposeAllChildren(this._AddRankingBtn);
    ObjectUtils.disposeObject(this._AddRankingBtn);
    this._AddRankingBtn = null;
    this._AddRankingReadyShow.visible = true;
    if (this._AddRankingSprite) {
      ObjectUtils.disposeAllChildren(this._AddRankingSprite);
    }
    this._AddRankingSprite = null;
    this._AddRankingBg = null;
    this._AddRankingReadyShow = null;
    super.dispose();
    this._runkingBG = null;
    this._runkingSG = null;
    this._AddRecordBG = null;
    this._TenMBG = null;
    this._helpBtn = null;
    this._upDataTimeTxt = null;
    this._upExplainText = null;
    this._ActivityStartTimeShowText = null;
    this._ActivityEndTimeShowText = null;
    this._dataTitleRankingText = null;
    this._dataTitleNameText = null;
    this._dataTitleContributeText = null;
    this._dataTitleRankingGiftText = null;
    this._dataTitleAddRankingGiftText = null;
    this._ShowMyRankingText = null;
    this._ShowMyContributeText = null;
    if (this._AddRanking) {
      ObjectUtils.disposeAllChildren(this._AddRanking);
    }
    this._AddRanking = null;
    if (this._TopTenShowSprite) {
      ObjectUtils.disposeAllChildren(this._TopTenShowSprite);
    }
    this._TopTenShowSprite = null;
  }

}
$class(GuildMemberWeekFrame, "guildMemberWeek.view.GuildMemberWeekFrame", {
  fields(this: GuildMemberWeekFrame) {
    this._helpBtn ??= null;
    this._AddRankingBtn ??= null;
    this._AddRankingSprite ??= null;
    this._AddRankingBg ??= null;
    this._AddRankingReadyShow ??= null;
    this._runkingBG ??= null;
    this._runkingSG ??= null;
    this._AddRecordBG ??= null;
    this._TenMBG ??= null;
    this._panel ??= null;
    this._upDataTimeTxt ??= null;
    this._upExplainText ??= null;
    this._dataTitleRankingText ??= null;
    this._dataTitleNameText ??= null;
    this._dataTitleContributeText ??= null;
    this._dataTitleRankingGiftText ??= null;
    this._dataTitleAddRankingGiftText ??= null;
    this._ActivityStartTimeShowText ??= null;
    this._ActivityEndTimeShowText ??= null;
    this._ShowMyRankingText ??= null;
    this._ShowMyContributeText ??= null;
    this._AddRanking ??= null;
    this._TopTenShowSprite ??= null;
    this._selfInfo ??= null;
    this._selfInfo = PlayerManager.Instance.Self;
  },
  describe: "a:TopTenShowSprite:guildMemberWeek.view.mainFrame::GuildMemberWeekFrameLeft:readonly",
});
