// Gerado de `tofflist/view/TofflistOrderItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $is, $m, int, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Badge } from "../../consortion/view/selfConsortia/Badge";
import { TofflistPlayerInfo } from "../data/TofflistPlayerInfo";
import { LevelIcon } from "../../ddt/view/common/LevelIcon";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { TofflistConsortiaData } from "../data/TofflistConsortiaData";
import { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import { TofflistEvent } from "../TofflistEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { TofflistModel } from "../TofflistModel";
import { TofflistStairMenu } from "./TofflistStairMenu";
import { TofflistTwoGradeMenu } from "./TofflistTwoGradeMenu";
import { TofflistThirdClassMenu } from "./TofflistThirdClassMenu";
import { VipController } from "../../vip/VipController";
import type { TofflistConsortiaInfo } from "../data/TofflistConsortiaInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { ConsortiaInfo } from "../../ddt/data/ConsortiaInfo";

export class TofflistOrderItem extends Sprite {
  declare _consortiaInfo: TofflistConsortiaInfo;
  declare _badge: Badge;
  declare _index: number;
  declare _info: TofflistPlayerInfo;
  declare _isSelect: boolean;
  declare _itemBgAsset: Bitmap;
  declare _level: LevelIcon;
  declare _vipName: GradientText;
  declare _topThreeRink: ScaleFrameImage;
  declare _resourceArr: any[];
  declare _styleLinkArr: any[];

  constructor() {
    super();
    $init(this);
    this.init();
    this.addEvent();
  }

  get currentText(): string {
    return this._resourceArr[2].dis["text"];
  }

  dispose(): void {
    var _loc1_: DisplayObject = null;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    this.removeEvent();
    if (this._resourceArr) {
      _loc2_ = 0;
      _loc3_ = uint(this._resourceArr.length);
      while (_loc2_ < _loc3_) {
        _loc1_ = this._resourceArr[_loc2_].dis;
        ObjectUtils.disposeObject(_loc1_);
        _loc1_ = null;
        this._resourceArr[_loc2_] = null;
        _loc2_++;
      }
      this._resourceArr = null;
    }
    this._styleLinkArr = null;
    this._badge.dispose();
    this._badge = null;
    ObjectUtils.disposeAllChildren(this);
    this._itemBgAsset = null;
    if (this._topThreeRink) {
      this._topThreeRink.dispose();
    }
    this._topThreeRink = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get index(): number {
    return this._index;
  }

  set index(param1: number) {
    param1 |= 0;
    this._index = param1;
  }

  get info(): any {
    return this._info;
  }

  set info(param1: any) {
    var _loc2_: TofflistConsortiaData = null;
    if ($is(param1, PlayerInfo)) {
      this._info = $as(param1, TofflistPlayerInfo);
    }
    else if ($is(param1, TofflistConsortiaData)) {
      _loc2_ = $as(param1, TofflistConsortiaData);
      if (_loc2_) {
        this._info = _loc2_.playerInfo;
        this._consortiaInfo = _loc2_.consortiaInfo;
      }
    }
    if (this._info) {
      this.upView();
    }
  }

  set isSelect(param1: boolean) {
    this._itemBgAsset.visible = this._isSelect = param1;
    if (param1) {
      this.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_ITEM_SELECT, this));
    }
  }

  set resourceLink(param1: string) {
    var _loc2_: DisplayObject = null;
    var _loc6_: any = null;
    this._resourceArr = [];
    var _loc3_: any[] = param1.replace(/(\s*)|(\s*$)/g, "").split("|");
    var _loc4_: number = 0;
    var _loc5_: number = uint(_loc3_.length);
    while (_loc4_ < _loc5_) {
      _loc6_ = {};
      _loc6_.id = _loc3_[_loc4_].split("#")[0];
      _loc6_.className = _loc3_[_loc4_].split("#")[1];
      _loc2_ = ComponentFactory.Instance.creat(_loc6_.className);
      this.addChild(_loc2_);
      _loc6_.dis = _loc2_;
      this._resourceArr.push(_loc6_);
      _loc4_++;
    }
  }

  set setAllStyleXY(param1: string) {
    this._styleLinkArr = param1.replace(/(\s*)|(\s*$)/g, "").split("~");
    this.updateStyleXY();
  }

  updateStyleXY(param1: number = 0): void {
    param1 |= 0;
    var _loc3_: number = 0;
    var _loc8_: Point = null;
    var _loc2_: DisplayObject = null;
    _loc3_ = 0;
    var _loc4_: number = 0;
    var _loc6_: any[] = null;
    var _loc7_: number = 0;
    _loc8_ = null;
    var _loc5_: number = uint(this._resourceArr.length);
    _loc6_ = this._styleLinkArr[param1].split("|");
    _loc5_ = uint(_loc6_.length);
    _loc3_ = 0;
    while (_loc3_ < _loc5_) {
      _loc2_ = null;
      _loc7_ = int(_loc6_[_loc3_].split("#")[0]);
      _loc4_ = 0;
      while (_loc4_ < this._resourceArr.length) {
        if (_loc7_ == this._resourceArr[_loc4_].id) {
          _loc2_ = this._resourceArr[_loc4_].dis;
          break;
        }
        _loc4_++;
      }
      if (_loc2_) {
        _loc8_ = new Point();
        _loc8_.x = Number(_loc6_[_loc3_].split("#")[1].split(",")[0]);
        _loc8_.y = Number(_loc6_[_loc3_].split("#")[1].split(",")[1]);
        _loc2_.x = _loc8_.x;
        _loc2_.y = _loc8_.y;
        if (_loc6_[_loc3_].split("#")[1].split(",")[2]) {
          _loc2_.width = Number(_loc6_[_loc3_].split("#")[1].split(",")[2]);
        }
        if (_loc6_[_loc3_].split("#")[1].split(",")[3]) {
          _loc2_.height = Number(_loc6_[_loc3_].split("#")[1].split(",")[3]);
        }
        $dset(_loc2_, "text", _loc2_["text"]);
        _loc2_.visible = true;
      }
      _loc3_++;
    }
    if (this._index < 4) {
      this._topThreeRink.x = this._resourceArr[0].dis.x - 9;
      this._topThreeRink.y = this._resourceArr[0].dis.y - 2;
      this._topThreeRink.visible = true;
      this._topThreeRink.setFrame(this._index);
      this._resourceArr[0].dis.visible = false;
    }
  }

  get NO_ID(): string {
    var _loc1_: string = "";
    switch (this._index) {
      case 1:
        _loc1_ = 1 + "st";
        break;
      case 2:
        _loc1_ = 2 + "nd";
        break;
      case 3:
        _loc1_ = 3 + "rd";
        break;
      default:
        _loc1_ = this._index + "th";
    }
    return _loc1_;
  }

  __itemClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!this._isSelect) {
      this.isSelect = true;
    }
  }

  __itemMouseOutHandler(param1: MouseEvent): void {
    if (this._isSelect) {
      return;
    }
    this._itemBgAsset.visible = false;
  }

  __itemMouseOverHandler(param1: MouseEvent): void {
    this._itemBgAsset.visible = true;
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__itemClickHandler"));
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemMouseOverHandler"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemMouseOutHandler"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__offerChange"));
  }

  __offerChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("isVip")) {
      this.upView();
    }
  }

  init(): void {
    this.graphics.beginFill(0, 0);
    this.graphics.drawRect(0, 0, 495, 30);
    this.graphics.endFill();
    this.buttonMode = true;
    this._itemBgAsset = ComponentFactory.Instance.creat("asset.Toffilist.itemBgAsset");
    this._itemBgAsset.visible = false;
    this.addChild(this._itemBgAsset);
    this._badge = new Badge();
    this._badge.visible = false;
    this.addChild(this._badge);
    PositionUtils.setPos(this._badge, "tofflist.item.badgePos");
    this._level = new LevelIcon();
    this._level.setSize(LevelIcon.SIZE_SMALL);
    this.addChild(this._level);
    this._level.visible = false;
    this._topThreeRink = ComponentFactory.Instance.creat("toffilist.topThreeRink");
    this.addChild(this._topThreeRink);
    this._topThreeRink.visible = false;
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__itemClickHandler"));
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemMouseOverHandler"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemMouseOutHandler"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__offerChange"));
  }

  upView(): void {
    var _loc1_: DisplayObject = null;
    var _loc2_: number = 0;
    var _loc4_: TextFormat = null;
    var _loc5_: TextFormat = null;
    var _loc3_: number = uint(this._resourceArr.length);
    _loc2_ = 0;
    while (_loc2_ < _loc3_) {
      _loc1_ = this._resourceArr[_loc2_].dis;
      $dset(_loc1_, "text", "");
      _loc1_.visible = false;
      _loc2_++;
    }
    $dset(this._resourceArr[0].dis, "text", this.NO_ID);
    switch (TofflistModel.firstMenuType) {
      case TofflistStairMenu.PERSONAL:
        $dset(this._resourceArr[1].dis, "text", this._info.NickName);
        switch (TofflistModel.secondMenuType) {
          case TofflistTwoGradeMenu.BATTLE:
            this.updateStyleXY(0);
            switch (TofflistModel.thirdMenuType) {
              case TofflistThirdClassMenu.TOTAL:
                $dset(this._resourceArr[2].dis, "text", this._info.FightPower);
            }
            break;
          case TofflistTwoGradeMenu.LEVEL:
            this.updateStyleXY(1);
            if (this._vipName) {
              this._vipName.x = this._resourceArr[1].dis.x - this._vipName.width / 2;
            }
            this._level.x = 286;
            this._level.y = 5;
            this._level.setInfo(this._info.Grade, this._info.Repute, this._info.WinCount, this._info.TotalCount, this._info.FightPower, this._info.Offer, true, false);
            this._level.visible = true;
            switch (TofflistModel.thirdMenuType) {
              case TofflistThirdClassMenu.DAY:
                $dset(this._resourceArr[2].dis, "text", this._info.AddDayGP);
                break;
              case TofflistThirdClassMenu.WEEK:
                $dset(this._resourceArr[2].dis, "text", this._info.AddWeekGP);
                break;
              case TofflistThirdClassMenu.TOTAL:
                $dset(this._resourceArr[2].dis, "text", this._info.GP);
            }
            break;
          case TofflistTwoGradeMenu.ACHIEVEMENTPOINT:
            this.updateStyleXY(2);
            switch (TofflistModel.thirdMenuType) {
              case TofflistThirdClassMenu.DAY:
                $dset(this._resourceArr[2].dis, "text", this._info.AddDayAchievementPoint);
                break;
              case TofflistThirdClassMenu.WEEK:
                $dset(this._resourceArr[2].dis, "text", this._info.AddWeekAchievementPoint);
                break;
              case TofflistThirdClassMenu.TOTAL:
                $dset(this._resourceArr[2].dis, "text", this._info.AchievementPoint);
            }
            break;
          case TofflistTwoGradeMenu.CHARM:
            this.updateStyleXY(3);
            switch (TofflistModel.thirdMenuType) {
              case TofflistThirdClassMenu.DAY:
                $dset(this._resourceArr[2].dis, "text", this._info.AddDayGiftGp);
                $dset(this._resourceArr[3].dis, "text", this._info.GiftLevel);
                break;
              case TofflistThirdClassMenu.WEEK:
                $dset(this._resourceArr[2].dis, "text", this._info.AddWeekGiftGp);
                $dset(this._resourceArr[3].dis, "text", this._info.GiftLevel);
                break;
              case TofflistThirdClassMenu.TOTAL:
                $dset(this._resourceArr[2].dis, "text", this._info.GiftGp);
                $dset(this._resourceArr[3].dis, "text", this._info.GiftLevel);
            }
            break;
          case TofflistTwoGradeMenu.MATCHES:
            this.updateStyleXY(4);
            switch (TofflistModel.thirdMenuType) {
              case TofflistThirdClassMenu.WEEK:
                $dset(this._resourceArr[2].dis, "text", this._info.AddWeekLeagueScore);
            }
        }
        if (this._info.IsVIP) {
          if (this._vipName) {
            ObjectUtils.disposeObject(this._vipName);
          }
          this._vipName = VipController.instance.getVipNameTxt(1, this._info.typeVIP);
          _loc4_ = new TextFormat();
          _loc4_.align = "center";
          _loc4_.bold = true;
          this._vipName.textField.defaultTextFormat = _loc4_;
          this._vipName.textSize = 16;
          this._vipName.textField.width = Number(this._resourceArr[1].dis.width);
          this._vipName.x = Number(this._resourceArr[1].dis.x);
          this._vipName.y = Number(this._resourceArr[1].dis.y);
          this._vipName.text = this._info.NickName;
          $dset(this._resourceArr[1].dis, "text", "");
          this._resourceArr[1].dis.visible = false;
          this.addChild(this._vipName);
        }
        else if (this._vipName && this._vipName.parent) {
          this._vipName.parent.removeChild(this._vipName);
        }
        break;
      case TofflistStairMenu.CROSS_SERVER_PERSONAL:
        $dset(this._resourceArr[1].dis, "text", this._info.NickName);
        $dset(this._resourceArr[3].dis, "text", !!Boolean(this._info.AreaName) ? this._info.AreaName : "");
        switch (TofflistModel.secondMenuType) {
          case TofflistTwoGradeMenu.BATTLE:
            this.updateStyleXY(9);
            switch (TofflistModel.thirdMenuType) {
              case TofflistThirdClassMenu.TOTAL:
                $dset(this._resourceArr[2].dis, "text", this._info.FightPower);
            }
            break;
          case TofflistTwoGradeMenu.LEVEL:
            this.updateStyleXY(10);
            if (this._vipName) {
              this._vipName.x = this._resourceArr[1].dis.x - this._vipName.width / 2;
            }
            this._level.x = 212;
            this._level.y = 5;
            this._level.setInfo(this._info.Grade, this._info.Repute, this._info.WinCount, this._info.TotalCount, this._info.FightPower, this._info.Offer, true, false);
            this._level.visible = true;
            switch (TofflistModel.thirdMenuType) {
              case TofflistThirdClassMenu.DAY:
                $dset(this._resourceArr[2].dis, "text", this._info.AddDayGP);
                break;
              case TofflistThirdClassMenu.WEEK:
                $dset(this._resourceArr[2].dis, "text", this._info.AddWeekGP);
                break;
              case TofflistThirdClassMenu.TOTAL:
                $dset(this._resourceArr[2].dis, "text", this._info.GP);
            }
            break;
          case TofflistTwoGradeMenu.ACHIEVEMENTPOINT:
            this.updateStyleXY(11);
            switch (TofflistModel.thirdMenuType) {
              case TofflistThirdClassMenu.DAY:
                $dset(this._resourceArr[2].dis, "text", this._info.AddDayAchievementPoint);
                break;
              case TofflistThirdClassMenu.WEEK:
                $dset(this._resourceArr[2].dis, "text", this._info.AddWeekAchievementPoint);
                break;
              case TofflistThirdClassMenu.TOTAL:
                $dset(this._resourceArr[2].dis, "text", this._info.AchievementPoint);
            }
            break;
          case TofflistTwoGradeMenu.CHARM:
            this.updateStyleXY(12);
            switch (TofflistModel.thirdMenuType) {
              case TofflistThirdClassMenu.DAY:
                $dset(this._resourceArr[2].dis, "text", this._info.AddDayGiftGp);
                $dset(this._resourceArr[4].dis, "text", this._info.GiftLevel);
                break;
              case TofflistThirdClassMenu.WEEK:
                $dset(this._resourceArr[2].dis, "text", this._info.AddWeekGiftGp);
                $dset(this._resourceArr[4].dis, "text", this._info.GiftLevel);
                break;
              case TofflistThirdClassMenu.TOTAL:
                $dset(this._resourceArr[2].dis, "text", this._info.GiftGp);
                $dset(this._resourceArr[4].dis, "text", this._info.GiftLevel);
            }
        }
        if (this._info.IsVIP) {
          if (this._vipName) {
            ObjectUtils.disposeObject(this._vipName);
          }
          this._vipName = VipController.instance.getVipNameTxt(1, this._info.typeVIP);
          _loc5_ = new TextFormat();
          _loc5_.align = "center";
          _loc5_.bold = true;
          this._vipName.textField.defaultTextFormat = _loc5_;
          this._vipName.textSize = 16;
          this._vipName.textField.width = Number(this._resourceArr[1].dis.width);
          this._vipName.x = Number(this._resourceArr[1].dis.x);
          this._vipName.y = Number(this._resourceArr[1].dis.y);
          this._vipName.text = this._info.NickName;
          $dset(this._resourceArr[1].dis, "text", "");
          this._resourceArr[1].dis.visible = false;
          this.addChild(this._vipName);
        }
        else if (this._vipName && this._vipName.parent) {
          this._vipName.parent.removeChild(this._vipName);
        }
        break;
      case TofflistStairMenu.CONSORTIA:
        if (!this._consortiaInfo) {
          break;
        }
        this._badge.visible = this._consortiaInfo.BadgeID > 0;
        this._badge.badgeID = this._consortiaInfo.BadgeID;
        $dset(this._resourceArr[1].dis, "text", this._consortiaInfo.ConsortiaName);
        switch (TofflistModel.secondMenuType) {
          case TofflistTwoGradeMenu.BATTLE:
            this.updateStyleXY(5);
            switch (TofflistModel.thirdMenuType) {
              case TofflistThirdClassMenu.TOTAL:
                $dset(this._resourceArr[2].dis, "text", this._consortiaInfo.FightPower);
            }
            break;
          case TofflistTwoGradeMenu.LEVEL:
            this.updateStyleXY(6);
            switch (TofflistModel.thirdMenuType) {
              case TofflistThirdClassMenu.TOTAL:
                $dset(this._resourceArr[2].dis, "text", this._consortiaInfo.LastDayRiches);
                $dset(this._resourceArr[3].dis, "text", this._consortiaInfo.Level);
            }
            break;
          case TofflistTwoGradeMenu.ASSETS:
            this.updateStyleXY(7);
            switch (TofflistModel.thirdMenuType) {
              case TofflistThirdClassMenu.DAY:
                $dset(this._resourceArr[2].dis, "text", this._consortiaInfo.AddDayRiches);
                break;
              case TofflistThirdClassMenu.WEEK:
                $dset(this._resourceArr[2].dis, "text", this._consortiaInfo.AddWeekRiches);
                break;
              case TofflistThirdClassMenu.TOTAL:
                $dset(this._resourceArr[2].dis, "text", this._consortiaInfo.LastDayRiches);
            }
            break;
          case TofflistTwoGradeMenu.CHARM:
            this.updateStyleXY(8);
            switch (TofflistModel.thirdMenuType) {
              case TofflistThirdClassMenu.DAY:
                $dset(this._resourceArr[2].dis, "text", this._consortiaInfo.ConsortiaAddDayGiftGp);
                break;
              case TofflistThirdClassMenu.WEEK:
                $dset(this._resourceArr[2].dis, "text", this._consortiaInfo.ConsortiaAddWeekGiftGp);
                break;
              case TofflistThirdClassMenu.TOTAL:
                $dset(this._resourceArr[2].dis, "text", this._consortiaInfo.ConsortiaGiftGp);
            }
        }
        break;
      case TofflistStairMenu.CROSS_SERVER_CONSORTIA:
        if (!this._consortiaInfo) {
          break;
        }
        this._badge.visible = this._consortiaInfo.BadgeID > 0;
        this._badge.badgeID = this._consortiaInfo.BadgeID;
        $dset(this._resourceArr[1].dis, "text", this._consortiaInfo.ConsortiaName);
        if (this._consortiaInfo.AreaName) {
          $dset(this._resourceArr[3].dis, "text", this._consortiaInfo.AreaName);
        }
        switch (TofflistModel.secondMenuType) {
          case TofflistTwoGradeMenu.BATTLE:
            this.updateStyleXY(13);
            switch (TofflistModel.thirdMenuType) {
              case TofflistThirdClassMenu.TOTAL:
                $dset(this._resourceArr[2].dis, "text", this._consortiaInfo.FightPower);
            }
            break;
          case TofflistTwoGradeMenu.LEVEL:
            this.updateStyleXY(14);
            switch (TofflistModel.thirdMenuType) {
              case TofflistThirdClassMenu.TOTAL:
                $dset(this._resourceArr[2].dis, "text", this._consortiaInfo.LastDayRiches);
                $dset(this._resourceArr[4].dis, "text", this._consortiaInfo.Level);
            }
            break;
          case TofflistTwoGradeMenu.ASSETS:
            this.updateStyleXY(15);
            switch (TofflistModel.thirdMenuType) {
              case TofflistThirdClassMenu.DAY:
                $dset(this._resourceArr[2].dis, "text", this._consortiaInfo.AddDayRiches);
                break;
              case TofflistThirdClassMenu.WEEK:
                $dset(this._resourceArr[2].dis, "text", this._consortiaInfo.AddWeekRiches);
                break;
              case TofflistThirdClassMenu.TOTAL:
                $dset(this._resourceArr[2].dis, "text", this._consortiaInfo.LastDayRiches);
            }
            break;
          case TofflistTwoGradeMenu.CHARM:
            this.updateStyleXY(16);
            switch (TofflistModel.thirdMenuType) {
              case TofflistThirdClassMenu.DAY:
                $dset(this._resourceArr[2].dis, "text", this._consortiaInfo.ConsortiaAddDayGiftGp);
                break;
              case TofflistThirdClassMenu.WEEK:
                $dset(this._resourceArr[2].dis, "text", this._consortiaInfo.ConsortiaAddWeekGiftGp);
                break;
              case TofflistThirdClassMenu.TOTAL:
                $dset(this._resourceArr[2].dis, "text", this._consortiaInfo.ConsortiaGiftGp);
            }
        }
        break;
    }
  }

  get consortiaInfo(): ConsortiaInfo {
    return this._consortiaInfo;
  }

}
$class(TofflistOrderItem, "tofflist.view.TofflistOrderItem", {
  implements: [Disposeable],
  fields(this: TofflistOrderItem) {
    this._consortiaInfo ??= null;
    this._badge ??= null;
    this._index ??= 0;
    this._info ??= null;
    this._isSelect ??= false;
    this._itemBgAsset ??= null;
    this._level ??= null;
    this._vipName ??= null;
    this._topThreeRink ??= null;
    this._resourceArr ??= null;
    this._styleLinkArr ??= null;
  },
  describe: "a:currentText:String:readonly;a:index:int:readwrite;a:info:Object:readwrite;a:isSelect:Boolean:writeonly;a:resourceLink:String:writeonly;a:setAllStyleXY:String:writeonly;a:consortiaInfo:ddt.data::ConsortiaInfo:readonly",
});
