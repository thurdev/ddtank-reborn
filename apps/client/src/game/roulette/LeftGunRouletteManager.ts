// Gerado de `roulette/LeftGunRouletteManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { RouletteFrame } from "./RouletteFrame";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { RouletteFrameEvent } from "./RouletteFrameEvent";
import { HallIconManager } from "../hallIcon/HallIconManager";
import { HallIconType } from "../hallIcon/HallIconType";
import { ClassUtils } from "../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../ddt/manager/SoundManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { AlertManager } from "../com/pickgliss/ui/AlertManager";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { LeavePageManager } from "../ddt/manager/LeavePageManager";
import type { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { HelpFrame } from "./HelpFrame";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class LeftGunRouletteManager extends EventDispatcher {
  declare _gunBtn: MovieClip;
  declare _rouletteView: RouletteFrame;
  declare _reward: string;
  declare _alertAward: BaseAlerFrame;
  declare _helpPage: HelpFrame;
  declare IsOpen: boolean;
  declare ArrNum: any[];
  declare _isvisible: boolean;
  declare isShow: boolean;

  static _instance: LeftGunRouletteManager = null;
  static readonly TYPE_ROULETTE: number = 1;
  static readonly TYPEI_ISOPEN: number = 1;
  static readonly MAX_LENGTH: number = 20;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  static get instance(): LeftGunRouletteManager {
    if (LeftGunRouletteManager._instance == null) {
      LeftGunRouletteManager._instance = new LeftGunRouletteManager();
    }
    return LeftGunRouletteManager._instance;
  }

  init(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LEFT_GUN_ROULETTE, $m(this, "__openRoulett"));
  }

  __openRoulett(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = null;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: string = null;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    _loc2_ = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    switch (_loc3_) {
      case LeftGunRouletteManager.TYPE_ROULETTE:
        _loc4_ = _loc2_.readInt();
        switch (_loc4_) {
          case LeftGunRouletteManager.TYPEI_ISOPEN:
            this.IsOpen = _loc2_.readBoolean();
            if (this.IsOpen) {
              _loc5_ = _loc2_.readInt();
              _loc6_ = _loc2_.readUTF();
              this.dispatchEvent(new RouletteFrameEvent(RouletteFrameEvent.LEFTGUN_ENABLE));
              if (_loc5_ <= 0) {
                this._reward = _loc6_;
                this._isvisible = false;
                return;
              }
              this._isvisible = true;
              this.ArrNum = new Array();
              _loc7_ = 0;
              while (_loc7_ < LeftGunRouletteManager.MAX_LENGTH) {
                _loc8_ = _loc2_.readInt();
                this.ArrNum.push(_loc8_);
                _loc7_++;
              }
              break;
            }
            this.hideGunButton();
            break;
        }
    }
  }

  showLeftGunRoulette(): any {
    HallIconManager.instance.updateSwitchHandler(HallIconType.LEFTGUNROULETTE, true);
  }

  hideLeftGunRoulette(): any {
    HallIconManager.instance.updateSwitchHandler(HallIconType.LEFTGUNROULETTE, false);
  }

  showGunButton(): void {
    if (this._gunBtn && this._gunBtn.parent) {
      return;
    }
    this._gunBtn = $as(ClassUtils.CreatInstance("asset.roulette.gun"), MovieClip);
    PositionUtils.setPos(this._gunBtn, "roulette.gun.pos");
    this._gunBtn.buttonMode = true;
    this._gunBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onGunBtnClick"));
    LayerManager.Instance.addToLayer(this._gunBtn, LayerManager.GAME_DYNAMIC_LAYER, false, 0, false);
    this._gunBtn.parent.setChildIndex(this._gunBtn, 0);
  }

  hideGunButton(): void {
    SoundManager.instance.playMusic("062");
    if (this._alertAward) {
      this._alertAward.removeEventListener(FrameEvent.RESPONSE, $m(this, "__goRenewal"));
      this._alertAward.dispose();
      this._alertAward = null;
    }
    if (this._rouletteView) {
      this._rouletteView.removeEventListener(RouletteFrameEvent.ROULETTE_VISIBLE, $m(this, "__isVisible"));
      this._rouletteView.removeEventListener(RouletteFrameEvent.BUTTON_CLICK, $m(this, "__buttonClick"));
      this._rouletteView.dispose();
      this._rouletteView = null;
    }
    if (this._gunBtn) {
      if (this._gunBtn.parent) {
        this._gunBtn.parent.removeChild(this._gunBtn);
      }
      this._gunBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onGunBtnClick"));
      this._gunBtn = null;
    }
    if (this._helpPage) {
      ObjectUtils.disposeObject(this._helpPage);
      this._helpPage = null;
    }
  }

  removeGunBtn(): void {
    if (this._gunBtn) {
      ObjectUtils.disposeObject(this._gunBtn);
    }
    this._gunBtn = null;
  }

  showTurnplate(): void {
    if (this._isvisible) {
      SoundManager.instance.playMusic("140");
      this.createFrame();
    }
    else {
      this.showTipFrame(this._reward);
    }
  }

  showTipFrame(param1: string): void {
    var _loc2_: string = LanguageMgr.GetTranslation("tank.roulette.tipInfo", param1);
    this._alertAward = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), _loc2_, LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
    this._alertAward.moveEnable = false;
    this._alertAward.addEventListener(FrameEvent.RESPONSE, $m(this, "__goRenewal"));
  }

  showhelpFrame(): void {
    var _loc1_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.roulette.helpBG");
    this._helpPage = ComponentFactory.Instance.creat("roulette.helpFrame");
    this._helpPage.setView(_loc1_);
    this._helpPage.titleText = LanguageMgr.GetTranslation("tank.roulette.helpView.tltle");
    LayerManager.Instance.addToLayer(this._helpPage, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND, true);
  }

  getReward(param1: string): string {
    var _loc6_: string = null;
    var _loc2_: any[] = param1.split(".");
    var _loc3_: number = int(_loc2_[0]);
    var _loc4_: number = int(_loc2_[1]);
    var _loc5_: number = _loc3_ - 1;
    if (_loc5_ == 0) {
      _loc6_ = _loc4_ + "0" + "%";
    }
    else {
      _loc6_ = _loc5_.toString() + _loc4_.toString() + "0" + "%";
    }
    return _loc6_;
  }

  createFrame(): void {
    if (!this.isShow) {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onSmallLoadingClose"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIComplete"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUIProgress"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.ROULETTE);
    }
    else {
      if (this._rouletteView == null) {
        this._rouletteView = new RouletteFrame();
      }
      this._rouletteView.addEventListener(RouletteFrameEvent.ROULETTE_VISIBLE, $m(this, "__isVisible"));
      this._rouletteView.addEventListener(RouletteFrameEvent.BUTTON_CLICK, $m(this, "__buttonClick"));
      LayerManager.Instance.addToLayer(this._rouletteView, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND, true);
      PositionUtils.setPos(this._rouletteView, "asset.rouletteFramePos");
    }
  }

  setRouletteFramenull(): void {
    this._rouletteView = null;
  }

  __onSmallLoadingClose(param1: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onSmallLoadingClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUIProgress"));
  }

  __onUIComplete(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.ROULETTE) {
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onSmallLoadingClose"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIComplete"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUIProgress"));
      UIModuleSmallLoading.Instance.hide();
      this.isShow = true;
      this.createFrame();
    }
  }

  __onUIProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.ROULETTE) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  __goRenewal(param1: FrameEvent): void {
    if (this._alertAward) {
      this._alertAward.removeEventListener(FrameEvent.RESPONSE, $m(this, "__goRenewal"));
    }
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
        break;
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        LeavePageManager.leaveToFillPath();
    }
    this._alertAward.dispose();
    if (this._alertAward.parent) {
      this._alertAward.parent.removeChild(this._alertAward);
    }
    this._alertAward = null;
  }

  __isVisible(param1: RouletteFrameEvent): void {
    this._isvisible = false;
    this._reward = param1.reward;
  }

  __buttonClick(param1: RouletteFrameEvent): void {
    this.showTipFrame(this._reward);
  }

  __onGunBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.showTurnplate();
  }

}
$class(LeftGunRouletteManager, "roulette.LeftGunRouletteManager", {
  fields(this: LeftGunRouletteManager) {
    this._gunBtn ??= null;
    this._rouletteView ??= null;
    this._reward ??= null;
    this._alertAward ??= null;
    this._helpPage ??= null;
    this.IsOpen ??= false;
    this.ArrNum ??= null;
    this._isvisible = true;
    this.isShow ??= false;
  },
  describe: "v:IsOpen:Boolean;v:ArrNum:Array",
});
