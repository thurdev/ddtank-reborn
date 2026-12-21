// Gerado de `lightRoad/view/MainFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { Sprite } from "@ddt/flash/display/Sprite";
import { LightCartoonInfo } from "../info/LightCartoonInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LightRoadManager } from "../manager/LightRoadManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { LightRoadPackageType } from "../data/LightRoadPackageType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { GiftItem } from "../Item/GiftItem";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { LightGiftInfo } from "../info/LightGiftInfo";

export class MainFrame extends Frame {
  declare _helpBtn: BaseButton;
  declare _Bg: Bitmap;
  declare _giftItem: GiftItem[];
  declare _ThingsBox: Sprite;
  declare _dayShowText: FilterFrameText;
  declare _mC12: MovieClip;
  declare _mC34: MovieClip;
  declare _mC56: MovieClip;
  declare _mC78: MovieClip;
  declare _mC89: MovieClip;
  declare _mC1011: MovieClip;
  declare _mC1213: MovieClip;
  declare _mC17: MovieClip;
  declare _cartoon: LightCartoonInfo[];

  constructor() {
    super();
    this.initView();
    this.initEvent();
    this.initText();
    this.upFrameDataShow();
  }

  initView(): void {
    this._Bg = ComponentFactory.Instance.creatBitmap("asset.lightroad.swf.backGround.png");
    this._helpBtn = ComponentFactory.Instance.creat("lightroad.help.btn");
    this._dayShowText = ComponentFactory.Instance.creatComponentByStylename("lightRoad.gift.DayTxt");
    this.addToContent(this._Bg);
    this._ThingsBox = new Sprite();
    this.addToContent(this._ThingsBox);
    this.addToContent(this._helpBtn);
    this.addToContent(this._dayShowText);
  }

  initText(): void {
    this.titleText = LanguageMgr.GetTranslation("lightRoad.MainFrame.TitleText");
  }

  upDayShowText(): void {
    this._dayShowText.text = LanguageMgr.GetTranslation("lightRoad.MainFrame.DayText") + " " + LightRoadManager.instance.model.ActivityStartTime + " - " + LightRoadManager.instance.model.ActivityEndTime;
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._helpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__createHelpFrame"));
    LightRoadManager.instance.addEventListener(CrazyTankSocketEvent.LIGHTROAD_SYSTEM, $m(this, "__dealWhithLightRoadEvent"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._helpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__createHelpFrame"));
    LightRoadManager.instance.removeEventListener(CrazyTankSocketEvent.LIGHTROAD_SYSTEM, $m(this, "__dealWhithLightRoadEvent"));
  }

  __dealWhithLightRoadEvent(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = param1._cmd;
    switch (_loc2_) {
      case LightRoadPackageType.UPMAINFRAMEDATA:
        this.upFrameDataShow();
    }
  }

  upFrameDataShow(): void {
    this.checkCartoon();
    this.initGiftItem();
    this.upDayShowText();
  }

  checkCartoon(): void {
    this.removeAllCartoon();
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: boolean = false;
    var _loc6_: number = 0;
    _loc2_ = LightRoadManager.instance.model.pointGroup.length;
    _loc1_ = 0;
    while (_loc1_ < _loc2_) {
      _loc4_ = int(LightRoadManager.instance.model.pointGroup[_loc1_][1].length);
      _loc6_ = int(LightRoadManager.instance.model.pointGroup[_loc1_][0] - 1);
      if (LightRoadManager.instance.model.thingsType[_loc6_] == 0) {
        _loc5_ = true;
        _loc3_ = 0;
        while (_loc3_ < _loc4_) {
          _loc6_ = int(LightRoadManager.instance.model.pointGroup[_loc1_][1][_loc3_] - 1);
          if (LightRoadManager.instance.model.thingsType[_loc6_] == 0) {
            _loc5_ = false;
            break;
          }
          _loc3_++;
        }
        if (_loc5_) {
          this.createCartoon(String(LightRoadManager.instance.model.pointGroup[_loc1_][0]));
        }
      }
      _loc1_++;
    }
  }

  createCartoon(param1: string): void {
    if (this._cartoon == null) {
      this._cartoon = [];
    }
    var _loc2_: LightCartoonInfo = new LightCartoonInfo(param1);
    this._cartoon.push(_loc2_);
    this.addToContent(_loc2_.MC);
  }

  removeAllCartoon(): void {
    var _loc1_: LightCartoonInfo = null;
    if (this._cartoon) {
      while (this._cartoon.length) {
        _loc1_ = $as(this._cartoon[0], LightCartoonInfo);
        _loc1_.dispose();
        this._cartoon.shift();
      }
    }
  }

  initGiftItem(): void {
    var _loc2_: number = 0;
    var _loc4_: GiftItem = null;
    _loc2_ = 0;
    var _loc3_: LightGiftInfo = null;
    _loc4_ = null;
    var _loc1_: number = 0;
    _loc2_ = 0;
    if (this._giftItem == null) {
      this._giftItem = [];
      _loc1_ = LightRoadManager.instance.model.thingsArray.length;
      _loc2_ = 0;
      while (true) {
        if (_loc2_ < _loc1_) {
          if (LightRoadManager.instance.model.thingsArray[_loc2_] != undefined) {
            continue;
          }
        }
      }
    }
    else {
      _loc1_ = this._giftItem.length;
      _loc2_ = 0;
      while (_loc2_ < _loc1_) {
        this._giftItem[_loc2_].upData();
        _loc2_++;
      }
    }
  }

  removeGiftItem(): void {
    while (this._giftItem.length) {
      ObjectUtils.disposeObject(this._giftItem[0]);
      this._giftItem.shift();
    }
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispatchEvent(new CrazyTankSocketEvent(CrazyTankSocketEvent.LIGHTROAD_SYSTEM, null, LightRoadPackageType.CLOSEMAINFRAME));
    }
  }

  __createHelpFrame(param1: MouseEvent): void {
    this.dispatchEvent(new CrazyTankSocketEvent(CrazyTankSocketEvent.LIGHTROAD_SYSTEM, null, LightRoadPackageType.OPENHELPRAME));
  }

  dispose(): void {
    this.removeEvent();
    this.removeGiftItem();
    this.removeAllCartoon();
    ObjectUtils.disposeAllChildren(this);
    super.dispose();
    this._ThingsBox = null;
    this._Bg = null;
    this._helpBtn = null;
  }

}
$class(MainFrame, "lightRoad.view.MainFrame", {
  fields(this: MainFrame) {
    this._helpBtn ??= null;
    this._Bg ??= null;
    this._giftItem ??= null;
    this._ThingsBox ??= null;
    this._dayShowText ??= null;
    this._mC12 ??= null;
    this._mC34 ??= null;
    this._mC56 ??= null;
    this._mC78 ??= null;
    this._mC89 ??= null;
    this._mC1011 ??= null;
    this._mC1213 ??= null;
    this._mC17 ??= null;
    this._cartoon ??= null;
  },
});
