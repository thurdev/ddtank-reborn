// Gerado de `game/view/tool/BloodBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../../com/pickgliss/ui/core/ITipedDisplay";
import { Shape } from "@ddt/flash/display/Shape";
import { ChangeNumToolTipInfo } from "../../../ddt/view/tips/ChangeNumToolTipInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { GameManager } from "../../GameManager";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { TweenLite } from "../../../com/greensock/TweenLite";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class BloodBar extends Sprite {
  declare _HPStripBg: Bitmap;
  declare _HPStrip: Bitmap;
  declare _hpShadow: Bitmap;
  declare _HPTxt: FilterFrameText;
  declare _mask: Shape;
  declare _tipStyle: string;
  declare _tipDirctions: string;
  declare _tipData: any;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _maskH: number;
  declare _info: ChangeNumToolTipInfo;
  declare _localBlood: number;
  declare _blood: number;
  declare _lastBlood: number;
  declare _maxBlood: number;
  declare _tweenTime: number;

  constructor() {
    super();
    $init(this);
    this._HPStrip = ComponentFactory.Instance.creatBitmap("asset.game.blood.SelfBack");
    this.addChild(this._HPStrip);
    this._HPTxt = ComponentFactory.Instance.creatComponentByStylename("asset.toolHPStripTxt");
    this.addChild(this._HPTxt);
    this._mask = new Shape();
    this._mask.graphics.beginFill(0, 1);
    this._mask.graphics.drawRect(0, 0, 10, this._HPStrip.height);
    this._mask.graphics.endFill();
    this.addChild(this._mask);
    this._HPStrip.mask = this._mask;
    this._maskH = this._mask.height;
    this._localBlood = this._blood = this._maxBlood = this._lastBlood = GameManager.Instance.Current.selfGamePlayer.blood;
    this.__update(null);
    this.initTip();
    GameManager.Instance.Current.selfGamePlayer.addEventListener(LivingEvent.BLOOD_CHANGED, $m(this, "__update"));
    GameManager.Instance.Current.selfGamePlayer.addEventListener(LivingEvent.DIE, $m(this, "__update"));
  }

  initTip(): void {
    this.tipStyle = "ddt.view.tips.ChangeNumToolTip";
    this.tipDirctions = "4";
    this.tipGapV = 5;
    this.tipGapH = 5;
    this._info = new ChangeNumToolTipInfo();
    this._info.currentTxt = ComponentFactory.Instance.creatComponentByStylename("game.BloodString.currentTxt");
    this._info.title = LanguageMgr.GetTranslation("tank.game.BloodStrip.HP") + ":";
    this._info.current = GameManager.Instance.Current.selfGamePlayer.maxBlood;
    this._info.total = GameManager.Instance.Current.selfGamePlayer.maxBlood;
    this._info.content = LanguageMgr.GetTranslation("tank.game.BloodStrip.tip");
    this.tipData = this._info;
    ShowTipManager.Instance.addTip(this);
  }

  dispose(): void {
    ShowTipManager.Instance.removeTip(this);
    GameManager.Instance.Current.selfGamePlayer.removeEventListener(LivingEvent.BLOOD_CHANGED, $m(this, "__update"));
    GameManager.Instance.Current.selfGamePlayer.removeEventListener(LivingEvent.DIE, $m(this, "__update"));
    ObjectUtils.disposeObject(this._HPStripBg);
    this._HPStripBg = null;
    ObjectUtils.disposeObject(this._HPStrip);
    this._HPStrip = null;
    ObjectUtils.disposeObject(this._HPTxt);
    this._HPTxt = null;
    (this._tipData as ChangeNumToolTipInfo).currentTxt.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  __update(param1: LivingEvent): void {
    var _loc2_: number = 0;
    if (GameManager.Instance.Current.selfGamePlayer.isLiving) {
      TweenLite.killTweensOf(this);
      this._localBlood = this._blood = GameManager.Instance.Current.selfGamePlayer.blood > 0 ? int(int(GameManager.Instance.Current.selfGamePlayer.blood)) : int(int(0));
      this.drawBlood();
      this._localBlood = this._lastBlood;
      _loc2_ = int(Math.abs(this._blood - this._lastBlood));
      if (this._blood < this._lastBlood) {
        TweenLite.to(this, this._tweenTime * (_loc2_ / this._maxBlood), { "localBlood": this._blood, "onUpdate": $m(this, "drawShodow"), "onComplete": $m(this, "tweenComplete") });
      }
      else {
        TweenLite.to(this, this._tweenTime * (_loc2_ / this._maxBlood), { "localBlood": this._blood, "onUpdate": $m(this, "drawBlood"), "onComplete": $m(this, "tweenComplete") });
      }
    }
  }

  get localBlood(): number {
    return this._localBlood;
  }

  set localBlood(param1: number) {
    param1 |= 0;
    this._lastBlood = this._localBlood = param1;
  }

  drawShodow(): void {
  }

  drawBlood(): void {
    this._HPTxt.text = this._localBlood.toString();
  }

  tweenComplete(): void {
  }

  update(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    if (this._info) {
      if (this._info.current > param1) {}
      this._info.current = param1 < 0 ? int(int(0)) : int(int(param1));
      this.tipData = this._info;
    }
    if (param1 < 0) {
      param1 = 0;
    }
    else if (param1 > param2) {
      param1 = param2;
    }
    this._mask.width = this._HPStrip.width * (param1 / param2);
    this._mask.x = this._HPStrip.width - this._mask.width;
    this._HPTxt.text = String(param1);
  }

  get tipStyle(): string {
    return this._tipStyle;
  }

  get tipData(): any {
    return this._tipData;
  }

  get tipDirctions(): string {
    return this._tipDirctions;
  }

  get tipGapV(): number {
    return this._tipGapV;
  }

  get tipGapH(): number {
    return this._tipGapH;
  }

  set tipStyle(param1: string) {
    this._tipStyle = param1;
  }

  set tipData(param1: any) {
    this._tipData = param1;
  }

  set tipDirctions(param1: string) {
    this._tipDirctions = param1;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
    this._tipGapV = param1;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
    this._tipGapH = param1;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(BloodBar, "game.view.tool.BloodBar", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: BloodBar) {
    this._HPStripBg ??= null;
    this._HPStrip ??= null;
    this._hpShadow ??= null;
    this._HPTxt ??= null;
    this._mask ??= null;
    this._tipStyle ??= null;
    this._tipDirctions ??= null;
    this._tipData ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this._maskH ??= NaN;
    this._info ??= null;
    this._localBlood ??= 0;
    this._blood ??= 0;
    this._lastBlood ??= 0;
    this._maxBlood ??= 0;
    this._tweenTime = 0.6;
  },
  describe: "a:localBlood:int:readwrite;a:tipStyle:String:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapV:int:readwrite;a:tipGapH:int:readwrite",
});
