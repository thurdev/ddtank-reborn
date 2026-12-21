// Gerado de `com/wirelust/as3zlib/InfCodes.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics, int, uint } from "@ddt/flash/as3";
import { System } from "./System";
import type { ZStream } from "./ZStream";
import type { InfBlocks } from "./InfBlocks";

export class InfCodes {
  declare dbits: number;
  declare dist: number;
  declare dtree: any[];
  declare dtree_index: number;
  declare getBits: number;
  declare lbits: number;
  declare len: number;
  declare lit: number;
  declare ltree: any[];
  declare ltree_index: number;
  declare mode: number;
  declare need: number;
  declare tree: any[];
  declare tree_index: number;

  static readonly BADCODE: number = 9;
  static readonly COPY: number = 5;
  static readonly DIST: number = 3;
  static readonly DISTEXT: number = 4;
  static readonly END: number = 8;
  static readonly LEN: number = 1;
  static readonly LENEXT: number = 2;
  static readonly LIT: number = 6;
  static readonly START: number = 0;
  static readonly WASH: number = 7;
  static readonly Z_BUF_ERROR: number = -5;
  static readonly Z_DATA_ERROR: number = -3;
  static readonly Z_ERRNO: number = -1;
  static readonly Z_MEM_ERROR: number = -4;
  static readonly Z_NEED_DICT: number = 2;
  static readonly Z_OK: number = 0;
  static readonly Z_STREAM_END: number = 1;
  static readonly Z_STREAM_ERROR: number = -2;
  static readonly Z_VERSION_ERROR: number = -6;
  declare static inflate_mask: any[];

  constructor() {
    $init(this);
  }

  free(param1: ZStream): void {
  }

  inflate_fast(param1: number, param2: number, param3: any[], param4: number, param5: any[], param6: number, param7: InfBlocks, param8: ZStream): number {
    param1 |= 0; param2 |= 0; param4 |= 0; param6 |= 0;
    var _loc25_: any = undefined;
    var _loc9_: number = 0;
    var _loc10_: any[] = null;
    var _loc11_: number = 0;
    var _loc12_: number = 0;
    var _loc13_: number = 0;
    var _loc14_: number = 0;
    var _loc15_: number = 0;
    var _loc16_: number = 0;
    var _loc17_: number = 0;
    var _loc18_: number = 0;
    var _loc19_: number = 0;
    var _loc20_: number = 0;
    var _loc21_: number = 0;
    var _loc22_: number = 0;
    var _loc23_: number = 0;
    var _loc24_: number = 0;
    _loc15_ = param8.next_in_index;
    _loc16_ = param8.avail_in;
    _loc13_ = param7.bitb;
    _loc14_ = param7.bitk;
    _loc17_ = param7.write;
    _loc18_ = _loc17_ < param7.read ? int(int(param7.read - _loc17_ - 1)) : int(int(param7.end - _loc17_));
    _loc19_ = int(InfCodes.inflate_mask[param1]);
    _loc20_ = int(InfCodes.inflate_mask[param2]);
    do {
      while (_loc14_ < 20) {
        _loc16_--;
        _loc13_ |= (param8.next_in.$get(_loc15_++) & 255) << _loc14_;
        _loc14_ += 8;
      }
      _loc9_ = _loc13_ & _loc19_;
      _loc10_ = param3;
      _loc11_ = param4;
      _loc24_ = (_loc11_ + _loc9_) * 3;
      if ((_loc12_ = int(_loc10_[_loc24_])) == 0) {
        _loc13_ >>= _loc10_[_loc24_ + 1];
        _loc14_ = int(_loc14_ - _loc10_[_loc24_ + 1]);
        _loc25_ = _loc17_ + 1;
        param7.window.$setAt(_loc25_, _loc10_[_loc24_ + 2]);
        _loc18_--;
      }
      else {
        while (true) {
          _loc13_ >>= _loc10_[_loc24_ + 1];
          _loc14_ = int(_loc14_ - _loc10_[_loc24_ + 1]);
          if ((_loc12_ & 16) != 0) {
            _loc12_ &= 15;
            _loc21_ = int(_loc10_[_loc24_ + 2] + (int(_loc13_) & InfCodes.inflate_mask[_loc12_]));
            _loc13_ >>= _loc12_;
            _loc14_ -= _loc12_;
            while (_loc14_ < 15) {
              _loc16_--;
              _loc13_ |= (param8.next_in.$get(_loc15_++) & 255) << _loc14_;
              _loc14_ += 8;
            }
            _loc9_ = _loc13_ & _loc20_;
            _loc10_ = param5;
            _loc11_ = param6;
            _loc24_ = (_loc11_ + _loc9_) * 3;
            _loc12_ = int(_loc10_[_loc24_]);
            while (true) {
              _loc13_ >>= _loc10_[_loc24_ + 1];
              _loc14_ = int(_loc14_ - _loc10_[_loc24_ + 1]);
              if ((_loc12_ & 16) != 0) {
                break;
              }
              if ((_loc12_ & 64) != 0) {
                param8.msg = "invalid distance code";
                _loc21_ = param8.avail_in - _loc16_;
                _loc21_ = _loc14_ >> 3 < _loc21_ ? int(int(_loc14_ >> 3)) : int(int(_loc21_));
                _loc16_ += _loc21_;
                _loc15_ -= _loc21_;
                _loc14_ -= _loc21_ << 3;
                param7.bitb = _loc13_;
              }
              continue;
              param7.bitk = _loc14_;
              param8.avail_in = _loc16_;
              param8.total_in += _loc15_ - param8.next_in_index;
              param8.next_in_index = _loc15_;
              param7.write = _loc17_;
              return InfCodes.Z_DATA_ERROR;
            }
            _loc12_ &= 15;
            while (_loc14_ < _loc12_) {
              _loc16_--;
              _loc13_ |= (param8.next_in.$get(_loc15_++) & 255) << _loc14_;
              _loc14_ += 8;
            }
            _loc22_ = int(_loc10_[_loc24_ + 2] + (_loc13_ & InfCodes.inflate_mask[_loc12_]));
            _loc13_ >>= _loc12_;
            _loc14_ -= _loc12_;
            _loc18_ -= _loc21_;
            if (_loc17_ >= _loc22_) {
              _loc23_ = _loc17_ - _loc22_;
              if (_loc17_ - _loc23_ > 0 && 2 > _loc17_ - _loc23_) {
                var _loc26_: any = _loc17_++;
                param7.window.$setAt(_loc26_, param7.window.$get(_loc23_++));
                var _loc27_: any = _loc17_++;
                param7.window.$setAt(_loc27_, param7.window.$get(_loc23_++));
                _loc21_ -= 2;
              }
              else {
                System.byteArrayCopy(param7.window, _loc23_, param7.window, _loc17_, 2);
                _loc17_ += 2;
                _loc23_ += 2;
                _loc21_ -= 2;
              }
            }
            else {
              _loc23_ = _loc17_ - _loc22_;
              do {
                _loc23_ += param7.end;
              }
              while (_loc23_ < 0);
              _loc12_ = param7.end - _loc23_;
              if (_loc21_ > _loc12_) {
                _loc21_ -= _loc12_;
                if (_loc17_ - _loc23_ > 0 && _loc12_ > _loc17_ - _loc23_) {
                  do {
                    _loc26_ = _loc17_++;
                    param7.window.$setAt(_loc26_, param7.window.$get(_loc23_++));
                  }
                  while (--_loc12_ != 0);
                }
                else {
                  System.byteArrayCopy(param7.window, _loc23_, param7.window, _loc17_, _loc12_);
                  _loc17_ += _loc12_;
                  _loc23_ += _loc12_;
                  _loc12_ = 0;
                }
                _loc23_ = 0;
              }
            }
            if (_loc17_ - _loc23_ > 0 && _loc21_ > _loc17_ - _loc23_) {
              do {
                _loc26_ = _loc17_++;
                param7.window.$setAt(_loc26_, param7.window.$get(_loc23_++));
              }
              while (--_loc21_ != 0);
            }
            else {
              System.byteArrayCopy(param7.window, _loc23_, param7.window, _loc17_, _loc21_);
              _loc17_ += _loc21_;
              _loc23_ += _loc21_;
              _loc21_ = 0;
            }
            break;
          }
          if ((_loc12_ & 64) != 0) {
            if ((_loc12_ & 32) != 0) {
              _loc21_ = param8.avail_in - _loc16_;
              _loc21_ = _loc14_ >> 3 < _loc21_ ? int(int(_loc14_ >> 3)) : int(int(_loc21_));
              _loc16_ += _loc21_;
              _loc15_ -= _loc21_;
              _loc14_ -= _loc21_ << 3;
              param7.bitb = _loc13_;
              param7.bitk = _loc14_;
              param8.avail_in = _loc16_;
              param8.total_in += _loc15_ - param8.next_in_index;
              param8.next_in_index = _loc15_;
              param7.write = _loc17_;
              return InfCodes.Z_STREAM_END;
            }
            param8.msg = "invalid literal/length code";
            _loc21_ = param8.avail_in - _loc16_;
            _loc21_ = _loc14_ >> 3 < _loc21_ ? int(int(_loc14_ >> 3)) : int(int(_loc21_));
            _loc16_ += _loc21_;
            _loc15_ -= _loc21_;
            _loc14_ -= _loc21_ << 3;
          }
          _loc9_ = int(_loc9_ + _loc10_[_loc24_ + 2]);
          _loc9_ += _loc13_ & InfCodes.inflate_mask[_loc12_];
          _loc24_ = (_loc11_ + _loc9_) * 3;
          if ((_loc12_ = int(_loc10_[_loc24_])) == 0) {
            _loc13_ >>= _loc10_[_loc24_ + 1];
            _loc14_ = int(_loc14_ - _loc10_[_loc24_ + 1]);
            _loc26_ = _loc17_++;
            param7.window.$setAt(_loc26_, _loc10_[_loc24_ + 2]);
            _loc18_--;
            break;
          }
          continue;
          param7.bitb = _loc13_;
          param7.bitk = _loc14_;
          param8.avail_in = _loc16_;
          param8.total_in += _loc15_ - param8.next_in_index;
          param8.next_in_index = _loc15_;
          param7.write = _loc17_;
          return InfCodes.Z_DATA_ERROR;
        }
      }
    }
    while (_loc18_ >= 258 && _loc16_ >= 10);
    _loc21_ = param8.avail_in - _loc16_;
    _loc21_ = _loc14_ >> 3 < _loc21_ ? int(int(_loc14_ >> 3)) : int(int(_loc21_));
    _loc16_ += _loc21_;
    _loc15_ -= _loc21_;
    _loc14_ -= _loc21_ << 3;
    param7.bitb = _loc13_;
    param7.bitk = _loc14_;
    param8.avail_in = _loc16_;
    param8.total_in += _loc15_ - param8.next_in_index;
    param8.next_in_index = _loc15_;
    param7.write = _loc17_;
    return InfCodes.Z_OK;
  }

  init(param1: number, param2: number, param3: any[], param4: number, param5: any[], param6: number, param7: ZStream): void {
    param1 |= 0; param2 |= 0; param4 |= 0; param6 |= 0;
    this.mode = InfCodes.START;
    this.lbits = uint(param1);
    this.dbits = uint(param2);
    this.ltree = param3;
    this.ltree_index = param4;
    this.dtree = param5;
    this.dtree_index = param6;
    this.tree = null;
  }

  proc(param1: InfBlocks, param2: ZStream, param3: number): number {
    param3 |= 0;
    var _loc15_: any = undefined;
    var _loc4_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc11_: number = 0;
    var _loc12_: number = 0;
    var _loc13_: number = 0;
    var _loc14_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc10_: number = 0;
    _loc10_ = param2.next_in_index;
    _loc11_ = param2.avail_in;
    _loc8_ = param1.bitb;
    _loc9_ = param1.bitk;
    _loc12_ = param1.write;
    _loc13_ = _loc12_ < param1.read ? int(int(param1.read - _loc12_ - 1)) : int(int(param1.end - _loc12_));
    while (true) {
      switch (this.mode) {
        case InfCodes.START:
          if (_loc13_ >= 258 && _loc11_ >= 10) {
            param1.bitb = _loc8_;
            param1.bitk = _loc9_;
            param2.avail_in = _loc11_;
            param2.total_in += _loc10_ - param2.next_in_index;
            param2.next_in_index = _loc10_;
            param1.write = _loc12_;
            param3 = this.inflate_fast(this.lbits, this.dbits, this.ltree, this.ltree_index, this.dtree, this.dtree_index, param1, param2);
            _loc10_ = param2.next_in_index;
            _loc11_ = param2.avail_in;
            _loc8_ = param1.bitb;
            _loc9_ = param1.bitk;
            _loc12_ = param1.write;
            _loc13_ = _loc12_ < param1.read ? int(int(param1.read - _loc12_ - 1)) : int(int(param1.end - _loc12_));
            if (param3 != InfCodes.Z_OK) {
              this.mode = param3 == InfCodes.Z_STREAM_END ? int(int(InfCodes.WASH)) : int(int(InfCodes.BADCODE));
              continue;
            }
          }
          this.need = this.lbits;
          this.tree = this.ltree;
          this.tree_index = this.ltree_index;
          this.mode = InfCodes.LEN;
        case InfCodes.LEN:
          _loc4_ = this.need;
          while (_loc9_ < _loc4_) {
            if (_loc11_ == 0) {
              param1.bitb = _loc8_;
              param1.bitk = _loc9_;
              param2.avail_in = _loc11_;
              param2.total_in += _loc10_ - param2.next_in_index;
            }
            continue;
            param2.next_in_index = _loc10_;
            param1.write = _loc12_;
            param3 = InfCodes.Z_OK;
            _loc11_--;
            _loc8_ |= (param2.next_in.$get(_loc10_++) & 255) << _loc9_;
            _loc9_ += 8;
            return param1.inflate_flush(param2, param3);
          }
          _loc6_ = (this.tree_index + (_loc8_ & InfCodes.inflate_mask[_loc4_])) * 3;
          _loc8_ >>>= this.tree[_loc6_ + 1];
          _loc9_ = int(_loc9_ - this.tree[_loc6_ + 1]);
          _loc7_ = int(this.tree[_loc6_]);
          if (_loc7_ == 0) {
            this.lit = int(this.tree[_loc6_ + 2]);
            this.mode = InfCodes.LIT;
            continue;
            param2.total_in += _loc10_ - param2.next_in_index;
          }
          if ((_loc7_ & 16) != 0) {
            this.getBits = _loc7_ & 15;
            this.len = int(this.tree[_loc6_ + 2]);
            this.mode = InfCodes.LENEXT;
            continue;
          }
          if ((_loc7_ & 64) != 0) {
            if ((_loc7_ & 32) == 0) {
              this.mode = InfCodes.BADCODE;
              param2.msg = "invalid literal/length code";
              param3 = InfCodes.Z_DATA_ERROR;
              param1.bitb = _loc8_;
              param1.bitk = _loc9_;
            }
            this.mode = InfCodes.WASH;
            continue;
            param2.avail_in = _loc11_;
          }
          this.need = _loc7_;
          this.tree_index = int(_loc6_ / 3 + this.tree[_loc6_ + 2]);
          continue;
          param2.next_in_index = _loc10_;
          param1.write = _loc12_;
          return param1.inflate_flush(param2, param3);
          break;
        case InfCodes.LENEXT:
          _loc4_ = this.getBits;
          while (_loc9_ < _loc4_) {
            if (_loc11_ == 0) {
              param1.bitb = _loc8_;
              param1.bitk = _loc9_;
              param2.avail_in = _loc11_;
              param2.total_in += _loc10_ - param2.next_in_index;
            }
            continue;
            param2.next_in_index = _loc10_;
            param1.write = _loc12_;
            param3 = InfCodes.Z_OK;
            _loc11_--;
            _loc8_ |= (param2.next_in.$get(_loc10_++) & 255) << _loc9_;
            _loc9_ += 8;
            return param1.inflate_flush(param2, param3);
          }
          this.len += _loc8_ & InfCodes.inflate_mask[_loc4_];
          _loc8_ >>= _loc4_;
          _loc9_ -= _loc4_;
          this.need = this.dbits;
          this.tree = this.dtree;
          this.tree_index = this.dtree_index;
          this.mode = InfCodes.DIST;
        case InfCodes.DIST:
          _loc4_ = this.need;
          while (_loc9_ < _loc4_) {
            if (_loc11_ == 0) {
              param1.bitb = _loc8_;
              param1.bitk = _loc9_;
              param2.avail_in = _loc11_;
              param2.total_in += _loc10_ - param2.next_in_index;
            }
            continue;
            param2.next_in_index = _loc10_;
            param1.write = _loc12_;
            param3 = InfCodes.Z_OK;
            _loc11_--;
            _loc8_ |= (param2.next_in.$get(_loc10_++) & 255) << _loc9_;
            _loc9_ += 8;
            return param1.inflate_flush(param2, param3);
          }
          _loc6_ = (this.tree_index + (_loc8_ & InfCodes.inflate_mask[_loc4_])) * 3;
          _loc8_ >>= this.tree[_loc6_ + 1];
          _loc9_ = int(_loc9_ - this.tree[_loc6_ + 1]);
          _loc7_ = int(this.tree[_loc6_]);
          if ((_loc7_ & 16) == 0) {
            if ((_loc7_ & 64) != 0) {
              this.mode = InfCodes.BADCODE;
              param2.msg = "invalid distance code";
              param3 = InfCodes.Z_DATA_ERROR;
              param1.bitb = _loc8_;
              param1.bitk = _loc9_;
            }
            this.need = _loc7_;
            this.tree_index = int(_loc6_ / 3 + this.tree[_loc6_ + 2]);
            continue;
            param2.avail_in = _loc11_;
          }
          this.getBits = _loc7_ & 15;
          this.dist = int(this.tree[_loc6_ + 2]);
          this.mode = InfCodes.DISTEXT;
          continue;
          param2.total_in += _loc10_ - param2.next_in_index;
          param2.next_in_index = _loc10_;
          param1.write = _loc12_;
          return param1.inflate_flush(param2, param3);
          break;
        case InfCodes.DISTEXT:
          _loc4_ = this.getBits;
          while (_loc9_ < _loc4_) {
            if (_loc11_ == 0) {
              param1.bitb = _loc8_;
              param1.bitk = _loc9_;
              param2.avail_in = _loc11_;
              param2.total_in += _loc10_ - param2.next_in_index;
            }
            continue;
            param2.next_in_index = _loc10_;
            param1.write = _loc12_;
            param3 = InfCodes.Z_OK;
            _loc11_--;
            _loc8_ |= (param2.next_in.$get(_loc10_++) & 255) << _loc9_;
            _loc9_ += 8;
            return param1.inflate_flush(param2, param3);
          }
          this.dist += _loc8_ & InfCodes.inflate_mask[_loc4_];
          _loc8_ >>= _loc4_;
          _loc9_ -= _loc4_;
          this.mode = InfCodes.COPY;
        case InfCodes.COPY:
          _loc14_ = _loc12_ - this.dist;
          while (_loc14_ < 0) {
            _loc14_ += param1.end;
          }
          while (this.len != 0) {
            if (_loc13_ == 0) {
              if (_loc12_ == param1.end && param1.read != 0) {
                _loc12_ = 0;
                _loc13_ = _loc12_ < param1.read ? int(int(param1.read - _loc12_ - 1)) : int(int(param1.end - _loc12_));
              }
              if (_loc13_ == 0) {
                param1.write = _loc12_;
                param3 = param1.inflate_flush(param2, param3);
                _loc12_ = param1.write;
                _loc13_ = _loc12_ < param1.read ? int(int(param1.read - _loc12_ - 1)) : int(int(param1.end - _loc12_));
                if (_loc12_ == param1.end && param1.read != 0) {
                  _loc12_ = 0;
                  _loc13_ = _loc12_ < param1.read ? int(int(param1.read - _loc12_ - 1)) : int(int(param1.end - _loc12_));
                }
                if (_loc13_ == 0) {
                  param1.bitb = _loc8_;
                  param1.bitk = _loc9_;
                  param2.avail_in = _loc11_;
                  param2.total_in += _loc10_ - param2.next_in_index;
                  param2.next_in_index = _loc10_;
                  param1.write = _loc12_;
                  return param1.inflate_flush(param2, param3);
                }
              }
            }
            _loc15_ = _loc12_ + 1;
            param1.window.$setAt(_loc15_, param1.window.$get(_loc14_++));
            _loc13_--;
            if (_loc14_ == param1.end) {
              _loc14_ = 0;
            }
            --this.len;
          }
          this.mode = InfCodes.START;
          continue;
        case InfCodes.LIT:
          if (_loc13_ == 0) {
            if (_loc12_ == param1.end && param1.read != 0) {
              _loc12_ = 0;
              _loc13_ = _loc12_ < param1.read ? int(int(param1.read - _loc12_ - 1)) : int(int(param1.end - _loc12_));
            }
            if (_loc13_ == 0) {
              param1.write = _loc12_;
              param3 = param1.inflate_flush(param2, param3);
              _loc12_ = param1.write;
              _loc13_ = _loc12_ < param1.read ? int(int(param1.read - _loc12_ - 1)) : int(int(param1.end - _loc12_));
              if (_loc12_ == param1.end && param1.read != 0) {
                _loc12_ = 0;
                _loc13_ = _loc12_ < param1.read ? int(int(param1.read - _loc12_ - 1)) : int(int(param1.end - _loc12_));
              }
              if (_loc13_ == 0) {
                param1.bitb = _loc8_;
                param1.bitk = _loc9_;
                param2.avail_in = _loc11_;
                param2.total_in += _loc10_ - param2.next_in_index;
                param2.next_in_index = _loc10_;
                param1.write = _loc12_;
                return param1.inflate_flush(param2, param3);
              }
            }
          }
          param3 = InfCodes.Z_OK;
          var _loc16_: any = _loc12_++;
          param1.window.$setAt(_loc16_, this.lit);
          _loc13_--;
          this.mode = InfCodes.START;
          continue;
        case InfCodes.WASH:
          if (_loc9_ > 7) {
            _loc9_ -= 8;
            _loc11_++;
            _loc10_--;
          }
          param1.write = _loc12_;
          param3 = param1.inflate_flush(param2, param3);
          _loc12_ = param1.write;
          _loc13_ = _loc12_ < param1.read ? int(int(param1.read - _loc12_ - 1)) : int(int(param1.end - _loc12_));
          if (param1.read != param1.write) {
            param1.bitb = _loc8_;
            param1.bitk = _loc9_;
            param2.avail_in = _loc11_;
            param2.total_in += _loc10_ - param2.next_in_index;
            param2.next_in_index = _loc10_;
            param1.write = _loc12_;
            return param1.inflate_flush(param2, param3);
          }
          this.mode = InfCodes.END;
          break;
        case InfCodes.END:
          break;
        case InfCodes.BADCODE:
          param3 = InfCodes.Z_DATA_ERROR;
          param1.bitb = _loc8_;
          param1.bitk = _loc9_;
          param2.avail_in = _loc11_;
          param2.total_in += _loc10_ - param2.next_in_index;
          param2.next_in_index = _loc10_;
          param1.write = _loc12_;
          return param1.inflate_flush(param2, param3);
      }
      param3 = InfCodes.Z_STREAM_END;
      param1.bitb = _loc8_;
      param1.bitk = _loc9_;
      param2.avail_in = _loc11_;
      param2.total_in += _loc10_ - param2.next_in_index;
      param2.next_in_index = _loc10_;
      param1.write = _loc12_;
      return param1.inflate_flush(param2, param3);
    }
    param3 = InfCodes.Z_STREAM_ERROR;
    param1.bitb = _loc8_;
    param1.bitk = _loc9_;
    param2.avail_in = _loc11_;
    param2.total_in += _loc10_ - param2.next_in_index;
    param2.next_in_index = _loc10_;
    param1.write = _loc12_;
    return param1.inflate_flush(param2, param3);
  }

}
$class(InfCodes, "com.wirelust.as3zlib.InfCodes", {
  fields(this: InfCodes) {
    this.dbits ??= 0;
    this.dist ??= 0;
    this.dtree ??= null;
    this.dtree_index ??= 0;
    this.getBits ??= 0;
    this.lbits ??= 0;
    this.len ??= 0;
    this.lit ??= 0;
    this.ltree ??= null;
    this.ltree_index ??= 0;
    this.mode ??= 0;
    this.need ??= 0;
    this.tree ??= null;
    this.tree_index = 0;
  },
  describe: "v:dbits:uint;v:dist:int;v:dtree:Array;v:dtree_index:int;v:getBits:int;v:lbits:uint;v:len:int;v:lit:int;v:ltree:Array;v:ltree_index:int;v:mode:int;v:need:int;v:tree:Array;v:tree_index:int",
});
$statics(InfCodes, ["inflate_mask"], () => {
  InfCodes.inflate_mask = new Array(0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535);
});
