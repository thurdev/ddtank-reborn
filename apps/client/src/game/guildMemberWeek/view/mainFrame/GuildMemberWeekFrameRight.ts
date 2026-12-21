// Gerado de `guildMemberWeek/view/mainFrame/GuildMemberWeekFrameRight.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { GuildMemberWeekManager } from "../../manager/GuildMemberWeekManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { AddRankingRecordItem } from "../../items/AddRankingRecordItem";

export class GuildMemberWeekFrameRight extends Sprite {
  declare _panel: ScrollPanel;
  declare _list: VBox;
  declare _itemList: AddRankingRecordItem[];

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  set itemList(param1: AddRankingRecordItem[]) {
    this._itemList = param1;
  }

  get itemList(): AddRankingRecordItem[] {
    return this._itemList;
  }

  initView(): void {
    this._list = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.RankingRecordListBox");
    this._panel = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.MainFrameRight.scrollpanel");
    this.itemList = [];
    this._panel.setView(this._list);
    this._panel.invalidateViewport();
    this.addChild(this._panel);
  }

  ClearRecord(): void {
    this.disposeItems();
    this.itemList = [];
  }

  UpRecord(): void {
    var _loc3_: AddRankingRecordItem = null;
    var _loc1_: number = GuildMemberWeekManager.instance.model.AddRanking.length;
    var _loc2_: number = this.itemList.length;
    while (_loc2_ < _loc1_) {
      _loc3_ = ComponentFactory.Instance.creatCustomObject("guildmemberweek.MainFrame.Right.AddRankingRecordItem");
      _loc3_.initText(GuildMemberWeekManager.instance.model.AddRanking[_loc2_]);
      this.itemList.push(_loc3_);
      this._list.addChild(this.itemList[_loc2_]);
      _loc2_++;
    }
    this._panel.invalidateViewport();
  }

  disposeItems(): void {
    var _loc1_: number = 0;
    if (this.itemList) {
      _loc1_ = 0;
      while (_loc1_ < this.itemList.length) {
        ObjectUtils.disposeObject(this.itemList[_loc1_]);
        this.itemList[_loc1_] = null;
        _loc1_++;
      }
      this.itemList = null;
    }
  }

  dispose(): void {
    this.disposeItems();
    ObjectUtils.disposeAllChildren(this._list);
    ObjectUtils.disposeObject(this._list);
    this._list = null;
    ObjectUtils.disposeAllChildren(this._panel);
    ObjectUtils.disposeObject(this._panel);
    this._panel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GuildMemberWeekFrameRight, "guildMemberWeek.view.mainFrame.GuildMemberWeekFrameRight", {
  implements: [Disposeable],
  fields(this: GuildMemberWeekFrameRight) {
    this._panel ??= null;
    this._list ??= null;
    this._itemList ??= null;
  },
  describe: "a:itemList:__AS3__.vec::Vector.<guildMemberWeek.items::AddRankingRecordItem>:readwrite",
});
