// Gerado de `ddt/states/BaseStateView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Timer } from "@ddt/flash/utils/Timer";
import { StateType } from "./StateType";
import { SoundManager } from "../manager/SoundManager";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { TweenLite } from "../../com/greensock/TweenLite";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { $late, $cls } from "@ddt/flash/as3";
// referências resolvidas depois que todos os módulos carregam (ciclo de import)
import type * as $lazy_QQtipsManager from "../manager/QQtipsManager";
let QQtipsManager!: typeof $lazy_QQtipsManager.QQtipsManager; type QQtipsManager = $lazy_QQtipsManager.QQtipsManager;
$late(() => { QQtipsManager = $cls("ddt.manager.QQtipsManager"); });
import type * as $lazy_PetSpriteController from "../../pet/sprite/PetSpriteController";
let PetSpriteController!: typeof $lazy_PetSpriteController.PetSpriteController; type PetSpriteController = $lazy_PetSpriteController.PetSpriteController;
$late(() => { PetSpriteController = $cls("pet.sprite.PetSpriteController"); });
import type * as $lazy_NewHandContainer from "../../trainer/view/NewHandContainer";
let NewHandContainer!: typeof $lazy_NewHandContainer.NewHandContainer; type NewHandContainer = $lazy_NewHandContainer.NewHandContainer;
$late(() => { NewHandContainer = $cls("trainer.view.NewHandContainer"); });
import type * as $lazy_StateCreater from "./StateCreater";
let StateCreater!: typeof $lazy_StateCreater.StateCreater; type StateCreater = $lazy_StateCreater.StateCreater;
$late(() => { StateCreater = $cls("ddt.states.StateCreater"); });

export class BaseStateView extends Sprite {
  declare _prepared: boolean;
  declare _container$BaseStateView: Sprite;
  declare _timer: Timer;
  declare _size: number;
  declare _completed: number;
  declare _shapes: DisplayObject[];
  declare _oldStageWidth: number;

  constructor() {
    super();
    $init(this);
    this._container$BaseStateView = new Sprite();
  }

  get prepared(): boolean {
    return this._prepared;
  }

  check(param1: string): boolean {
    return true;
  }

  prepare(): void {
    this._prepared = true;
  }

  enter(param1: BaseStateView, param2: any = null): void {
    if (this.getType() != StateType.ROOM_LOADING) {
      SoundManager.instance.playMusic("062", true, false);
    }
    QQtipsManager.instance.checkStateView(this.getType());
    this.playEnterMovie();
    PetSpriteController.Instance.showPetSprite(true, false);
  }

  playEnterMovie(): void {
    this._completed = 0;
    if (this._shapes == null || StageReferance.stageWidth != this._oldStageWidth) {
      this.createShapes();
      this._oldStageWidth = StageReferance.stageWidth;
    }
    this.rebackInitState();
    this._container$BaseStateView.visible = true;
    LayerManager.Instance.addToLayer(this._container$BaseStateView, LayerManager.STAGE_TOP_LAYER, false, 0, true);
    this._timer = new Timer(20);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__tick"));
    this._timer.start();
  }

  createShapes(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: Bitmap = null;
    var _loc3_: BitmapData = new BitmapData(this._size, this._size, false, 0);
    if (this._shapes) {
      _loc4_ = 0;
      while (_loc4_ < this._shapes.length) {
        ObjectUtils.disposeObject(this._shapes[_loc4_]);
        this._shapes[_loc4_] = null;
        _loc4_++;
      }
      this._shapes = null;
    }
    this._shapes = [];
    do {
      _loc2_ = 0;
      do {
        _loc5_ = new Bitmap(_loc3_);
        this._shapes.push(_loc5_);
        _loc2_ += this._size;
      }
      while (_loc2_ < StageReferance.stageHeight);
      _loc1_ += this._size;
    }
    while (_loc1_ < StageReferance.stageWidth);
  }

  rebackInitState(): void {
    var _loc3_: number = 0;
    var _loc2_: number = 0;
    _loc3_ = 0;
    var _loc1_: number = 0;
    _loc2_ = 0;
    _loc3_ = 0;
    do {
      _loc2_ = 0;
      do {
        this._shapes[_loc3_].width = this._size;
        this._shapes[_loc3_].height = this._size;
        this._shapes[_loc3_].x = _loc1_;
        this._shapes[_loc3_].y = _loc2_;
        this._shapes[_loc3_].alpha = 1;
        this._container$BaseStateView.addChild(this._shapes[_loc3_]);
        _loc2_ += this._size;
        _loc3_++;
      }
      while (_loc2_ < StageReferance.stageHeight);
      _loc1_ += this._size;
    }
    while (_loc1_ < StageReferance.stageWidth);
  }

  __tick(param1: TimerEvent): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: DisplayObject = null;
    var _loc2_: number = this._timer.currentCount - 1;
    if (_loc2_ >= 0) {
      if (this._size * _loc2_ < StageReferance.stageWidth) {
        _loc3_ = int(Math.floor(StageReferance.stageHeight / this._size));
        _loc4_ = this._size >> 1;
        _loc5_ = 0;
        while (_loc5_ < _loc3_) {
          _loc6_ = this._shapes[_loc5_ + _loc3_ * _loc2_];
          TweenLite.to(_loc6_, 0.7, { "x": _loc6_.x + _loc4_, "y": _loc6_.y + _loc4_, "width": 0, "height": 0, "alpha": 0, "onComplete": $m(this, "shapeTweenComplete") });
          _loc5_++;
        }
      }
      else {
        this._timer.stop();
        this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__tick"));
      }
    }
  }

  shapeTweenComplete(): void {
    ++this._completed;
    if (this._completed >= this._shapes.length) {
      this._container$BaseStateView.visible = false;
    }
  }

  addedToStage(): void {
  }

  leaving(param1: BaseStateView): void {
    NewHandContainer.Instance.clearArrowByID(-1);
    PetSpriteController.Instance.hidePetSprite(true, false);
  }

  checkDispose(param1: string): void {
    var _loc2_: StateCreater = new StateCreater();
    var _loc3_: any[] = _loc2_.getNeededUIModuleByType(param1).split(",");
    _loc2_ = null;
    _loc3_ = null;
  }

  removedFromStage(): void {
  }

  getView(): DisplayObject {
    return this;
  }

  getType(): string {
    return StateType.DEAFULT;
  }

  getBackType(): string {
    return "";
  }

  goBack(): boolean {
    return false;
  }

  fadingComplete(): void {
  }

  dispose(): void {
  }

  refresh(): void {
  }

}
$class(BaseStateView, "ddt.states.BaseStateView", {
  fields(this: BaseStateView) {
    this._prepared ??= false;
    this._container$BaseStateView ??= null;
    this._timer ??= null;
    this._size = 60;
    this._completed = 0;
    this._shapes ??= null;
    this._oldStageWidth ??= 0;
  },
  describe: "a:prepared:Boolean:readonly",
});
