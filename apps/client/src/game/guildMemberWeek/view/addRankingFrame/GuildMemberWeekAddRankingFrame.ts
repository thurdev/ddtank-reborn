// Gerado de `guildMemberWeek/view/addRankingFrame/GuildMemberWeekAddRankingFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { GuildMemberWeekManager } from "../../manager/GuildMemberWeekManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { AddRankingWorkItem } from "../../items/AddRankingWorkItem";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";

export class GuildMemberWeekAddRankingFrame extends BaseAlerFrame {
  declare _PlayerPointBookText: FilterFrameText;
  declare _DeductTaxExplainText: FilterFrameText;
  declare _BG: ScaleFrameImage;
  declare _DeductTaxExplainBG: ScaleFrameImage;
  declare _PlayerHavePointBG: ScaleFrameImage;
  declare _RankingText: FilterFrameText;
  declare _PutInPointBookExplainText: FilterFrameText;
  declare _GetPointBookExplainText: FilterFrameText;
  declare _YesBtn: TextButton;
  declare _NoBtn: TextButton;
  declare _itemList: AddRankingWorkItem[];
  declare _list: VBox;
  declare _panel: ScrollPanel;

  constructor() {
    super();
    this.initView();
    this.initEvent();
    this.initText();
  }

  get itemList(): AddRankingWorkItem[] {
    return this._itemList;
  }

  set itemList(param1: AddRankingWorkItem[]) {
    this._itemList = param1;
  }

  initView(): void {
    var _loc2_: AddRankingWorkItem = null;
    this.titleText = LanguageMgr.GetTranslation("guildMemberWeek.MainDataLabel.AddRankingGiftLabel");
    this._BG = ComponentFactory.Instance.creat("asset.guildmemberweek.AddRankingFrameBG");
    this._DeductTaxExplainBG = ComponentFactory.Instance.creat("asset.guildmemberweek.AddRankingFrameExplainBG");
    this._PlayerHavePointBG = ComponentFactory.Instance.creat("asset.guildmemberweek.AddRankingFramePlayerPoint");
    this._YesBtn = ComponentFactory.Instance.creat("ddtstore.HelpFrame.EnterBtn");
    this._YesBtn.text = LanguageMgr.GetTranslation("ok");
    this._YesBtn.x = 50;
    this._YesBtn.y = 300;
    this._NoBtn = ComponentFactory.Instance.creat("ddtstore.HelpFrame.EnterBtn");
    this._NoBtn.text = LanguageMgr.GetTranslation("cancel");
    this._NoBtn.x = 270;
    this._NoBtn.y = 300;
    this._PlayerPointBookText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.addRankingFrame.PlayerPointBookTxt");
    this._DeductTaxExplainText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.addRankingFrame.DeductTaxExplainTxt");
    this._PutInPointBookExplainText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.addRankingFrame.PutInPointBookExplainLabelTxt");
    this._GetPointBookExplainText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.addRankingFrame.GetPointBookExplainLabelTxt");
    this._RankingText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.addRankingFrame.RankingLabelTxt");
    this.addToContent(this._BG);
    this.addToContent(this._DeductTaxExplainBG);
    this.addToContent(this._PlayerHavePointBG);
    this.addToContent(this._YesBtn);
    this.addToContent(this._NoBtn);
    this.addToContent(this._PlayerPointBookText);
    this.addToContent(this._DeductTaxExplainText);
    this.addToContent(this._RankingText);
    this.addToContent(this._PutInPointBookExplainText);
    this.addToContent(this._GetPointBookExplainText);
    this._list = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.addRankingListBox");
    this._itemList = [];
    var _loc1_: number = 0;
    while (_loc1_ < 10) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("guildmemberweek.addRanking.AddRankingWorkItem");
      _loc2_.initView(_loc1_ + 1);
      this.itemList.push(_loc2_);
      this._list.addChild(this.itemList[_loc1_]);
      _loc1_++;
    }
    this._panel = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.addRankingFrame.panel");
    this._panel.setView(this._list);
    this.addToContent(this._panel);
    this._panel.invalidateViewport();
  }

  initText(): void {
    this.ChangePlayerMoneyShow(PlayerManager.Instance.Self.Money);
    this._RankingText.text = LanguageMgr.GetTranslation("guildMemberWeek.MainDataLabel.RankingLabel");
    this._DeductTaxExplainText.text = LanguageMgr.GetTranslation("guildMemberWeek.AddRankingFrame.DeductTaxExplain");
    this._PutInPointBookExplainText.text = LanguageMgr.GetTranslation("guildMemberWeek.AddRankingFrame.PutInPointBookExplainLabel");
    this._GetPointBookExplainText.text = LanguageMgr.GetTranslation("guildMemberWeek.AddRankingFrame.GetPointBookExplainLabel");
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._NoBtn.addEventListener(MouseEvent.CLICK, $m(this, "__CancelHandler"));
    this._YesBtn.addEventListener(MouseEvent.CLICK, $m(this, "__OkHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._NoBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__CancelHandler"));
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      this.CancelThis();
    }
  }

  __CancelHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.CancelThis();
  }

  CancelThis(): void {
    SoundManager.instance.play("008");
    GuildMemberWeekManager.instance.CloseAddRankingFrame();
  }

  __OkHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.DutyLevel > 3 || !GuildMemberWeekManager.instance.model.CanAddPointBook) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("guildMemberWeek.AddRankingFrame.CantNotAddPointBook"));
      return;
    }
    var _loc2_: number = 0;
    var _loc3_: number = this._itemList.length;
    var _loc4_: any[] = new Array();
    while (_loc2_ < _loc3_) {
      _loc4_.push(this.itemList[_loc2_].AddMoney);
      _loc2_++;
    }
    GuildMemberWeekManager.instance.model.PlayerAddPointBook = _loc4_.concat();
    GuildMemberWeekManager.instance.Controller.CheckAddBookIsOK();
  }

  ChangePointBookShow(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = param1 - 1;
    this.itemList[_loc3_].ChangeGetPointBook(param2);
  }

  ChangePlayerMoneyShow(param1: number): void {
    param1 = +param1;
    this._PlayerPointBookText.text = String(param1);
  }

  disposeItems(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    if (this.itemList) {
      _loc1_ = 0;
      _loc2_ = this.itemList.length;
      while (_loc1_ < _loc2_) {
        ObjectUtils.disposeObject(this.itemList[_loc1_]);
        this.itemList[_loc1_] = null;
        _loc1_++;
      }
      this.itemList = null;
    }
  }

  dispose(): void {
    this.removeEvent();
    this.disposeItems();
    ObjectUtils.disposeAllChildren(this);
    ObjectUtils.disposeAllChildren(this._panel);
    ObjectUtils.disposeAllChildren(this._list);
    ObjectUtils.disposeObject(this._list);
    this._list = null;
    super.dispose();
    this._BG = null;
    this._DeductTaxExplainBG = null;
    this._PlayerHavePointBG = null;
    this._panel = null;
    this._YesBtn = null;
    this._NoBtn = null;
    this._PlayerPointBookText = null;
    this._DeductTaxExplainText = null;
    this._RankingText = null;
    this._PutInPointBookExplainText = null;
    this._GetPointBookExplainText = null;
  }

}
$class(GuildMemberWeekAddRankingFrame, "guildMemberWeek.view.addRankingFrame.GuildMemberWeekAddRankingFrame", {
  fields(this: GuildMemberWeekAddRankingFrame) {
    this._PlayerPointBookText ??= null;
    this._DeductTaxExplainText ??= null;
    this._BG ??= null;
    this._DeductTaxExplainBG ??= null;
    this._PlayerHavePointBG ??= null;
    this._RankingText ??= null;
    this._PutInPointBookExplainText ??= null;
    this._GetPointBookExplainText ??= null;
    this._YesBtn ??= null;
    this._NoBtn ??= null;
    this._itemList ??= null;
    this._list ??= null;
    this._panel ??= null;
  },
  describe: "a:itemList:__AS3__.vec::Vector.<guildMemberWeek.items::AddRankingWorkItem>:readwrite",
});
