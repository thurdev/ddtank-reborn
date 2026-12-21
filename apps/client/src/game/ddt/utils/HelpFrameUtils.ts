// Gerado de `ddt/utils/HelpFrameUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $is, $keys, $m } from "@ddt/flash/as3";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { PositionUtils } from "./PositionUtils";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { SoundManager } from "../manager/SoundManager";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { ComponentEvent } from "../../com/pickgliss/events/ComponentEvent";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { FrameEvent } from "../../com/pickgliss/events/FrameEvent";

export class HelpFrameUtils {
  static _instance: HelpFrameUtils = null;

  constructor() {
    $init(this);
  }

  static get Instance(): HelpFrameUtils {
    if (HelpFrameUtils._instance == null) {
      HelpFrameUtils._instance = new HelpFrameUtils();
    }
    return HelpFrameUtils._instance;
  }

  simpleHelpButton(param1: Sprite, param2: string, param3: any = null, param4: string = "", param5: any = null, param6: number = 0, param7: number = 0, param8: boolean = true, param9: boolean = true, param10: any = null, param11: number = 2): any {
    param6 = +param6; param7 = +param7; param11 |= 0;
    var _loc14_: any = undefined;
    var _loc12_: any = null;
    var _loc13_: any = ComponentFactory.Instance.creat(param2);
    if (param3) {
      if ($is(param3, Point)) {
        _loc13_.x = param3.x;
        _loc13_.y = param3.y;
      }
      else if ($is(param3, "String")) {
        PositionUtils.setPos(_loc13_, param3);
      }
      else {
        for (_loc14_ of $keys(param3)) {
          $dset(_loc13_, _loc14_, param3[_loc14_]);
        }
      }
    }
    if (param5) {
      _loc12_ = { "titleText": param4, "content": param5, "width": param6, "height": param7, "isShowContentBg": param8, "isShow": param9, "alertInfo": param10, "showLayerType": param11 };
      _loc13_.tipData = { "helpFrameData": _loc12_ };
      _loc13_.addEventListener("click", $m(this, "__helpButtonClick"));
      _loc13_.addEventListener("dispose", $m(this, "__helpButtonDispose"));
    }
    if (param1) {
      if ($is(param1, Frame)) {
        (param1 as Frame).addToContent(_loc13_);
      }
      else {
        param1.addChild(_loc13_);
      }
    }
    return _loc13_;
  }

  __helpButtonClick(param1: MouseEvent): void {
    var _loc2_: any = null;
    SoundManager.instance.playButtonSound();
    if (param1.currentTarget.hasOwnProperty("tipData") && param1.currentTarget.tipData && param1.currentTarget.tipData.helpFrameData) {
      _loc2_ = param1.currentTarget.tipData.helpFrameData;
      this.simpleHelpFrame(_loc2_.titleText, _loc2_.content, _loc2_.width, _loc2_.height, _loc2_.isShowContentBg, _loc2_.isShow, _loc2_.alertInfo, _loc2_.showLayerType);
    }
  }

  __helpButtonDispose(param1: ComponentEvent): void {
    param1.currentTarget.removeEventListener("click", $m(this, "__helpButtonClick"));
    param1.currentTarget.removeEventListener("dispose", $m(this, "__helpButtonDispose"));
  }

  simpleHelpFrame(param1: string, param2: any, param3: number, param4: number, param5: boolean = true, param6: boolean = true, param7: any = null, param8: number = 3): BaseAlerFrame {
    param3 = +param3; param4 = +param4; param8 |= 0;
    var _loc12_: AlertInfo = null;
    var _loc13_: BaseAlerFrame = null;
    var _loc14_: any = undefined;
    var _loc9_: any = null;
    var _loc10_: number = 0;
    var _loc11_: any = null;
    (_loc12_ = new AlertInfo()).sound = "008";
    _loc12_.mutiline = true;
    _loc12_.buttonGape = 15;
    _loc12_.autoDispose = true;
    _loc12_.showCancel = false;
    _loc12_.moveEnable = true;
    _loc12_.escEnable = true;
    _loc12_.submitLabel = LanguageMgr.GetTranslation("ok");
    if (param7) {
      if ($is(param7, AlertInfo)) {
        ObjectUtils.copyProperties(_loc12_, param7);
      }
      else {
        for (_loc14_ of $keys(param7)) {
          $dset(_loc12_, _loc14_, param7[_loc14_]);
        }
      }
    }
    (_loc13_ = ComponentFactory.Instance.creatComponentByStylename("BaseFrame")).info = _loc12_;
    _loc13_.moveInnerRectString = "0,30,0,30,1";
    _loc13_.width = param3;
    _loc13_.height = param4;
    _loc13_.titleText = param1;
    _loc13_.addEventListener("response", $m(this, "__helpFrameRespose"));
    if (param5) {
      (_loc9_ = ComponentFactory.Instance.creatComponentByStylename("core.Scale9CornerImage.scale9CornerImagereleaseContentTextBG")).width = _loc13_.width - 30;
      _loc9_.height = _loc13_.height - 98;
      _loc9_.x = (_loc13_.width - _loc9_.width) / 2;
      _loc9_.y = 40;
      _loc13_.addToContent(_loc9_);
    }
    if ($is(param2, DisplayObject)) {
      _loc13_.addToContent($as(param2, DisplayObject));
    }
    else if ($is(param2, "Array")) {
      _loc10_ = 0;
      while (_loc10_ < param2.length) {
        if ($is((_loc11_ = param2[_loc10_]), DisplayObject)) {
          _loc13_.addToContent($as(_loc11_, DisplayObject));
        }
        else {
          _loc13_.addToContent(ComponentFactory.Instance.creat($as(_loc11_, "String")));
        }
        _loc10_++;
      }
    }
    else {
      _loc13_.addToContent(ComponentFactory.Instance.creat($as(param2, "String")));
    }
    if (param6) {
      LayerManager.Instance.addToLayer(_loc13_, param8, true, 2);
    }
    return _loc13_;
  }

  __helpFrameRespose(param1: FrameEvent): void {
    if (param1.responseCode == 0 || param1.responseCode == 1) {
      SoundManager.instance.playButtonSound();
      param1.currentTarget.removeEventListener("response", $m(this, "__helpFrameRespose"));
      param1.currentTarget.dispose();
    }
  }

}
$class(HelpFrameUtils, "ddt.utils.HelpFrameUtils");
