// Gerado de `guildMemberWeek/view/mainFrame/GuildMemberWeekFrameLeft.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { GuildMemberWeekManager } from "../../manager/GuildMemberWeekManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ShowGuildMemberDataItem } from "../../items/ShowGuildMemberDataItem";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";

export class GuildMemberWeekFrameLeft extends Sprite {
  declare _itemList: ShowGuildMemberDataItem[];
  declare _list: VBox;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  set itemList(param1: ShowGuildMemberDataItem[]) {
    this._itemList = param1;
  }

  get itemList(): ShowGuildMemberDataItem[] {
    return this._itemList;
  }

  initView(): void {
    var _loc3_: ShowGuildMemberDataItem = null;
    this._list = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.RankingTopTenListBox");
    this.itemList = [];
    var _loc1_: number = 10;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_) {
      _loc3_ = ComponentFactory.Instance.creatCustomObject("guildmemberweek.MainFrame.Left.ShowGuildMemberDataItem");
      _loc3_.initView(_loc2_ + 1);
      _loc3_.initAddPointBook(0);
      _loc3_.initItemCell(GuildMemberWeekManager.instance.model.TopTenGiftData[_loc2_]);
      this.itemList.push(_loc3_);
      this._list.addChild(this.itemList[_loc2_]);
      _loc2_++;
    }
    this.addChild(this._list);
    this.UpTop10data("Gift");
  }

  UpTop10data(param1: string): void {
    var _loc2_: number = 10;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      if (param1 == "Member") {
        if (GuildMemberWeekManager.instance.model.TopTenMemberData[_loc3_] != null) {
          this.itemList[_loc3_].initMember(GuildMemberWeekManager.instance.model.TopTenMemberData[_loc3_][1], GuildMemberWeekManager.instance.model.TopTenMemberData[_loc3_][3]);
        }
      }
      else if (param1 == "PointBook") {
        this.itemList[_loc3_].initAddPointBook(GuildMemberWeekManager.instance.model.TopTenAddPointBook[_loc3_]);
      }
      else if (param1 == "Gift") {
        this.itemList[_loc3_].initItemCell(GuildMemberWeekManager.instance.model.TopTenGiftData[_loc3_]);
      }
      _loc3_++;
    }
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
    this.disposeItems();
    ObjectUtils.disposeAllChildren(this._list);
    ObjectUtils.disposeObject(this._list);
    this._list = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GuildMemberWeekFrameLeft, "guildMemberWeek.view.mainFrame.GuildMemberWeekFrameLeft", {
  implements: [Disposeable],
  fields(this: GuildMemberWeekFrameLeft) {
    this._itemList ??= null;
    this._list ??= null;
  },
  describe: "a:itemList:__AS3__.vec::Vector.<guildMemberWeek.items::ShowGuildMemberDataItem>:readwrite",
});
