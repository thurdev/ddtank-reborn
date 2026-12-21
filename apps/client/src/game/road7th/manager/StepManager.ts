// Gerado de `road7th/manager/StepManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { KeyManager } from "./KeyManager";
import { Box } from "../game/model/Box";
import { EquipType } from "../data/EquipType";
import { GameManager } from "./GameManager";
import { PromptManager } from "../game/view/prompt/PromptManager";
import { LivingEvent } from "../events/LivingEvent";
import { SoundManager } from "./SoundManager";
import { ClassUtils } from "../utils/ClassUtils";
import { GameCharacter } from "../game/object/GameCharacter";
import { Trainer } from "../Trainer";
import { AutoPropEffect } from "../game/view/AutoPropEffect";
import { Point } from "@ddt/flash/geom/Point";
import { GameState } from "../data/GameState";
import { SelfMarkManager } from "../game/view/countDown/SelfMarkManager";
import { Sprite } from "@ddt/flash/display/Sprite";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LayerManager } from "./LayerManager";
import { LayerType } from "../display/LayerType";
import { Event } from "@ddt/flash/events/Event";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import { setTimeout } from "@ddt/flash/utils/functions";
import type { TrainGame } from "../game/TrainGame";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class StepManager {
  declare STEPI: string;
  declare STEPII: string;
  declare STEPIII: string;
  declare STEPIV: string;
  declare STEPV: string;
  declare STEPVI: string;
  declare _nowStep: string;
  declare _gameView: TrainGame;
  declare _trainGameOver: Function;
  declare _toolForPick: MovieClip;
  declare _overPick: MovieClip;
  declare _glow: MovieClip;
  declare _btEff: Bitmap;
  declare _localLock: boolean;

  static _instance: StepManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): StepManager {
    var _loc1_: any = StepManager._instance || new StepManager();
    StepManager._instance = StepManager._instance || new StepManager();
    return _loc1_;
  }

  gotoStep(str: string): void {
    switch (str) {
      case this.STEPI:
        this._doStepI();
        break;
      case this.STEPII:
        this._doStepII();
        break;
      case this.STEPIII:
        this._doStepIII();
        break;
      case this.STEPIV:
        this._doStepIV();
        break;
      case this.STEPV:
        this._doStepV();
        break;
      case this.STEPVI:
        this._doStepVI();
    }
  }

  get nowStep(): string {
    return this._nowStep;
  }

  set nowStep(value: string) {
    this._nowStep = value;
  }

  set gameView(obj: TrainGame) {
    this._gameView = obj;
  }

  get localLock(): boolean {
    return this._localLock;
  }

  set localLock(value: boolean) {
    if (this._localLock == value) {
      return;
    }
    this._localLock = value;
  }

  _doStepI(): void {
    this._nowStep = this.STEPI;
    this._gameView.setEnergyViewVis(false);
    KeyManager.Instance.lockKeyNum(KeyManager.VK_SPACE);
    var box: Box = new Box();
    box.name = EquipType.Weapon;
    box.x = 705;
    box.y = 539;
    box.className = "road7th.game.view.goods.TrainerWeapon";
    GameManager.Instance.addBox(box);
    this._gameView.addChild(PromptManager.Instance.build(PromptManager.Instance.SHOW_MOVETO_LEFT));
    GameManager.Instance.Current.selfGamePlayer.addEventListener(LivingEvent.PosChanged, $m(this, "_posHit"));
    this._gameView.selfPlayer.info.direction = -1;
  }

  _posHit(e: LivingEvent = null): void {
    var eatWeapon: any = null;
    if (Math.abs(GameManager.Instance.Current.selfGamePlayer.pos.x - GameManager.Instance.Current.getbox(EquipType.Weapon).x) < 65) {
      GameManager.Instance.pick(EquipType.Weapon, GameManager.Instance.Current.selfGamePlayer);
      GameManager.Instance.Current.selfGamePlayer.removeEventListener(LivingEvent.PosChanged, $m(this, "_posHit"));
      PromptManager.Instance.disposeByID(PromptManager.Instance.SHOW_MOVETO_LEFT);
      SoundManager.instance.play("039");
      eatWeapon = ClassUtils.CreatInstance("asset.game.ghostPcikPropAsset");
      eatWeapon.addFrameScript(12, $m(this, "headWeaponEffect"));
      eatWeapon.y = -10;
      this._gameView.selfPlayer.addChild(eatWeapon);
      this._gameView.selfPlayer.doAction(GameCharacter.HANDCLIP);
      this._doStepII();
    }
  }

  _doStepII(): void {
    this._nowStep = this.STEPII;
    this._gameView.setEnergyViewVis(false);
    var box: Box = new Box();
    box.name = EquipType.Hat;
    box.x = 868;
    box.y = 539;
    box.className = "road7th.game.view.goods.TrainerEquip";
    GameManager.Instance.addBox(box);
    this._gameView.addChild(PromptManager.Instance.build(PromptManager.Instance.SHOW_MOVETO_RIGHT));
    GameManager.Instance.Current.selfGamePlayer.addEventListener(LivingEvent.PosChanged, $m(this, "_posHitII"));
  }

  _posHitII(e: LivingEvent = null): void {
    var eatWeapon: any = null;
    if (Math.abs(GameManager.Instance.Current.selfGamePlayer.pos.x - GameManager.Instance.Current.getbox(EquipType.Hat).x) < 10) {
      KeyManager.Instance.lockAllKey();
      GameManager.Instance.pick(EquipType.Hat, GameManager.Instance.Current.selfGamePlayer);
      GameManager.Instance.Current.selfGamePlayer.removeEventListener(LivingEvent.PosChanged, $m(this, "_posHitII"));
      PromptManager.Instance.disposeByID(PromptManager.Instance.SHOW_MOVETO_RIGHT);
      SoundManager.instance.play("039");
      eatWeapon = ClassUtils.CreatInstance("asset.game.ghostPcikPropAsset");
      eatWeapon.addFrameScript(12, $m(this, "headEquipEffect"));
      eatWeapon.y = -10;
      this._gameView.selfPlayer.addChild(eatWeapon);
      this._gameView.selfPlayer.doAction(GameCharacter.HANDCLIP);
      this._doStepIII();
    }
  }

  headWeaponEffect(): void {
    var bitmap: Bitmap = new Bitmap(ClassUtils.CreatInstance("asset.trainer.TrainerWeaponIcon"));
    bitmap.smoothing = true;
    this.headEffect(bitmap);
  }

  headEquipEffect(): void {
    var str: string = Trainer.self.sex == "male" ? "asset.trainer.TrainerManEquipIcon" : "asset.trainer.TrainerWomanEquipIcon";
    var bitmap: Bitmap = new Bitmap(ClassUtils.CreatInstance(str));
    bitmap.smoothing = true;
    this.headEffect(bitmap);
  }

  headEffect(movie: DisplayObject): void {
    var head: AutoPropEffect = new AutoPropEffect(movie);
    head.x = -5;
    head.y = -140;
    movie.width = 62;
    movie.height = 62;
    this._gameView.selfPlayer.addChild(head);
  }

  _doStepIII(): void {
    this._nowStep = this.STEPIII;
    PromptManager.Instance.show(PromptManager.Instance.SHOW_MISSION_COMPLETE, true, null, $m(this, "_showCompleteOverIII"));
    this._gameView.setEnergyViewVis(true);
  }

  _showCompleteOverIII(): void {
    PromptManager.Instance.show(PromptManager.Instance.SHOW_MISSION_KILLBOGU, true, new Point(0, -50), $m(this, "_showInfoOverIII"));
    GameManager.Instance.addLiving("galinha rosa", new Point(1249, 640));
  }

  _showInfoOverIII(): void {
    this._gameView.addChild(PromptManager.Instance.build(PromptManager.Instance.SHOW_HOWTO_KILLBOGU_I));
    KeyManager.Instance.openAllKey();
    KeyManager.Instance.lockKeyNum(KeyManager.VK_A);
    KeyManager.Instance.lockKeyNum(KeyManager.VK_D);
    KeyManager.Instance.lockKeyNum(KeyManager.VK_LEFT);
    KeyManager.Instance.lockKeyNum(KeyManager.VK_RIGHT);
    GameManager.Instance.Current.state = GameState.Fight;
    GameManager.Instance.nextTurn();
  }

  _doStepIV(): void {
    this.localLock = true;
    KeyManager.Instance.openUnlockKey();
    KeyManager.Instance.lockKeyNum(KeyManager.VK_SPACE);
    KeyManager.Instance.openKeyNum(KeyManager.VK_A);
    KeyManager.Instance.openKeyNum(KeyManager.VK_D);
    KeyManager.Instance.openKeyNum(KeyManager.VK_LEFT);
    KeyManager.Instance.openKeyNum(KeyManager.VK_RIGHT);
    this._nowStep = this.STEPIV;
    PromptManager.Instance.show(PromptManager.Instance.SHOW_MISSION_COMPLETE, true, null);
  }

  _doStepV(): void {
    this._nowStep = this.STEPV;
    PromptManager.Instance.disposeByID(PromptManager.Instance.SHOW_HOWTO_KILLBOGU_I);
    GameManager.Instance.addLiving("galinha rosa", new Point(150, 644));
  }

  boduSpeakII(): void {
    this._gameView.addChild(PromptManager.Instance.build(PromptManager.Instance.SHOW_BOGU_SPEAK_II, true, new Point(150, 365), $m(this, "_boguSpeakIIOver")));
  }

  _boguSpeakIIOver(): void {
    this._gameView.addChild(PromptManager.Instance.build(PromptManager.Instance.SHOW_HOWTO_KILLBOGU_II));
    GameManager.Instance.Current.selfGamePlayer.focus = false;
    GameManager.Instance.nextTurn();
    this.localLock = false;
  }

  _doStepVI(): void {
    PromptManager.Instance.show(PromptManager.Instance.SHOW_MISSION_COMPLETE, true, null);
    PromptManager.Instance.disposeByID(PromptManager.Instance.SHOW_HOWTO_KILLBOGU_II);
    this.creatToolForPick();
    SelfMarkManager.instance.canDo = false;
  }

  creatToolForPick(): void {
    var pos: Point = null;
    var spr: Sprite = null;
    pos = new Point(200, 400);
    this._toolForPick = $as(ClassUtils.CreatInstance("asset.trainer.pickOneAsset"), MovieClip);
    spr = new Sprite();
    spr.graphics.beginFill(0, 0.3);
    spr.graphics.drawRect(0, 0, 1000, 600);
    this._toolForPick.buttonMode = true;
    this._toolForPick.spr = spr;
    this._toolForPick.addEventListener(MouseEvent.CLICK, $m(this, "__pickTool"));
    this._toolForPick.x = pos.x;
    this._toolForPick.y = pos.y;
    this._toolForPick.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this._toolForPick.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    LayerManager.addToLayer(spr, LayerType.Top);
    LayerManager.addToLayer(this._toolForPick, LayerType.Top);
  }

  __pickTool(e: MouseEvent): void {
    SoundManager.instance.play("008");
    SoundManager.instance.play("157");
    this._toolForPick.removeEventListener(MouseEvent.CLICK, $m(this, "__pickTool"));
    this._toolForPick.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this._toolForPick.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    if (Boolean(this._toolForPick.spr.parent)) {
      this._toolForPick.spr.parent.removeChild(this._toolForPick.spr);
    }
    this._toolForPick.spr = null;
    if (Boolean(this._toolForPick.parent)) {
      this._toolForPick.parent.removeChild(this._toolForPick);
    }
    this._toolForPick = null;
    this._overPick = $as(ClassUtils.CreatInstance("asset.trainer.pickOneMove"), MovieClip);
    this._overPick.y = 0;
    this._overPick.x = 0;
    this._overPick.addEventListener(Event.COMPLETE, $m(this, "_gotoTheEndMc"));
    LayerManager.addToLayer(this._overPick, LayerType.Top);
  }

  __outHandler(event: MouseEvent): void {
    this._toolForPick.filters = null;
  }

  __overHandler(event: MouseEvent): void {
    this._toolForPick.filters = [new GlowFilter(16737792, 1, 30, 30, 2)];
  }

  _gotoTheEndMc(e: Event): void {
    this._overPick.removeEventListener(Event.COMPLETE, $m(this, "_gotoTheEndMc"));
    this._glow = ClassUtils.CreatInstance("asset.explain.enterGlowTrainer");
    this._glow.buttonMode = true;
    this._glow.x = 425;
    this._glow.y = 494;
    this._glow.addEventListener(MouseEvent.CLICK, $m(this, "_clickGlow"));
    this._glow.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "_glowOver"));
    this._glow.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "_glowOut"));
    this._glow.stop();
    this._btEff = new Bitmap(ClassUtils.CreatInstance("asset.trainer.btEff"));
    this._btEff.x = 425;
    this._btEff.y = 494;
    this._btEff.visible = false;
    setTimeout($m(this, "_glowPlay"), 8000);
    LayerManager.addToLayer(this._btEff, LayerType.Top);
    LayerManager.addToLayer(this._glow, LayerType.Top);
  }

  _glowPlay(): void {
    if (Boolean(this._glow)) {
      this._glow.play();
    }
  }

  _glowOver(e: MouseEvent): void {
    this._btEff.visible = true;
  }

  _glowOut(e: MouseEvent): void {
    this._btEff.visible = false;
  }

  _clickGlow(e: MouseEvent): void {
    SoundManager.instance.play("008");
    if (Boolean(this._overPick.parent)) {
      this._overPick.parent.removeChild(this._overPick);
    }
    this._toolForPick = null;
    this._glow.removeEventListener(MouseEvent.CLICK, $m(this, "_clickGlow"));
    this._glow.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "_glowOver"));
    this._glow.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "_glowOut"));
    if (Boolean(this._glow.parent)) {
      this._glow.parent.removeChild(this._glow);
    }
    this._glow = null;
    if (Boolean(this._btEff.bitmapData)) {
      this._btEff.bitmapData.dispose();
    }
    if (Boolean(this._btEff.parent)) {
      this._btEff.parent.removeChild(this._btEff);
    }
    this._btEff = null;
    this.gameOver();
  }

  gameOver(): void {
    KeyManager.Instance.lockAllKey();
    GameManager.Instance.Current.selfGamePlayer.isWin = true;
    GameManager.Instance.Current.gameOver();
  }

}
$class(StepManager, "road7th.manager.StepManager", {
  fields(this: StepManager) {
    this.STEPI = "捡武器";
    this.STEPII = "捡帽子";
    this.STEPIII = "第一次杀波谷";
    this.STEPIV = "杀死第一个波谷";
    this.STEPV = "第二次杀波谷";
    this.STEPVI = "获得战斗技能";
    this._nowStep ??= null;
    this._gameView ??= null;
    this._trainGameOver ??= null;
    this._toolForPick ??= null;
    this._overPick ??= null;
    this._glow ??= null;
    this._btEff ??= null;
    this._localLock = false;
  },
  describe: "c:STEPI:String;c:STEPII:String;c:STEPIII:String;c:STEPIV:String;c:STEPV:String;c:STEPVI:String;a:nowStep:String:readwrite;a:gameView:road7th.game::TrainGame:writeonly;a:localLock:Boolean:readwrite",
});
