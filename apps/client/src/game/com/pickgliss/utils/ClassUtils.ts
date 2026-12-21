// Gerado de `com/pickgliss/utils/ClassUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { getDefinitionByName, getQualifiedSuperclassName } from "@ddt/flash/utils/functions";
import { IllegalOperationError } from "@ddt/flash/errors/IllegalOperationError";
import type { ApplicationDomain } from "@ddt/flash/system/ApplicationDomain";

export class ClassUtils {
  static readonly INNERRECTANGLE: string = "com.pickgliss.geom.InnerRectangle";
  static readonly OUTTERRECPOS: string = "com.pickgliss.geom.OuterRectPos";
  static readonly RECTANGLE: string = "flash.geom.Rectangle";
  static readonly COLOR_MATIX_FILTER: string = "flash.filters.ColorMatrixFilter";
  static _appDomain: ApplicationDomain = null;

  constructor() {
    $init(this);
  }

  static CreatInstance(param1: string, param2: any[] = null): any {
    var _loc4_: any = null;
    var _loc3_: any = getDefinitionByName(param1);
    if (_loc3_ == null) {
      throw new IllegalOperationError("can\'t find the class of\"" + param1 + "\"in current domain");
    }
    if (param2 == null || param2.length == 0) {
      _loc4_ = new _loc3_();
    }
    else if (param2.length == 1) {
      _loc4_ = new _loc3_(param2[0]);
    }
    else if (param2.length == 2) {
      _loc4_ = new _loc3_(param2[0], param2[1]);
    }
    else if (param2.length == 3) {
      _loc4_ = new _loc3_(param2[0], param2[1], param2[2]);
    }
    else if (param2.length == 4) {
      _loc4_ = new _loc3_(param2[0], param2[1], param2[2], param2[3]);
    }
    else if (param2.length == 5) {
      _loc4_ = new _loc3_(param2[0], param2[1], param2[2], param2[3], param2[4]);
    }
    else if (param2.length == 6) {
      _loc4_ = new _loc3_(param2[0], param2[1], param2[2], param2[3], param2[4], param2[5]);
    }
    else if (param2.length == 7) {
      _loc4_ = new _loc3_(param2[0], param2[1], param2[2], param2[3], param2[4], param2[5], param2[6]);
    }
    else if (param2.length == 8) {
      _loc4_ = new _loc3_(param2[0], param2[1], param2[2], param2[3], param2[4], param2[5], param2[6], param2[7]);
    }
    else if (param2.length == 9) {
      _loc4_ = new _loc3_(param2[0], param2[1], param2[2], param2[3], param2[4], param2[5], param2[6], param2[7], param2[8]);
    }
    else if (param2.length == 10) {
      _loc4_ = new _loc3_(param2[0], param2[1], param2[2], param2[3], param2[4], param2[5], param2[6], param2[7], param2[8], param2[9]);
    }
    else if (param2.length == 11) {
      _loc4_ = new _loc3_(param2[0], param2[1], param2[2], param2[3], param2[4], param2[5], param2[6], param2[7], param2[8], param2[9], param2[10]);
    }
    else if (param2.length == 12) {
      _loc4_ = new _loc3_(param2[0], param2[1], param2[2], param2[3], param2[4], param2[5], param2[6], param2[7], param2[8], param2[9], param2[10], param2[11]);
    }
    else {
      if (param2.length != 13) {
        throw new IllegalOperationError("arguments too long");
      }
      _loc4_ = new _loc3_(param2[0], param2[1], param2[2], param2[3], param2[4], param2[5], param2[6], param2[7], param2[8], param2[9], param2[10], param2[11], param2[12]);
    }
    return _loc4_;
  }

  static get uiSourceDomain(): ApplicationDomain {
    return ClassUtils._appDomain;
  }

  static set uiSourceDomain(param1: ApplicationDomain) {
    ClassUtils._appDomain = param1;
  }

  static getDefinition(param1: string): any {
    return getDefinitionByName(param1);
  }

  static classIsBitmapData(param1: string): boolean {
    if (!ClassUtils._appDomain.hasDefinition(param1)) {
      return false;
    }
    var _loc2_: any = getDefinitionByName(param1);
    var _loc3_: string = getQualifiedSuperclassName(_loc2_);
    return _loc3_ == "flash.display::BitmapData";
  }

  static classIsComponent(param1: string): boolean {
    if (param1 == "com.pickgliss.ui.text.FilterFrameText" || param1 == "com.pickgliss.ui.controls.SimpleDropListTarget" || param1 == "ddt.view.FriendDropListTarget" || param1 == "com.pickgliss.ui.text.FilterFrameTextWithTips" || param1 == "eliteGame.view.EliteGamePaarungText") {
      return false;
    }
    return true;
  }

}
$class(ClassUtils, "com.pickgliss.utils.ClassUtils");
