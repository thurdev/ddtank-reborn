// Gerado de `road7th/utils/StringHelper.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int, uint } from "@ddt/flash/as3";
import { Point } from "@ddt/flash/geom/Point";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { TextField } from "@ddt/flash/text/TextField";

export class StringHelper {
  static blankSpaceType: any[] = [9, 61656, 59349, 59350, 59351, 59352, 59353, 59354, 59355, 59355, 59356, 59357, 59358, 59359, 59360, 59361, 59362, 59363, 59364, 59365];
  static readonly OFFSET: number = 2000;
  static readonly reg: RegExp = /[^\x00-\xff]{1,}/g;
  static readonly _leftReg: RegExp = /</g;
  static readonly _rightReg: RegExp = />/g;
  static idR1: RegExp = /^[1-9]\d{7}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}$/;
  static idR2: RegExp = /^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}(\d|x|X)$/;

  constructor() {
    $init(this);
  }

  static trimLeft(param1: string): string {
    if (!param1) {
      return param1;
    }
    return param1.replace(/^\s*/g, "");
  }

  static trim(param1: string): string {
    if (!param1) {
      return param1;
    }
    return param1.replace(/(^\s*)|(\s*$)/g, "");
  }

  static trimRight(param1: string): string {
    return param1.replace(/\s*$/g, "");
  }

  static trimAll(param1: string): string {
    var _loc2_: string = StringHelper.trim(param1);
    var _loc3_: string = "";
    var _loc4_: number = 0;
    while (_loc4_ < _loc2_.length) {
      if (StringHelper.blankSpaceType.indexOf(_loc2_.charCodeAt(_loc4_)) <= -1) {
        _loc3_ += _loc2_.charAt(_loc4_);
      }
      _loc4_++;
    }
    return _loc3_;
  }

  static replaceStr(param1: string, param2: string, param3: string): string {
    return param1.split(param2).join(param3);
  }

  static isNullOrEmpty(param1: string): boolean {
    return param1 == null || param1 == "";
  }

  static stringToPath(param1: string): any[] {
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc2_: any[] = new Array();
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      _loc4_ = int(param1.charCodeAt(_loc3_));
      _loc5_ = int(param1.charCodeAt(_loc3_ + 1));
      _loc2_.push(new Point(_loc4_ - StringHelper.OFFSET, _loc5_ - StringHelper.OFFSET));
      _loc3_ += 2;
    }
    return _loc2_;
  }

  static stringToPoint(param1: string): Point {
    return new Point(param1.charCodeAt(0) - StringHelper.OFFSET, param1.charCodeAt(1) - StringHelper.OFFSET);
  }

  static pathToString(param1: any[]): string {
    if (param1 == null || param1.length <= 0) {
      return "";
    }
    var _loc2_: string = "";
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      _loc2_ += String.fromCharCode(Math.round(param1[_loc3_].x + StringHelper.OFFSET));
      _loc2_ += String.fromCharCode(Math.round(param1[_loc3_].y + StringHelper.OFFSET));
      _loc3_++;
    }
    return _loc2_;
  }

  static pointToString(param1: Point): string {
    var _loc2_: string = "";
    _loc2_ += String.fromCharCode(Math.round(param1.x + StringHelper.OFFSET));
    return _loc2_ + String.fromCharCode(Math.round(param1.y + StringHelper.OFFSET));
  }

  static numberToString(param1: number): string {
    param1 = +param1;
    return String.fromCharCode(Math.round(param1 + StringHelper.OFFSET));
  }

  static stringToNumber(param1: string): number {
    return param1.charCodeAt(0) - StringHelper.OFFSET;
  }

  static getIsBiggerMaxCHchar(param1: string, param2: number): boolean {
    param2 >>>= 0;
    var _loc3_: ByteArray = new ByteArray();
    _loc3_.writeUTF(StringHelper.trim(param1));
    if (_loc3_.length > param2 * 3 + 2) {
      return true;
    }
    return false;
  }

  static getRandomNumber(): string {
    var _loc1_: number = uint(Math.round(Math.random() * 1000000));
    return _loc1_.toString();
  }

  static checkTextFieldLength(param1: TextField, param2: number, param3: string = null): void {
    param2 >>>= 0;
    var _loc4_: number = !!Boolean(param1.text) ? uint(uint((param1.text.match(StringHelper.reg) ?? []).join("").length)) : uint(uint(0));
    var _loc5_: number = !!Boolean(param3) ? uint(uint((param3.match(StringHelper.reg) ?? []).join("").length)) : uint(uint(0));
    param1.maxChars = param2 > _loc4_ + _loc5_ ? int(int(param2 - _loc4_ - _loc5_)) : (param2 > _loc5_ ? int(int(param2 - _loc5_)) : int(int(param2 / 2)));
  }

  static rePlaceHtmlTextField(param1: string): string {
    param1 = param1.replace(StringHelper._leftReg, "&lt;");
    return param1.replace(StringHelper._rightReg, "&gt;");
  }

  static parseTime(param1: string, param2: number): string {
    param2 >>>= 0;
    var _loc3_: string = param1;
    var _loc4_: Date = new Date(Number(_loc3_.substr(0, 4)), Number(_loc3_.substr(5, 2)) - 1, Number(_loc3_.substr(8, 2)));
    var _loc5_: Date = new Date();
    _loc5_.setTime(_loc4_.getTime() + (param2 + 1) * 24 * 60 * 60 * 1000);
    return String(_loc5_.getUTCFullYear()) + "-" + (_loc5_.getUTCMonth() + 1) + "-" + _loc5_.getUTCDate();
  }

  static cidCheck(param1: string): boolean {
    if (StringHelper.idR1.test(param1) || StringHelper.idR2.test(param1)) {
      return true;
    }
    return false;
  }

  static replaceHtmlTag(param1: string): string {
    return param1.replace(/<(\S*?)[^>]*>|<.*? \/>/g, "");
  }

  static replaceToHtmlText(param1: string): string {
    var _loc2_: TextField = new TextField();
    _loc2_.text = param1;
    return StringHelper.replaceHtmlTag(_loc2_.htmlText);
  }

  static getConvertedHtmlArray(param1: string): any[] {
    return (param1.match(/&[a-z]*?;/g) ?? []);
  }

  static format(param1: string, ...rest: any[]): string {
    if (rest == null || rest.length <= 0) {
      return param1;
    }
    var _loc3_: number = 0;
    while (_loc3_ < rest.length) {
      param1 = StringHelper.replaceStr(param1, "{" + _loc3_.toString() + "}", rest[_loc3_]);
      _loc3_++;
    }
    return param1;
  }

  static getConvertedLst(param1: string): any[] {
    return (param1.match(/&[a-z]*?;/g) ?? []);
  }

  static trimHtmlText(param1: string): string {
    param1 = StringHelper.trim(param1);
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc5_: RegExp = /<[\S+]>/g;
    var _loc6_: any = _loc5_.exec(param1);
    var _loc7_: string[] = [];
    while (_loc6_) {
      _loc3_ = int(_loc6_.index);
      _loc7_.push(param1.substring(_loc2_, _loc3_));
      _loc7_.push(_loc6_[0]);
      _loc2_ = _loc5_.lastIndex;
      _loc6_ = _loc5_.exec(param1);
    }
    _loc7_.push(param1.substring(_loc2_));
    _loc7_[2] = StringHelper.trimLeft(_loc7_[2]);
    _loc7_[_loc7_.length - 2] = StringHelper.trimRight(_loc7_[_loc7_.length - 2]);
    return _loc7_.join("");
  }

}
$class(StringHelper, "road7th.utils.StringHelper");
