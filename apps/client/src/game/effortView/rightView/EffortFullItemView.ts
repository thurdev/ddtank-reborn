// Gerado de `effortView/rightView/EffortFullItemView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { EffortIconView } from "./EffortIconView";
import { AchievementPointView } from "./AchievementPointView";
import { EffortCompleteIconView } from "../completeIcon/EffortCompleteIconView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { EffortManager } from "../../ddt/manager/EffortManager";
import { EffortRewardInfo } from "../../ddt/data/effort/EffortRewardInfo";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import type { EffortInfo } from "../../ddt/data/effort/EffortInfo";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Point } from "@ddt/flash/geom/Point";

export class EffortFullItemView extends Sprite {
  declare _info: EffortInfo;
  declare _isSelect: boolean;
  declare _effortIcon: EffortIconView;
  declare _achievementPointView: AchievementPointView;
  declare _titleText: FilterFrameText;
  declare _detailText: FilterFrameText;
  declare _dateText: FilterFrameText;
  declare _bg: Bitmap;
  declare _effortCompleteIconView: EffortCompleteIconView;

  static readonly ICON_SCALE: number = 0.76;
  static readonly POINTVIEW_SCALE: number = 0.8;

  constructor(param1: EffortInfo = null) {
    var $pre__info: EffortInfo = null;
    $pre__info = param1;
    super(...$pre(new.target, { "_info": $pre__info }, []) as []);
    $init(this);
    this.init();
  }

  init(): void {
    var _loc1_: Point = null;
    var _loc2_: Point = null;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.Effort.EffortFullItemBG");
    this.addChild(this._bg);
    this._titleText = ComponentFactory.Instance.creat("effortView.EffortScaleStrip.EffortFullItemText_01");
    this.addChild(this._titleText);
    this._detailText = ComponentFactory.Instance.creat("effortView.EffortScaleStrip.EffortFullItemText_02");
    this.addChild(this._detailText);
    this._dateText = ComponentFactory.Instance.creat("effortView.EffortScaleStrip.EffortFullItemText_03");
    this.addChild(this._dateText);
    this._effortIcon = new EffortIconView();
    this._effortIcon.x = 5;
    this._effortIcon.y = 2;
    this._effortIcon.scaleX = EffortFullItemView.ICON_SCALE;
    this._effortIcon.scaleY = EffortFullItemView.ICON_SCALE;
    this.addChild(this._effortIcon);
    this._achievementPointView = new AchievementPointView();
    _loc1_ = ComponentFactory.Instance.creatCustomObject("effortView.EffortFullView.EffortIconViewPos_0");
    this._achievementPointView.x = _loc1_.x;
    this._achievementPointView.y = _loc1_.y;
    this._achievementPointView.scaleX = EffortFullItemView.POINTVIEW_SCALE;
    this._achievementPointView.scaleY = EffortFullItemView.POINTVIEW_SCALE;
    this.addChild(this._achievementPointView);
    this._effortCompleteIconView = new EffortCompleteIconView();
    _loc2_ = ComponentFactory.Instance.creatCustomObject("effortView.EffortFullView.EffortIconViewPos_1");
    this._effortCompleteIconView.x = _loc2_.x;
    this._effortCompleteIconView.y = _loc2_.y;
    this._effortCompleteIconView.visible = false;
    this.addChild(this._effortCompleteIconView);
    this.update();
  }

  update(): void {
    var _loc2_: number = 0;
    if (!this._info) {
      return;
    }
    this._titleText.text = this.splitTitle();
    this._titleText.x = this._bg.width / 2 - this._titleText.width / 2;
    this._detailText.text = this._info.Detail;
    this._detailText.x = this._bg.width / 2 - this._detailText.width / 2;
    this._effortIcon.iconUrl = String(this._info.picId);
    this._achievementPointView.value = this._info.AchievementPoint;
    var _loc1_: Date = new Date();
    if (this._info.CompleteStateInfo) {
      _loc1_ = this._info.CompleteStateInfo.CompletedDate;
    }
    if (this._info.CompleteStateInfo && EffortManager.Instance.isSelf) {
      this._dateText.text = String(_loc1_.fullYear) + "/" + String(_loc1_.month + 1) + "/" + String(_loc1_.date);
    }
    else {
      this._dateText.text = "";
    }
    if (this._info.effortRewardArray) {
      _loc2_ = 0;
      while (_loc2_ < this._info.effortRewardArray.length) {
        if (($as(this._info.effortRewardArray[_loc2_], EffortRewardInfo)).RewardType == 1) {
          this._effortCompleteIconView.setInfo(this._info);
          this._effortCompleteIconView.visible = true;
        }
        _loc2_++;
      }
    }
  }

  splitTitle(): string {
    var _loc1_: any[] = [];
    if (this._info) {
      _loc1_ = this._info.Title.split("/");
      if (_loc1_.length > 1 && _loc1_[1] != "") {
        if (PlayerManager.Instance.Self.Sex) {
          return _loc1_[0];
        }
        return _loc1_[1];
      }
      return _loc1_[0];
    }
    return "";
  }

  dispose(): void {
    this._effortIcon.dispose();
    this._effortIcon = null;
    this._achievementPointView.dispose();
    this._achievementPointView = null;
    this._titleText.dispose();
    this._titleText = null;
    this._detailText.dispose();
    this._detailText = null;
    this._dateText.dispose();
    this._dateText = null;
    this._bg.bitmapData.dispose();
    this._bg = null;
    this._effortCompleteIconView.dispose();
    this._effortCompleteIconView = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(EffortFullItemView, "effortView.rightView.EffortFullItemView", {
  implements: [Disposeable],
  fields(this: EffortFullItemView) {
    this._info ??= null;
    this._isSelect ??= false;
    this._effortIcon ??= null;
    this._achievementPointView ??= null;
    this._titleText ??= null;
    this._detailText ??= null;
    this._dateText ??= null;
    this._bg ??= null;
    this._effortCompleteIconView ??= null;
  },
});
