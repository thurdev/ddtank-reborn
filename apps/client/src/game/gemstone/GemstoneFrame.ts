// Gerado de `gemstone/GemstoneFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { GemstoneUpView } from "./views/GemstoneUpView";
import { Sprite } from "@ddt/flash/display/Sprite";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { GemstoneManager } from "./GemstoneManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { GemstoneObtainView } from "./views/GemstoneObtainView";
import type { GemstoneInfoView } from "./views/GemstoneInfoView";
import type { SelfInfo } from "../ddt/data/player/SelfInfo";
import type { ScaleBitmapImage } from "../com/pickgliss/ui/image/ScaleBitmapImage";
import type { GemstoneCurInfo } from "./views/GemstoneCurInfo";
import type { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import type { GemstoneStaticInfo } from "./info/GemstoneStaticInfo";
import type { GemstoneUpGradeInfo } from "./info/GemstoneUpGradeInfo";
import type { ExpBar } from "./items/ExpBar";

export class GemstoneFrame extends Frame {
  declare _gemstoneObtainView: GemstoneObtainView;
  declare _gemstoneInfoView: GemstoneInfoView;
  declare _gemstoneUpView: GemstoneUpView;
  declare _selfInfo: SelfInfo;
  declare _bg: ScaleBitmapImage;
  declare _gemstoneCurInfo: GemstoneCurInfo;
  declare _loader: BaseLoader;
  declare _gInfoList: GemstoneStaticInfo[];
  declare redInfoList: GemstoneStaticInfo[];
  declare buleInfoList: GemstoneStaticInfo[];
  declare greeInfoList: GemstoneStaticInfo[];
  declare yellInfoList: GemstoneStaticInfo[];
  declare _goundMask: Sprite;

  constructor() {
    super();
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "gemstoneCompHander"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "gemstoneProgress"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.GEMSTONE_SYS);
  }

  gemstoneProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.GEMSTONE_SYS) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  gemstoneCompHander(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.GEMSTONE_SYS) {
      UIModuleSmallLoading.Instance.hide();
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "gemstoneCompHander"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "gemstoneProgress"));
      this._selfInfo = PlayerManager.Instance.Self;
      this.initView();
    }
  }

  initView(): void {
    this._goundMask = new Sprite();
    this._goundMask.graphics.beginFill(0);
    this._goundMask.graphics.drawRect(-69, -94, 1000, 800);
    this._goundMask.graphics.endFill();
    this._goundMask.alpha = 0;
    this._goundMask.visible = false;
    this._gemstoneUpView = new GemstoneUpView(this._selfInfo);
    this.addToContent(this._gemstoneUpView);
    this.addToContent(this._goundMask);
  }

  upDatafitCount(): void {
    this._gemstoneUpView.upDatafitCount();
  }

  getMaskMc(): Sprite {
    return this._goundMask;
  }

  gemstoneAction(param1: GemstoneUpGradeInfo): void {
    this._gemstoneUpView.gemstoneAction(param1);
  }

  get expBar(): ExpBar {
    return this._gemstoneUpView.expBar;
  }

  dispose(): void {
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "gemstoneCompHander"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "gemstoneProgress"));
    GemstoneManager.Instance.clearFrame();
    if (this._gemstoneObtainView) {
      ObjectUtils.disposeObject(this._gemstoneObtainView);
      this._gemstoneObtainView = null;
    }
    if (this._gemstoneInfoView) {
      ObjectUtils.disposeObject(this._gemstoneInfoView);
      this._gemstoneInfoView = null;
    }
    if (this._gemstoneUpView) {
      ObjectUtils.disposeObject(this._gemstoneUpView);
      this._gemstoneUpView = null;
    }
    super.dispose();
  }

}
$class(GemstoneFrame, "gemstone.GemstoneFrame", {
  fields(this: GemstoneFrame) {
    this._gemstoneObtainView ??= null;
    this._gemstoneInfoView ??= null;
    this._gemstoneUpView ??= null;
    this._selfInfo ??= null;
    this._bg ??= null;
    this._gemstoneCurInfo ??= null;
    this._loader ??= null;
    this._gInfoList ??= null;
    this.redInfoList ??= null;
    this.buleInfoList ??= null;
    this.greeInfoList ??= null;
    this.yellInfoList ??= null;
    this._goundMask ??= null;
  },
  describe: "v:redInfoList:__AS3__.vec::Vector.<gemstone.info::GemstoneStaticInfo>;v:buleInfoList:__AS3__.vec::Vector.<gemstone.info::GemstoneStaticInfo>;v:greeInfoList:__AS3__.vec::Vector.<gemstone.info::GemstoneStaticInfo>;v:yellInfoList:__AS3__.vec::Vector.<gemstone.info::GemstoneStaticInfo>;a:expBar:gemstone.items::ExpBar:readonly",
});
