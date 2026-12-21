// Gerado de `consortion/view/selfConsortia/Badge.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../../com/pickgliss/ui/core/ITipedDisplay";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { BadgeInfoManager } from "../../../ddt/manager/BadgeInfoManager";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../../ddt/manager/PathManager";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../../com/pickgliss/loader/LoaderEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { BitmapLoader } from "../../../com/pickgliss/loader/BitmapLoader";
import type { BadgeShopFrame } from "./BadgeShopFrame";
import type { BadgeInfo } from "../../data/BadgeInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class Badge extends Sprite {
  declare _size: string;
  declare _badgeID: number;
  declare _buyDate: Date;
  declare _badge: Bitmap;
  declare _loader: BitmapLoader;
  declare _clickEnale: boolean;
  declare _tipInfo: any;
  declare _tipDirctions: string;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _tipStyle: string;
  declare _showTip: boolean;

  static readonly LARGE: string = "large";
  static readonly NORMAL: string = "normal";
  static readonly SMALL: string = "small";
  static readonly LARGE_SIZE: number = 66;
  static readonly NORMAL_SIZE: number = 48;
  static readonly SMALL_SIZE: number = 28;

  constructor(param1: string = "small") {
    super();
    $init(this);
    this._size = param1;
    this.graphics.beginFill(16777215, 0);
    var _loc2_: number = 0;
    if (this._size == Badge.LARGE) {
      _loc2_ = Badge.LARGE_SIZE;
    }
    else if (this._size == Badge.NORMAL) {
      _loc2_ = Badge.NORMAL_SIZE;
    }
    else if (this._size == Badge.SMALL) {
      _loc2_ = Badge.SMALL_SIZE;
    }
    this.graphics.drawRect(0, 0, _loc2_, _loc2_);
    this.graphics.endFill();
    this._tipGapV = 5;
    this._tipGapH = 5;
    this._tipDirctions = "7,6,5";
    if (this._size == Badge.SMALL) {
      this._tipStyle = "ddt.view.tips.OneLineTip";
    }
    else {
      this._tipStyle = "consortion.view.selfConsortia.BadgeTip";
    }
  }

  get showTip(): boolean {
    return this._showTip;
  }

  set showTip(param1: boolean) {
    this._showTip = param1;
    if (this._showTip) {
      ShowTipManager.Instance.addTip(this);
    }
    else {
      ShowTipManager.Instance.removeTip(this);
    }
  }

  get clickEnale(): boolean {
    return this._clickEnale;
  }

  set clickEnale(param1: boolean) {
    if (param1 == this._clickEnale) {
      return;
    }
    this._clickEnale = param1;
    if (this._clickEnale) {
      this.addEventListener(MouseEvent.CLICK, $m(this, "onClick"));
    }
    else {
      this.removeEventListener(MouseEvent.CLICK, $m(this, "onClick"));
    }
  }

  onClick(param1: MouseEvent): void {
    var _loc2_: BadgeShopFrame = ComponentFactory.Instance.creatComponentByStylename("consortion.badgeShopFrame");
    LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_DYNAMIC_LAYER, true);
  }

  get buyDate(): Date {
    return this._buyDate;
  }

  set buyDate(param1: Date) {
    this._buyDate = param1;
  }

  get badgeID(): number {
    return this._badgeID;
  }

  set badgeID(param1: number) {
    param1 |= 0;
    if (param1 == this._badgeID) {
      return;
    }
    this._badgeID = param1;
    this._tipInfo = {};
    var _loc2_: BadgeInfo = BadgeInfoManager.instance.getBadgeInfoByID(this._badgeID);
    if (_loc2_) {
      this._tipInfo.name = _loc2_.BadgeName;
      this._tipInfo.LimitLevel = _loc2_.LimitLevel;
      this._tipInfo.ValidDate = _loc2_.ValidDate;
      if (this._buyDate) {
        this._tipInfo.buyDate = this._buyDate;
      }
    }
    this.updateView();
  }

  updateView(): void {
    this.removeBadge();
    this._loader = LoaderManager.Instance.creatLoader(PathManager.solveBadgePath(this._badgeID), BaseLoader.BITMAP_LOADER);
    this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "onComplete"));
    this._loader.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "onError"));
    LoaderManager.Instance.startLoad(this._loader);
  }

  removeBadge(): void {
    if (this._badge) {
      if (this._badge.parent) {
        this._badge.parent.removeChild(this._badge);
      }
      this._badge.bitmapData.dispose();
      this._badge = null;
    }
  }

  onComplete(param1: LoaderEvent): void {
    this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "onComplete"));
    this._loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "onError"));
    if (this._loader.isSuccess) {
      this._badge = $as(this._loader.content, Bitmap);
      if (this._size == Badge.LARGE) {
        this._badge.width = this._badge.height = Badge.LARGE_SIZE;
      }
      else if (this._size == Badge.NORMAL) {
        this._badge.width = this._badge.height = Badge.NORMAL_SIZE;
      }
      else {
        this._badge.width = this._badge.height = Badge.SMALL_SIZE;
      }
      this.addChild(this._badge);
    }
  }

  onError(param1: LoaderEvent): void {
    this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "onComplete"));
    this._loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "onError"));
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  get tipData(): any {
    return this._tipInfo;
  }

  set tipData(param1: any) {
    this._tipInfo = param1;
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

  dispose(): void {
    ShowTipManager.Instance.removeTip(this);
    ObjectUtils.disposeObject(this._badge);
    this._badge = null;
    if (this._loader) {
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "onComplete"));
      this._loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "onError"));
    }
    this._loader = null;
    this._tipInfo = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(Badge, "consortion.view.selfConsortia.Badge", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: Badge) {
    this._size = "large";
    this._badgeID = -1;
    this._buyDate ??= null;
    this._badge ??= null;
    this._loader ??= null;
    this._clickEnale = false;
    this._tipInfo ??= null;
    this._tipDirctions ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this._tipStyle = "consortion.view.selfConsortia.BadgeTip";
    this._showTip ??= false;
  },
  describe: "a:showTip:Boolean:readwrite;a:clickEnale:Boolean:readwrite;a:buyDate:Date:readwrite;a:badgeID:int:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
