// Gerado de `game/view/tool/PowerStrip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Timer } from "@ddt/flash/utils/Timer";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Shape } from "@ddt/flash/display/Shape";
import { ChangeNumToolTip } from "../../../ddt/view/tips/ChangeNumToolTip";
import { ChangeNumToolTipInfo } from "../../../ddt/view/tips/ChangeNumToolTipInfo";
import { GameManager } from "../../GameManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { NewHandContainer } from "../../../trainer/view/NewHandContainer";
import { ArrowType } from "../../../trainer/data/ArrowType";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { Step } from "../../../trainer/data/Step";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import type { LocalPlayer } from "../../model/LocalPlayer";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Graphics } from "@ddt/flash/display/Graphics";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class PowerStrip extends Sprite {
  declare _self: LocalPlayer;
  declare _timer: Timer;
  declare _bg: Sprite;
  declare _glint: MovieClip;
  declare _smallLight: MovieClip;
  declare _visibleRect: Rectangle;
  declare _maxWidth: number;
  declare _mask: Shape;
  declare _powerStripTip: ChangeNumToolTip;
  declare _powerStripTipInfo: ChangeNumToolTipInfo;
  declare _tipSprite: Sprite;
  declare _powerField: FilterFrameText;
  declare canCount: boolean;
  declare flashLight: MovieClip;

  constructor() {
    super();
    $init(this);
    this._self = GameManager.Instance.Current.selfGamePlayer;
    this._timer = new Timer(400, 1);
    this._timer.stop();
    this._bg = new Sprite();
    this._bg.addChild(ComponentFactory.Instance.creatBitmap("asset.game.energy.back"));
    this.addChild(this._bg);
    this._glint = $as(ClassUtils.CreatInstance("asset.game.powerStripLightAsset"), MovieClip);
    this._glint.y = 4;
    this._smallLight = $as(ClassUtils.CreatInstance("asset.game.powerStripLightAssetII"), MovieClip);
    this._smallLight.y = 2;
    this._smallLight.x = 2;
    this._mask = new Shape();
    var _loc1_: Graphics = this._mask.graphics;
    _loc1_.beginFill(0);
    _loc1_.drawRect(0, 0, this._bg.width, this._bg.height);
    _loc1_.endFill();
    this._mask.x = this._bg.x;
    this._mask.y = this._bg.y;
    this.addChild(this._mask);
    this._bg.mask = this._mask;
    this._tipSprite = new Sprite();
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.game.powerStripAsset");
    this._tipSprite.addChild(_loc2_);
    _loc2_.alpha = 0;
    this.addChild(this._tipSprite);
    this.addDanderStripTip();
    this._powerField = ComponentFactory.Instance.creatComponentByStylename("game.PowerStrip.PowerTxt");
    this.addChild(this._powerField);
    this._powerField.text = String(int(this._self.energy));
    this.initEvents();
  }

  addDanderStripTip(): void {
    this._powerStripTip = new ChangeNumToolTip();
    this._powerStripTipInfo = new ChangeNumToolTipInfo();
    this._powerStripTipInfo.currentTxt = ComponentFactory.Instance.creatComponentByStylename("game.PowerStrip.currentTxt");
    this._powerStripTipInfo.title = LanguageMgr.GetTranslation("tank.game.PowerStrip.energy");
    this._powerStripTipInfo.current = 0;
    this._powerStripTipInfo.total = this._self.maxEnergy;
    this._powerStripTipInfo.content = LanguageMgr.GetTranslation("tank.game.PowerStrip.tip");
    this._powerStripTip.tipData = this._powerStripTipInfo;
    this._powerStripTip.mouseChildren = false;
    this._powerStripTip.mouseEnabled = false;
    this._powerStripTip.x = 710;
    this._powerStripTip.y = 440;
  }

  initEvents(): void {
    this._tipSprite.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__showTip"));
    this._tipSprite.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__hideTip"));
    this._self.addEventListener(LivingEvent.ENERGY_CHANGED, $m(this, "__update"));
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timerComplete"));
  }

  __showTip(param1: MouseEvent): void {
    LayerManager.Instance.addToLayer(this._powerStripTip, LayerManager.STAGE_TOP_LAYER, false);
  }

  __hideTip(param1: MouseEvent): void {
    if (this._powerStripTip.parent) {
      this._powerStripTip.parent.removeChild(this._powerStripTip);
    }
  }

  __update(param1: LivingEvent): void {
    if (this._self.maxEnergy == this._self.energy && this._self.maxEnergy != 0 && this._self.selfInfo.Grade <= 15) {
      this.canCount = true;
      NewHandContainer.Instance.clearArrowByID(ArrowType.POWER_STRIP);
      if (this.flashLight) {
        ObjectUtils.disposeObject(this.flashLight);
        this.flashLight = null;
      }
    }
    this._powerStripTipInfo.current = int(this._self.energy);
    this._powerStripTipInfo.total = this._self.maxEnergy;
    this._powerStripTip.tipData = this._powerStripTipInfo;
    this._powerField.text = String(int(this._self.energy));
    this._mask.width = this._self.energy / this._self.maxEnergy * this._bg.width;
    this._mask.x = this._bg.x + this._bg.width - this._mask.width;
    if (this._self.energy == this._self.maxEnergy) {
      if (this._smallLight.parent) {
        this._smallLight.parent.removeChild(this._smallLight);
      }
      this._bg.addChild(this._glint);
      this._timer.reset();
      this._timer.start();
    }
    else {
      this._bg.addChild(this._smallLight);
    }
    if (this.canCount && this._self.energy <= 85 && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.POWER_STRIP_TIP)) {
      this.canCount = false;
      NewHandContainer.Instance.showArrow(ArrowType.POWER_STRIP, -30, "trainer.powerStripArrowPos", "asset.trainer.txtPowerStrip", "trainer.powerStripTipPos", null, 6000, false);
      this.flashLight = ComponentFactory.Instance.creat("asset.game.powerStrip.flashLight");
      this.addChild(this.flashLight);
      SocketManager.Instance.out.syncWeakStep(Step.POWER_STRIP_TIP);
      if (this.flashLight) {
        ObjectUtils.disposeObject(this.flashLight);
        this.flashLight = null;
      }
    }
  }

  removeEvents(): void {
    this._tipSprite.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__showTip"));
    this._tipSprite.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__hideTip"));
    this._self.removeEventListener(LivingEvent.ENERGY_CHANGED, $m(this, "__update"));
    this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timerComplete"));
  }

  _timerComplete(param1: TimerEvent): void {
    if (this._glint.parent) {
      this._glint.parent.removeChild(this._glint);
    }
  }

  dispose(): void {
    this.removeEvents();
    if (this._timer) {
      this._timer.stop();
      this._timer = null;
    }
    if (this.flashLight) {
      ObjectUtils.disposeObject(this.flashLight);
      this.flashLight = null;
    }
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._glint = null;
    this._smallLight = null;
    this._powerStripTip.dispose();
    this._powerStripTip = null;
    this._powerStripTipInfo = null;
    this._tipSprite = null;
    this._powerField = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PowerStrip, "game.view.tool.PowerStrip", {
  implements: [Disposeable],
  fields(this: PowerStrip) {
    this._self ??= null;
    this._timer ??= null;
    this._bg ??= null;
    this._glint ??= null;
    this._smallLight ??= null;
    this._visibleRect ??= null;
    this._maxWidth ??= 0;
    this._mask ??= null;
    this._powerStripTip ??= null;
    this._powerStripTipInfo ??= null;
    this._tipSprite ??= null;
    this._powerField ??= null;
    this.canCount = false;
    this.flashLight ??= null;
  },
});
