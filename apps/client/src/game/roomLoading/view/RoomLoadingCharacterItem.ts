// Gerado de `roomLoading/view/RoomLoadingCharacterItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { RoomPlayer } from "../../room/model/RoomPlayer";
import { LevelIcon } from "../../ddt/view/common/LevelIcon";
import { DailyLeagueLevel } from "../../ddt/view/common/DailyLeagueLevel";
import { VipLevelIcon } from "../../ddt/view/common/VipLevelIcon";
import { MarriedIcon } from "../../ddt/view/common/MarriedIcon";
import { Badge } from "../../consortion/view/selfConsortia/Badge";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { RoomPlayerEvent } from "../../room/events/RoomPlayerEvent";
import { VipController } from "../../vip/VipController";
import { TweenMax } from "../../com/greensock/TweenMax";
import { Quint } from "../../com/greensock/easing/Quint";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { RoomManager } from "../../room/RoomManager";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { AcademyIcon } from "../../ddt/view/academyCommon/academyIcon/AcademyIcon";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { Point } from "@ddt/flash/geom/Point";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class RoomLoadingCharacterItem extends Sprite {
  declare _info: RoomPlayer;
  declare _bg: Bitmap;
  declare _nameTxt: FilterFrameText;
  declare _vipName: GradientText;
  declare _loadingTxt: FilterFrameText;
  declare _perecentageTxt: FilterFrameText;
  declare _okTxt: Bitmap;
  declare _levelIcon: LevelIcon;
  declare _legaueLevel: DailyLeagueLevel;
  declare _vipIcon: VipLevelIcon;
  declare _marriedIcon: MarriedIcon;
  declare _academyIcon: AcademyIcon;
  declare _badge: Badge;
  declare _iconContainer: VBox;
  declare _iconPos: Point;
  declare _loadingArr: any[];
  declare _frameSet: number;
  declare _displayMc: MovieClip;
  declare _weapon: DisplayObject;
  declare _index: number;
  declare _animationFinish: boolean;

  constructor(param1: RoomPlayer) {
    super();
    $init(this);
    this._info = param1;
    this.init();
  }

  init(): void {
    if (this._info.team == RoomPlayer.BLUE_TEAM) {
      this._bg = ComponentFactory.Instance.creatBitmap("asset.roomLoading.CharacterBg_Blue");
      this._loadingTxt = ComponentFactory.Instance.creatComponentByStylename("roomLoading.CharacterItemLoadingBlueTxt");
      this._perecentageTxt = ComponentFactory.Instance.creatComponentByStylename("roomLoading.CharacterItemPercentageBlueTxt");
    }
    else {
      this._bg = ComponentFactory.Instance.creatBitmap("asset.roomLoading.CharacterBg_Red");
      this._loadingTxt = ComponentFactory.Instance.creatComponentByStylename("roomLoading.CharacterItemLoadingRedTxt");
      this._perecentageTxt = ComponentFactory.Instance.creatComponentByStylename("roomLoading.CharacterItemPercentageRedTxt");
    }
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("roomLoading.CharacterItemNameTxt");
    this._frameSet = 0;
    this._nameTxt.text = this._info.playerInfo.NickName;
    this._loadingArr = ["loading.", "loading..", "loading..."];
    this._loadingTxt.text = this._loadingArr[0];
    this._perecentageTxt.text = "0%";
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__runLoading"));
    this._info.addEventListener(RoomPlayerEvent.PROGRESS_CHANGE, $m(this, "__onProgress"));
    this._displayMc = ComponentFactory.Instance.creat("asset.roomloading.displayMC");
    this._displayMc.addEventListener("appeared", $m(this, "__onAppeared"));
    this.addChild(this._displayMc);
    this._displayMc.scaleX = this._info.team == RoomPlayer.BLUE_TEAM ? Number(Number(1)) : Number(Number(-1));
    this._displayMc["character"].addChild(this._info.character);
    this.addChild(this._bg);
    this.addChild(this._info.character);
    this._info.character.stopAnimation();
    this.addChild(this._loadingTxt);
    this.addChild(this._perecentageTxt);
    if (this._info.playerInfo.IsVIP) {
      this._vipName = VipController.instance.getVipNameTxt(this._nameTxt.width, this._info.playerInfo.typeVIP);
      this._vipName.x = this._nameTxt.x;
      this._vipName.y = this._nameTxt.y;
      this._vipName.text = this._nameTxt.text;
      this.addChild(this._vipName);
    }
    else {
      this.addChild(this._nameTxt);
    }
    this._iconContainer = ComponentFactory.Instance.creatComponentByStylename("asset.roomLoadingPlayerItem.iconContainer");
    this.addChild(this._iconContainer);
    this.initIcons();
  }

  __runLoading(param1: Event): void {
    ++this._frameSet;
    // if(this._frameSet % 30 == 0)
    // {
    //    this._loadingArr = this._loadingArr.concat(["loading.","loading..","loading..."]);
    // }
    // if(this._frameSet % 10 == 0)
    // {
    //    this._loadingTxt.text = this._loadingArr[int(this._frameSet / 10)];
    // }
    if (this._frameSet % 10 == 0) {
      this._loadingTxt.text = this._loadingArr[int(this._frameSet / 10 % 3)];
    }
    this._perecentageTxt.text = String(int(this._info.progress)) + "%";
  }

  get displayMc(): DisplayObject {
    return this._displayMc;
  }

  appear(param1: string): void {
    this._displayMc.gotoAndPlay("appear" + param1);
  }

  disappear(param1: string): void {
    this._displayMc.gotoAndPlay("disappear" + param1);
  }

  get index(): number {
    return this._index;
  }

  set index(param1: number) {
    param1 |= 0;
    this._index = param1;
  }

  __onProgress(param1: RoomPlayerEvent): void {
    var _loc2_: Point = null;
    this._perecentageTxt.text = String(int(this._info.progress)) + "%";
    if (this._info.progress > 99) {
      this._okTxt = ComponentFactory.Instance.creatBitmap("asset.roomLoading.LoadingOK");
      _loc2_ = ComponentFactory.Instance.creatCustomObject("asset.roomLoading.LoadingOKStartPos");
      TweenMax.from(this._okTxt, 0.5, { "alpha": 0, "scaleX": 2, "scaleY": 2, "x": _loc2_.x, "y": _loc2_.y, "ease": $m(Quint, "easeIn"), "onStart": $m(this, "finishTxt") });
      this.addChild(this._okTxt);
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "__runLoading"));
      this._info.removeEventListener(RoomPlayerEvent.PROGRESS_CHANGE, $m(this, "__onProgress"));
    }
  }

  finishTxt(): void {
    this._perecentageTxt.text = "100%";
    this.removeTxt();
  }

  removeTxt(): void {
    if (this._perecentageTxt) {
      this._perecentageTxt.parent.removeChild(this._perecentageTxt);
    }
    if (this._loadingTxt.parent) {
      this._loadingTxt.parent.removeChild(this._loadingTxt);
    }
  }

  initIcons(): void {
    this._iconPos = ComponentFactory.Instance.creatCustomObject("roomLoading.CharacterItemIconStartPos");
    this._levelIcon = new LevelIcon();
    this._levelIcon.setInfo(this._info.playerInfo.Grade, this._info.playerInfo.Repute, this._info.playerInfo.WinCount, this._info.playerInfo.TotalCount, this._info.playerInfo.FightPower, this._info.playerInfo.Offer, true, true, this._info.team);
    PositionUtils.setPos(this._levelIcon, this._iconPos);
    this.addChild(this._levelIcon);
    if (RoomManager.Instance.current.isLeagueRoom) {
      this._legaueLevel = new DailyLeagueLevel();
      this._legaueLevel.size = DailyLeagueLevel.SIZE_SMALL;
      this._legaueLevel.leagueFirst = this._info.playerInfo.DailyLeagueFirst;
      this._legaueLevel.score = int(this._info.playerInfo.DailyLeagueLastScore);
      this._legaueLevel.tipData = this._levelIcon.tipData;
      this._legaueLevel.tipDirctions = this._levelIcon.tipDirctions;
      this._legaueLevel.tipGapH = this._levelIcon.tipGapH;
      this._legaueLevel.tipGapV = this._levelIcon.tipGapV;
      this._legaueLevel.tipStyle = this._levelIcon.tipStyle;
      PositionUtils.setPos(this._legaueLevel, this._iconPos);
      this.addChild(this._legaueLevel);
      this._legaueLevel.x -= 3;
      ShowTipManager.Instance.addTip(this._legaueLevel);
      ObjectUtils.disposeObject(this._levelIcon);
    }
    this._iconPos.y += 30;
    this._iconPos.x += 3;
    this._vipIcon = new VipLevelIcon();
    if (this._info.playerInfo.ID == PlayerManager.Instance.Self.ID || this._info.playerInfo.IsVIP) {
      this._vipIcon = new VipLevelIcon();
      this._vipIcon.setInfo(this._info.playerInfo);
      this._vipIcon.filters = !this._info.playerInfo.IsVIP ? ComponentFactory.Instance.creatFilters("grayFilter") : null;
      this._iconContainer.addChild(this._vipIcon);
    }
    this._marriedIcon = new MarriedIcon();
    if (this._info.playerInfo.SpouseID > 0) {
      this._marriedIcon = ComponentFactory.Instance.creatCustomObject("roomLoading.CharacterMarriedIcon");
      this._marriedIcon.tipData = { "nickName": this._info.playerInfo.SpouseName, "gender": this._info.playerInfo.Sex };
      this._iconContainer.addChild(this._marriedIcon);
      this._iconPos.y += 30;
    }
    if (this._info.playerInfo.shouldShowAcademyIcon()) {
      this._academyIcon = ComponentFactory.Instance.creatCustomObject("roomLoading.CharacterAcademyIcon");
      this._academyIcon.tipData = this._info.playerInfo;
      this._iconContainer.addChild(this._academyIcon);
    }
    if (this._info.playerInfo.ConsortiaID > 0 && this._info.playerInfo.badgeID > 0) {
      this._badge = new Badge();
      this._badge.badgeID = this._info.playerInfo.badgeID;
      this._badge.showTip = true;
      this._badge.tipData = this._info.playerInfo.ConsortiaName;
      this._iconContainer.addChild(this._badge);
    }
  }

  get info(): RoomPlayer {
    return this._info;
  }

  get height(): number {
    return this._bg.height;
  }

  __onAppeared(param1: Event): void {
    this._animationFinish = true;
  }

  get isAnimationFinished(): boolean {
    return this._animationFinish;
  }

  dispose(): void {
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__runLoading"));
    this._info.removeEventListener(RoomPlayerEvent.PROGRESS_CHANGE, $m(this, "__onProgress"));
    if (this._info.character && this._info.character.parent) {
      this._info.character.parent.removeChild(this._info.character);
    }
    TweenMax.killTweensOf(this._okTxt);
    if (this._displayMc) {
      this._displayMc.removeEventListener("appeared", $m(this, "__onAppeared"));
    }
    ObjectUtils.disposeObject(this._displayMc);
    this._displayMc = null;
    ObjectUtils.disposeObject(this._bg);
    ObjectUtils.disposeObject(this._nameTxt);
    ObjectUtils.disposeObject(this._vipName);
    ObjectUtils.disposeObject(this._loadingTxt);
    ObjectUtils.disposeObject(this._perecentageTxt);
    ObjectUtils.disposeObject(this._okTxt);
    ObjectUtils.disposeObject(this._levelIcon);
    if (this._legaueLevel) {
      ObjectUtils.disposeObject(this._legaueLevel);
      ShowTipManager.Instance.removeTip(this._legaueLevel);
    }
    ObjectUtils.disposeObject(this._vipIcon);
    ObjectUtils.disposeObject(this._marriedIcon);
    ObjectUtils.disposeObject(this._academyIcon);
    ObjectUtils.disposeObject(this._badge);
    ObjectUtils.disposeObject(this._iconContainer);
    this._info = null;
    this._bg = null;
    this._nameTxt = null;
    this._vipName = null;
    this._loadingTxt = null;
    this._perecentageTxt = null;
    this._okTxt = null;
    this._levelIcon = null;
    this._legaueLevel = null;
    this._vipIcon = null;
    this._marriedIcon = null;
    this._academyIcon = null;
    this._iconPos = null;
    this._loadingArr = null;
    this._badge = null;
    this._iconContainer = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(RoomLoadingCharacterItem, "roomLoading.view.RoomLoadingCharacterItem", {
  implements: [Disposeable],
  fields(this: RoomLoadingCharacterItem) {
    this._info ??= null;
    this._bg ??= null;
    this._nameTxt ??= null;
    this._vipName ??= null;
    this._loadingTxt ??= null;
    this._perecentageTxt ??= null;
    this._okTxt ??= null;
    this._levelIcon ??= null;
    this._legaueLevel ??= null;
    this._vipIcon ??= null;
    this._marriedIcon ??= null;
    this._academyIcon ??= null;
    this._badge ??= null;
    this._iconContainer ??= null;
    this._iconPos ??= null;
    this._loadingArr ??= null;
    this._frameSet ??= 0;
    this._displayMc ??= null;
    this._weapon ??= null;
    this._index = 1;
    this._animationFinish = false;
  },
  describe: "a:displayMc:flash.display::DisplayObject:readonly;a:index:int:readwrite;a:info:room.model::RoomPlayer:readonly;a:height:Number:readonly;a:isAnimationFinished:Boolean:readonly",
});
