// Gerado de `guildMemberWeek/items/ShowGuildMemberDataItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { GuildMemberWeekManager } from "../manager/GuildMemberWeekManager";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { Point } from "@ddt/flash/geom/Point";

export class ShowGuildMemberDataItem extends Sprite {
  declare _RankingBitmp: ScaleFrameImage;
  declare _RankingText: FilterFrameText;
  declare _MemberNameText: FilterFrameText;
  declare _MemberContributeText: FilterFrameText;
  declare _AddRankingText: FilterFrameText;
  declare _AddRankingBtn: BaseButton;
  declare _AddRankingSprite: Sprite;
  declare _AddRankingBg: Bitmap;
  declare _itemCells: any[];
  declare Count: number;
  declare _templateInfo: ItemTemplateInfo;

  constructor() {
    super();
    $init(this);
  }

  GetTemplateInfo(param1: number): ItemTemplateInfo {
    param1 |= 0;
    return ItemManager.Instance.getTemplateById(param1);
  }

  initView(param1: number): void {
    param1 |= 0;
    this._RankingText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.MainFrame.left.ShowGuildMemberDataItem.RankingTxt");
    this._RankingText.text = param1 + "th";
    this._MemberNameText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.MainFrame.left.ShowGuildMemberDataItem.MemberNameTxt");
    this._MemberContributeText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.MainFrame.left.ShowGuildMemberDataItem.MemberContributeTxt");
    this._AddRankingText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.MainFrame.left.ShowGuildMemberDataItem.AddRankingTxt");
    this._AddRankingBg = ComponentFactory.Instance.creatBitmap("swf.guildmember.MainFrame.Left.Ranking.png");
    this._AddRankingSprite = new Sprite();
    this._AddRankingSprite.addChild(this._AddRankingBg);
    this._AddRankingSprite.addChild(this._AddRankingText);
    this._AddRankingBtn = GuildMemberWeekManager.instance.returnComponentBnt(this._AddRankingSprite);
    this._AddRankingBtn.y = 5;
    this._AddRankingBtn.x = 465;
    this._AddRankingBtn.buttonMode = false;
    if (param1 <= 3) {
      this._RankingText.visible = false;
      this._RankingBitmp = ComponentFactory.Instance.creat("toffilist.guildMemberWeektopThreeRink");
      this._RankingBitmp.setFrame(param1);
    }
    else {
      this._RankingText.visible = true;
    }
    this.addChild(this._RankingText);
    this.addChild(this._MemberNameText);
    this.addChild(this._MemberContributeText);
    this.addChild(this._AddRankingBtn);
    this.addChild(this._AddRankingSprite);
    if (this._RankingBitmp) {
      this.addChild(this._RankingBitmp);
    }
  }

  creatItemCell(): BaseCell {
    var _loc2_: BaseCell = null;
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 30, 30);
    _loc1_.graphics.endFill();
    _loc2_ = new BaseCell(_loc1_, null, true, true);
    _loc2_.tipDirctions = "7,6,2,1,5,4,0,3,6";
    _loc2_.tipGapV = 10;
    _loc2_.tipGapH = 10;
    _loc2_.tipStyle = "core.GoodsTip";
    return _loc2_;
  }

  initMember(param1: string, param2: string): void {
    this._MemberNameText.text = param1;
    this._MemberContributeText.text = param2;
  }

  initAddPointBook(param1: number): void {
    param1 |= 0;
    this._AddRankingText.text = String(param1);
    this._AddRankingBtn.tipData = LanguageMgr.GetTranslation("guildMemberWeek.MainDataLabel.CanGetPointBook") + this._AddRankingText.text;
    this._AddRankingBtn.tipGapH = 520;
  }

  initItemCell(param1: string): void {
    var _loc2_: any[] = null;
    var _loc3_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: BaseCell = null;
    var _loc10_: FilterFrameText = null;
    this._itemCells = new Array();
    _loc2_ = param1.split(",");
    _loc3_ = 0;
    var _loc4_: number = _loc2_.length;
    var _loc5_: Point = PositionUtils.creatPoint("guildMemberWeek.ShowGift.cellPos");
    var _loc6_: number = int(_loc5_.x);
    var _loc7_: number = int(_loc5_.y);
    _loc8_ = 0;
    _loc3_ = 0;
    while (_loc3_ < _loc4_) {
      _loc9_ = this.creatItemCell();
      _loc9_.buttonMode = true;
      _loc9_.width = 30;
      _loc9_.height = 30;
      _loc9_.info = this.GetTemplateInfo(int(_loc2_[_loc3_]));
      _loc9_.buttonMode = true;
      _loc9_.x = _loc6_ + _loc8_ * 35;
      _loc9_.y = _loc7_;
      _loc10_ = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.mainFrame.left.giftNumberShowTxt");
      _loc10_.text = "";
      if (_loc2_[_loc3_ + 1] != undefined) {
        _loc10_.text = _loc2_[_loc3_ + 1];
      }
      _loc9_.addChild(_loc10_);
      this._itemCells.push([_loc9_, _loc10_, int(_loc2_[_loc3_ + 1])]);
      this.addChild(_loc9_);
      _loc8_++;
      _loc3_ += 2;
    }
  }

  disposeItemCell(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    if (this._itemCells) {
      _loc1_ = this._itemCells.length;
      _loc2_ = 0;
      _loc2_ = 0;
      while (_loc2_ < _loc1_) {
        ObjectUtils.disposeObject(this._itemCells[_loc2_][1]);
        ObjectUtils.disposeObject(this._itemCells[_loc2_][0]);
        $dset(this._itemCells[_loc2_], 0, null);
        $dset(this._itemCells[_loc2_], 1, null);
        $dset(this._itemCells[_loc2_], 2, null);
        this._itemCells[_loc2_] = null;
        _loc2_++;
      }
      this._itemCells = null;
    }
  }

  dispose(): void {
    this.disposeItemCell();
    ObjectUtils.disposeObject(this._RankingText);
    this._RankingText = null;
    ObjectUtils.disposeObject(this._MemberNameText);
    this._MemberNameText = null;
    ObjectUtils.disposeObject(this._MemberContributeText);
    this._MemberContributeText = null;
    ObjectUtils.disposeAllChildren(this._AddRankingBtn);
    ObjectUtils.disposeObject(this._AddRankingBtn);
    this._AddRankingBtn = null;
    if (this._RankingBitmp) {
      ObjectUtils.disposeObject(this._RankingBitmp);
    }
    this._RankingBitmp = null;
    if (this._AddRankingSprite) {
      ObjectUtils.disposeAllChildren(this._AddRankingSprite);
    }
    this._AddRankingSprite = null;
    this._AddRankingBg = null;
    this._AddRankingText = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ShowGuildMemberDataItem, "guildMemberWeek.items.ShowGuildMemberDataItem", {
  implements: [Disposeable],
  fields(this: ShowGuildMemberDataItem) {
    this._RankingBitmp ??= null;
    this._RankingText ??= null;
    this._MemberNameText ??= null;
    this._MemberContributeText ??= null;
    this._AddRankingText ??= null;
    this._AddRankingBtn ??= null;
    this._AddRankingSprite ??= null;
    this._AddRankingBg ??= null;
    this._itemCells ??= null;
    this.Count = 1;
    this._templateInfo ??= null;
  },
  describe: "v:Count:int",
});
