// Gerado de `com/pickgliss/utils/StringUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $is, $keys, $m, int, uint } from "@ddt/flash/as3";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";

export class StringUtils {
  static readonly BASE64: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  static _reg: RegExp = /\{(\d+)\}/;

  constructor() {
    $init(this);
  }

  static afterFirst(param1: string, param2: string): string {
    if (param1 == null) {
      return "";
    }
    var _loc3_: number = param1.indexOf(param2);
    if (_loc3_ == -1) {
      return "";
    }
    _loc3_ += param2.length;
    return param1.substr(_loc3_);
  }

  static afterLast(param1: string, param2: string): string {
    if (param1 == null) {
      return "";
    }
    var _loc3_: number = param1.lastIndexOf(param2);
    if (_loc3_ == -1) {
      return "";
    }
    _loc3_ += param2.length;
    return param1.substr(_loc3_);
  }

  static beginsWith(param1: string, param2: string): boolean {
    if (param1 == null) {
      return false;
    }
    return param1.indexOf(param2) == 0;
  }

  static beforeFirst(param1: string, param2: string): string {
    if (param1 == null) {
      return "";
    }
    var _loc3_: number = param1.indexOf(param2);
    if (_loc3_ == -1) {
      return "";
    }
    return param1.substr(0, _loc3_);
  }

  static beforeLast(param1: string, param2: string): string {
    if (param1 == null) {
      return "";
    }
    var _loc3_: number = param1.lastIndexOf(param2);
    if (_loc3_ == -1) {
      return "";
    }
    return param1.substr(0, _loc3_);
  }

  static between(param1: string, param2: string, param3: string): string {
    var _loc6_: number = 0;
    var _loc4_: string = "";
    if (param1 == null) {
      return _loc4_;
    }
    var _loc5_: number = param1.indexOf(param2);
    if (_loc5_ != -1) {
      _loc5_ += param2.length;
      _loc6_ = param1.indexOf(param3, _loc5_);
      if (_loc6_ != -1) {
        _loc4_ = param1.substr(_loc5_, _loc6_ - _loc5_);
      }
    }
    return _loc4_;
  }

  static block(param1: string, param2: number, param3: string = "."): any[] {
    param2 >>>= 0;
    var _loc7_: string = null;
    var _loc4_: any[] = new Array();
    if (param1 == null || !StringUtils.contains(param1, param3)) {
      return _loc4_;
    }
    var _loc5_: number = 0;
    var _loc6_: number = uint(param1.length);
    while (_loc5_ < _loc6_) {
      _loc7_ = param1.substr(_loc5_, param2);
      if (!StringUtils.contains(_loc7_, param3)) {
        _loc4_.push(StringUtils.truncate(_loc7_, _loc7_.length));
        _loc5_ += _loc7_.length;
      }
      _loc7_ = _loc7_.replace(new RegExp("[^" + param3 + "]+$"), "");
      _loc4_.push(_loc7_);
      _loc5_ += _loc7_.length;
    }
    return _loc4_;
  }

  static capitalize(param1: string, ...rest: any[]): string {
    var _loc3_: string = StringUtils.trimLeft(param1);
    if (rest[0] === true) {
      return _loc3_.replace(/^.|\s+(.)/, $m(StringUtils, "_upperCase"));
    }
    return _loc3_.replace(/(^\w)/, $m(StringUtils, "_upperCase"));
  }

  static ljust(param1: string, param2: number, param3: string = " "): string {
    param2 >>>= 0;
    var _loc4_: string = param3.substr(0, 1);
    if (param1.length < param2) {
      return param1 + StringUtils.repeat(_loc4_, param2 - param1.length);
    }
    return param1;
  }

  static rjust(param1: string, param2: number, param3: string = " "): string {
    param2 >>>= 0;
    var _loc4_: string = param3.substr(0, 1);
    if (param1.length < param2) {
      return StringUtils.repeat(_loc4_, param2 - param1.length) + param1;
    }
    return param1;
  }

  static center(param1: string, param2: number, param3: string = " "): string {
    param2 >>>= 0;
    var _loc5_: number = 0;
    var _loc6_: string = null;
    var _loc7_: string = null;
    var _loc4_: string = param3.substr(0, 1);
    if (param1.length < param2) {
      _loc5_ = uint(param2 - param1.length);
      _loc6_ = _loc5_ % 2 == 0 ? "" : _loc4_;
      _loc7_ = StringUtils.repeat(_loc4_, Math.round(_loc5_ / 2));
      return _loc7_ + param1 + _loc7_ + _loc6_;
    }
    return param1;
  }

  static repeat(param1: string, param2: number = 1): string {
    param2 >>>= 0;
    var _loc3_: string = "";
    while (param2--) {
      _loc3_ += param1;
    }
    return _loc3_;
  }

  static base64Encode(param1: string): string {
    var _loc5_: number = NaN;
    var _loc6_: number = NaN;
    var _loc7_: number = NaN;
    var _loc2_: string = "";
    var _loc3_: number = 0;
    var _loc4_: number = uint(param1.length);
    while (_loc3_ < _loc4_) {
      _loc5_ = param1.charCodeAt(_loc3_++) & 255;
      if (_loc3_ == _loc4_) {
        _loc2_ += StringUtils.BASE64.charAt(_loc5_ >> 2) + StringUtils.BASE64.charAt((_loc5_ & 3) << 4) + "==";
        break;
      }
      _loc6_ = param1.charCodeAt(_loc3_++);
      if (_loc3_ == _loc4_) {
        _loc2_ += StringUtils.BASE64.charAt(_loc5_ >> 2) + StringUtils.BASE64.charAt((_loc5_ & 3) << 4 | (_loc6_ & 240) >> 4) + "=";
        break;
      }
      _loc7_ = param1.charCodeAt(_loc3_++);
      _loc2_ += StringUtils.BASE64.charAt(_loc5_ >> 2) + StringUtils.BASE64.charAt((_loc5_ & 3) << 4 | (_loc6_ & 240) >> 4) + StringUtils.BASE64.charAt((_loc6_ & 15) << 2 | (_loc7_ & 192) >> 6) + StringUtils.BASE64.charAt(_loc7_ & 63);
    }
    return _loc2_;
  }

  static contains(param1: string, param2: string): boolean {
    if (param1 == null) {
      return false;
    }
    return param1.indexOf(param2) != -1;
  }

  static countOf(param1: string, param2: string, param3: boolean = true): number {
    if (param1 == null) {
      return 0;
    }
    var _loc4_: string = StringUtils.escapePattern(param2);
    var _loc5_: string = !param3 ? "ig" : "g";
    return uint((param1.match(new RegExp(_loc4_, _loc5_)) ?? []).length);
  }

  static editDistance(param1: string, param2: string): number {
    var _loc4_: number = 0;
    var _loc11_: string = null;
    var _loc12_: number = 0;
    var _loc13_: string = null;
    if (param1 == null) {
      param1 = "";
    }
    if (param2 == null) {
      param2 = "";
    }
    if (param1 == param2) {
      return 0;
    }
    var _loc3_: any[] = new Array();
    var _loc5_: number = uint(param1.length);
    var _loc6_: number = uint(param2.length);
    if (_loc5_ == 0) {
      return _loc6_;
    }
    if (_loc6_ == 0) {
      return _loc5_;
    }
    var _loc7_: number = 0;
    while (_loc7_ <= _loc5_) {
      _loc3_[_loc7_] = new Array();
      _loc7_++;
    }
    var _loc8_: number = 0;
    while (_loc8_ <= _loc5_) {
      $dset(_loc3_[_loc8_], 0, _loc8_);
      _loc8_++;
    }
    var _loc9_: number = 0;
    while (_loc9_ <= _loc6_) {
      $dset(_loc3_[0], _loc9_, _loc9_);
      _loc9_++;
    }
    var _loc10_: number = 1;
    while (_loc10_ <= _loc5_) {
      _loc11_ = param1.charAt(_loc10_ - 1);
      _loc12_ = 1;
      while (_loc12_ <= _loc6_) {
        _loc13_ = param2.charAt(_loc12_ - 1);
        if (_loc11_ == _loc13_) {
          _loc4_ = 0;
        }
        else {
          _loc4_ = 1;
        }
        $dset(_loc3_[_loc10_], _loc12_, Math.min(_loc3_[_loc10_ - 1][_loc12_] + 1, _loc3_[_loc10_][_loc12_ - 1] + 1, _loc3_[_loc10_ - 1][_loc12_ - 1] + _loc4_));
        _loc12_++;
      }
      _loc10_++;
    }
    return uint(_loc3_[_loc5_][_loc6_]);
  }

  static endsWith(param1: string, param2: string): boolean {
    return new RegExp(param2 + "$").test(param1);
  }

  static hasText(param1: string): boolean {
    var _loc2_: string = StringUtils.removeExtraWhitespace(param1);
    return !!_loc2_.length;
  }

  static isEmpty(param1: string): boolean {
    if (param1 == null) {
      return true;
    }
    return !param1.length;
  }

  static isNumeric(param1: string): boolean {
    if (param1 == null) {
      return false;
    }
    var _loc2_: RegExp = /^[-+]?\d*\.?\d+(?:[eE][-+]?\d+)?$/;
    return _loc2_.test(param1);
  }

  static padLeft(param1: string, param2: string, param3: number): string {
    param3 >>>= 0;
    var _loc4_: string = param1;
    while (_loc4_.length < param3) {
      _loc4_ = param2 + _loc4_;
    }
    return _loc4_;
  }

  static padRight(param1: string, param2: string, param3: number): string {
    param3 >>>= 0;
    var _loc4_: string = param1;
    while (_loc4_.length < param3) {
      _loc4_ += param2;
    }
    return _loc4_;
  }

  static properCase(param1: string): string {
    if (param1 == null) {
      return "";
    }
    var _loc2_: string = param1.toLowerCase().replace(/\b([^.?;!]+)/, $m(StringUtils, "capitalize"));
    return _loc2_.replace(/\b[i]\b/, "I");
  }

  static quote(param1: string): string {
    var _loc2_: RegExp = /[\\"\r\n]/g;
    return "\"" + param1.replace(_loc2_, $m(StringUtils, "_quote")) + "\"";
  }

  static relativePath(param1: string, param2: string, param3: string = "/"): string {
    var _loc4_: string = param1;
    if (StringUtils.endsWith(param1, "/")) {
      _loc4_ = StringUtils.beforeLast(param1, "/");
    }
    var _loc5_: string = param2;
    if (StringUtils.endsWith(param2, "/")) {
      _loc5_ = StringUtils.beforeLast(param2, "/");
    }
    var _loc6_: any[] = _loc4_.split(param3);
    var _loc7_: any[] = _loc5_.split(param3);
    var _loc8_: number = int(Math.min(_loc6_.length, _loc7_.length));
    var _loc9_: number = 0;
    var _loc10_: number = 0;
    while (_loc10_ < _loc8_) {
      if (_loc6_[_loc10_].toLowerCase() !== _loc7_[_loc10_].toLowerCase()) {
        break;
      }
      _loc9_++;
      _loc10_++;
    }
    if (_loc9_ == 0) {
      return param2;
    }
    var _loc11_: string = "";
    _loc8_ = _loc6_.length;
    _loc10_ = _loc9_;
    while (_loc10_ < _loc8_) {
      if (_loc10_ > _loc9_) {
        _loc11_ += param3;
      }
      _loc11_ += "..";
      _loc10_++;
    }
    if (_loc11_.length == 0) {
      _loc11_ = ".";
    }
    _loc8_ = _loc7_.length;
    _loc10_ = _loc9_;
    while (_loc10_ < _loc8_) {
      _loc11_ += param3;
      _loc11_ += _loc7_[_loc10_];
      _loc10_++;
    }
    return _loc11_;
  }

  static remove(param1: string, param2: string, param3: boolean = true): string {
    if (param1 == null) {
      return "";
    }
    var _loc4_: string = StringUtils.escapePattern(param2);
    var _loc5_: string = !param3 ? "ig" : "g";
    return param1.replace(new RegExp(_loc4_, _loc5_), "");
  }

  static removeExtraWhitespace(param1: string): string {
    if (param1 == null) {
      return "";
    }
    var _loc2_: string = StringUtils.trim(param1);
    return _loc2_.replace(/\s+/g, " ");
  }

  static reverse(param1: string): string {
    if (param1 == null) {
      return "";
    }
    return param1.split("").reverse().join("");
  }

  static reverseWords(param1: string): string {
    if (param1 == null) {
      return "";
    }
    return param1.split(/\s+/).reverse().join("");
  }

  static similarity(param1: string, param2: string): number {
    var _loc3_: number = StringUtils.editDistance(param1, param2);
    var _loc4_: number = uint(Math.max(param1.length, param2.length));
    if (_loc4_ == 0) {
      return 1;
    }
    return 1 - _loc3_ / _loc4_;
  }

  static stripTags(param1: string): string {
    if (param1 == null) {
      return "";
    }
    return param1.replace(/<\/?[^>]+>/igm, "");
  }

  static supplant(param1: string, ...rest: any[]): string {
    var _loc4_: any = null;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc3_: string = param1;
    if ($is(rest[0], "Object")) {
      for (_loc4_ of $keys(rest[0])) {
        _loc3_ = _loc3_.replace(new RegExp("\\{" + _loc4_ + "\\}", "g"), rest[0][_loc4_]);
      }
    }
    else {
      _loc5_ = rest.length;
      _loc6_ = 0;
      while (_loc6_ < _loc5_) {
        _loc3_ = _loc3_.replace(new RegExp("\\{" + _loc6_ + "\\}", "g"), rest[_loc6_]);
        _loc6_++;
      }
    }
    return _loc3_;
  }

  static swapCase(param1: string): string {
    if (param1 == null) {
      return "";
    }
    return param1.replace(/(\w)/, $m(StringUtils, "_swapCase"));
  }

  static trim(param1: string): string {
    if (param1 == null) {
      return "";
    }
    return param1.replace(/^\s+|\s+$/g, "");
  }

  static trimLeft(param1: string): string {
    if (param1 == null) {
      return "";
    }
    return param1.replace(/^\s+/, "");
  }

  static trimRight(param1: string): string {
    if (param1 == null) {
      return "";
    }
    return param1.replace(/\s+$/, "");
  }

  static truncate(param1: string, param2: number, param3: string = "..."): string {
    param2 >>>= 0;
    if (param1 == null) {
      return "";
    }
    if (param2 == 0) {
      param2 = uint(param1.length);
    }
    param2 -= param3.length;
    var _loc4_: string = param1;
    if (_loc4_.length > param2) {
      _loc4_ = _loc4_.substr(0, param2);
      if (/[^\s]/.test(param1.charAt(param2))) {
        _loc4_ = StringUtils.trimRight(_loc4_.replace(/\w+$|\s+$/, ""));
      }
      _loc4_ += param3;
    }
    return _loc4_;
  }

  static wordCount(param1: string): number {
    if (param1 == null) {
      return 0;
    }
    return uint((param1.match(/\b\w+\b/g) ?? []).length);
  }

  static escapePattern(param1: string): string {
    return param1.replace(/(\]|\[|\{|\}|\(|\)|\*|\+|\?|\.|\\)/g, "\\$1");
  }

  static _quote(param1: string, ...rest: any[]): string {
    switch (param1) {
      case "\\":
        return "\\\\";
      case "\r":
        return "\\r";
      case "\n":
        return "\\n";
      case "\"":
        return "\\\"";
      default:
        return null;
    }
  }

  static _upperCase(param1: string, ...rest: any[]): string {
    return param1.toUpperCase();
  }

  static _swapCase(param1: string, ...rest: any[]): string {
    var _loc3_: string = param1.toLowerCase();
    var _loc4_: string = param1.toUpperCase();
    switch (param1) {
      case _loc3_:
        return _loc4_;
      case _loc4_:
        return _loc3_;
      default:
        return param1;
    }
  }

  static converBoolean(param1: string): boolean {
    if (param1.toLowerCase() == "true") {
      return true;
    }
    return false;
  }

  static dictionaryKeyToString(param1: Dictionary): string {
    var _loc3_: any = null;
    var _loc2_: any[] = [];
    for (_loc3_ of $keys(param1)) {
      _loc2_.push(_loc3_);
    }
    return _loc2_.join(",");
  }

  static trimHtmlText(param1: string): string {
    return null;
  }

  static replaceValueByIndex(param1: string, ...rest: any[]): string {
    var _loc4_: number = 0;
    var _loc5_: string = null;
    var _loc6_: number = 0;
    var _loc3_: any = StringUtils._reg.exec(param1);
    while (_loc3_ && rest.length > 0) {
      _loc4_ = int(_loc3_[1]);
      _loc5_ = String(rest[_loc4_]);
      if (_loc4_ >= 0 && _loc4_ < rest.length) {
        _loc6_ = _loc5_.indexOf("$");
        if (_loc6_ > -1) {
          _loc5_ = _loc5_.slice(0, _loc6_) + "$" + _loc5_.slice(_loc6_);
        }
        param1 = param1.replace(StringUtils._reg, _loc5_);
      }
      else {
        param1 = param1.replace(StringUtils._reg, "{}");
      }
      _loc3_ = StringUtils._reg.exec(param1);
    }
    return param1;
  }

  static getTimeTick(): string {
    var _loc1_: Date = new Date();
    return _loc1_.time.toString();
  }

  static getSuffixStr(param1: string): string {
    return param1.substring(param1.lastIndexOf(".") + 1, param1.length);
  }

}
$class(StringUtils, "com.pickgliss.utils.StringUtils");
