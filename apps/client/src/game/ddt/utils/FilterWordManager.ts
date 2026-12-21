// Gerado de `ddt/utils/FilterWordManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, int, uint } from "@ddt/flash/as3";
import { StringHelper } from "../../road7th/utils/StringHelper";
import type { FilterWordAnalyzer } from "../data/analyze/FilterWordAnalyzer";

export class FilterWordManager {
  static unableChar: string = "";
  static CHANNEL_WORDS: any[] = ["当前", "公会", "组队", "私聊", "小喇叭", "大喇叭", "跨区大喇叭"];
  static WORDS: any[] = [];
  static SERVER_WORDS: any[] = [];
  static REPLACEWORD: string = "~!@#$@#$%~!@#$@#%^&@~!@#$@##$%*~!@#$$@#%^&@~!@#$@#@#";
  static readonly FILTER_TYPE_ALL: string = "all";
  static readonly FILTER_TYPE_CHAT: string = "chat";
  static readonly FILTER_TYPE_NAME: string = "name";
  static readonly FILTER_TYPE_SERVER: string = "server";

  constructor() {
    $init(this);
  }

  static setup(param1: FilterWordAnalyzer): void {
    FilterWordManager.WORDS = param1.words;
    FilterWordManager.SERVER_WORDS = param1.serverWords;
    FilterWordManager.unableChar = param1.unableChar;
    FilterWordManager.clearnUpNaN_Char(FilterWordManager.WORDS);
    FilterWordManager.clearnUpNaN_Char(FilterWordManager.SERVER_WORDS);
  }

  static clearnUpNaN_Char(param1: any[]): void {
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      if (StringHelper.trim(param1[_loc2_]).length == 0) {
        param1.splice(_loc2_, 1);
      }
      else {
        _loc2_++;
      }
    }
  }

  static containUnableChar(param1: string): boolean {
    var _loc2_: number = param1.length;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      if (FilterWordManager.unableChar.indexOf(param1.charAt(_loc3_)) > -1) {
        return true;
      }
      _loc3_++;
    }
    return false;
  }

  static isGotForbiddenWords(param1: string, param2: string = "chat"): boolean {
    var _loc5_: number = 0;
    var _loc3_: string = StringHelper.trimAll(param1.toLocaleLowerCase());
    var _loc4_: number = uint(FilterWordManager.WORDS.length);
    if (param2 == FilterWordManager.FILTER_TYPE_NAME || param2 == FilterWordManager.FILTER_TYPE_CHAT || param2 == FilterWordManager.FILTER_TYPE_ALL) {
      _loc5_ = 0;
      while (_loc5_ < _loc4_) {
        if (_loc3_.indexOf(FilterWordManager.WORDS[_loc5_]) > -1) {
          return true;
        }
        _loc5_++;
      }
    }
    if (param2 == FilterWordManager.FILTER_TYPE_SERVER) {
      _loc4_ = uint(FilterWordManager.SERVER_WORDS.length);
      _loc5_ = 0;
      while (_loc5_ < _loc4_) {
        if (_loc3_.indexOf(FilterWordManager.SERVER_WORDS[_loc5_]) > -1) {
          return true;
        }
        _loc5_++;
      }
    }
    return false;
  }

  static formatForbiddenWords(param1: string, param2: any[]): string {
    var _loc3_: string = null;
    var _loc7_: any = null;
    if (param2 != FilterWordManager.SERVER_WORDS) {
      _loc3_ = StringHelper.trimAll(param1.toLocaleLowerCase());
    }
    else {
      _loc3_ = param1;
    }
    var _loc4_: number = param2.length;
    var _loc5_: boolean = false;
    var _loc6_: number = 0;
    while (_loc6_ < _loc4_) {
      if (_loc3_.indexOf(param2[_loc6_]) > -1) {
        _loc5_ = true;
        _loc7_ = new Object();
        $dset(_loc7_, "word", param2[_loc6_]);
        $dset(_loc7_, "idx", _loc3_.indexOf(param2[_loc6_]));
        $dset(_loc7_, "length", _loc7_["word"].length);
        _loc3_ = FilterWordManager.replaceUpperOrLowerCase(_loc3_, _loc7_);
        param1 = FilterWordManager.replaceUpperOrLowerCase(param1, _loc7_);
        _loc6_ = 0;
      }
      _loc6_++;
    }
    return param1;
  }

  static formatChannelWords(param1: string): string {
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    if (!param1) {
      return undefined;
    }
    var _loc2_: number = FilterWordManager.CHANNEL_WORDS.length;
    var _loc3_: boolean = false;
    var _loc4_: number = 0;
    while (_loc4_ < _loc2_) {
      _loc5_ = uint(param1.indexOf(FilterWordManager.CHANNEL_WORDS[_loc4_]));
      _loc6_ = uint(_loc5_ - 1);
      _loc7_ = uint(_loc5_ + FilterWordManager.CHANNEL_WORDS[_loc4_].length);
      if (_loc5_ > -1) {
        if (_loc6_ > -1 && _loc7_ <= param1.length - 1) {
          if (param1.slice(_loc6_, _loc6_ + 1) == "[" && param1.slice(_loc7_, _loc7_ + 1) == "]") {
            _loc3_ = true;
            param1 = param1.slice(0, _loc5_) + FilterWordManager.getXXX(FilterWordManager.CHANNEL_WORDS[_loc4_].length) + param1.slice(_loc7_);
          }
        }
      }
      _loc4_++;
    }
    if (_loc3_ && param1) {
      return param1;
    }
    return undefined;
  }

  static replaceUpperOrLowerCase(param1: string, param2: any): string {
    var _loc5_: string = null;
    var _loc3_: number = int(param2["idx"]);
    var _loc4_: number = int(param2["length"]);
    if (_loc3_ + _loc4_ >= param1.length) {
      _loc5_ = param1.slice(_loc3_);
    }
    else {
      _loc5_ = param1.slice(_loc3_, _loc3_ + _loc4_);
    }
    return param1.replace(_loc5_, FilterWordManager.getXXX(_loc4_));
  }

  static filterWrod(param1: string): string {
    var _loc4_: string = null;
    var _loc2_: string = StringHelper.trimAll(param1);
    var _loc3_: string = FilterWordManager.formatChannelWords(_loc2_);
    if (_loc3_) {
      _loc4_ = FilterWordManager.formatForbiddenWords(_loc3_, FilterWordManager.WORDS);
    }
    else {
      _loc4_ = FilterWordManager.formatForbiddenWords(_loc2_, FilterWordManager.WORDS);
    }
    if (_loc4_) {
      return _loc4_;
    }
    if (_loc3_) {
      return _loc3_;
    }
    return _loc2_;
  }

  static filterWrodFromServer(param1: string): string {
    if (FilterWordManager.isGotForbiddenWords(param1, FilterWordManager.FILTER_TYPE_SERVER)) {
      param1 = FilterWordManager.formatForbiddenWords(param1, FilterWordManager.SERVER_WORDS);
    }
    return param1;
  }

  static IsNullorEmpty(param1: string): boolean {
    param1 = StringHelper.trim(param1);
    return StringHelper.isNullOrEmpty(param1);
  }

  static getXXX(param1: number): string {
    param1 |= 0;
    var _loc2_: number = uint(Math.round(Math.random() * (FilterWordManager.REPLACEWORD.length / 4)));
    return FilterWordManager.REPLACEWORD.slice(_loc2_, _loc2_ + param1);
  }

}
$class(FilterWordManager, "ddt.utils.FilterWordManager");
