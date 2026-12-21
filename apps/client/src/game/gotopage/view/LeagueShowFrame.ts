// Gerado de `gotopage/view/LeagueShowFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, $pre, int } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { DailyLeagueLevel } from "../../ddt/view/common/DailyLeagueLevel";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { DailyLeagueManager } from "../../ddt/manager/DailyLeagueManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ItemManager } from "../../ddt/manager/ItemManager";
import type { MutipleImage } from "../../com/pickgliss/ui/image/MutipleImage";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import type { SelectedTextButton } from "../../com/pickgliss/ui/controls/SelectedTextButton";
import type { SimpleTileList } from "../../com/pickgliss/ui/controls/container/SimpleTileList";
import type { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import type { DailyLeagueAwardInfo } from "../../ddt/data/DailyLeagueAwardInfo";

export class LeagueShowFrame extends Frame {
  declare _leftBack: MutipleImage;
  declare _leagueRank: DailyLeagueLevel;
  declare _leagueTitle: GradientText;
  declare _todayNumberTitle: Bitmap;
  declare _todayNumberBg: Bitmap;
  declare _todayNumberField: FilterFrameText;
  declare _todayScoreTitle: Bitmap;
  declare _todayScoreBg: Bitmap;
  declare _todayScoreField: FilterFrameText;
  declare _weekRankingTitle: Bitmap;
  declare _weekRankingBg: Bitmap;
  declare _weekRankingField: FilterFrameText;
  declare _weekScoreTitle: Bitmap;
  declare _weekScoreBg: Bitmap;
  declare _weekScoreField: FilterFrameText;
  declare _lv20_29Btn: SelectedButton;
  declare _lv30_39Btn: SelectedButton;
  declare _lv40_49Btn: SelectedButton;
  declare _levelSelGroup: SelectedButtonGroup;
  declare _scoreBtnI: SelectedTextButton;
  declare _scoreBtnII: SelectedTextButton;
  declare _scoreBtnIII: SelectedTextButton;
  declare _scoreBtnIV: SelectedTextButton;
  declare _scoreSelGroup: SelectedButtonGroup;
  declare _awardBox: SimpleTileList;
  declare _explanationPanel: ScrollPanel;
  declare _rightBack: MutipleImage;

  constructor() {
    super();
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._leftBack = ComponentFactory.Instance.creatComponentByStylename("leagueShow.leftBack");
    this.addToContent(this._leftBack);
    var _loc1_: number = PlayerManager.Instance.Self.DailyLeagueLastScore;
    var _loc2_: boolean = PlayerManager.Instance.Self.DailyLeagueFirst;
    this._leagueRank = new DailyLeagueLevel();
    this._leagueRank.leagueFirst = _loc2_;
    this._leagueRank.score = int(_loc1_);
    PositionUtils.setPos(this._leagueRank, "leagueShow.view.leagueRankPos");
    this.addToContent(this._leagueRank);
    this._leagueTitle = ComponentFactory.Instance.creat("leagueShow.view.leagueTitle");
    this._leagueTitle.text = DailyLeagueManager.Instance.getLeagueLevelByScore(_loc1_, _loc2_).Name;
    this.addToContent(this._leagueTitle);
    this._todayNumberTitle = ComponentFactory.Instance.creatBitmap("asset.leagueShow.todayNumberTxt");
    this.addToContent(this._todayNumberTitle);
    this._todayNumberBg = ComponentFactory.Instance.creatBitmap("asset.leagueShow.TextFieldBg");
    this.addToContent(this._todayNumberBg);
    this._todayNumberBg.y = this._todayNumberTitle.y;
    this._todayNumberField = ComponentFactory.Instance.creatComponentByStylename("leagueShow.view.todayNumberField");
    this.addToContent(this._todayNumberField);
    this._todayScoreTitle = ComponentFactory.Instance.creatBitmap("asset.leagueShow.todayScoreTxt");
    this.addToContent(this._todayScoreTitle);
    this._todayScoreBg = ComponentFactory.Instance.creatBitmap("asset.leagueShow.TextFieldBg");
    this.addToContent(this._todayScoreBg);
    this._todayScoreBg.y = this._todayScoreTitle.y;
    this._todayScoreField = ComponentFactory.Instance.creatComponentByStylename("leagueShow.view.todayScoreField");
    this.addToContent(this._todayScoreField);
    this._weekRankingTitle = ComponentFactory.Instance.creatBitmap("asset.leagueShow.weekRankingTxt");
    this.addToContent(this._weekRankingTitle);
    this._weekRankingBg = ComponentFactory.Instance.creatBitmap("asset.leagueShow.TextFieldBg");
    this.addToContent(this._weekRankingBg);
    this._weekRankingBg.y = this._weekRankingTitle.y;
    this._weekRankingField = ComponentFactory.Instance.creatComponentByStylename("leagueShow.view.weekRankingField");
    this.addToContent(this._weekRankingField);
    this._weekScoreTitle = ComponentFactory.Instance.creatBitmap("asset.leagueShow.weekScoreTxt");
    this.addToContent(this._weekScoreTitle);
    this._weekScoreBg = ComponentFactory.Instance.creatBitmap("asset.leagueShow.TextFieldBg");
    this.addToContent(this._weekScoreBg);
    this._weekScoreBg.y = this._weekScoreTitle.y;
    this._weekScoreField = ComponentFactory.Instance.creatComponentByStylename("leagueShow.view.weekScoreField");
    this.addToContent(this._weekScoreField);
    this._weekRankingField.text = String(PlayerManager.Instance.Self.matchInfo.weeklyRanking);
    this._weekScoreField.text = String(PlayerManager.Instance.Self.matchInfo.weeklyScore);
    this._todayNumberField.text = String(PlayerManager.Instance.Self.matchInfo.dailyGameCount);
    this._todayScoreField.text = String(PlayerManager.Instance.Self.matchInfo.dailyScore);
    this._rightBack = ComponentFactory.Instance.creatComponentByStylename("leagueShow.rightBack");
    this.addToContent(this._rightBack);
    this._explanationPanel = ComponentFactory.Instance.creatComponentByStylename("leagueShow.view.explanationPanel");
    this._explanationPanel.setView(ComponentFactory.Instance.creatBitmap("asset.leagueShow.explanationContentAsset"));
    this.addToContent(this._explanationPanel);
    this._lv20_29Btn = ComponentFactory.Instance.creatComponentByStylename("leagueShow.view.lv20_29selectBtn");
    this.addToContent(this._lv20_29Btn);
    this._lv20_29Btn.autoSelect = true;
    this._lv30_39Btn = ComponentFactory.Instance.creatComponentByStylename("leagueShow.view.lv30_39selectBtn");
    this.addToContent(this._lv30_39Btn);
    this._lv40_49Btn = ComponentFactory.Instance.creatComponentByStylename("leagueShow.view.lv40_49selectBtn");
    this.addToContent(this._lv40_49Btn);
    this._levelSelGroup = new SelectedButtonGroup();
    this._levelSelGroup.addSelectItem(this._lv20_29Btn);
    this._levelSelGroup.addSelectItem(this._lv30_39Btn);
    this._levelSelGroup.addSelectItem(this._lv40_49Btn);
    this._levelSelGroup.selectIndex = 0;
    this._scoreBtnI = ComponentFactory.Instance.creatComponentByStylename("leagueShow.view.awardScoreBtnI");
    this._scoreBtnII = ComponentFactory.Instance.creatComponentByStylename("leagueShow.view.awardScoreBtnII");
    this._scoreBtnIII = ComponentFactory.Instance.creatComponentByStylename("leagueShow.view.awardScoreBtnIII");
    this._scoreBtnIV = ComponentFactory.Instance.creatComponentByStylename("leagueShow.view.awardScoreBtnIV");
    this.addToContent(this._scoreBtnI);
    this.addToContent(this._scoreBtnII);
    this.addToContent(this._scoreBtnIII);
    this.addToContent(this._scoreBtnIV);
    this._scoreBtnI.text = LanguageMgr.GetTranslation("gotopage.view.LeagueShowFrame.scoreBtnText", "10000");
    this._scoreBtnII.text = LanguageMgr.GetTranslation("gotopage.view.LeagueShowFrame.scoreBtnText", "20000");
    this._scoreBtnIII.text = LanguageMgr.GetTranslation("gotopage.view.LeagueShowFrame.scoreBtnText", "35000");
    this._scoreBtnIV.text = LanguageMgr.GetTranslation("gotopage.view.LeagueShowFrame.scoreBtnText", "60000");
    this._scoreSelGroup = new SelectedButtonGroup();
    this._scoreSelGroup.addSelectItem(this._scoreBtnI);
    this._scoreSelGroup.addSelectItem(this._scoreBtnII);
    this._scoreSelGroup.addSelectItem(this._scoreBtnIII);
    this._scoreSelGroup.addSelectItem(this._scoreBtnIV);
    this._scoreSelGroup.selectIndex = 0;
    this._awardBox = ComponentFactory.Instance.creatCustomObject("leagueShow.view.awardBox", [7]);
    this.addToContent(this._awardBox);
    this.__onItemChanaged(null);
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    this._levelSelGroup.addEventListener(Event.CHANGE, $m(this, "__onItemChanaged"));
    this._scoreSelGroup.addEventListener(Event.CHANGE, $m(this, "__onItemChanaged"));
  }

  __onResponse(param1: FrameEvent): void {
    SoundManager.instance.playButtonSound();
    this.dispose();
  }

  __onItemChanaged(param1: Event): void {
    if (param1) {
      SoundManager.instance.playButtonSound();
    }
    this._awardBox.disposeAllChildren();
    ObjectUtils.removeChildAllChildren(this._awardBox);
    var _loc2_: any[] = DailyLeagueManager.Instance.filterLeagueAwardList(this._levelSelGroup.selectIndex, this._scoreSelGroup.selectIndex);
    var _loc3_: number = int(Math.min(_loc2_.length, 14));
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      this._awardBox.addChild(new LeagueAwardCell(_loc2_[_loc4_]));
      _loc4_++;
    }
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    this._levelSelGroup.removeEventListener(Event.CHANGE, $m(this, "__onItemChanaged"));
    this._scoreSelGroup.removeEventListener(Event.CHANGE, $m(this, "__onItemChanaged"));
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    if (this._leftBack) {
      ObjectUtils.disposeObject(this._leftBack);
    }
    this._leftBack = null;
    if (this._leagueRank) {
      ObjectUtils.disposeObject(this._leagueRank);
    }
    this._leagueRank = null;
    if (this._leagueTitle) {
      ObjectUtils.disposeObject(this._leagueTitle);
    }
    this._leagueTitle = null;
    if (this._todayNumberTitle) {
      ObjectUtils.disposeObject(this._todayNumberTitle);
    }
    this._todayNumberTitle = null;
    if (this._todayNumberBg) {
      ObjectUtils.disposeObject(this._todayNumberBg);
    }
    this._todayNumberBg = null;
    if (this._todayNumberField) {
      ObjectUtils.disposeObject(this._todayNumberField);
    }
    this._todayNumberField = null;
    if (this._todayScoreTitle) {
      ObjectUtils.disposeObject(this._todayScoreTitle);
    }
    this._todayScoreTitle = null;
    if (this._todayScoreBg) {
      ObjectUtils.disposeObject(this._todayScoreBg);
    }
    this._todayScoreBg = null;
    if (this._todayScoreField) {
      ObjectUtils.disposeObject(this._todayScoreField);
    }
    this._todayScoreField = null;
    if (this._weekRankingTitle) {
      ObjectUtils.disposeObject(this._weekRankingTitle);
    }
    this._weekRankingTitle = null;
    if (this._weekRankingBg) {
      ObjectUtils.disposeObject(this._weekRankingBg);
    }
    this._weekRankingBg = null;
    if (this._weekRankingField) {
      ObjectUtils.disposeObject(this._weekRankingField);
    }
    this._weekRankingField = null;
    if (this._weekScoreTitle) {
      ObjectUtils.disposeObject(this._weekScoreTitle);
    }
    this._weekScoreTitle = null;
    if (this._weekScoreBg) {
      ObjectUtils.disposeObject(this._weekScoreBg);
    }
    this._weekScoreBg = null;
    if (this._weekScoreField) {
      ObjectUtils.disposeObject(this._weekScoreField);
    }
    this._weekScoreField = null;
    if (this._lv20_29Btn) {
      ObjectUtils.disposeObject(this._lv20_29Btn);
    }
    this._lv20_29Btn = null;
    if (this._lv30_39Btn) {
      ObjectUtils.disposeObject(this._lv30_39Btn);
    }
    this._lv30_39Btn = null;
    if (this._lv40_49Btn) {
      ObjectUtils.disposeObject(this._lv40_49Btn);
    }
    this._lv40_49Btn = null;
    if (this._levelSelGroup) {
      ObjectUtils.disposeObject(this._levelSelGroup);
    }
    this._levelSelGroup = null;
    if (this._scoreBtnI) {
      ObjectUtils.disposeObject(this._scoreBtnI);
    }
    this._scoreBtnI = null;
    if (this._scoreBtnII) {
      ObjectUtils.disposeObject(this._scoreBtnII);
    }
    this._scoreBtnII = null;
    if (this._scoreBtnIII) {
      ObjectUtils.disposeObject(this._scoreBtnIII);
    }
    this._scoreBtnIII = null;
    if (this._scoreBtnIV) {
      ObjectUtils.disposeObject(this._scoreBtnIV);
    }
    this._scoreBtnIV = null;
    if (this._scoreSelGroup) {
      ObjectUtils.disposeObject(this._scoreSelGroup);
    }
    this._scoreSelGroup = null;
    if (this._awardBox) {
      ObjectUtils.disposeObject(this._awardBox);
    }
    this._awardBox = null;
    if (this._explanationPanel) {
      ObjectUtils.disposeObject(this._explanationPanel);
    }
    this._explanationPanel = null;
    if (this._rightBack) {
      ObjectUtils.disposeObject(this._rightBack);
    }
    this._rightBack = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LeagueShowFrame, "gotopage.view.LeagueShowFrame", {
  fields(this: LeagueShowFrame) {
    this._leftBack ??= null;
    this._leagueRank ??= null;
    this._leagueTitle ??= null;
    this._todayNumberTitle ??= null;
    this._todayNumberBg ??= null;
    this._todayNumberField ??= null;
    this._todayScoreTitle ??= null;
    this._todayScoreBg ??= null;
    this._todayScoreField ??= null;
    this._weekRankingTitle ??= null;
    this._weekRankingBg ??= null;
    this._weekRankingField ??= null;
    this._weekScoreTitle ??= null;
    this._weekScoreBg ??= null;
    this._weekScoreField ??= null;
    this._lv20_29Btn ??= null;
    this._lv30_39Btn ??= null;
    this._lv40_49Btn ??= null;
    this._levelSelGroup ??= null;
    this._scoreBtnI ??= null;
    this._scoreBtnII ??= null;
    this._scoreBtnIII ??= null;
    this._scoreBtnIV ??= null;
    this._scoreSelGroup ??= null;
    this._awardBox ??= null;
    this._explanationPanel ??= null;
    this._rightBack ??= null;
  },
});

class LeagueAwardCell extends BaseCell {
  declare _awardInfo: DailyLeagueAwardInfo;
  declare _countTxt: FilterFrameText;

  constructor(param1: DailyLeagueAwardInfo) {
    var $pre__awardInfo: DailyLeagueAwardInfo = null;
    $pre__awardInfo = param1;
    super(...$pre(new.target, { "_awardInfo": $pre__awardInfo }, [ComponentFactory.Instance.creatBitmap("asset.leagueAward.cellBackAsset"), ItemManager.Instance.getTemplateById($pre__awardInfo.TemplateID)]) as [any, any]);
    this.initII();
  }

  initII(): void {
    this._countTxt = ComponentFactory.Instance.creat("bossbox.boxCellCount");
    this._countTxt.text = String(this._awardInfo.Count);
    this.addChild(this._countTxt);
  }

  dispose(): void {
    super.dispose();
    if (this._countTxt) {
      ObjectUtils.disposeObject(this._countTxt);
    }
    this._countTxt = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LeagueAwardCell, "gotopage.view.LeagueAwardCell", {
  fields(this: LeagueAwardCell) {
    this._awardInfo ??= null;
    this._countTxt ??= null;
  },
});
