// Gerado de `guildMemberWeek/items/AddRankingWorkItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { FocusEvent } from "@ddt/flash/events/FocusEvent";
import { GuildMemberWeekManager } from "../manager/GuildMemberWeekManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class AddRankingWorkItem extends Sprite {
  declare _bg: Bitmap;
  declare _RankingBitmp: ScaleFrameImage;
  declare _RankingText: FilterFrameText;
  declare _AddPointBookText: FilterFrameText;
  declare _GetPointBookText: FilterFrameText;
  declare _inputTxt: FilterFrameText;
  declare _ShowGetPointBookText: FilterFrameText;
  declare _PointBookBitmp: Bitmap;
  declare _ItemID: number;

  constructor() {
    super();
    $init(this);
  }

  get AddMoney(): number {
    return int(this._inputTxt.text);
  }

  initView(param1: number): void {
    param1 |= 0;
    this._ItemID = param1;
    if (param1 % 2 == 0) {
      this._bg = ComponentFactory.Instance.creatBitmap("asset.guildmemberweek.AddRankingFrame.ItemA");
    }
    else {
      this._bg = ComponentFactory.Instance.creatBitmap("asset.guildmemberweek.AddRankingFrame.ItemB");
    }
    this._RankingText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.addRankingFrame.Item.RankingTxt");
    this._AddPointBookText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.addRankingFrame.Item.AddPointBookTxt");
    this._GetPointBookText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.addRankingFrame.Item.GetPointBookTxt");
    this._ShowGetPointBookText = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.addRankingFrame.Item.ShowGetPointBookTxt");
    this._PointBookBitmp = ComponentFactory.Instance.creatBitmap("swf.guildmember.MainFrame.Left.Ranking.png");
    this._PointBookBitmp.x = 327;
    this._PointBookBitmp.y = 8;
    this._inputTxt = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.addRanking.inputTxt");
    this._inputTxt.tabEnabled = false;
    if (param1 <= 3) {
      this._RankingText.visible = false;
      this._RankingBitmp = ComponentFactory.Instance.creat("toffilist.guildMemberWeektopThreeRink");
      this._RankingBitmp.setFrame(param1);
      this._RankingBitmp.y = 4;
      this._RankingBitmp.x = -4;
    }
    else {
      this._RankingText.visible = true;
    }
    this.addChild(this._bg);
    this.addChild(this._RankingText);
    if (this._RankingBitmp) {
      this.addChild(this._RankingBitmp);
    }
    this.addChild(this._AddPointBookText);
    this.addChild(this._GetPointBookText);
    this.addChild(this._ShowGetPointBookText);
    this.addChild(this._PointBookBitmp);
    this.addChild(this._inputTxt);
    this.initText();
    this.initEvent();
  }

  initText(): void {
    this._AddPointBookText.text = LanguageMgr.GetTranslation("money");
    this._GetPointBookText.text = LanguageMgr.GetTranslation("money");
    this._RankingText.text = this._ItemID + "th";
    this._ShowGetPointBookText.text = "0";
    this._inputTxt.text = "0";
  }

  initEvent(): void {
    this.addEventListener(KeyboardEvent.KEY_UP, $m(this, "__ItemWorkCheckKeyboard"));
    this.addEventListener(FocusEvent.FOCUS_OUT, $m(this, "__ItemWorkFocusEvent"));
  }

  RemoveEvent(): void {
    this.removeEventListener(KeyboardEvent.KEY_UP, $m(this, "__ItemWorkCheckKeyboard"));
    this.removeEventListener(FocusEvent.FOCUS_OUT, $m(this, "__ItemWorkFocusEvent"));
  }

  __ItemWorkCheckKeyboard(param1: KeyboardEvent): void {
    this._ItemWork();
  }

  __ItemWorkFocusEvent(param1: FocusEvent): void {
    this._ItemWork();
  }

  _ItemWork(): void {
    var _loc6_: number = NaN;
    if (this._inputTxt.text == "") {
      this._inputTxt.text = "0";
    }
    var _loc1_: number = Number(this._inputTxt.text);
    var _loc2_: number = 0;
    var _loc3_: number = this._ItemID - 1;
    var _loc4_: number = 0;
    var _loc5_: number = GuildMemberWeekManager.instance.model.PlayerAddPointBook.length;
    _loc4_ = 0;
    while (_loc4_ < _loc5_) {
      if (_loc4_ != _loc3_) {
        _loc2_ += GuildMemberWeekManager.instance.model.PlayerAddPointBook[_loc4_];
      }
      _loc4_++;
    }
    if (_loc1_ < 0) {
      _loc1_ = PlayerManager.Instance.Self.Money - _loc2_;
    }
    else {
      _loc6_ = _loc2_ + _loc1_;
      if (_loc6_ >= PlayerManager.Instance.Self.Money) {
        _loc1_ = PlayerManager.Instance.Self.Money - _loc2_;
      }
    }
    this._inputTxt.text = String(_loc1_);
    GuildMemberWeekManager.instance.Controller.upPointBookData(this._ItemID, _loc1_);
  }

  ChangeGetPointBook(param1: number): void {
    param1 |= 0;
    this._ShowGetPointBookText.text = String(param1);
  }

  dispose(): void {
    this.RemoveEvent();
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._RankingText);
    this._RankingText = null;
    if (this._RankingBitmp) {
      ObjectUtils.disposeObject(this._RankingBitmp);
    }
    this._RankingBitmp = null;
    ObjectUtils.disposeObject(this._AddPointBookText);
    this._AddPointBookText = null;
    ObjectUtils.disposeObject(this._GetPointBookText);
    this._GetPointBookText = null;
    ObjectUtils.disposeObject(this._ShowGetPointBookText);
    this._ShowGetPointBookText = null;
    ObjectUtils.disposeObject(this._PointBookBitmp);
    this._PointBookBitmp = null;
    ObjectUtils.disposeObject(this._inputTxt);
    this._inputTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AddRankingWorkItem, "guildMemberWeek.items.AddRankingWorkItem", {
  implements: [Disposeable],
  fields(this: AddRankingWorkItem) {
    this._bg ??= null;
    this._RankingBitmp ??= null;
    this._RankingText ??= null;
    this._AddPointBookText ??= null;
    this._GetPointBookText ??= null;
    this._inputTxt ??= null;
    this._ShowGetPointBookText ??= null;
    this._PointBookBitmp ??= null;
    this._ItemID = 0;
  },
  describe: "a:AddMoney:int:readonly",
});
