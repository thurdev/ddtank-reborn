// Gerado de `game/view/LeftPlayerCartoonView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Badge } from "../../consortion/view/selfConsortia/Badge";
import { Player } from "../model/Player";
import { RoomPlayerItemPet } from "../../room/view/RoomPlayerItemPet";
import { Point } from "@ddt/flash/geom/Point";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { RoomManager } from "../../room/RoomManager";
import { Event } from "@ddt/flash/events/Event";
import { RoomInfo } from "../../room/model/RoomInfo";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import { LocalPlayer } from "../model/LocalPlayer";
import { GameManager } from "../GameManager";
import { VipController } from "../../vip/VipController";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { TurnedLiving } from "../model/TurnedLiving";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Living } from "../model/Living";
import type { VipLevelIcon } from "../../ddt/view/common/VipLevelIcon";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class LeftPlayerCartoonView extends Sprite {
  declare _movie: MovieClip;
  declare _nickName: FilterFrameText;
  declare _vipName: GradientText;
  declare _zoneName: FilterFrameText;
  declare _honorName: FilterFrameText;
  declare _team: ScaleFrameImage;
  declare _info: Living;
  declare _vipIcon: VipLevelIcon;
  declare _badge: Badge;
  declare _recordInfo: Player;
  declare _body: DisplayObject;
  declare _isClose: boolean;
  declare _roomPlayerItemPet: RoomPlayerItemPet;
  declare _petHeadFrameBg: Bitmap;
  declare _showLightPoint: Point;

  static readonly SHOW_BITMAP_WIDTH: number = 120;
  static readonly SHOW_BITMAP_HEIGHT: number = 200;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  set isClose(param1: boolean) {
    this._isClose = param1;
  }

  initView(): void {
    this._movie = ClassUtils.CreatInstance("asset.game.LeftPlayerCiteAsset");
    this._movie.x = -6;
    this.addChild(this._movie);
    this._team = ComponentFactory.Instance.creatComponentByStylename("asset.game.leftPlayerViewTitle");
    this._movie["leftCite"].addChild(this._team);
    this._nickName = ComponentFactory.Instance.creatComponentByStylename("asset.game.leftPlayerViewNKNTxt");
    this._movie["leftCite"].addChild(this._nickName);
    this._zoneName = ComponentFactory.Instance.creatComponentByStylename("asset.game.leftPlayerViewZNTxt");
    this._movie["leftCite"].addChild(this._zoneName);
    this._honorName = ComponentFactory.Instance.creatComponentByStylename("asset.game.leftPlayerViewHNNTxt");
    this._movie["leftCite"].addChild(this._honorName);
    this._vipIcon = ComponentFactory.Instance.creatCustomObject("asset.game.VipIcon");
    this._movie["leftCite"].addChild(this._vipIcon);
    this._badge = new Badge();
    this._movie.gotoAndStop(1);
    var _loc1_: number = RoomManager.getTurnTimeByType(RoomManager.Instance.current.timeType);
    this.update();
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__frameFunctionHandler"));
  }

  addPet(): void {
    if (RoomManager.Instance.current.type != 5 && RoomManager.Instance.current.type != RoomInfo.ACTIVITY_DUNGEON_ROOM && this._info && this._info.playerInfo && this._info.playerInfo.currentPet && this._info.playerInfo.currentPet.IsEquip) {
      if (!this._roomPlayerItemPet) {
        this._petHeadFrameBg = ComponentFactory.Instance.creatBitmap("asset.ddtroom.playerItem.petHeadFrame2");
        PositionUtils.setPos(this._petHeadFrameBg, "assets.leftPlayerCartoonView.roomPlayerItemPetHeadFramePos");
        this.addChild(this._petHeadFrameBg);
        this._roomPlayerItemPet = new RoomPlayerItemPet(this._petHeadFrameBg.width, this._petHeadFrameBg.height);
        PositionUtils.setPos(this._roomPlayerItemPet, "assets.leftPlayerCartoonView.roomPlayerItemPetPos");
        this.addChild(this._roomPlayerItemPet);
      }
      this._roomPlayerItemPet.updateView(this._info.playerInfo.currentPet);
    }
    else {
      this.removePet();
    }
  }

  removePet(): void {
    if (this._petHeadFrameBg) {
      ObjectUtils.disposeObject(this._petHeadFrameBg);
    }
    this._petHeadFrameBg = null;
    if (this._roomPlayerItemPet) {
      ObjectUtils.disposeObject(this._roomPlayerItemPet);
    }
    this._roomPlayerItemPet = null;
  }

  __frameFunctionHandler(param1: Event): void {
    if (this._movie.currentFrame == 7) {
      this.frameEasingIn();
    }
    if (this._movie.currentFrame == this._movie.totalFrames - 1) {
      this.frameEasingOut();
    }
  }

  set info(param1: Living) {
    this.updateTimerState(false, false);
    var _loc2_: boolean = this._info != null;
    if (this._info != param1) {
      if (this._info) {
        if (this._info.isSelf) {
          this._info.removeEventListener(LivingEvent.BEGIN_SHOOT, $m(this, "__stopCountDown"));
          this._info.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__isAttackingChanged"));
        }
      }
      this._info = param1;
      if (this._info) {
        if (this._info.isSelf && !this._isClose) {
          this._info.addEventListener(LivingEvent.BEGIN_SHOOT, $m(this, "__stopCountDown"));
          this._info.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__isAttackingChanged"));
        }
        else if (this._isClose) {
          this._info.addEventListener(LivingEvent.BEGIN_SHOOT, $m(this, "__stopCountDown"));
          this._info.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__isAttackingChanged"));
        }
      }
    }
    if (_loc2_) {
      this.easingOut();
    }
    else {
      this.easingIn();
    }
  }

  get info(): Living {
    return this._info;
  }

  update(): void {
    if (this._info) {
      this._honorName.text = "";
      if (this._info.isSelf) {
        ($as(this._info, LocalPlayer)).shootTime = 0;
      }
      if (this._info.isPlayer()) {
        if (this._info.playerInfo) {
          if (RoomManager.Instance.current.isCrossZone && this._info.team != GameManager.Instance.Current.selfGamePlayer.team) {
            this._nickName.text = "";
            this._nickName.text = this._info.playerInfo.NickName;
            this._zoneName.text = "<" + ($as(this._info, Player)).zoneName + ">";
          }
          else {
            this._nickName.text = this._info.playerInfo.NickName;
            this._zoneName.text = "";
          }
          if (this._info.playerInfo.showDesignation) {
            this._honorName.text = this._info.playerInfo.showDesignation;
            this._nickName.x = this._honorName.x + this._honorName.width;
          }
          else {
            this._nickName.x = this._honorName.x;
          }
          if (this._info.playerInfo.IsVIP) {
            ObjectUtils.disposeObject(this._vipName);
            this._vipName = VipController.instance.getVipNameTxt(133, this._info.playerInfo.typeVIP);
            this._vipName.x = this._nickName.x;
            this._vipName.y = this._nickName.y;
            this._vipName.text = this._nickName.text;
            this._vipIcon.setInfo(this._info.playerInfo, false);
            this._movie["leftCite"].addChild(this._vipName);
            this._movie["leftCite"].addChild(this._vipIcon);
            DisplayUtils.removeDisplay(this._nickName);
            PositionUtils.setPos(this._badge, "leftPlayerCartoon.BadgePos");
          }
          else {
            this._movie["leftCite"].addChild(this._nickName);
            DisplayUtils.removeDisplay(this._vipName, this._vipIcon);
            PositionUtils.setPos(this._badge, this._vipIcon);
          }
          if (this._roomPlayerItemPet) {
            this._roomPlayerItemPet.visible = true;
          }
          if (this._petHeadFrameBg) {
            this._petHeadFrameBg.visible = true;
          }
        }
        this.addPet();
        if (this._info.playerInfo.badgeID > 0) {
          this._badge.badgeID = this._info.playerInfo.badgeID;
          this._movie["leftCite"].addChild(this._badge);
        }
        else if (this._badge.parent) {
          this._badge.parent.removeChild(this._badge);
        }
        this._info.character.showGun = false;
        this._info.character.setShowLight(true, this._showLightPoint);
        this.setBodyBitmap(this._info.character.getShowBitmapBig(), true);
      }
      else {
        this._nickName.x = this._honorName.x;
        this._nickName.y = this._honorName.y;
        this._nickName.text = this._info.name;
        this._movie["leftCite"].addChild(this._nickName);
        this.setBodyBitmap(this._info.actionMovieBitmap);
        DisplayUtils.removeDisplay(this._vipIcon, this._vipName, this._badge);
        if (this._roomPlayerItemPet) {
          this._roomPlayerItemPet.visible = false;
        }
        if (this._petHeadFrameBg) {
          this._petHeadFrameBg.visible = false;
        }
      }
      this._team.setFrame(this._info.team);
    }
    else {
      this.setBodyBitmap(null);
      this._nickName.text = "";
      DisplayUtils.removeDisplay(this._vipIcon, this._vipName, this._badge);
    }
  }

  showHonorName(): void {
    if (this._info.playerInfo.honor == "" || !this._info.playerInfo.honor) {
      this._honorName.text = "";
      this._nickName.x = this._vipName.x = this._honorName.x;
      this._nickName.y = this._vipName.y = this._honorName.y;
    }
    else {
      this._honorName.text = this._info.playerInfo.honor;
      this._nickName.x = this._vipName.x = this._honorName.x + this._honorName.width;
    }
  }

  setBodyBitmap(param1: DisplayObject, param2: boolean = false): void {
    if (this._body != param1) {
      if (this._body && this._body.parent) {
        this._movie["leftCite"].removeChild(this._body);
      }
      this._body = param1;
      if (this._body) {
        if (param2) {
          this._body.scaleX = -1;
          if (this._info.playerInfo.getShowSuits() && this._info.playerInfo.getSuitsType() == 1) {
            this._body.y = -18;
          }
          else {
            this._body.y = -3;
          }
          this._body.x = this._body.width * 0.5 + 65;
        }
        else if (this._body.height > 120) {
          this._body.x = 10;
          this._body.y = 35 - this._body.height + 112;
        }
        else {
          this._body.x = 80 - this._body.width * 0.5;
          this._body.y = 85 - this._body.height * 0.5;
        }
        this._movie["leftCite"].addChildAt(this._body, 1);
      }
    }
  }

  easingIn(): void {
    this.update();
    this._movie.gotoAndPlay(1);
  }

  easingOut(): void {
    this._movie.gotoAndPlay(8);
  }

  frameEasingIn(): void {
    this._movie.stop();
  }

  frameEasingOut(): void {
    if (this._info) {
      this.easingIn();
    }
    else {
      this._movie.stop();
    }
  }

  updateTimerState(param1: boolean, param2: boolean): void {
    if (param1) {
      if (this._info && this._info.isSelf) {}
      if (!param2) {}
    }
  }

  __isAttackingChanged(param1: LivingEvent): void {
    if (($as(this._info, TurnedLiving)).isAttacking) {
      this.updateTimerState(true, true);
      if (this._info.isSelf) {}
    }
    else {
      this.updateTimerState(true, false);
    }
  }

  __stopCountDown(param1: LivingEvent): void {
  }

  __skip(param1: Event = null): void {
    if (this._info && this._info.isSelf) {
      SoundManager.instance.play("008");
      this.skip();
    }
  }

  skip(): void {
    this.updateTimerState(true, false);
    ($as(this._info, LocalPlayer)).skip();
  }

  gameOver(): void {
    this.info = null;
  }

  dispose(): void {
    if (this._info) {
      this._info.removeEventListener(LivingEvent.BEGIN_SHOOT, $m(this, "__stopCountDown"));
      this._info.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__isAttackingChanged"));
    }
    this._info = null;
    if (this._badge) {
      this._badge.dispose();
    }
    this._badge = null;
    if (this._vipIcon) {
      this._vipIcon.dispose();
    }
    this._vipIcon = null;
    this._movie["leftCite"].gotoAndStop(1);
    this.removeChild(this._movie);
    this._movie = null;
    this._showLightPoint = null;
    this._team.dispose();
    this._team = null;
    this._nickName.dispose();
    this._nickName = null;
    if (this._vipName) {
      ObjectUtils.disposeObject(this._vipName);
    }
    this._vipName = null;
    this._zoneName.dispose();
    this._zoneName = null;
    this._honorName.dispose();
    this._honorName = null;
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__frameFunctionHandler"));
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LeftPlayerCartoonView, "game.view.LeftPlayerCartoonView", {
  implements: [Disposeable],
  fields(this: LeftPlayerCartoonView) {
    this._movie ??= null;
    this._nickName ??= null;
    this._vipName ??= null;
    this._zoneName ??= null;
    this._honorName ??= null;
    this._team ??= null;
    this._info ??= null;
    this._vipIcon ??= null;
    this._badge ??= null;
    this._recordInfo ??= null;
    this._body ??= null;
    this._isClose = false;
    this._roomPlayerItemPet ??= null;
    this._petHeadFrameBg ??= null;
    this._showLightPoint ??= null;
    this._showLightPoint = new Point(0, 2);
  },
  describe: "a:isClose:Boolean:writeonly;a:info:game.model::Living:readwrite",
});
