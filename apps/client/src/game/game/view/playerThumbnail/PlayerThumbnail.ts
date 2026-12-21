// Gerado de `game/view/playerThumbnail/PlayerThumbnail.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../../com/pickgliss/ui/core/ITipedDisplay";
import { HeadFigure } from "./HeadFigure";
import { BloodItem } from "./BloodItem";
import { MarriedTip } from "../../../ddt/view/tips/MarriedTip";
import { BitmapManager } from "../../../ddt/manager/BitmapManager";
import { LevelTipInfo } from "../../../ddt/view/tips/LevelTipInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { BasePlayer } from "../../../ddt/data/player/BasePlayer";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { EffectManager } from "../../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../../com/pickgliss/effect/EffectTypes";
import { PetBagController } from "../../../petsBag/controller/PetBagController";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Player } from "../../model/Player";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { IEffect } from "../../../com/pickgliss/effect/IEffect";
import type { BitmapFilter } from "@ddt/flash/filters/BitmapFilter";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { PetTip } from "../../../ddt/view/tips/PetTip";
import type { PetInfo } from "../../../pet/date/PetInfo";
import type { PlayerInfo } from "../../../ddt/data/player/PlayerInfo";
import type { ITip } from "../../../com/pickgliss/ui/tip/ITip";

export class PlayerThumbnail extends Sprite {
  declare _info: Player;
  declare _headFigure: HeadFigure;
  declare _blood: BloodItem;
  declare _bg: Bitmap;
  declare _fore: Bitmap;
  declare _shiner: IEffect;
  declare lightingFilter: BitmapFilter;
  declare _marryTip: MarriedTip;
  declare _dirct: number;
  declare _vip: DisplayObject;
  declare _bitmapMgr: BitmapManager;
  declare _petTip: PetTip;
  declare _isShowTip: boolean;
  declare _levelTipInfo: LevelTipInfo;
  declare _tipDirctions: string;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _tipStyle: string;

  constructor(param1: Player, param2: number, param3: boolean = true) {
    param2 |= 0;
    super();
    $init(this);
    this._info = param1;
    this._dirct = param2;
    this._isShowTip = param3;
    this.init();
    this.initEvents();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.game.smallplayer.back");
    this.addChild(this._bg);
    this._headFigure = new HeadFigure(36, 36, this._info);
    this._headFigure.y = 3;
    this.addChild(this._headFigure);
    this._blood = new BloodItem(this._info.maxBlood);
    this._blood.y = 43;
    this.addChild(this._blood);
    this._fore = ComponentFactory.Instance.creatBitmap("asset.game.smallplayer.fore");
    this._fore.y = 1;
    this._fore.x = 1;
    this.addChild(this._fore);
    if (this._info.playerInfo.typeVIP == BasePlayer.SENIOR_VIP) {
      this._bitmapMgr = BitmapManager.getBitmapMgr(BitmapManager.GameView);
      this._vip = this._bitmapMgr.creatBitmapShape("asset.game.smallplayer.seniorVIP");
      this.addChild(this._vip);
    }
    else if (this._info.playerInfo.typeVIP == BasePlayer.JUNIOR_VIP) {
      this._bitmapMgr = BitmapManager.getBitmapMgr(BitmapManager.GameView);
      this._vip = this._bitmapMgr.creatBitmapShape("asset.game.smallplayer.vip");
      this.addChild(this._vip);
    }
    if (this._dirct == -1) {
      this._headFigure.scaleX = -this._headFigure.scaleX;
      this._headFigure.x = 42;
      if (this._vip) {
        PositionUtils.setPos(this._vip, "asset.game.smallplayer.vipPos1");
      }
    }
    else {
      this._headFigure.x = 4;
      if (this._vip) {
        PositionUtils.setPos(this._vip, "asset.game.smallplayer.vipPos2");
      }
    }
    this._shiner = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this, "asset.gameII.thumbnailShineAsset");
    if (this._info.playerInfo.SpouseName) {
      this._marryTip = new MarriedTip();
      this._marryTip.tipData = { "nickName": this._info.playerInfo.SpouseName, "gender": this._info.playerInfo.Sex };
    }
    var _loc1_: PetInfo = this._info.playerInfo.currentPet;
    if (_loc1_) {
      this._petTip = ComponentFactory.Instance.creatComponentByStylename("core.PetTip");
      this._petTip.tipData = { "petName": _loc1_.Name, "petLevel": _loc1_.Level, "petIconUrl": PetBagController.instance().getPicStrByLv(_loc1_) };
    }
    this.createLevelTip();
    this.buttonMode = true;
    this.setUpLintingFilter();
  }

  get info(): PlayerInfo {
    return this._info.playerInfo;
  }

  get width(): number {
    return this._bg.width;
  }

  get height(): number {
    return this._bg.height;
  }

  createLevelTip(): void {
    if (this._isShowTip) {
      this.tipStyle = "core.SmallPlayerTips";
      this.tipDirctions = "7";
      this.tipGapV = 10;
      this.tipGapH = 10;
    }
    var _loc1_: LevelTipInfo = new LevelTipInfo();
    _loc1_.enableTip = true;
    _loc1_.Battle = this._info.playerInfo.FightPower;
    _loc1_.Level = this._info.playerInfo.Grade;
    _loc1_.Repute = this._info.playerInfo.Repute;
    _loc1_.Total = this._info.playerInfo.TotalCount;
    _loc1_.Win = this._info.playerInfo.WinCount;
    _loc1_.exploit = this._info.playerInfo.Offer;
    _loc1_.team = this._info.team;
    _loc1_.nickName = this._info.playerInfo.NickName;
    this.tipData = _loc1_;
    ShowTipManager.Instance.addTip(this);
  }

  overHandler(param1: MouseEvent): void {
    var _loc2_: ITip = null;
    var _loc3_: ITip = null;
    this.filters = [this.lightingFilter];
    if (this._marryTip && this._isShowTip) {
      this._marryTip.visible = true;
      LayerManager.Instance.addToLayer(this._marryTip, LayerManager.GAME_DYNAMIC_LAYER);
      _loc2_ = ShowTipManager.Instance.getTipInstanceByStylename(this.tipStyle);
      this._marryTip.x = _loc2_.x;
      this._marryTip.y = _loc2_.y + _loc2_.height;
    }
    if (this._petTip && this._isShowTip) {
      this._petTip.visible = true;
      LayerManager.Instance.addToLayer(this._petTip, LayerManager.GAME_DYNAMIC_LAYER);
      _loc3_ = ShowTipManager.Instance.getTipInstanceByStylename(this.tipStyle);
      this._petTip.x = _loc3_.x + _loc3_.width;
      this._petTip.y = _loc3_.y;
    }
  }

  outHandler(param1: MouseEvent): void {
    this.filters = null;
    if (this._marryTip && this._isShowTip) {
      this._marryTip.visible = false;
    }
    if (this._petTip && this._isShowTip) {
      this._petTip.visible = false;
    }
  }

  clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.removeTipTemp();
    this.dispatchEvent(new Event("playerThumbnailEvent"));
  }

  removeTipTemp(): void {
    if (this._marryTip) {
      this._marryTip.visible = false;
    }
    if (this._petTip) {
      this._petTip.visible = false;
    }
    ShowTipManager.Instance.removeTip(this);
    this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "overHandler"));
    this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "outHandler"));
  }

  recoverTip(): void {
    SoundManager.instance.play("008");
    ShowTipManager.Instance.addTip(this);
    this.addEventListener(MouseEvent.ROLL_OVER, $m(this, "overHandler"));
    this.addEventListener(MouseEvent.ROLL_OUT, $m(this, "outHandler"));
  }

  initEvents(): void {
    this._info.addEventListener(LivingEvent.BLOOD_CHANGED, $m(this, "__updateBlood"));
    this._info.addEventListener(LivingEvent.DIE, $m(this, "__die"));
    this._info.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__shineChange"));
    this.addEventListener(MouseEvent.ROLL_OVER, $m(this, "overHandler"));
    this.addEventListener(MouseEvent.ROLL_OUT, $m(this, "outHandler"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "clickHandler"));
  }

  setUpLintingFilter(): void {
    var _loc1_: any[] = new Array();
    _loc1_ = _loc1_.concat([1, 0, 0, 0, 25]);
    _loc1_ = _loc1_.concat([0, 1, 0, 0, 25]);
    _loc1_ = _loc1_.concat([0, 0, 1, 0, 25]);
    _loc1_ = _loc1_.concat([0, 0, 0, 1, 0]);
    this.lightingFilter = new ColorMatrixFilter(_loc1_);
  }

  __shineChange(param1: LivingEvent): void {
    if (this._info && this._info.isAttacking) {
      this._shiner.play();
    }
    else {
      this._shiner.stop();
    }
  }

  set x(param1: number) {
    param1 = +param1;
    super.x = param1;
    this.__shineChange(null);
  }

  set y(param1: number) {
    param1 = +param1;
    super.y = param1;
    this.__shineChange(null);
  }

  __die(param1: LivingEvent): void {
    if (this._headFigure) {
      this._headFigure.gray();
    }
    if (this._blood && this._blood.parent) {
      this._blood.parent.removeChild(this._blood);
    }
  }

  removeEvents(): void {
    if (this._info) {
      this._info.removeEventListener(LivingEvent.BLOOD_CHANGED, $m(this, "__updateBlood"));
      this._info.removeEventListener(LivingEvent.DIE, $m(this, "__die"));
      this._info.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__shineChange"));
    }
    this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "overHandler"));
    this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "outHandler"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "clickHandler"));
  }

  __updateBlood(param1: LivingEvent): void {
    this._blood.setProgress(this._info.blood, this._info.maxBlood);
  }

  dispose(): void {
    this.removeEvents();
    ShowTipManager.Instance.removeTip(this);
    if (this._marryTip && this._marryTip.parent) {
      this._marryTip.parent.removeChild(this._marryTip);
    }
    this._marryTip = null;
    ObjectUtils.disposeObject(this._petTip);
    this._petTip = null;
    EffectManager.Instance.removeEffect(this._shiner);
    this._shiner = null;
    if (this._headFigure) {
      this._headFigure.dispose();
    }
    this._headFigure = null;
    if (this._blood) {
      this._blood.dispose();
    }
    this._blood = null;
    ObjectUtils.disposeObject(this._vip);
    this._vip = null;
    ObjectUtils.disposeObject(this._bitmapMgr);
    this._bitmapMgr = null;
    this.removeChild(this._bg);
    this._bg.bitmapData.dispose();
    this._bg = null;
    if (this._fore) {
      ObjectUtils.disposeObject(this._fore);
      this._fore = null;
    }
    this._info = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get tipData(): any {
    return this._levelTipInfo;
  }

  set tipData(param1: any) {
    this._levelTipInfo = $as(param1, LevelTipInfo);
  }

  get tipDirctions(): string {
    return this._tipDirctions;
  }

  set tipDirctions(param1: string) {
    this._tipDirctions = param1;
  }

  get tipGapH(): number {
    return this._tipGapH;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
    this._tipGapH = param1;
  }

  get tipGapV(): number {
    return this._tipGapV;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
    this._tipGapV = param1;
  }

  get tipStyle(): string {
    return this._tipStyle;
  }

  set tipStyle(param1: string) {
    this._tipStyle = param1;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  set width(value: any) { super.width = value; }
  set height(value: any) { super.height = value; }
  get x(): any { return super.x; }
  get y(): any { return super.y; }
}
$class(PlayerThumbnail, "game.view.playerThumbnail.PlayerThumbnail", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: PlayerThumbnail) {
    this._info ??= null;
    this._headFigure ??= null;
    this._blood ??= null;
    this._bg ??= null;
    this._fore ??= null;
    this._shiner ??= null;
    this.lightingFilter ??= null;
    this._marryTip ??= null;
    this._dirct ??= 0;
    this._vip ??= null;
    this._bitmapMgr ??= null;
    this._petTip ??= null;
    this._isShowTip ??= false;
    this._levelTipInfo ??= null;
    this._tipDirctions ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this._tipStyle ??= null;
  },
  describe: "a:info:ddt.data.player::PlayerInfo:readonly;a:width:Number:readonly;a:height:Number:readonly;a:x:Number:writeonly;a:y:Number:writeonly;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
