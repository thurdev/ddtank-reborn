// Gerado de `game/view/tool/DanderBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../../com/pickgliss/ui/core/ITipedDisplay";
import { Shape } from "@ddt/flash/display/Shape";
import { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import { ChangeNumToolTip } from "../../../ddt/view/tips/ChangeNumToolTip";
import { ChangeNumToolTipInfo } from "../../../ddt/view/tips/ChangeNumToolTipInfo";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { KeyboardManager } from "../../../org/aswing/KeyboardManager";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { KeyStroke } from "../../../org/aswing/KeyStroke";
import { UsePropErrorCode } from "../../../ddt/data/UsePropErrorCode";
import { NewHandContainer } from "../../../trainer/view/NewHandContainer";
import { ArrowType } from "../../../trainer/data/ArrowType";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Player } from "../../model/Player";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { TweenLite } from "../../../com/greensock/TweenLite";
import { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import { ToolPropInfo } from "../../../ddt/view/tips/ToolPropInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { LocalPlayer } from "../../model/LocalPlayer";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class DanderBar extends Sprite {
  declare _back: DisplayObject;
  declare _animateBack: Bitmap;
  declare _self: LocalPlayer;
  declare _maskShape: Shape;
  declare _rate: number;
  declare _animate: MovieClip;
  declare _btn: SimpleBitmapButton;
  declare _skillBtn: Sprite;
  declare _tipHitArea: Sprite;
  declare _localDander: number;
  declare _danderStripTip: ChangeNumToolTip;
  declare _danderStripTipInfo: ChangeNumToolTipInfo;
  declare _bg: DisplayObject;
  declare _localVisible: boolean;
  declare _container: DisplayObjectContainer;
  declare _specialEnabled: boolean;

  static readonly Min: number = 90;
  static readonly Max: number = -180;

  constructor(param1: LocalPlayer, param2: DisplayObjectContainer) {
    super();
    $init(this);
    this._self = param1;
    this._container = param2;
    this.buttonMode = true;
    this.configUI();
    this.addEvent();
    this.setDander();
  }

  addEvent(): void {
    this._self.addEventListener(LivingEvent.DANDER_CHANGED, $m(this, "__danderChanged"));
    this._self.addEventListener(LivingEvent.SPELLKILL_CHANGED, $m(this, "__spellKillChanged"));
    this._self.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__attackingChanged"));
    this._tipHitArea.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this._tipHitArea.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
    KeyboardManager.getInstance().addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"));
  }

  __attackingChanged(param1: LivingEvent): void {
    this.buttonMode = this._self.spellKillEnabled && this._self.isAttacking;
  }

  __keyDown(param1: KeyboardEvent): void {
    if (param1.keyCode == KeyStroke.VK_B.getCode()) {
      this.useSkill();
    }
  }

  useSkill(): void {
    var _loc1_: string = null;
    if (this._specialEnabled && this._localVisible) {
      _loc1_ = this._self.useSpellKill();
      if (_loc1_ == UsePropErrorCode.Done) {
        if (NewHandContainer.Instance.hasArrow(ArrowType.TIP_THREE)) {
          NewHandContainer.Instance.clearArrowByID(ArrowType.TIP_THREE);
        }
        if (NewHandContainer.Instance.hasArrow(ArrowType.TIP_POWER)) {
          NewHandContainer.Instance.clearArrowByID(ArrowType.TIP_POWER);
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("game.view.propContainer.ItemContainer.energy"));
        }
      }
      else if (_loc1_ != UsePropErrorCode.None) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.prop." + _loc1_));
      }
    }
  }

  addDanderStripTip(): void {
    this._danderStripTip = new ChangeNumToolTip();
    this._danderStripTipInfo = new ChangeNumToolTipInfo();
    this._danderStripTipInfo.currentTxt = ComponentFactory.Instance.creatComponentByStylename("game.DanderStrip.currentTxt");
    this._danderStripTipInfo.title = LanguageMgr.GetTranslation("tank.game.danderStripTip.pow") + ":";
    this._danderStripTipInfo.current = 0;
    this._danderStripTipInfo.total = int(Player.TOTAL_DANDER / 2);
    this._danderStripTipInfo.content = LanguageMgr.GetTranslation("tank.game.DanderStrip.tip");
    this._danderStripTip.tipData = this._danderStripTipInfo;
    this._danderStripTip.mouseChildren = false;
    this._danderStripTip.mouseEnabled = false;
    this._danderStripTip.x = 740;
    this._danderStripTip.y = 430;
  }

  __mouseOut(param1: MouseEvent): void {
    if (this._danderStripTip.parent) {
      this._danderStripTip.parent.removeChild(this._danderStripTip);
    }
  }

  __mouseOver(param1: MouseEvent): void {
    LayerManager.Instance.addToLayer(this._danderStripTip, LayerManager.STAGE_TOP_LAYER, false);
  }

  removeEvent(): void {
    this._self.removeEventListener(LivingEvent.DANDER_CHANGED, $m(this, "__danderChanged"));
    this._self.removeEventListener(LivingEvent.SPELLKILL_CHANGED, $m(this, "__spellKillChanged"));
    this._self.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__attackingChanged"));
    this._tipHitArea.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this._tipHitArea.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
    KeyboardManager.getInstance().removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"));
  }

  __spellKillChanged(param1: LivingEvent): void {
    if (this._self.spellKillEnabled) {
      this._animate.visible = true;
      this._animate.gotoAndPlay(1);
    }
    else {
      this._animate.visible = false;
      this._animate.gotoAndStop(1);
    }
  }

  __click(param1: MouseEvent): void {
    this.useSkill();
  }

  __danderChanged(param1: LivingEvent): void {
    this.setDander();
  }

  setDander(): void {
    this._danderStripTipInfo.current = int(this._self.dander / 2);
    this._danderStripTip.tipData = this._danderStripTipInfo;
    TweenLite.killTweensOf(this);
    TweenLite.to(this, 0.3, { "localDander": this._self.dander });
    if (this._self.dander >= Player.TOTAL_DANDER) {
      if (this._self.spellKillEnabled) {
        this._animate.visible = true;
        this._animate.gotoAndPlay(1);
        this.buttonMode = true;
      }
    }
    else {
      this._animate.visible = false;
      this._animate.gotoAndStop(1);
      this.buttonMode = false;
    }
  }

  drawProgress(param1: number): void {
    param1 = +param1;
    var _loc6_: number = NaN;
    var _loc7_: number = NaN;
    var _loc2_: number = int(DanderBar.Min - Math.abs(DanderBar.Max - DanderBar.Min) * param1);
    var _loc3_: Graphics = this._maskShape.graphics;
    _loc3_.clear();
    _loc3_.beginFill(0, 1);
    _loc3_.moveTo(0, 0);
    _loc3_.lineTo(0, 52);
    var _loc5_: number = DanderBar.Min;
    while (_loc5_ >= _loc2_) {
      _loc6_ = 52 * Math.cos(_loc5_ / 180 * Math.PI);
      _loc7_ = 52 * Math.sin(_loc5_ / 180 * Math.PI);
      _loc3_.lineTo(_loc6_, _loc7_);
      _loc5_--;
    }
    _loc3_.lineTo(0, 0);
  }

  configUI(): void {
    var _loc2_: number = 0;
    var _loc1_: Graphics = null;
    _loc2_ = 0;
    var _loc3_: number = 0;
    var _loc4_: number = NaN;
    var _loc5_: number = NaN;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.game.dander.bg");
    this.addChild(this._bg);
    this._back = ComponentFactory.Instance.creat("asset.game.dander.back");
    this._back.x = this._back.y = -1;
    this.addChild(this._back);
    _loc2_ = 52;
    this._tipHitArea = new Sprite();
    _loc1_ = this._tipHitArea.graphics;
    _loc1_.clear();
    _loc1_.beginFill(0, 0);
    _loc1_.moveTo(0, 0);
    _loc1_.lineTo(0, _loc2_);
    _loc3_ = DanderBar.Min;
    while (_loc3_ >= DanderBar.Max) {
      _loc4_ = _loc2_ * Math.cos(_loc3_ / 180 * Math.PI);
      _loc5_ = _loc2_ * Math.sin(_loc3_ / 180 * Math.PI);
      _loc1_.lineTo(_loc4_, _loc5_);
      _loc3_--;
    }
    _loc1_.lineTo(0, 0);
    this._tipHitArea.x = _loc2_;
    this._tipHitArea.y = _loc2_;
    this.addChild(this._tipHitArea);
    this._maskShape = new Shape();
    _loc1_ = this._maskShape.graphics;
    _loc1_.clear();
    _loc1_.beginFill(0, 1);
    _loc1_.moveTo(0, 0);
    _loc1_.lineTo(0, _loc2_);
    _loc3_ = DanderBar.Min;
    while (_loc3_ >= DanderBar.Min) {
      _loc4_ = _loc2_ * Math.cos(_loc3_ / 180 * Math.PI);
      _loc5_ = _loc2_ * Math.sin(_loc3_ / 180 * Math.PI);
      _loc1_.lineTo(_loc4_, _loc5_);
      _loc3_--;
    }
    _loc1_.lineTo(0, 0);
    this._maskShape.x = _loc2_;
    this._maskShape.y = _loc2_;
    this.addChild(this._maskShape);
    this._back.mask = this._maskShape;
    this._animateBack = ComponentFactory.Instance.creatBitmap("asset.game.dander.animate.back");
    this.addChild(this._animateBack);
    this._animate = ComponentFactory.Instance.creat("asset.game.dande.animate");
    this._animate.mouseChildren = this._animate.mouseEnabled = false;
    this._animate.visible = false;
    this._animate.gotoAndStop(1);
    this._animate.x = 34;
    this._animate.y = 33;
    this._animate.scaleX = this._animate.scaleY = 0.8;
    this.addChild(this._animate);
    this._btn = new SimpleBitmapButton();
    this.addChild(this._btn);
    this._btn.x = 39;
    this._btn.y = 40;
    this._btn.mouseChildren = true;
    this._btn.buttonMode = false;
    this._skillBtn = new Sprite();
    this._skillBtn.graphics.beginFill(16777215, 0);
    this._skillBtn.graphics.drawCircle(0, 0, 22);
    this._skillBtn.graphics.endFill();
    this._btn.addChild(this._skillBtn);
    this._btn.tipStyle = "core.ToolPropTips";
    this._btn.tipDirctions = "4";
    this._btn.tipGapV = 30;
    this._btn.tipGapH = 30;
    var _loc6_: ItemTemplateInfo = new ItemTemplateInfo();
    _loc6_.Name = LanguageMgr.GetTranslation("tank.game.ToolStripView.itemTemplateInfo.Name");
    _loc6_.Description = LanguageMgr.GetTranslation("tank.game.ToolStripView.itemTemplateInfo.Description");
    var _loc7_: ToolPropInfo = new ToolPropInfo();
    _loc7_.info = _loc6_;
    _loc7_.showPrice = false;
    _loc7_.showThew = false;
    _loc7_.showCount = false;
    this._btn.tipData = _loc7_;
    this.addDanderStripTip();
  }

  set localDander(param1: number) {
    param1 |= 0;
    this._localDander = param1;
    this.drawProgress(this._localDander / Player.TOTAL_DANDER);
  }

  get localDander(): number {
    return this._localDander;
  }

  setVisible(param1: boolean): void {
    if (this._localVisible != param1) {
      this._localVisible = param1;
      if (this._localVisible) {
        this._container.addChild(this);
      }
      else if (this.parent) {
        this.parent.removeChild(this);
      }
    }
  }

  set specialEnabled(param1: boolean) {
    if (this._specialEnabled != param1) {
      this._specialEnabled = param1;
      if (!this._specialEnabled) {}
      this.mouseEnabled = this._specialEnabled;
    }
  }

  dispose(): void {
    TweenLite.killTweensOf(this);
    this.removeEvent();
    this._self = null;
    this._danderStripTipInfo = null;
    this._back = null;
    this._maskShape = null;
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    if (this._back) {
      ObjectUtils.disposeObject(this._back);
      this._back = null;
    }
    if (this._tipHitArea) {
      ObjectUtils.disposeObject(this._tipHitArea);
      this._tipHitArea = null;
    }
    if (this._animate) {
      this._animate.gotoAndStop(1);
      ObjectUtils.disposeObject(this._animate);
      this._animate = null;
    }
    this._btn = null;
    this._skillBtn = null;
    if (this._danderStripTip) {
      ObjectUtils.disposeObject(this._danderStripTip);
      this._danderStripTip = null;
    }
    if (this._animateBack) {
      ObjectUtils.disposeObject(this._animateBack);
      this._animateBack = null;
    }
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get tipData(): any {
    return null;
  }

  set tipData(param1: any) {
  }

  get tipDirctions(): string {
    return null;
  }

  set tipDirctions(param1: string) {
  }

  get tipGapH(): number {
    return 0;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
  }

  get tipGapV(): number {
    return 0;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
  }

  get tipStyle(): string {
    return null;
  }

  set tipStyle(param1: string) {
  }

  asDisplayObject(): DisplayObject {
    return null;
  }

}
$class(DanderBar, "game.view.tool.DanderBar", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: DanderBar) {
    this._back ??= null;
    this._animateBack ??= null;
    this._self ??= null;
    this._maskShape ??= null;
    this._rate ??= NaN;
    this._animate ??= null;
    this._btn ??= null;
    this._skillBtn ??= null;
    this._tipHitArea ??= null;
    this._localDander ??= 0;
    this._danderStripTip ??= null;
    this._danderStripTipInfo ??= null;
    this._bg ??= null;
    this._localVisible = true;
    this._container ??= null;
    this._specialEnabled = true;
  },
  describe: "a:localDander:int:readwrite;a:specialEnabled:Boolean:writeonly;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
