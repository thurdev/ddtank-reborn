// Gerado de `guildMemberWeek/view/ShowRankingFrame/GuildMemberWeekShowRankingFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { GuildMemberWeekManager } from "../../manager/GuildMemberWeekManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { GuildMemberWeekFrameLeft } from "../mainFrame/GuildMemberWeekFrameLeft";
import type { Point } from "@ddt/flash/geom/Point";

export class GuildMemberWeekShowRankingFrame extends BaseAlerFrame {
  declare _runkingBG: ScaleFrameImage;
  declare _runkingSG: ScaleFrameImage;
  declare _dataTitleRankingText: FilterFrameText;
  declare _dataTitleNameText: FilterFrameText;
  declare _dataTitleContributeText: FilterFrameText;
  declare _dataTitleRankingGiftText: FilterFrameText;
  declare _dataTitleAddRankingGiftText: FilterFrameText;
  declare _ShowMyRankingText: FilterFrameText;
  declare _ShowMyContributeText: FilterFrameText;
  declare _TopTenShowSprite: GuildMemberWeekFrameLeft;

  constructor() {
    super();
    this.initView();
    this.initEvent();
    this.initText();
  }

  initView(): void {
    var _loc1_: number = 0;
    var _loc3_: number = 0;
    this.titleText = LanguageMgr.GetTranslation("guildMemberWeek.MainFrame.guildMemberWeek.title");
    this._runkingBG = ComponentFactory.Instance.creat("asset.guildmemberweek.MainrunkingBG.png");
    this._runkingSG = ComponentFactory.Instance.creat("asset.guildmemberweek.MainrunkingSG.png");
    this._runkingSG.y = 415;
    this._runkingSG.x = 100;
    this._TopTenShowSprite = ComponentFactory.Instance.creatCustomObject("guildmemberweek.MainFrame.GuildMemberWeekFrameLeft");
    this._dataTitleRankingText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.dataTitleRankingTxt");
    this._dataTitleNameText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.dataTitleNameTxt");
    this._dataTitleContributeText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.dataTitleContributeTxt");
    this._dataTitleRankingGiftText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.dataTitleRankingGiftTxt");
    this._dataTitleAddRankingGiftText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.dataTitleAddRankingGiftTxt");
    this._ShowMyRankingText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.ShowMyRankingTxt");
    this._ShowMyContributeText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.ShowMyContributeTxt");
    this._TopTenShowSprite.y = 53;
    _loc1_ = 12;
    this._dataTitleRankingText.y = _loc1_;
    this._dataTitleNameText.y = _loc1_;
    this._dataTitleContributeText.y = _loc1_;
    this._dataTitleRankingGiftText.y = _loc1_;
    this._dataTitleAddRankingGiftText.y = _loc1_;
    var _loc2_: Point = PositionUtils.creatPoint("guildMemberWeek.ShowRankingPos");
    _loc1_ = int(_loc2_.y);
    _loc3_ = int(_loc2_.x);
    this._ShowMyRankingText.x += _loc3_;
    this._ShowMyRankingText.y = _loc1_;
    this._ShowMyContributeText.x += _loc3_;
    this._ShowMyContributeText.y = _loc1_;
    this.addToContent(this._runkingBG);
    this.addToContent(this._runkingSG);
    this.addToContent(this._dataTitleRankingText);
    this.addToContent(this._dataTitleNameText);
    this.addToContent(this._dataTitleContributeText);
    this.addToContent(this._dataTitleRankingGiftText);
    this.addToContent(this._dataTitleAddRankingGiftText);
    this.addToContent(this._ShowMyRankingText);
    this.addToContent(this._ShowMyContributeText);
    this.addToContent(this._TopTenShowSprite);
  }

  initText(): void {
    this._dataTitleRankingText.text = LanguageMgr.GetTranslation("guildMemberWeek.MainDataLabel.RankingLabel");
    this._dataTitleNameText.text = LanguageMgr.GetTranslation("guildMemberWeek.MainDataLabel.NameLabel");
    this._dataTitleContributeText.text = LanguageMgr.GetTranslation("guildMemberWeek.MainDataLabel.ContributeLabel");
    this._dataTitleRankingGiftText.text = LanguageMgr.GetTranslation("guildMemberWeek.MainDataLabel.RankingGiftLabel");
    this._dataTitleAddRankingGiftText.text = LanguageMgr.GetTranslation("guildMemberWeek.MainDataLabel.AddRankingGiftLabel");
    this.UpMyRanking();
    this._TopTenShowSprite.UpTop10data("Member");
    this._TopTenShowSprite.UpTop10data("PointBook");
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      GuildMemberWeekManager.instance.disposeAllFrame(true);
    }
  }

  UpMyRanking(): void {
    this._ShowMyRankingText.text = String(GuildMemberWeekManager.instance.model.MyRanking);
    this._ShowMyContributeText.text = String(GuildMemberWeekManager.instance.model.MyContribute);
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    super.dispose();
    this._runkingBG = null;
    this._runkingSG = null;
    this._dataTitleRankingText = null;
    this._dataTitleNameText = null;
    this._dataTitleContributeText = null;
    this._dataTitleRankingGiftText = null;
    this._dataTitleAddRankingGiftText = null;
    this._ShowMyRankingText = null;
    this._ShowMyContributeText = null;
    if (this._TopTenShowSprite) {
      ObjectUtils.disposeAllChildren(this._TopTenShowSprite);
    }
    this._TopTenShowSprite = null;
  }

}
$class(GuildMemberWeekShowRankingFrame, "guildMemberWeek.view.ShowRankingFrame.GuildMemberWeekShowRankingFrame", {
  fields(this: GuildMemberWeekShowRankingFrame) {
    this._runkingBG ??= null;
    this._runkingSG ??= null;
    this._dataTitleRankingText ??= null;
    this._dataTitleNameText ??= null;
    this._dataTitleContributeText ??= null;
    this._dataTitleRankingGiftText ??= null;
    this._dataTitleAddRankingGiftText ??= null;
    this._ShowMyRankingText ??= null;
    this._ShowMyContributeText ??= null;
    this._TopTenShowSprite ??= null;
  },
});
