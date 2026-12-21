// Gerado de `com/wirelust/as3zlib/InfBlocks.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics, int, uint } from "@ddt/flash/as3";
import { InfCodes } from "./InfCodes";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { InfTree } from "./InfTree";
import { Cast } from "../util/Cast";
import { System } from "./System";
import type { ZStream } from "./ZStream";

export class InfBlocks {
  declare mode: number;
  declare left: number;
  declare table: number;
  declare index: number;
  declare blens: any[];
  declare bb: any[];
  declare tb: any[];
  declare codes: InfCodes;
  declare last: number;
  declare bitk: number;
  declare bitb: number;
  declare hufts: any[];
  declare window: ByteArray;
  declare end: number;
  declare read: number;
  declare write: number;
  declare checkfn: any;
  declare check: number;
  declare inftree: InfTree;

  static readonly MANY: number = 1440;
  declare static inflate_mask: any[];
  declare static border: any[];
  static readonly Z_OK: number = 0;
  static readonly Z_STREAM_END: number = 1;
  static readonly Z_NEED_DICT: number = 2;
  static readonly Z_ERRNO: number = -1;
  static readonly Z_STREAM_ERROR: number = -2;
  static readonly Z_DATA_ERROR: number = -3;
  static readonly Z_MEM_ERROR: number = -4;
  static readonly Z_BUF_ERROR: number = -5;
  static readonly Z_VERSION_ERROR: number = -6;
  static readonly TYPE: number = 0;
  static readonly LENS: number = 1;
  static readonly STORED: number = 2;
  static readonly TABLE: number = 3;
  static readonly BTREE: number = 4;
  static readonly DTREE: number = 5;
  static readonly CODES: number = 6;
  static readonly DRY: number = 7;
  static readonly DONE: number = 8;
  static readonly BAD: number = 9;

  constructor(param1: ZStream, param2: any, param3: number) {
    param3 |= 0;
    $init(this);
    this.hufts = new Array();
    this.window = new ByteArray();
    this.end = param3;
    this.checkfn = param2;
    this.mode = InfBlocks.TYPE;
    this.reset(param1, null);
  }

  reset(param1: ZStream, param2: any[]): void {
    if (param2 != null) {
      param2[0] = this.check;
    }
    if (this.mode == InfBlocks.BTREE || this.mode == InfBlocks.DTREE) {}
    if (this.mode == InfBlocks.CODES) {
      this.codes.free(param1);
    }
    this.mode = InfBlocks.TYPE;
    this.bitk = 0;
    this.bitb = 0;
    this.read = this.write = 0;
    if (this.checkfn != null) {
      param1.adler = this.check = param1._adler.adler32(0, null, 0, 0);
    }
  }

  proc(param1: ZStream, param2: number): number {
    param2 |= 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc10_: any[] = null;
    var _loc11_: any[] = null;
    var _loc12_: any[] = null;
    var _loc13_: any[] = null;
    var _loc15_: number = 0;
    var _loc16_: number = 0;
    var _loc17_: number = 0;
    var _loc18_: number = 0;
    _loc6_ = param1.next_in_index;
    _loc7_ = param1.avail_in;
    _loc4_ = this.bitb;
    _loc5_ = this.bitk;
    _loc8_ = this.write;
    _loc9_ = int(_loc8_ < this.read ? this.read - _loc8_ - 1 : this.end - _loc8_);
    while (true) {
      switch (this.mode) {
        case InfBlocks.TYPE:
          while (_loc5_ < 3) {
            if (_loc7_ == 0) {
              this.bitb = _loc4_;
              this.bitk = _loc5_;
              param1.avail_in = _loc7_;
              param1.total_in += _loc6_ - param1.next_in_index;
            }
            continue;
            param1.next_in_index = _loc6_;
            this.write = _loc8_;
            param2 = InfBlocks.Z_OK;
            _loc7_--;
            param1.next_in.position = uint(_loc6_++);
            _loc18_ = Cast.toByte(param1.next_in.readByte());
            _loc4_ |= (_loc18_ & 255) << _loc5_;
            _loc5_ += 8;
            return this.inflate_flush(param1, param2);
          }
          _loc3_ = int(_loc4_ & 7);
          this.last = _loc3_ & 1;
          switch (_loc3_ >>> 1) {
            case 0:
              _loc4_ >>>= 3;
              _loc5_ -= 3;
              _loc3_ = _loc5_ & 7;
              _loc4_ >>>= _loc3_;
              _loc5_ -= _loc3_;
              this.mode = InfBlocks.LENS;
              break;
            case 1:
              _loc10_ = new Array(1);
              _loc11_ = new Array(1);
              _loc12_ = new Array();
              _loc12_[0] = new Array();
              _loc13_ = new Array();
              _loc13_[0] = new Array();
              InfTree.inflate_trees_fixed(_loc10_, _loc11_, _loc12_, _loc13_, param1);
              this.codes.init(_loc10_[0], _loc11_[0], _loc12_[0], 0, _loc13_[0], 0, param1);
              _loc4_ >>>= 3;
              _loc5_ -= 3;
              this.mode = InfBlocks.CODES;
              break;
            case 2:
              _loc4_ >>>= 3;
              _loc5_ -= 3;
              this.mode = InfBlocks.TABLE;
              break;
            case 3:
              _loc4_ >>>= 3;
              _loc5_ -= 3;
              this.mode = InfBlocks.BAD;
              param1.msg = "invalid block type";
              param2 = InfBlocks.Z_DATA_ERROR;
              this.bitb = _loc4_;
              this.bitk = _loc5_;
              param1.avail_in = _loc7_;
              param1.total_in += _loc6_ - param1.next_in_index;
              param1.next_in_index = _loc6_;
              this.write = _loc8_;
              return this.inflate_flush(param1, param2);
          }
          continue;
        case InfBlocks.LENS:
          while (_loc5_ < 32) {
            if (_loc7_ == 0) {
              this.bitb = _loc4_;
              this.bitk = _loc5_;
              param1.avail_in = _loc7_;
              param1.total_in += _loc6_ - param1.next_in_index;
            }
            continue;
            param1.next_in_index = _loc6_;
            this.write = _loc8_;
            param2 = InfBlocks.Z_OK;
            _loc7_--;
            _loc4_ |= (param1.next_in.$get(_loc6_++) & 255) << _loc5_;
            _loc5_ += 8;
            return this.inflate_flush(param1, param2);
          }
          if ((~_loc4_ >>> 16 & 65535) != (_loc4_ & 65535)) {
            this.mode = InfBlocks.BAD;
            param1.msg = "invalid stored block lengths";
            param2 = InfBlocks.Z_DATA_ERROR;
            this.bitb = _loc4_;
            this.bitk = _loc5_;
            param1.avail_in = _loc7_;
            param1.total_in += _loc6_ - param1.next_in_index;
            param1.next_in_index = _loc6_;
            this.write = _loc8_;
            return this.inflate_flush(param1, param2);
          }
          this.left = _loc4_ & 65535;
          _loc4_ = _loc5_ = 0;
          this.mode = this.left != 0 ? int(int(InfBlocks.STORED)) : (this.last != 0 ? int(int(InfBlocks.DRY)) : int(int(InfBlocks.TYPE)));
          continue;
        case InfBlocks.STORED:
          if (_loc7_ == 0) {
            this.bitb = _loc4_;
            this.bitk = _loc5_;
            param1.avail_in = _loc7_;
            param1.total_in += _loc6_ - param1.next_in_index;
            param1.next_in_index = _loc6_;
            this.write = _loc8_;
            return this.inflate_flush(param1, param2);
          }
          if (_loc9_ == 0) {
            if (_loc8_ == this.end && this.read != 0) {
              _loc8_ = 0;
              _loc9_ = int(_loc8_ < this.read ? this.read - _loc8_ - 1 : this.end - _loc8_);
            }
            if (_loc9_ == 0) {
              this.write = _loc8_;
              param2 = this.inflate_flush(param1, param2);
              _loc8_ = this.write;
              _loc9_ = int(_loc8_ < this.read ? this.read - _loc8_ - 1 : this.end - _loc8_);
              if (_loc8_ == this.end && this.read != 0) {
                _loc8_ = 0;
                _loc9_ = int(_loc8_ < this.read ? this.read - _loc8_ - 1 : this.end - _loc8_);
              }
              if (_loc9_ == 0) {
                this.bitb = _loc4_;
                this.bitk = _loc5_;
                param1.avail_in = _loc7_;
                param1.total_in += _loc6_ - param1.next_in_index;
                param1.next_in_index = _loc6_;
                this.write = _loc8_;
                return this.inflate_flush(param1, param2);
              }
            }
          }
          param2 = InfBlocks.Z_OK;
          _loc3_ = this.left;
          if (_loc3_ > _loc7_) {
            _loc3_ = _loc7_;
          }
          if (_loc3_ > _loc9_) {
            _loc3_ = _loc9_;
          }
          System.byteArrayCopy(param1.next_in, _loc6_, this.window, _loc8_, _loc3_);
          _loc6_ += _loc3_;
          _loc7_ -= _loc3_;
          _loc8_ += _loc3_;
          _loc9_ -= _loc3_;
          if ((this.left = this.left - _loc3_) == 0) {
            this.mode = this.last != 0 ? int(int(InfBlocks.DRY)) : int(int(InfBlocks.TYPE));
          }
          continue;
        case InfBlocks.TABLE:
          while (_loc5_ < 14) {
            if (_loc7_ == 0) {
              this.bitb = _loc4_;
              this.bitk = _loc5_;
              param1.avail_in = _loc7_;
              param1.total_in += _loc6_ - param1.next_in_index;
            }
            continue;
            param1.next_in_index = _loc6_;
            this.write = _loc8_;
            param2 = InfBlocks.Z_OK;
            _loc7_--;
            _loc4_ |= (param1.next_in.$get(_loc6_++) & 255) << _loc5_;
            _loc5_ += 8;
            return this.inflate_flush(param1, param2);
          }
          if (((this.table = int(_loc4_ & 16383)) & 31) > 29 || (_loc3_ >> 5 & 31) > 29) {
            this.mode = InfBlocks.BAD;
            param1.msg = "too many length or distance symbols";
            param2 = InfBlocks.Z_DATA_ERROR;
            this.bitb = _loc4_;
            this.bitk = _loc5_;
            param1.avail_in = _loc7_;
            param1.total_in += _loc6_ - param1.next_in_index;
            param1.next_in_index = _loc6_;
            this.write = _loc8_;
            return this.inflate_flush(param1, param2);
          }
          _loc3_ = 258 + (_loc3_ & 31) + (_loc3_ >> 5 & 31);
          if (this.blens == null || this.blens.length < _loc3_) {
            this.blens = new Array();
          }
          else {
            _loc15_ = 0;
            while (_loc15_ < _loc3_) {
              this.blens[_loc15_] = 0;
              _loc15_++;
            }
          }
          _loc4_ >>>= 14;
          _loc5_ -= 14;
          this.index = 0;
          this.mode = InfBlocks.BTREE;
        case InfBlocks.BTREE:
          while (this.index < 4 + (this.table >>> 10)) {
            while (_loc5_ < 3) {
              if (_loc7_ == 0) {
                this.bitb = _loc4_;
                this.bitk = _loc5_;
                param1.avail_in = _loc7_;
                param1.total_in += _loc6_ - param1.next_in_index;
              }
              continue;
              param1.next_in_index = _loc6_;
              this.write = _loc8_;
              param2 = InfBlocks.Z_OK;
              _loc7_--;
              _loc4_ |= (param1.next_in.$get(_loc6_++) & 255) << _loc5_;
              _loc5_ += 8;
              return this.inflate_flush(param1, param2);
            }
            this.blens[InfBlocks.border[this.index++]] = _loc4_ & 7;
            _loc4_ >>>= 3;
            _loc5_ -= 3;
          }
          while (this.index < 19) {
            this.blens[InfBlocks.border[this.index++]] = 0;
          }
          this.bb[0] = 7;
          _loc3_ = this.inftree.inflate_trees_bits(this.blens, this.bb, this.tb, this.hufts, param1);
          if (_loc3_ != InfBlocks.Z_OK) {
            param2 = _loc3_;
            if (param2 == InfBlocks.Z_DATA_ERROR) {
              this.blens = null;
              this.mode = InfBlocks.BAD;
            }
            this.bitb = _loc4_;
            this.bitk = _loc5_;
            param1.avail_in = _loc7_;
            param1.total_in += _loc6_ - param1.next_in_index;
            param1.next_in_index = _loc6_;
            this.write = _loc8_;
            return this.inflate_flush(param1, param2);
          }
          this.index = 0;
          this.mode = InfBlocks.DTREE;
        case InfBlocks.DTREE:
          while (true) {
            _loc3_ = this.table;
            if (this.index >= 258 + (_loc3_ & 31) + (_loc3_ >> 5 & 31)) {
              break;
            }
            _loc3_ = int(this.bb[0]);
            while (_loc5_ < _loc3_) {
              if (_loc7_ == 0) {
                this.bitb = _loc4_;
                this.bitk = _loc5_;
                param1.avail_in = _loc7_;
                param1.total_in += _loc6_ - param1.next_in_index;
              }
              continue;
              param1.next_in_index = _loc6_;
              this.write = _loc8_;
              param2 = InfBlocks.Z_OK;
              _loc7_--;
              _loc4_ |= (param1.next_in.$get(_loc6_++) & 255) << _loc5_;
              _loc5_ += 8;
              return this.inflate_flush(param1, param2);
            }
            if (this.tb[0] == -1) {}
            _loc3_ = int(this.hufts[(this.tb[0] + (_loc4_ & InfBlocks.inflate_mask[_loc3_])) * 3 + 1]);
            _loc17_ = int(this.hufts[(this.tb[0] + (_loc4_ & InfBlocks.inflate_mask[_loc3_])) * 3 + 2]);
            if (_loc17_ < 16) {
              _loc4_ >>>= _loc3_;
              _loc5_ -= _loc3_;
              var _loc19_: any = this.index++;
              this.blens[_loc19_] = _loc17_;
            }
            else {
              _loc15_ = _loc17_ == 18 ? int(int(7)) : int(int(_loc17_ - 14));
              _loc16_ = _loc17_ == 18 ? int(int(11)) : int(int(3));
              while (_loc5_ < _loc3_ + _loc15_) {
                if (_loc7_ == 0) {
                  this.bitb = _loc4_;
                  this.bitk = _loc5_;
                  param1.avail_in = _loc7_;
                  param1.total_in += _loc6_ - param1.next_in_index;
                }
                continue;
                param1.next_in_index = _loc6_;
                this.write = _loc8_;
                param2 = InfBlocks.Z_OK;
                _loc7_--;
                _loc4_ |= (param1.next_in.$get(_loc6_++) & 255) << _loc5_;
                _loc5_ += 8;
                return this.inflate_flush(param1, param2);
              }
              _loc4_ >>>= _loc3_;
              _loc5_ -= _loc3_;
              _loc16_ += _loc4_ & InfBlocks.inflate_mask[_loc15_];
              _loc4_ >>>= _loc15_;
              _loc5_ -= _loc15_;
              _loc15_ = this.index;
              _loc3_ = this.table;
              if (_loc15_ + _loc16_ > 258 + (_loc3_ & 31) + (_loc3_ >> 5 & 31) || _loc17_ == 16 && _loc15_ < 1) {
                this.blens = null;
                this.mode = InfBlocks.BAD;
                param1.msg = "invalid bit length repeat";
                param2 = InfBlocks.Z_DATA_ERROR;
                this.bitb = _loc4_;
                this.bitk = _loc5_;
                param1.avail_in = _loc7_;
                param1.total_in += _loc6_ - param1.next_in_index;
                param1.next_in_index = _loc6_;
                this.write = _loc8_;
                return this.inflate_flush(param1, param2);
              }
              _loc17_ = _loc17_ == 16 ? int(int(this.blens[_loc15_ - 1])) : int(int(0));
              do {
                _loc19_ = _loc15_++;
                this.blens[_loc19_] = _loc17_;
              }
              while (--_loc16_ != 0);
              this.index = _loc15_;
            }
          }
          this.tb[0] = -1;
          _loc10_ = new Array();
          _loc11_ = new Array();
          _loc12_ = new Array();
          _loc13_ = new Array();
          _loc10_[0] = 9;
          _loc11_[0] = 6;
          _loc3_ = this.table;
          _loc3_ = this.inftree.inflate_trees_dynamic(257 + (_loc3_ & 31), 1 + (_loc3_ >> 5 & 31), this.blens, _loc10_, _loc11_, _loc12_, _loc13_, this.hufts, param1);
          if (_loc3_ != InfBlocks.Z_OK) {
            if (_loc3_ == InfBlocks.Z_DATA_ERROR) {
              this.blens = null;
              this.mode = InfBlocks.BAD;
            }
            param2 = _loc3_;
            this.bitb = _loc4_;
            this.bitk = _loc5_;
            param1.avail_in = _loc7_;
            param1.total_in += _loc6_ - param1.next_in_index;
            param1.next_in_index = _loc6_;
            this.write = _loc8_;
            return this.inflate_flush(param1, param2);
          }
          this.codes.init(_loc10_[0], _loc11_[0], this.hufts, _loc12_[0], this.hufts, _loc13_[0], param1);
          this.mode = InfBlocks.CODES;
        case InfBlocks.CODES:
          this.bitb = _loc4_;
          this.bitk = _loc5_;
          param1.avail_in = _loc7_;
          param1.total_in += _loc6_ - param1.next_in_index;
          param1.next_in_index = _loc6_;
          this.write = _loc8_;
          if ((param2 = this.codes.proc(this, param1, param2)) != InfBlocks.Z_STREAM_END) {
            return this.inflate_flush(param1, param2);
          }
          param2 = InfBlocks.Z_OK;
          this.codes.free(param1);
          _loc6_ = param1.next_in_index;
          _loc7_ = param1.avail_in;
          _loc4_ = this.bitb;
          _loc5_ = this.bitk;
          _loc8_ = this.write;
          _loc9_ = int(_loc8_ < this.read ? this.read - _loc8_ - 1 : this.end - _loc8_);
          if (this.last == 0) {
            this.mode = InfBlocks.TYPE;
            continue;
          }
          this.mode = InfBlocks.DRY;
        case InfBlocks.DRY:
          this.write = _loc8_;
          param2 = this.inflate_flush(param1, param2);
          _loc8_ = this.write;
          _loc9_ = int(_loc8_ < this.read ? this.read - _loc8_ - 1 : this.end - _loc8_);
          if (this.read != this.write) {
            this.bitb = _loc4_;
            this.bitk = _loc5_;
            param1.avail_in = _loc7_;
            param1.total_in += _loc6_ - param1.next_in_index;
            param1.next_in_index = _loc6_;
            this.write = _loc8_;
            return this.inflate_flush(param1, param2);
          }
          this.mode = InfBlocks.DONE;
          break;
        case InfBlocks.DONE:
          break;
        case InfBlocks.BAD:
          param2 = InfBlocks.Z_DATA_ERROR;
          this.bitb = _loc4_;
          this.bitk = _loc5_;
          param1.avail_in = _loc7_;
          param1.total_in += _loc6_ - param1.next_in_index;
          param1.next_in_index = _loc6_;
          this.write = _loc8_;
          return this.inflate_flush(param1, param2);
      }
      param2 = InfBlocks.Z_STREAM_END;
      this.bitb = _loc4_;
      this.bitk = _loc5_;
      param1.avail_in = _loc7_;
      param1.total_in += _loc6_ - param1.next_in_index;
      param1.next_in_index = _loc6_;
      this.write = _loc8_;
      return this.inflate_flush(param1, param2);
    }
    param2 = InfBlocks.Z_STREAM_ERROR;
    this.bitb = _loc4_;
    this.bitk = _loc5_;
    param1.avail_in = _loc7_;
    param1.total_in += _loc6_ - param1.next_in_index;
    param1.next_in_index = _loc6_;
    this.write = _loc8_;
    return this.inflate_flush(param1, param2);
  }

  free(param1: ZStream): void {
    this.reset(param1, null);
    this.window = null;
    this.hufts = null;
  }

  set_dictionary(param1: ByteArray, param2: number, param3: number): void {
    param2 |= 0; param3 |= 0;
    System.byteArrayCopy(param1, param2, this.window, 0, param3);
    this.read = this.write = param3;
  }

  sync_point(): number {
    return this.mode == InfBlocks.LENS ? int(int(1)) : int(int(0));
  }

  inflate_flush(param1: ZStream, param2: number): number {
    param2 |= 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    _loc4_ = param1.next_out_index;
    _loc5_ = this.read;
    _loc3_ = int((_loc5_ <= this.write ? this.write : this.end) - _loc5_);
    if (_loc3_ > param1.avail_out) {
      _loc3_ = param1.avail_out;
    }
    if (_loc3_ != 0 && param2 == InfBlocks.Z_BUF_ERROR) {
      param2 = InfBlocks.Z_OK;
    }
    param1.avail_out -= _loc3_;
    param1.total_out += _loc3_;
    if (this.checkfn != null) {
      param1.adler = this.check = param1._adler.adler32(this.check, this.window, _loc5_, _loc3_);
    }
    System.byteArrayCopy(this.window, _loc5_, param1.next_out, _loc4_, _loc3_);
    _loc4_ += _loc3_;
    _loc5_ += _loc3_;
    if (_loc5_ == this.end) {
      _loc5_ = 0;
      if (this.write == this.end) {
        this.write = 0;
      }
      _loc3_ = this.write - _loc5_;
      if (_loc3_ > param1.avail_out) {
        _loc3_ = param1.avail_out;
      }
      if (_loc3_ != 0 && param2 == InfBlocks.Z_BUF_ERROR) {
        param2 = InfBlocks.Z_OK;
      }
      param1.avail_out -= _loc3_;
      param1.total_out += _loc3_;
      if (this.checkfn != null) {
        param1.adler = this.check = param1._adler.adler32(this.check, this.window, _loc5_, _loc3_);
      }
      System.byteArrayCopy(this.window, _loc5_, param1.next_out, _loc4_, _loc3_);
      _loc4_ += _loc3_;
      _loc5_ += _loc3_;
    }
    param1.next_out_index = _loc4_;
    this.read = _loc5_;
    return param2;
  }

}
$class(InfBlocks, "com.wirelust.as3zlib.InfBlocks", {
  fields(this: InfBlocks) {
    this.mode ??= 0;
    this.left ??= 0;
    this.table ??= 0;
    this.index ??= 0;
    this.blens ??= null;
    this.bb ??= null;
    this.tb ??= null;
    this.codes ??= null;
    this.last ??= 0;
    this.bitk ??= 0;
    this.bitb ??= 0;
    this.hufts ??= null;
    this.window ??= null;
    this.end ??= 0;
    this.read ??= 0;
    this.write ??= 0;
    this.checkfn ??= null;
    this.check ??= NaN;
    this.inftree ??= null;
    this.bb = new Array();
    this.tb = new Array();
    this.codes = new InfCodes();
    this.inftree = new InfTree();
  },
  describe: "v:mode:int;v:left:int;v:table:int;v:index:int;v:blens:Array;v:bb:Array;v:tb:Array;v:codes:com.wirelust.as3zlib::InfCodes;v:last:int;v:bitk:int;v:bitb:int;v:hufts:Array;v:window:flash.utils::ByteArray;v:end:int;v:read:int;v:write:int;v:checkfn:Object;v:check:Number;v:inftree:com.wirelust.as3zlib::InfTree",
});
$statics(InfBlocks, ["inflate_mask","border"], () => {
  InfBlocks.inflate_mask = new Array(0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535);
  InfBlocks.border = new Array(16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15);
});
