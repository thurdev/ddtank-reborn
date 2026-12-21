// Gerado de `com/wirelust/as3zlib/InfTree.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics, int } from "@ddt/flash/as3";
import { System } from "./System";
import type { ZStream } from "./ZStream";

export class InfTree {
  declare hn: any[];
  declare v: any[];
  declare c: any[];
  declare r: any[];
  declare u: any[];
  declare x: any[];

  static readonly MANY: number = 1440;
  static readonly Z_OK: number = 0;
  static readonly Z_STREAM_END: number = 1;
  static readonly Z_NEED_DICT: number = 2;
  static readonly Z_ERRNO: number = -1;
  static readonly Z_STREAM_ERROR: number = -2;
  static readonly Z_DATA_ERROR: number = -3;
  static readonly Z_MEM_ERROR: number = -4;
  static readonly Z_BUF_ERROR: number = -5;
  static readonly Z_VERSION_ERROR: number = -6;
  static readonly fixed_bl: number = 9;
  static readonly fixed_bd: number = 5;
  declare static fixed_tl: any[];
  declare static fixed_td: any[];
  declare static cplens: any[];
  declare static cplext: any[];
  declare static cpdist: any[];
  declare static cpdext: any[];
  static readonly BMAX: number = 15;

  constructor() {
    $init(this);
  }

  static inflate_trees_fixed(param1: any[], param2: any[], param3: any[], param4: any[], param5: ZStream): number {
    param1[0] = InfTree.fixed_bl;
    param2[0] = InfTree.fixed_bd;
    param3[0] = InfTree.fixed_tl;
    param4[0] = InfTree.fixed_td;
    return InfTree.Z_OK;
  }

  huft_build(param1: any[], param2: number, param3: number, param4: number, param5: any[], param6: any[], param7: any[], param8: any[], param9: any[], param10: any[], param11: any[]): number {
    param2 |= 0; param3 |= 0; param4 |= 0;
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
    var _loc25_: number = 0;
    var _loc26_: number = 0;
    _loc21_ = 0;
    _loc16_ = param3;
    do {
      ++this.c[param1[param2 + _loc21_]];
      _loc21_++;
      _loc16_--;
    }
    while (_loc16_ != 0);
    if (this.c[0] == param3) {
      param7[0] = -1;
      param8[0] = 0;
      return InfTree.Z_OK;
    }
    _loc19_ = int(param8[0]);
    _loc17_ = 1;
    while (_loc17_ <= InfTree.BMAX) {
      if (this.c[_loc17_] != 0) {
        break;
      }
      _loc17_++;
    }
    _loc18_ = _loc17_;
    if (_loc19_ < _loc17_) {
      _loc19_ = _loc17_;
    }
    _loc16_ = InfTree.BMAX;
    while (_loc16_ != 0) {
      if (this.c[_loc16_] != 0) {
        break;
      }
      _loc16_--;
    }
    _loc14_ = _loc16_;
    if (_loc19_ > _loc16_) {
      _loc19_ = _loc16_;
    }
    param8[0] = _loc19_;
    _loc25_ = 1 << _loc17_;
    while (_loc17_ < _loc16_) {
      if ((_loc25_ = int(_loc25_ - this.c[_loc17_])) < 0) {
        return InfTree.Z_DATA_ERROR;
      }
      _loc17_++;
      _loc25_ <<= 1;
    }
    if ((_loc25_ = int(_loc25_ - this.c[_loc16_])) < 0) {
      return InfTree.Z_DATA_ERROR;
    }
    this.c[_loc16_] += _loc25_;
    this.x[1] = _loc17_ = 0;
    _loc21_ = 1;
    _loc24_ = 2;
    while (--_loc16_ != 0) {
      this.x[_loc24_] = _loc17_ = int(_loc17_ + this.c[_loc21_]);
      _loc24_++;
      _loc21_++;
    }
    _loc16_ = 0;
    _loc21_ = 0;
    do {
      if ((_loc17_ = int(param1[param2 + _loc21_])) != 0) {
        var _loc27_: any = this.x[_loc17_]++;
        param11[_loc27_] = _loc16_;
      }
      _loc21_++;
    }
    while (++_loc16_ < param3);
    param3 = int(this.x[_loc14_]);
    this.x[0] = _loc16_ = 0;
    _loc21_ = 0;
    _loc15_ = -1;
    _loc23_ = -_loc19_;
    this.u[0] = 0;
    _loc22_ = 0;
    _loc26_ = 0;
    while (_loc18_ <= _loc14_) {
      _loc12_ = int(this.c[_loc18_]);
      while (_loc12_-- != 0) {
        while (_loc18_ > _loc23_ + _loc19_) {
          _loc15_++;
          _loc23_ += _loc19_;
          _loc26_ = _loc14_ - _loc23_;
          _loc26_ = _loc26_ > _loc19_ ? int(int(_loc19_)) : int(int(_loc26_));
          if ((_loc13_ = 1 << (_loc17_ = _loc18_ - _loc23_)) > _loc12_ + 1) {
            _loc13_ -= _loc12_ + 1;
            _loc24_ = _loc18_;
            if (_loc17_ < _loc26_) {
              while (++_loc17_ < _loc26_) {
                if ((_loc13_ = _loc13_ << 1) <= this.c[++_loc24_]) {
                  break;
                }
                _loc13_ = int(_loc13_ - this.c[_loc24_]);
              }
            }
          }
          _loc26_ = 1 << _loc17_;
          if (param10[0] + _loc26_ > InfTree.MANY) {
            return InfTree.Z_DATA_ERROR;
          }
          this.u[_loc15_] = _loc22_ = int(param10[0]);
          param10[0] += _loc26_;
          if (_loc15_ != 0) {
            this.x[_loc15_] = _loc16_;
            this.r[0] = _loc17_;
            this.r[1] = _loc19_;
            _loc17_ = _loc16_ >>> _loc23_ - _loc19_;
            this.r[2] = int(_loc22_ - this.u[_loc15_ - 1] - _loc17_);
            System.arrayCopy(this.r, 0, param9, (this.u[_loc15_ - 1] + _loc17_) * 3, 3);
          }
          else {
            param7[0] = _loc22_;
          }
        }
        this.r[1] = _loc18_ - _loc23_;
        if (_loc21_ >= param3) {
          this.r[0] = 128 + 64;
        }
        else if (param11[_loc21_] < param4) {
          this.r[0] = param11[_loc21_] < 256 ? 0 : 32 + 64;
          this.r[2] = param11[_loc21_++];
        }
        else {
          this.r[0] = param6[param11[_loc21_] - param4] + 16 + 64;
          this.r[2] = param5[param11[_loc21_++] - param4];
        }
        _loc13_ = 1 << _loc18_ - _loc23_;
        _loc17_ = _loc16_ >>> _loc23_;
        while (_loc17_ < _loc26_) {
          System.arrayCopy(this.r, 0, param9, (_loc22_ + _loc17_) * 3, 3);
          _loc17_ += _loc13_;
        }
        _loc17_ = 1 << _loc18_ - 1;
        while ((_loc16_ & _loc17_) != 0) {
          _loc16_ ^= _loc17_;
          _loc17_ >>>= 1;
        }
        _loc16_ ^= _loc17_;
        _loc20_ = (1 << _loc23_) - 1;
        while ((_loc16_ & _loc20_) != this.x[_loc15_]) {
          _loc15_--;
          _loc23_ -= _loc19_;
          _loc20_ = (1 << _loc23_) - 1;
        }
      }
      _loc18_++;
    }
    return _loc25_ != 0 && _loc14_ != 1 ? int(int(InfTree.Z_BUF_ERROR)) : int(int(InfTree.Z_OK));
  }

  inflate_trees_bits(param1: any[], param2: any[], param3: any[], param4: any[], param5: ZStream): number {
    var _loc6_: number = 0;
    this.initWorkArea(19);
    this.hn[0] = 0;
    _loc6_ = this.huft_build(param1, 0, 19, 19, null, null, param3, param2, param4, this.hn, this.v);
    if (_loc6_ == InfTree.Z_DATA_ERROR) {
      param5.msg = "oversubscribed dynamic bit lengths tree";
    }
    else if (_loc6_ == InfTree.Z_BUF_ERROR || param2[0] == 0) {
      param5.msg = "incomplete dynamic bit lengths tree";
      _loc6_ = InfTree.Z_DATA_ERROR;
    }
    return _loc6_;
  }

  inflate_trees_dynamic(param1: number, param2: number, param3: any[], param4: any[], param5: any[], param6: any[], param7: any[], param8: any[], param9: ZStream): number {
    param1 |= 0; param2 |= 0;
    var _loc10_: number = 0;
    this.initWorkArea(288);
    this.hn[0] = 0;
    _loc10_ = this.huft_build(param3, 0, param1, 257, InfTree.cplens, InfTree.cplext, param6, param4, param8, this.hn, this.v);
    if (_loc10_ != InfTree.Z_OK || param4[0] == 0) {
      if (_loc10_ == InfTree.Z_DATA_ERROR) {
        param9.msg = "oversubscribed literal/length tree";
      }
      else if (_loc10_ != InfTree.Z_MEM_ERROR) {
        param9.msg = "incomplete literal/length tree";
        _loc10_ = InfTree.Z_DATA_ERROR;
      }
      return _loc10_;
    }
    this.initWorkArea(288);
    _loc10_ = this.huft_build(param3, param1, param2, 0, InfTree.cpdist, InfTree.cpdext, param7, param5, param8, this.hn, this.v);
    if (_loc10_ != InfTree.Z_OK || param5[0] == 0 && param1 > 257) {
      if (_loc10_ == InfTree.Z_DATA_ERROR) {
        param9.msg = "oversubscribed distance tree";
      }
      else if (_loc10_ == InfTree.Z_BUF_ERROR) {
        param9.msg = "incomplete distance tree";
        _loc10_ = InfTree.Z_DATA_ERROR;
      }
      else if (_loc10_ != InfTree.Z_MEM_ERROR) {
        param9.msg = "empty distance tree with lengths";
        _loc10_ = InfTree.Z_DATA_ERROR;
      }
      return _loc10_;
    }
    return InfTree.Z_OK;
  }

  initWorkArea(param1: number): void {
    param1 |= 0;
    var _loc2_: number = 0;
    if (this.hn == null) {
      this.hn = new Array();
      this.v = new Array();
      this.c = new Array();
      this.r = new Array();
      this.u = new Array();
      this.x = new Array();
    }
    if (this.v.length < param1) {
      this.v = new Array();
    }
    _loc2_ = 0;
    while (_loc2_ < param1) {
      this.v[_loc2_] = 0;
      _loc2_++;
    }
    _loc2_ = 0;
    while (_loc2_ < InfTree.BMAX + 1) {
      this.c[_loc2_] = 0;
      _loc2_++;
    }
    _loc2_ = 0;
    while (_loc2_ < 3) {
      this.r[_loc2_] = 0;
      _loc2_++;
    }
    System.arrayCopy(this.c, 0, this.u, 0, InfTree.BMAX);
    System.arrayCopy(this.c, 0, this.x, 0, InfTree.BMAX + 1);
  }

}
$class(InfTree, "com.wirelust.as3zlib.InfTree", {
  fields(this: InfTree) {
    this.hn = null;
    this.v = null;
    this.c = null;
    this.r = null;
    this.u = null;
    this.x = null;
  },
  describe: "v:hn:Array;v:v:Array;v:c:Array;v:r:Array;v:u:Array;v:x:Array",
});
$statics(InfTree, ["fixed_tl","fixed_td","cplens","cplext","cpdist","cpdext"], () => {
  InfTree.fixed_tl = new Array(96, 7, 256, 0, 8, 80, 0, 8, 16, 84, 8, 115, 82, 7, 31, 0, 8, 112, 0, 8, 48, 0, 9, 192, 80, 7, 10, 0, 8, 96, 0, 8, 32, 0, 9, 160, 0, 8, 0, 0, 8, 128, 0, 8, 64, 0, 9, 224, 80, 7, 6, 0, 8, 88, 0, 8, 24, 0, 9, 144, 83, 7, 59, 0, 8, 120, 0, 8, 56, 0, 9, 208, 81, 7, 17, 0, 8, 104, 0, 8, 40, 0, 9, 176, 0, 8, 8, 0, 8, 136, 0, 8, 72, 0, 9, 240, 80, 7, 4, 0, 8, 84, 0, 8, 20, 85, 8, 227, 83, 7, 43, 0, 8, 116, 0, 8, 52, 0, 9, 200, 81, 7, 13, 0, 8, 100, 0, 8, 36, 0, 9, 168, 0, 8, 4, 0, 8, 132, 0, 8, 68, 0, 9, 232, 80, 7, 8, 0, 8, 92, 0, 8, 28, 0, 9, 152, 84, 7, 83, 0, 8, 124, 0, 8, 60, 0, 9, 216, 82, 7, 23, 0, 8, 108, 0, 8, 44, 0, 9, 184, 0, 8, 12, 0, 8, 140, 0, 8, 76, 0, 9, 248, 80, 7, 3, 0, 8, 82, 0, 8, 18, 85, 8, 163, 83, 7, 35, 0, 8, 114, 0, 8, 50, 0, 9, 196, 81, 7, 11, 0, 8, 98, 0, 8, 34, 0, 9, 164, 0, 8, 2, 0, 8, 130, 0, 8, 66, 0, 9, 228, 80, 7, 7, 0, 8, 90, 0, 8, 26, 0, 9, 148, 84, 7, 67, 0, 8, 122, 0, 8, 58, 0, 9, 212, 82, 7, 19, 0, 8, 106, 0, 8, 42, 0, 9, 180, 0, 8, 10, 0, 8, 138, 0, 8, 74, 0, 9, 244, 80, 7, 5, 0, 8, 86, 0, 8, 22, 192, 8, 0, 83, 7, 51, 0, 8, 118, 0, 8, 54, 0, 9, 204, 81, 7, 15, 0, 8, 102, 0, 8, 38, 0, 9, 172, 0, 8, 6, 0, 8, 134, 0, 8, 70, 0, 9, 236, 80, 7, 9, 0, 8, 94, 0, 8, 30, 0, 9, 156, 84, 7, 99, 0, 8, 126, 0, 8, 62, 0, 9, 220, 82, 7, 27, 0, 8, 110, 0, 8, 46, 0, 9, 188, 0, 8, 14, 0, 8, 142, 0, 8, 78, 0, 9, 252, 96, 7, 256, 0, 8, 81, 0, 8, 17, 85, 8, 131, 82, 7, 31, 0, 8, 113, 0, 8, 49, 0, 9, 194, 80, 7, 10, 0, 8, 97, 0, 8, 33, 0, 9, 162, 0, 8, 1, 0, 8, 129, 0, 8, 65, 0, 9, 226, 80, 7, 6, 0, 8, 89, 0, 8, 25, 0, 9, 146, 83, 7, 59, 0, 8, 121, 0, 8, 57, 0, 9, 210, 81, 7, 17, 0, 8, 105, 0, 8, 41, 0, 9, 178, 0, 8, 9, 0, 8, 137, 0, 8, 73, 0, 9, 242, 80, 7, 4, 0, 8, 85, 0, 8, 21, 80, 8, 258, 83, 7, 43, 0, 8, 117, 0, 8, 53, 0, 9, 202, 81, 7, 13, 0, 8, 101, 0, 8, 37, 0, 9, 170, 0, 8, 5, 0, 8, 133, 0, 8, 69, 0, 9, 234, 80, 7, 8, 0, 8, 93, 0, 8, 29, 0, 9, 154, 84, 7, 83, 0, 8, 125, 0, 8, 61, 0, 9, 218, 82, 7, 23, 0, 8, 109, 0, 8, 45, 0, 9, 186, 0, 8, 13, 0, 8, 141, 0, 8, 77, 0, 9, 250, 80, 7, 3, 0, 8, 83, 0, 8, 19, 85, 8, 195, 83, 7, 35, 0, 8, 115, 0, 8, 51, 0, 9, 198, 81, 7, 11, 0, 8, 99, 0, 8, 35, 0, 9, 166, 0, 8, 3, 0, 8, 131, 0, 8, 67, 0, 9, 230, 80, 7, 7, 0, 8, 91, 0, 8, 27, 0, 9, 150, 84, 7, 67, 0, 8, 123, 0, 8, 59, 0, 9, 214, 82, 7, 19, 0, 8, 107, 0, 8, 43, 0, 9, 182, 0, 8, 11, 0, 8, 139, 0, 8, 75, 0, 9, 246, 80, 7, 5, 0, 8, 87, 0, 8, 23, 192, 8, 0, 83, 7, 51, 0, 8, 119, 0, 8, 55, 0, 9, 206, 81, 7, 15, 0, 8, 103, 0, 8, 39, 0, 9, 174, 0, 8, 7, 0, 8, 135, 0, 8, 71, 0, 9, 238, 80, 7, 9, 0, 8, 95, 0, 8, 31, 0, 9, 158, 84, 7, 99, 0, 8, 127, 0, 8, 63, 0, 9, 222, 82, 7, 27, 0, 8, 111, 0, 8, 47, 0, 9, 190, 0, 8, 15, 0, 8, 143, 0, 8, 79, 0, 9, 254, 96, 7, 256, 0, 8, 80, 0, 8, 16, 84, 8, 115, 82, 7, 31, 0, 8, 112, 0, 8, 48, 0, 9, 193, 80, 7, 10, 0, 8, 96, 0, 8, 32, 0, 9, 161, 0, 8, 0, 0, 8, 128, 0, 8, 64, 0, 9, 225, 80, 7, 6, 0, 8, 88, 0, 8, 24, 0, 9, 145, 83, 7, 59, 0, 8, 120, 0, 8, 56, 0, 9, 209, 81, 7, 17, 0, 8, 104, 0, 8, 40, 0, 9, 177, 0, 8, 8, 0, 8, 136, 0, 8, 72, 0, 9, 241, 80, 7, 4, 0, 8, 84, 0, 8, 20, 85, 8, 227, 83, 7, 43, 0, 8, 116, 0, 8, 52, 0, 9, 201, 81, 7, 13, 0, 8, 100, 0, 8, 36, 0, 9, 169, 0, 8, 4, 0, 8, 132, 0, 8, 68, 0, 9, 233, 80, 7, 8, 0, 8, 92, 0, 8, 28, 0, 9, 153, 84, 7, 83, 0, 8, 124, 0, 8, 60, 0, 9, 217, 82, 7, 23, 0, 8, 108, 0, 8, 44, 0, 9, 185, 0, 8, 12, 0, 8, 140, 0, 8, 76, 0, 9, 249, 80, 7, 3, 0, 8, 82, 0, 8, 18, 85, 8, 163, 83, 7, 35, 0, 8, 114, 0, 8, 50, 0, 9, 197, 81, 7, 11, 0, 8, 98, 0, 8, 34, 0, 9, 165, 0, 8, 2, 0, 8, 130, 0, 8, 66, 0, 9, 229, 80, 7, 7, 0, 8, 90, 0, 8, 26, 0, 9, 149, 84, 7, 67, 0, 8, 122, 0, 8, 58, 0, 9, 213, 82, 7, 19, 0, 8, 106, 0, 8, 42, 0, 9, 181, 0, 8, 10, 0, 8, 138, 0, 8, 74, 0, 9, 245, 80, 7, 5, 0, 8, 86, 0, 8, 22, 192, 8, 0, 83, 7, 51, 0, 8, 118, 0, 8, 54, 0, 9, 205, 81, 7, 15, 0, 8, 102, 0, 8, 38, 0, 9, 173, 0, 8, 6, 0, 8, 134, 0, 8, 70, 0, 9, 237, 80, 7, 9, 0, 8, 94, 0, 8, 30, 0, 9, 157, 84, 7, 99, 0, 8, 126, 0, 8, 62, 0, 9, 221, 82, 7, 27, 0, 8, 110, 0, 8, 46, 0, 9, 189, 0, 8, 14, 0, 8, 142, 0, 8, 78, 0, 9, 253, 96, 7, 256, 0, 8, 81, 0, 8, 17, 85, 8, 131, 82, 7, 31, 0, 8, 113, 0, 8, 49, 0, 9, 195, 80, 7, 10, 0, 8, 97, 0, 8, 33, 0, 9, 163, 0, 8, 1, 0, 8, 129, 0, 8, 65, 0, 9, 227, 80, 7, 6, 0, 8, 89, 0, 8, 25, 0, 9, 147, 83, 7, 59, 0, 8, 121, 0, 8, 57, 0, 9, 211, 81, 7, 17, 0, 8, 105, 0, 8, 41, 0, 9, 179, 0, 8, 9, 0, 8, 137, 0, 8, 73, 0, 9, 243, 80, 7, 4, 0, 8, 85, 0, 8, 21, 80, 8, 258, 83, 7, 43, 0, 8, 117, 0, 8, 53, 0, 9, 203, 81, 7, 13, 0, 8, 101, 0, 8, 37, 0, 9, 171, 0, 8, 5, 0, 8, 133, 0, 8, 69, 0, 9, 235, 80, 7, 8, 0, 8, 93, 0, 8, 29, 0, 9, 155, 84, 7, 83, 0, 8, 125, 0, 8, 61, 0, 9, 219, 82, 7, 23, 0, 8, 109, 0, 8, 45, 0, 9, 187, 0, 8, 13, 0, 8, 141, 0, 8, 77, 0, 9, 251, 80, 7, 3, 0, 8, 83, 0, 8, 19, 85, 8, 195, 83, 7, 35, 0, 8, 115, 0, 8, 51, 0, 9, 199, 81, 7, 11, 0, 8, 99, 0, 8, 35, 0, 9, 167, 0, 8, 3, 0, 8, 131, 0, 8, 67, 0, 9, 231, 80, 7, 7, 0, 8, 91, 0, 8, 27, 0, 9, 151, 84, 7, 67, 0, 8, 123, 0, 8, 59, 0, 9, 215, 82, 7, 19, 0, 8, 107, 0, 8, 43, 0, 9, 183, 0, 8, 11, 0, 8, 139, 0, 8, 75, 0, 9, 247, 80, 7, 5, 0, 8, 87, 0, 8, 23, 192, 8, 0, 83, 7, 51, 0, 8, 119, 0, 8, 55, 0, 9, 207, 81, 7, 15, 0, 8, 103, 0, 8, 39, 0, 9, 175, 0, 8, 7, 0, 8, 135, 0, 8, 71, 0, 9, 239, 80, 7, 9, 0, 8, 95, 0, 8, 31, 0, 9, 159, 84, 7, 99, 0, 8, 127, 0, 8, 63, 0, 9, 223, 82, 7, 27, 0, 8, 111, 0, 8, 47, 0, 9, 191, 0, 8, 15, 0, 8, 143, 0, 8, 79, 0, 9, 255);
  InfTree.fixed_td = new Array(80, 5, 1, 87, 5, 257, 83, 5, 17, 91, 5, 4097, 81, 5, 5, 89, 5, 1025, 85, 5, 65, 93, 5, 16385, 80, 5, 3, 88, 5, 513, 84, 5, 33, 92, 5, 8193, 82, 5, 9, 90, 5, 2049, 86, 5, 129, 192, 5, 24577, 80, 5, 2, 87, 5, 385, 83, 5, 25, 91, 5, 6145, 81, 5, 7, 89, 5, 1537, 85, 5, 97, 93, 5, 24577, 80, 5, 4, 88, 5, 769, 84, 5, 49, 92, 5, 12289, 82, 5, 13, 90, 5, 3073, 86, 5, 193, 192, 5, 24577);
  InfTree.cplens = new Array(3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0);
  InfTree.cplext = new Array(0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 112, 112);
  InfTree.cpdist = new Array(1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577);
  InfTree.cpdext = new Array(0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13);
});
