// Gerado de `vip/VipController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { RechargeAlertTxt } from "./view/RechargeAlertTxt";
import { SoundManager } from "../ddt/manager/SoundManager";
import { SocketManager } from "../ddt/manager/SocketManager";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { VipModelInfo } from "./data/VipModelInfo";
import type { VipFrame } from "./view/VipFrame";
import type { VIPHelpFrame } from "./view/VIPHelpFrame";
import type { VIPRechargeAlertFrame } from "./view/VIPRechargeAlertFrame";
import type { VipSettingAnalyzer } from "../ddt/data/analyze/VipSettingAnalyzer";
import type { SelfInfo } from "../ddt/data/player/SelfInfo";
import type { GradientText } from "../com/pickgliss/ui/text/GradientText";

export class VipController {
  declare VipSettings: Dictionary;
  declare info: VipModelInfo;
  declare isRechargePoped: boolean;
  declare _vipFrame: VipFrame;
  declare _isShow: boolean;
  declare _helpframe: VIPHelpFrame;
  declare _rechargeAlertFrame: VIPRechargeAlertFrame;
  declare _rechargeAlertLoad: boolean;

  static _instance: VipController = null;
  static useFirst: boolean = true;
  static loadComplete: boolean = false;
  static readonly VIPStrengthenEx: number = 0.3;

  constructor() {
    $init(this);
  }

  static get instance(): VipController {
    if (!VipController._instance) {
      VipController._instance = new VipController();
    }
    return VipController._instance;
  }

  setup(param1: VipSettingAnalyzer): void {
    this.VipSettings = param1.VipSettings;
  }

  show(): void {
    if (VipController.loadComplete) {
      if (PlayerManager.Instance.Self.IsVIP) {
        this.showVipFrame();
      }
      else if (this._helpframe == null) {
        this._helpframe = ComponentFactory.Instance.creatComponentByStylename("vip.viphelpFrame");
        this._helpframe.openFun = $m(this, "showVipFrame");
        this._helpframe.show();
        this._helpframe.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
      }
    }
    else if (VipController.useFirst) {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__complainShow"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.VIP_VIEW);
      VipController.useFirst = false;
    }
  }

  showRechargeAlert(): void {
    var _loc1_: SelfInfo = null;
    var _loc2_: RechargeAlertTxt = null;
    if (VipController.loadComplete) {
      if (this._rechargeAlertFrame == null) {
        this._rechargeAlertFrame = ComponentFactory.Instance.creatComponentByStylename("vip.vipRechargeAlertFrame");
        _loc1_ = PlayerManager.Instance.Self;
        _loc2_ = new RechargeAlertTxt();
        _loc2_.AlertContent = _loc1_.VIPLevel;
        this._rechargeAlertFrame.content = _loc2_;
        this._rechargeAlertFrame.show();
        this._rechargeAlertFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseRechargeAlertHandler"));
      }
    }
    else if (VipController.useFirst) {
      this._rechargeAlertLoad = true;
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__complainShow"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.VIP_VIEW);
      VipController.useFirst = false;
    }
  }

  helpframeNull(): void {
    if (this._helpframe) {
      this._helpframe = null;
    }
  }

  __responseHandler(param1: FrameEvent): void {
    this._helpframe.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this._helpframe.dispose();
    }
  }

  __responseRechargeAlertHandler(param1: FrameEvent): void {
    this._rechargeAlertFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseRechargeAlertHandler"));
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this._rechargeAlertFrame.dispose();
    }
    if (this._rechargeAlertFrame) {
      this._rechargeAlertFrame = null;
    }
  }

  showVipFrame(): void {
    if (this._vipFrame == null) {
      this._vipFrame = ComponentFactory.Instance.creatComponentByStylename("vip.VipFrame");
    }
    this._vipFrame.show();
  }

  __complainShow(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.VIP_VIEW) {
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__complainShow"));
      UIModuleSmallLoading.Instance.hide();
      VipController.loadComplete = true;
      if (this._rechargeAlertLoad) {
        this.showRechargeAlert();
      }
      else {
        this.show();
      }
    }
  }

  __progressShow(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.VIP_VIEW) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  __onClose(param1: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__complainShow"));
  }

  sendOpenVip(param1: string, param2: number): void {
    param2 |= 0;
    SocketManager.Instance.out.sendOpenVip(param1, param2);
  }

  hide(): void {
    if (this._vipFrame != null) {
      this._vipFrame.dispose();
    }
    this._vipFrame = null;
  }

  getVipNameTxt(param1: number = -1, param2: number = 1): GradientText {
    param1 |= 0; param2 |= 0;
    var _loc3_: GradientText = null;
    switch (param2) {
      case 0:
        throw new Error("会员类型错误,不能为非会员玩家创建会员字体.");
      case 1:
        _loc3_ = ComponentFactory.Instance.creatComponentByStylename("vipName");
        break;
      case 2:
        _loc3_ = ComponentFactory.Instance.creatComponentByStylename("vipName");
    }
    if (_loc3_) {
      if (param1 != -1) {
        _loc3_.textField.width = param1;
      }
      else {
        _loc3_.textField.autoSize = "left";
      }
      return _loc3_;
    }
    return ComponentFactory.Instance.creatComponentByStylename("vipName");
  }

}
$class(VipController, "vip.VipController", {
  fields(this: VipController) {
    this.VipSettings ??= null;
    this.info ??= null;
    this.isRechargePoped ??= false;
    this._vipFrame ??= null;
    this._isShow ??= false;
    this._helpframe ??= null;
    this._rechargeAlertFrame ??= null;
    this._rechargeAlertLoad = false;
  },
  describe: "v:VipSettings:flash.utils::Dictionary;v:info:vip.data::VipModelInfo;v:isRechargePoped:Boolean",
});
