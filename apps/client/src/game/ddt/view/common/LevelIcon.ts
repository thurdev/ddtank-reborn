// Gerado de `ddt/view/common/LevelIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $keys, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ITipedDisplay } from "../../../com/pickgliss/ui/core/ITipedDisplay";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { LevelTipInfo } from "../tips/LevelTipInfo";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../manager/SoundManager";
import { LevelRewardManager } from "../../../trainer/controller/LevelRewardManager";
import { PlayerManager } from "../../manager/PlayerManager";
import { MathUtils } from "../../../road7th/utils/MathUtils";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { BlendMode } from "@ddt/flash/display/BlendMode";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class LevelIcon extends Sprite {
  declare _isBitmap: boolean;
  declare _level: number;
  declare _levelBitmaps: Dictionary;
  declare _levelEffects: Dictionary;
  declare _levelTipInfo: LevelTipInfo;
  declare _tipDirctions: string;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _tipStyle: string;
  declare _size: number;
  declare _bmContainer: Sprite;

  static readonly MAX_LEVEL: number = 60;
  static readonly MIN_LEVEL: number = 1;
  static readonly SIZE_BIG: number = 0;
  static readonly SIZE_SMALL: number = 1;
  static readonly LEVEL_EFFECT_CLASSPATH: string = "asset.LevelIcon.LevelEffect_";
  static readonly LEVEL_ICON_CLASSPATH: string = "asset.LevelIcon.Level_";

  constructor() {
    super();
    $init(this);
    this._levelBitmaps = new Dictionary();
    this._levelEffects = new Dictionary();
    this._levelTipInfo = new LevelTipInfo();
    this._tipStyle = "core.LevelTips";
    this._tipGapV = 5;
    this._tipGapH = 5;
    this._tipDirctions = "7,6,5";
    this._size = LevelIcon.SIZE_BIG;
    this.mouseChildren = true;
    this.mouseEnabled = false;
    this._bmContainer = new Sprite();
    this._bmContainer.buttonMode = true;
    this.addChild(this._bmContainer);
    ShowTipManager.Instance.addTip(this);
  }

  __click(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    LevelRewardManager.Instance.showFrame(PlayerManager.Instance.Self.Grade);
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    var _loc1_: any = null;
    var _loc2_: Bitmap = null;
    this._bmContainer.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
    ShowTipManager.Instance.removeTip(this);
    this.clearnDisplay();
    for (_loc1_ of $keys(this._levelBitmaps)) {
      _loc2_ = this._levelBitmaps.get(_loc1_);
      _loc2_.bitmapData.dispose();
      this._levelBitmaps.delete(_loc1_);
    }
    this._levelBitmaps = null;
    this._levelEffects = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  setInfo(param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: boolean = true, param8: boolean = true, param9: number = 1): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0; param6 |= 0; param9 |= 0;
    var _loc10_: boolean = this._level != param1;
    this._level = int(MathUtils.getValueInRange(param1, LevelIcon.MIN_LEVEL, LevelIcon.MAX_LEVEL));
    this._isBitmap = param8;
    this._levelTipInfo.Level = this._level;
    this._levelTipInfo.Battle = param5;
    this._levelTipInfo.Win = param3;
    this._levelTipInfo.Repute = param2;
    this._levelTipInfo.Total = param4;
    this._levelTipInfo.exploit = param6;
    this._levelTipInfo.enableTip = param7;
    this._levelTipInfo.team = param9;
    if (_loc10_) {
      this.updateView();
    }
  }

  setSize(param1: number): void {
    param1 |= 0;
    this._size = param1;
    this.updateSize();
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

  allowClick(): void {
    this._bmContainer.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
  }

  addCurrentLevelBitmap(): void {
    this.addChild(this._bmContainer);
    this._bmContainer.addChild(this.creatLevelBitmap(this._level));
  }

  addCurrentLevelEffect(): void {
    var _loc1_: MovieClip = null;
    if (this._isBitmap) {
      return;
    }
    _loc1_ = this.creatLevelEffect(this._level);
    if (_loc1_) {
      _loc1_.mouseEnabled = false;
      _loc1_.mouseChildren = false;
      _loc1_.play();
      if (this._level > 40) {
        _loc1_.blendMode = BlendMode.ADD;
      }
      this.addChild(_loc1_);
    }
  }

  clearnDisplay(): void {
    var _loc1_: MovieClip = null;
    while (this._bmContainer.numChildren > 0) {
      this._bmContainer.removeChildAt(0);
    }
    while (this.numChildren > 0) {
      _loc1_ = $as(this.getChildAt(0), MovieClip);
      if (_loc1_) {
        _loc1_.stop();
      }
      this.removeChildAt(0);
    }
  }

  creatLevelBitmap(param1: number): Bitmap {
    param1 |= 0;
    if (this._levelBitmaps.get(param1)) {
      return this._levelBitmaps.get(param1);
    }
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap(LevelIcon.LEVEL_ICON_CLASSPATH + param1.toString());
    _loc2_.smoothing = true;
    this._levelBitmaps.set(param1, _loc2_);
    return _loc2_;
  }

  creatLevelEffect(param1: number): MovieClip {
    param1 |= 0;
    var _loc2_: number = 0;
    if (MathUtils.isInRange(param1, 10, 20)) {
      _loc2_ = 1;
    }
    if (MathUtils.isInRange(param1, 20, 30)) {
      _loc2_ = 2;
    }
    if (MathUtils.isInRange(param1, 30, 40)) {
      _loc2_ = 3;
    }
    if (MathUtils.isInRange(param1, 40, 50)) {
      _loc2_ = 4;
    }
    if (MathUtils.isInRange(param1, 50, 60)) {
      _loc2_ = 5;
    }
    if (_loc2_ == 0) {
      return null;
    }
    if (this._levelEffects.get(_loc2_)) {
      return this._levelEffects.get(_loc2_);
    }
    var _loc3_: MovieClip = ComponentFactory.Instance.creat(LevelIcon.LEVEL_EFFECT_CLASSPATH + _loc2_.toString());
    _loc3_.stop();
    this._levelEffects.set(_loc2_, _loc3_);
    return _loc3_;
  }

  updateView(): void {
    this.clearnDisplay();
    this.addCurrentLevelBitmap();
    this.addCurrentLevelEffect();
    this.updateSize();
  }

  updateSize(): void {
    if (this._size == LevelIcon.SIZE_SMALL) {
      this.scaleX = this.scaleY = 0.6;
    }
    else if (this._size == LevelIcon.SIZE_BIG) {
      this.scaleX = this.scaleY = 0.75;
    }
  }

}
$class(LevelIcon, "ddt.view.common.LevelIcon", {
  implements: [ITipedDisplay, Disposeable],
  fields(this: LevelIcon) {
    this._isBitmap ??= false;
    this._level ??= 0;
    this._levelBitmaps ??= null;
    this._levelEffects ??= null;
    this._levelTipInfo ??= null;
    this._tipDirctions ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this._tipStyle ??= null;
    this._size ??= 0;
    this._bmContainer ??= null;
  },
  describe: "a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
