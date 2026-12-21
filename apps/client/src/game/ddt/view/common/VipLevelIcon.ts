// Gerado de `ddt/view/common/VipLevelIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ITipedDisplay } from "../../../com/pickgliss/ui/core/ITipedDisplay";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { BasePlayer } from "../../data/player/BasePlayer";
import { PlayerManager } from "../../manager/PlayerManager";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../manager/SoundManager";
import { VipController } from "../../../vip/VipController";
import { DisplayUtils } from "../../../com/pickgliss/utils/DisplayUtils";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class VipLevelIcon extends Sprite {
  declare _juniorIcon: ScaleFrameImage;
  declare _seniorIcon: ScaleFrameImage;
  declare _level: number;
  declare _type: number;
  declare _tipDirctions: string;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _tipStyle: string;
  declare _tipData: string;
  declare _size: number;

  static readonly SIZE_BIG: number = 0;
  static readonly SIZE_SMALL: number = 1;
  static readonly LEVEL_ICON_CLASSPATH: string = "asset.vipIcon.vipLevel_";

  constructor() {
    super();
    $init(this);
    this._tipStyle = "ddt.view.tips.OneLineTip";
    this._tipGapV = 10;
    this._tipGapH = 10;
    this._tipDirctions = "7,4,6,5";
    this._size = VipLevelIcon.SIZE_SMALL;
    this._juniorIcon = ComponentFactory.Instance.creatComponentByStylename("core.VipLevelIcon");
    this._seniorIcon = ComponentFactory.Instance.creatComponentByStylename("core.SeniorVipLevelIcon");
    ShowTipManager.Instance.addTip(this);
  }

  setInfo(param1: BasePlayer, param2: boolean = true, param3: boolean = false): void {
    this._level = param1.VIPLevel;
    if (param1.ID == PlayerManager.Instance.Self.ID) {
      if (param2) {
        if (param3) {
          if (PlayerManager.Instance.Self.typeVIP == BasePlayer.SENIOR_VIP) {
            this._tipData = LanguageMgr.GetTranslation("ddt.vip.vipFrame.upValue0");
          }
          else if (PlayerManager.Instance.Self.typeVIP == BasePlayer.JUNIOR_VIP) {
            this._tipData = LanguageMgr.GetTranslation("ddt.vip.vipFrame.upValue1");
          }
          else if (PlayerManager.Instance.Self.VIPExp > 0) {
            this._tipData = LanguageMgr.GetTranslation("ddt.vip.vipFrame.upValue2");
          }
          else {
            this._tipData = LanguageMgr.GetTranslation("ddt.vip.vipFrame.upValue3");
          }
        }
        else {
          this.buttonMode = true;
          if (PlayerManager.Instance.Self.IsVIP) {
            if (PlayerManager.Instance.Self.VIPLevel < 9) {
              this._tipData = LanguageMgr.GetTranslation("ddt.vip.vipIcon.upGradDays", PlayerManager.Instance.Self.VIPNextLevelDaysNeeded, PlayerManager.Instance.Self.VIPLevel + 1);
            }
            else {
              this._tipData = LanguageMgr.GetTranslation("ddt.vip.vipIcon.upGradFull");
            }
          }
          else if (PlayerManager.Instance.Self.VIPExp == 0) {
            this._tipData = LanguageMgr.GetTranslation("ddt.vip.vipIcon.clickOpen");
          }
          else {
            this._tipData = LanguageMgr.GetTranslation("ddt.vip.vipIcon.reduceVipExp", 5);
          }
        }
      }
      else {
        this.mouseEnabled = false;
        this.mouseChildren = false;
      }
      if (!PlayerManager.Instance.Self.IsVIP && PlayerManager.Instance.Self.VIPExp == 0) {
        this._level = 0;
      }
      if (!param3) {
        this.addEventListener(MouseEvent.CLICK, $m(this, "__showVipFrame"));
      }
    }
    else {
      this.removeEventListener(MouseEvent.CLICK, $m(this, "__showVipFrame"));
      this.buttonMode = false;
      if (param2) {
        this._tipData = LanguageMgr.GetTranslation("ddt.vip.vipIcon.otherVipTip", param1.VIPLevel);
      }
      else {
        this.mouseEnabled = false;
        this.mouseChildren = false;
      }
    }
    this._type = param1.typeVIP;
    this.updateIcon();
  }

  __showVipFrame(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    VipController.instance.show();
  }

  updateIcon(): void {
    DisplayUtils.removeDisplay(this._juniorIcon, this._seniorIcon);
    if (this._size == VipLevelIcon.SIZE_SMALL) {
      if (this._type == BasePlayer.SENIOR_VIP) {
        this._seniorIcon.setFrame(this._level + 9);
        this.addChild(this._seniorIcon);
      }
      else if (this._type < BasePlayer.SENIOR_VIP) {
        this._juniorIcon.setFrame(this._level + 11);
        this.addChild(this._juniorIcon);
      }
      else {
        this._juniorIcon.setFrame(this._level + 11);
        this.addChild(this._juniorIcon);
      }
    }
    else if (this._size == VipLevelIcon.SIZE_BIG) {
      if (this._type == BasePlayer.SENIOR_VIP) {
        this._seniorIcon.setFrame(this._level - 1);
        this.addChild(this._seniorIcon);
      }
      else if (this._type < BasePlayer.SENIOR_VIP) {
        this._juniorIcon.setFrame(this._level + 1);
        this.addChild(this._juniorIcon);
      }
      else {
        this._juniorIcon.setFrame(this._level + 1);
        this.addChild(this._juniorIcon);
      }
    }
  }

  setSize(param1: number): void {
    param1 |= 0;
    this._size = param1;
    this.updateIcon();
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
    return 0;
  }

  get tipGapH(): number {
    return 0;
  }

  set tipStyle(param1: string) {
    this._tipStyle = param1;
  }

  set tipData(param1: any) {
    this._tipData = $as(param1, "String");
  }

  set tipDirctions(param1: string) {
  }

  set tipGapV(param1: number) {
    param1 |= 0;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
  }

  get tipWidth(): number {
    return 0;
  }

  set tipWidth(param1: number) {
    param1 |= 0;
  }

  asDisplayObject(): DisplayObject {
    return null;
  }

  dispose(): void {
    ShowTipManager.Instance.removeTip(this);
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__showVipFrame"));
    ObjectUtils.disposeObject(this._juniorIcon);
    this._juniorIcon = null;
    ObjectUtils.disposeObject(this._seniorIcon);
    this._seniorIcon = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(VipLevelIcon, "ddt.view.common.VipLevelIcon", {
  implements: [ITipedDisplay, Disposeable],
  fields(this: VipLevelIcon) {
    this._juniorIcon ??= null;
    this._seniorIcon ??= null;
    this._level = 1;
    this._type = 0;
    this._tipDirctions ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this._tipStyle ??= null;
    this._tipData ??= null;
    this._size ??= 0;
  },
  describe: "a:tipStyle:String:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapV:int:readwrite;a:tipGapH:int:readwrite;a:tipWidth:int:readwrite",
});
