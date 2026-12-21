// Gerado de `com/wirelust/as3zlib/Tree.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics, int } from "@ddt/flash/as3";
import { Cast } from "../util/Cast";
import type { StaticTree } from "./StaticTree";
import type { Deflate } from "./Deflate";

export class Tree {
  declare dyn_tree: any[];
  declare max_code: number;
  declare stat_desc: StaticTree;

  static readonly MAX_BITS: number = 15;
  static readonly BL_CODES: number = 19;
  static readonly D_CODES: number = 30;
  static readonly LITERALS: number = 256;
  static readonly LENGTH_CODES: number = 29;
  declare static L_CODES: number;
  declare static HEAP_SIZE: number;
  static readonly MAX_BL_BITS: number = 7;
  static readonly END_BLOCK: number = 256;
  static readonly REP_3_6: number = 16;
  static readonly REPZ_3_10: number = 17;
  static readonly REPZ_11_138: number = 18;
  declare static extra_lbits: any[];
  declare static extra_dbits: any[];
  declare static extra_blbits: any[];
  declare static bl_order: any[];
  static readonly Buf_size: number = 8 * 2;
  static readonly DIST_CODE_LEN: number = 512;
  declare static _dist_code: any[];
  declare static _length_code: any[];
  declare static base_length: any[];
  declare static base_dist: any[];

  constructor() {
    $init(this);
  }

  static d_code(param1: number): number {
    param1 |= 0;
    return param1 < 256 ? int(int(Tree._dist_code[param1])) : int(int(Tree._dist_code[256 + (param1 >>> 7)]));
  }

  static gen_codes(param1: any[], param2: number, param3: any[]): void {
    param2 |= 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc4_: any[] = new Array();
    var _loc5_: number = 0;
    _loc6_ = 1;
    while (_loc6_ <= Tree.MAX_BITS) {
      _loc4_[_loc6_] = _loc5_ = _loc5_ + param3[_loc6_ - 1] << 1;
      _loc6_++;
    }
    _loc7_ = 0;
    while (_loc7_ <= param2) {
      _loc8_ = int(param1[_loc7_ * 2 + 1]);
      if (_loc8_ != 0) {
        param1[_loc7_ * 2] = Tree.bi_reverse(int(_loc4_[_loc8_]++), _loc8_);
      }
      _loc7_++;
    }
  }

  static bi_reverse(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = 0;
    do {
      _loc3_ |= param1 & 1;
      param1 >>>= 1;
      _loc3_ <<= 1;
    }
    while (--param2 > 0);
    return _loc3_ >>> 1;
  }

  gen_bitlen(param1: Deflate): void {
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc10_: number = 0;
    var _loc11_: number = 0;
    var _loc12_: number = NaN;
    var _loc2_: any[] = this.dyn_tree;
    var _loc3_: any[] = this.stat_desc.static_tree;
    var _loc4_: any[] = this.stat_desc.extra_bits;
    var _loc5_: number = this.stat_desc.extra_base;
    var _loc6_: number = this.stat_desc.max_length;
    var _loc13_: number = 0;
    _loc10_ = 0;
    while (_loc10_ <= Tree.MAX_BITS) {
      param1.bl_count[_loc10_] = 0;
      _loc10_++;
    }
    _loc2_[param1.heap[param1.heap_max] * 2 + 1] = 0;
    _loc7_ = param1.heap_max + 1;
    while (_loc7_ < Tree.HEAP_SIZE) {
      _loc8_ = int(param1.heap[_loc7_]);
      _loc10_ = int(_loc2_[_loc2_[_loc8_ * 2 + 1] * 2 + 1] + 1);
      if (_loc10_ > _loc6_) {
        _loc10_ = _loc6_;
        _loc13_++;
      }
      _loc2_[_loc8_ * 2 + 1] = Cast.toShort(_loc10_);
      if (_loc8_ <= this.max_code) {
        ++param1.bl_count[_loc10_];
        _loc11_ = 0;
        if (_loc8_ >= _loc5_) {
          _loc11_ = int(_loc4_[_loc8_ - _loc5_]);
        }
        _loc12_ = Number(_loc2_[_loc8_ * 2]);
        param1.opt_len = int(param1.opt_len + _loc12_ * (_loc10_ + _loc11_));
        if (_loc3_ != null) {
          param1.static_len = int(param1.static_len + _loc12_ * (_loc3_[_loc8_ * 2 + 1] + _loc11_));
        }
      }
      _loc7_++;
    }
    if (_loc13_ == 0) {
      return;
    }
    do {
      _loc10_ = _loc6_ - 1;
      while (param1.bl_count[_loc10_] == 0) {
        _loc10_--;
      }
      --param1.bl_count[_loc10_];
      param1.bl_count[_loc10_ + 1] += 2;
      --param1.bl_count[_loc6_];
      _loc13_ -= 2;
    }
    while (_loc13_ > 0);
    _loc10_ = _loc6_;
    while (_loc10_ != 0) {
      _loc8_ = int(param1.bl_count[_loc10_]);
      while (_loc8_ != 0) {
        _loc9_ = int(param1.heap[--_loc7_]);
        if (_loc9_ <= this.max_code) {
          if (_loc2_[_loc9_ * 2 + 1] != _loc10_) {
            param1.opt_len = int(param1.opt_len + (_loc10_ - _loc2_[_loc9_ * 2 + 1]) * _loc2_[_loc9_ * 2]);
            _loc2_[_loc9_ * 2 + 1] = Cast.toShort(_loc10_);
          }
          _loc8_--;
        }
      }
      _loc10_--;
    }
  }

  build_tree(param1: Deflate): void {
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc8_: number = 0;
    var _loc2_: any[] = this.dyn_tree;
    var _loc3_: any[] = this.stat_desc.static_tree;
    var _loc4_: number = this.stat_desc.elems;
    var _loc7_: number = -1;
    param1.heap_len = 0;
    param1.heap_max = Tree.HEAP_SIZE;
    _loc5_ = 0;
    while (_loc5_ < _loc4_) {
      if (_loc2_[_loc5_ * 2] != 0) {
        var _loc9_: any = ++param1.heap_len;
        param1.heap[_loc9_] = _loc7_ = _loc5_;
        param1.depth[_loc5_] = 0;
      }
      else {
        _loc2_[_loc5_ * 2 + 1] = 0;
      }
      _loc5_++;
    }
    while (param1.heap_len < 2) {
      _loc9_ = ++param1.heap_len;
      _loc8_ = int(param1.heap[_loc9_] = _loc7_ < 2 ? ++_loc7_ : 0);
      _loc2_[_loc8_ * 2] = 1;
      param1.depth[_loc8_] = 0;
      --param1.opt_len;
      if (_loc3_ != null) {
        param1.static_len = int(param1.static_len - _loc3_[_loc8_ * 2 + 1]);
      }
    }
    this.max_code = _loc7_;
    _loc5_ = int(param1.heap_len / 2);
    while (_loc5_ >= 1) {
      param1.pqdownheap(_loc2_, _loc5_);
      _loc5_--;
    }
    _loc8_ = _loc4_;
    do {
      _loc5_ = int(param1.heap[1]);
      param1.heap[1] = param1.heap[param1.heap_len--];
      param1.pqdownheap(_loc2_, 1);
      _loc6_ = int(param1.heap[1]);
      _loc9_ = --param1.heap_max;
      param1.heap[_loc9_] = _loc5_;
      var _loc10_: any = --param1.heap_max;
      param1.heap[_loc10_] = _loc6_;
      _loc2_[_loc8_ * 2] = _loc2_[_loc5_ * 2] + _loc2_[_loc6_ * 2];
      param1.depth[_loc8_] = Math.max(param1.depth[_loc5_], param1.depth[_loc6_]) + 1;
      _loc2_[_loc5_ * 2 + 1] = _loc2_[_loc6_ * 2 + 1] = _loc8_;
      param1.heap[1] = _loc8_++;
      param1.pqdownheap(_loc2_, 1);
    }
    while (param1.heap_len >= 2);
    _loc9_ = ++param1.heap_len;
    param1.heap[_loc9_] = param1.heap[1];
    this.gen_bitlen(param1);
    Tree.gen_codes(_loc2_, _loc7_, param1.bl_count);
  }

}
$class(Tree, "com.wirelust.as3zlib.Tree", {
  fields(this: Tree) {
    this.dyn_tree ??= null;
    this.max_code ??= 0;
    this.stat_desc ??= null;
  },
  describe: "v:dyn_tree:Array;v:max_code:int;v:stat_desc:com.wirelust.as3zlib::StaticTree",
});
$statics(Tree, ["L_CODES","HEAP_SIZE","extra_lbits","extra_dbits","extra_blbits","bl_order","_dist_code","_length_code","base_length","base_dist"], () => {
  Tree.L_CODES = Tree.LITERALS + 1 + Tree.LENGTH_CODES;
  Tree.HEAP_SIZE = 2 * Tree.L_CODES + 1;
  Tree.extra_lbits = new Array(0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0);
  Tree.extra_dbits = new Array(0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13);
  Tree.extra_blbits = new Array(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7);
  Tree.bl_order = new Array(16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15);
  Tree._dist_code = new Array(0, 1, 2, 3, 4, 4, 5, 5, 6, 6, 6, 6, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 0, 0, 16, 17, 18, 18, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 22, 22, 22, 22, 22, 22, 22, 22, 23, 23, 23, 23, 23, 23, 23, 23, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29);
  Tree._length_code = new Array(0, 1, 2, 3, 4, 5, 6, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 12, 12, 13, 13, 13, 13, 14, 14, 14, 14, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19, 19, 19, 19, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 28);
  Tree.base_length = new Array(0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 0);
  Tree.base_dist = new Array(0, 1, 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192, 256, 384, 512, 768, 1024, 1536, 2048, 3072, 4096, 6144, 8192, 12288, 16384, 24576);
});
