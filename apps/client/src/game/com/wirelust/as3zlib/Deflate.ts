// Gerado de `com/wirelust/as3zlib/Deflate.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics, int, uint } from "@ddt/flash/as3";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { Tree } from "./Tree";
import { StaticTree } from "./StaticTree";
import { System } from "./System";
import { Cast } from "../util/Cast";
import { DeflateConfig } from "./DeflateConfig";
import type { ZStream } from "./ZStream";

export class Deflate {
  declare z_errmsg: any[];
  declare strm: ZStream;
  declare status: number;
  declare pending_buf: ByteArray;
  declare pending_buf_size: number;
  declare pending_out: number;
  declare pending: number;
  declare noheader: number;
  declare data_type: number;
  declare method: number;
  declare last_flush: number;
  declare w_size: number;
  declare w_bits: number;
  declare w_mask: number;
  declare window: ByteArray;
  declare window_size: number;
  declare prev: any[];
  declare head: any[];
  declare ins_h: number;
  declare hash_size: number;
  declare hash_bits: number;
  declare hash_mask: number;
  declare hash_shift: number;
  declare block_start: number;
  declare match_length: number;
  declare prev_match: number;
  declare match_available: number;
  declare strstart: number;
  declare match_start: number;
  declare lookahead: number;
  declare prev_length: number;
  declare max_chain_length: number;
  declare max_lazy_match: number;
  declare level: number;
  declare strategy: number;
  declare good_match: number;
  declare nice_match: number;
  declare dyn_ltree: any[];
  declare dyn_dtree: any[];
  declare bl_tree: any[];
  declare l_desc: Tree;
  declare d_desc: Tree;
  declare bl_desc: Tree;
  declare bl_count: any[];
  declare heap: any[];
  declare heap_len: number;
  declare heap_max: number;
  declare depth: any[];
  declare l_buf: number;
  declare lit_bufsize: number;
  declare last_lit: number;
  declare d_buf: number;
  declare opt_len: number;
  declare static_len: number;
  declare matches: number;
  declare last_eob_len: number;
  declare bi_buf: number;
  declare bi_valid: number;

  static MAX_MEM_LEVEL: number = 9;
  static Z_DEFAULT_COMPRESSION: number = -1;
  static MAX_WBITS: number = 15;
  static DEF_MEM_LEVEL: number = 8;
  static STORED: number = 0;
  static FAST: number = 1;
  static SLOW: number = 2;
  declare static config_table: any[];
  static NeedMore: number = 0;
  static BlockDone: number = 1;
  static readonly FinishStarted: number = 2;
  static readonly FinishDone: number = 3;
  static readonly PRESET_DICT: number = 32;
  static readonly Z_FILTERED: number = 1;
  static readonly Z_HUFFMAN_ONLY: number = 2;
  static readonly Z_DEFAULT_STRATEGY: number = 0;
  static readonly Z_NO_FLUSH: number = 0;
  static readonly Z_PARTIAL_FLUSH: number = 1;
  static readonly Z_SYNC_FLUSH: number = 2;
  static readonly Z_FULL_FLUSH: number = 3;
  static readonly Z_FINISH: number = 4;
  static readonly Z_OK: number = 0;
  static readonly Z_STREAM_END: number = 1;
  static readonly Z_NEED_DICT: number = 2;
  static readonly Z_ERRNO: number = -1;
  static readonly Z_STREAM_ERROR: number = -2;
  static readonly Z_DATA_ERROR: number = -3;
  static readonly Z_MEM_ERROR: number = -4;
  static readonly Z_BUF_ERROR: number = -5;
  static readonly Z_VERSION_ERROR: number = -6;
  static readonly INIT_STATE: number = 42;
  static readonly BUSY_STATE: number = 113;
  static readonly FINISH_STATE: number = 666;
  static Z_DEFLATED: number = 8;
  static readonly STORED_BLOCK: number = 0;
  static readonly STATIC_TREES: number = 1;
  static readonly DYN_TREES: number = 2;
  static readonly Z_BINARY: number = 0;
  static readonly Z_ASCII: number = 1;
  static readonly Z_UNKNOWN: number = 2;
  static readonly Buf_size: number = 8 * 2;
  static readonly REP_3_6: number = 16;
  static readonly REPZ_3_10: number = 17;
  static readonly REPZ_11_138: number = 18;
  static readonly MIN_MATCH: number = 3;
  static readonly MAX_MATCH: number = 258;
  declare static MIN_LOOKAHEAD: number;
  static readonly MAX_BITS: number = 15;
  static readonly D_CODES: number = 30;
  static readonly BL_CODES: number = 19;
  static readonly LENGTH_CODES: number = 29;
  static readonly LITERALS: number = 256;
  declare static L_CODES: number;
  declare static HEAP_SIZE: number;
  static readonly END_BLOCK: number = 256;

  constructor() {
    $init(this);
    this.dyn_ltree = new Array();
    this.dyn_dtree = new Array();
    this.bl_tree = new Array();
  }

  static smaller(param1: any[], param2: number, param3: number, param4: any[]): boolean {
    param2 |= 0; param3 |= 0;
    var _loc5_: number = Number(param1[param2 * 2]);
    var _loc6_: number = Number(param1[param3 * 2]);
    return _loc5_ < _loc6_ || _loc5_ == _loc6_ && param4[param2] <= param4[param3];
  }

  lm_init(): void {
    this.window_size = 2 * this.w_size;
    this.head[this.hash_size - 1] = 0;
    var _loc1_: number = 0;
    while (_loc1_ < this.hash_size - 1) {
      this.head[_loc1_] = 0;
      _loc1_++;
    }
    this.max_lazy_match = int(Deflate.config_table[this.level].max_lazy);
    this.good_match = int(Deflate.config_table[this.level].good_length);
    this.nice_match = int(Deflate.config_table[this.level].nice_length);
    this.max_chain_length = int(Deflate.config_table[this.level].max_chain);
    this.strstart = 0;
    this.block_start = 0;
    this.lookahead = 0;
    this.match_length = this.prev_length = Deflate.MIN_MATCH - 1;
    this.match_available = 0;
    this.ins_h = 0;
  }

  tr_init(): void {
    this.l_desc.dyn_tree = this.dyn_ltree;
    this.l_desc.stat_desc = StaticTree.static_l_desc;
    this.d_desc.dyn_tree = this.dyn_dtree;
    this.d_desc.stat_desc = StaticTree.static_d_desc;
    this.bl_desc.dyn_tree = this.bl_tree;
    this.bl_desc.stat_desc = StaticTree.static_bl_desc;
    this.bi_buf = 0;
    this.bi_valid = 0;
    this.last_eob_len = 8;
    this.init_block();
  }

  init_block(): void {
    var _loc1_: number = 0;
    _loc1_ = 0;
    while (_loc1_ < Deflate.L_CODES) {
      this.dyn_ltree[_loc1_ * 2] = 0;
      _loc1_++;
    }
    _loc1_ = 0;
    while (_loc1_ < Deflate.D_CODES) {
      this.dyn_dtree[_loc1_ * 2] = 0;
      _loc1_++;
    }
    _loc1_ = 0;
    while (_loc1_ < Deflate.BL_CODES) {
      this.bl_tree[_loc1_ * 2] = 0;
      _loc1_++;
    }
    this.dyn_ltree[Deflate.END_BLOCK * 2] = 1;
    this.opt_len = this.static_len = 0;
    this.last_lit = this.matches = 0;
  }

  pqdownheap(param1: any[], param2: number): void {
    param2 |= 0;
    var _loc3_: number = int(this.heap[param2]);
    var _loc4_: number = param2 << 1;
    while (_loc4_ <= this.heap_len) {
      if (_loc4_ < this.heap_len && Deflate.smaller(param1, this.heap[_loc4_ + 1], this.heap[_loc4_], this.depth)) {
        _loc4_++;
      }
      if (Deflate.smaller(param1, _loc3_, this.heap[_loc4_], this.depth)) {
        break;
      }
      this.heap[param2] = this.heap[_loc4_];
      param2 = _loc4_;
      _loc4_ <<= 1;
    }
    this.heap[param2] = _loc3_;
  }

  scan_tree(param1: any[], param2: number): void {
    param2 |= 0;
    var _loc3_: number = 0;
    var _loc5_: number = 0;
    var _loc4_: number = -1;
    var _loc6_: number = int(param1[0 * 2 + 1]);
    var _loc7_: number = 0;
    var _loc8_: number = 7;
    var _loc9_: number = 4;
    if (_loc6_ == 0) {
      _loc8_ = 138;
      _loc9_ = 3;
    }
    param1[(param2 + 1) * 2 + 1] = 65535;
    _loc3_ = 0;
    while (_loc3_ <= param2) {
      _loc5_ = _loc6_;
      _loc6_ = int(param1[(_loc3_ + 1) * 2 + 1]);
      if (!(++_loc7_ < _loc8_ && _loc5_ == _loc6_)) {
        if (_loc7_ < _loc9_) {
          this.bl_tree[_loc5_ * 2] += _loc7_;
        }
        else if (_loc5_ != 0) {
          if (_loc5_ != _loc4_) {
            ++this.bl_tree[_loc5_ * 2];
          }
          ++this.bl_tree[Deflate.REP_3_6 * 2];
        }
        else if (_loc7_ <= 10) {
          ++this.bl_tree[Deflate.REPZ_3_10 * 2];
        }
        else {
          ++this.bl_tree[Deflate.REPZ_11_138 * 2];
        }
        _loc7_ = 0;
        _loc4_ = _loc5_;
        if (_loc6_ == 0) {
          _loc8_ = 138;
          _loc9_ = 3;
        }
        else if (_loc5_ == _loc6_) {
          _loc8_ = 6;
          _loc9_ = 3;
        }
        else {
          _loc8_ = 7;
          _loc9_ = 4;
        }
      }
      _loc3_++;
    }
  }

  build_bl_tree(): number {
    var _loc1_: number = 0;
    this.scan_tree(this.dyn_ltree, this.l_desc.max_code);
    this.scan_tree(this.dyn_dtree, this.d_desc.max_code);
    this.bl_desc.build_tree(this);
    _loc1_ = Deflate.BL_CODES - 1;
    while (_loc1_ >= 3) {
      if (this.bl_tree[Tree.bl_order[_loc1_] * 2 + 1] != 0) {
        break;
      }
      _loc1_--;
    }
    this.opt_len += 3 * (_loc1_ + 1) + 5 + 5 + 4;
    return _loc1_;
  }

  send_all_trees(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: number = 0;
    this.send_bits(param1 - 257, 5);
    this.send_bits(param2 - 1, 5);
    this.send_bits(param3 - 4, 4);
    _loc4_ = 0;
    while (_loc4_ < param3) {
      this.send_bits(this.bl_tree[Tree.bl_order[_loc4_] * 2 + 1], 3);
      _loc4_++;
    }
    this.send_tree(this.dyn_ltree, param1 - 1);
    this.send_tree(this.dyn_dtree, param2 - 1);
  }

  send_tree(param1: any[], param2: number): void {
    param2 |= 0;
    var _loc3_: number = 0;
    var _loc5_: number = 0;
    var _loc4_: number = -1;
    var _loc6_: number = int(param1[0 * 2 + 1]);
    var _loc7_: number = 0;
    var _loc8_: number = 7;
    var _loc9_: number = 4;
    if (_loc6_ == 0) {
      _loc8_ = 138;
      _loc9_ = 3;
    }
    _loc3_ = 0;
    while (_loc3_ <= param2) {
      _loc5_ = _loc6_;
      _loc6_ = int(param1[(_loc3_ + 1) * 2 + 1]);
      if (!(++_loc7_ < _loc8_ && _loc5_ == _loc6_)) {
        if (_loc7_ < _loc9_) {
          do {
            this.send_code(_loc5_, this.bl_tree);
          }
          while (--_loc7_ != 0);
        }
        else if (_loc5_ != 0) {
          if (_loc5_ != _loc4_) {
            this.send_code(_loc5_, this.bl_tree);
            _loc7_--;
          }
          this.send_code(Deflate.REP_3_6, this.bl_tree);
          this.send_bits(_loc7_ - 3, 2);
        }
        else if (_loc7_ <= 10) {
          this.send_code(Deflate.REPZ_3_10, this.bl_tree);
          this.send_bits(_loc7_ - 3, 3);
        }
        else {
          this.send_code(Deflate.REPZ_11_138, this.bl_tree);
          this.send_bits(_loc7_ - 11, 7);
        }
        _loc7_ = 0;
        _loc4_ = _loc5_;
        if (_loc6_ == 0) {
          _loc8_ = 138;
          _loc9_ = 3;
        }
        else if (_loc5_ == _loc6_) {
          _loc8_ = 6;
          _loc9_ = 3;
        }
        else {
          _loc8_ = 7;
          _loc9_ = 4;
        }
      }
      _loc3_++;
    }
  }

  put_byte(param1: ByteArray, param2: number, param3: number): void {
    param2 |= 0; param3 |= 0;
    System.byteArrayCopy(param1, param2, this.pending_buf, this.pending, param3);
    this.pending += param3;
  }

  put_byte_withInt(param1: number): void {
    param1 |= 0;
    this.pending_buf.writeByte(param1);
    ++this.pending;
  }

  put_short(param1: number): void {
    param1 |= 0;
    this.put_byte_withInt(param1);
    this.put_byte_withInt(param1 >>> 8);
  }

  putShortMSB(param1: number): void {
    param1 |= 0;
    this.put_byte_withInt(param1 >> 8);
    this.put_byte_withInt(param1 & 255);
  }

  send_code(param1: number, param2: any[]): void {
    param1 |= 0;
    var _loc3_: number = param1 * 2;
    this.send_bits(param2[_loc3_] & 65535, param2[_loc3_ + 1] & 65535);
  }

  send_bits(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: number = 0;
    var _loc3_: number = param2;
    if (this.bi_valid > int(Deflate.Buf_size) - _loc3_) {
      _loc4_ = param1;
      this.bi_buf |= _loc4_ << this.bi_valid & 65535;
      this.put_short(this.bi_buf);
      this.bi_buf = _loc4_ >>> Deflate.Buf_size - this.bi_valid;
      this.bi_buf = Cast.toShort(_loc4_ >>> Deflate.Buf_size - this.bi_valid);
      this.bi_valid += _loc3_ - Deflate.Buf_size;
    }
    else {
      this.bi_buf |= param1 << this.bi_valid & 65535;
      this.bi_valid += _loc3_;
    }
  }

  _tr_align(): void {
    this.send_bits(Deflate.STATIC_TREES << 1, 3);
    this.send_code(Deflate.END_BLOCK, StaticTree.static_ltree);
    this.bi_flush();
    if (1 + this.last_eob_len + 10 - this.bi_valid < 9) {
      this.send_bits(Deflate.STATIC_TREES << 1, 3);
      this.send_code(Deflate.END_BLOCK, StaticTree.static_ltree);
      this.bi_flush();
    }
    this.last_eob_len = 7;
  }

  _tr_tally(param1: number, param2: number): boolean {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    this.pending_buf.$setAt(this.d_buf + this.last_lit * 2, Cast.toByte(param1 >>> 8));
    this.pending_buf.$setAt(this.d_buf + this.last_lit * 2 + 1, Cast.toByte(param1));
    this.pending_buf.$setAt(this.l_buf + this.last_lit, param2);
    ++this.last_lit;
    if (param1 == 0) {
      ++this.dyn_ltree[param2 * 2];
    }
    else {
      ++this.matches;
      param1--;
      ++this.dyn_ltree[(Tree._length_code[param2] + Deflate.LITERALS + 1) * 2];
      ++this.dyn_dtree[Tree.d_code(param1) * 2];
    }
    if ((this.last_lit & 1) == 0 && this.level > 2) {
      _loc3_ = this.last_lit * 8;
      _loc4_ = this.strstart - this.block_start;
      _loc5_ = 0;
      while (_loc5_ < Deflate.D_CODES) {
        _loc3_ = int(_loc3_ + int(this.dyn_dtree[_loc5_ * 2]) * (5 + Tree.extra_dbits[_loc5_]));
        _loc5_++;
      }
      _loc3_ >>>= 3;
      if (this.matches < this.last_lit / 2 && _loc3_ < _loc4_ / 2) {
        return true;
      }
    }
    return this.last_lit == this.lit_bufsize - 1;
  }

  compress_block(param1: any[], param2: any[]): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc5_: number = 0;
    if (this.last_lit != 0) {
      do {
        _loc3_ = this.pending_buf.$get(this.d_buf + _loc5_ * 2) << 8 & 65280 | this.pending_buf.$get(this.d_buf + _loc5_ * 2 + 1) & 255;
        _loc4_ = this.pending_buf.$get(this.l_buf + _loc5_) & 255;
        _loc5_++;
        if (_loc3_ == 0) {
          this.send_code(_loc4_, param1);
        }
        else {
          _loc6_ = int(Tree._length_code[_loc4_]);
          this.send_code(_loc6_ + Deflate.LITERALS + 1, param1);
          _loc7_ = int(Tree.extra_lbits[_loc6_]);
          if (_loc7_ != 0) {
            _loc4_ = int(_loc4_ - Tree.base_length[_loc6_]);
            this.send_bits(_loc4_, _loc7_);
          }
          _loc3_--;
          _loc6_ = Tree.d_code(_loc3_);
          this.send_code(_loc6_, param2);
          _loc7_ = int(Tree.extra_dbits[_loc6_]);
          if (_loc7_ != 0) {
            _loc3_ = int(_loc3_ - Tree.base_dist[_loc6_]);
            this.send_bits(_loc3_, _loc7_);
          }
        }
      }
      while (_loc5_ < this.last_lit);
    }
    this.send_code(Deflate.END_BLOCK, param1);
    this.last_eob_len = int(param1[Deflate.END_BLOCK * 2 + 1]);
  }

  set_data_type(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    while (_loc1_ < 7) {
      _loc3_ = int(_loc3_ + this.dyn_ltree[_loc1_ * 2]);
      _loc1_++;
    }
    while (_loc1_ < 128) {
      _loc2_ = int(_loc2_ + this.dyn_ltree[_loc1_ * 2]);
      _loc1_++;
    }
    while (_loc1_ < Deflate.LITERALS) {
      _loc3_ = int(_loc3_ + this.dyn_ltree[_loc1_ * 2]);
      _loc1_++;
    }
    this.data_type = _loc3_ > _loc2_ >>> 2 ? uint(uint(Deflate.Z_BINARY)) : uint(uint(Deflate.Z_ASCII));
  }

  bi_flush(): void {
    if (this.bi_valid == 16) {
      this.put_short(this.bi_buf);
      this.bi_buf = 0;
      this.bi_valid = 0;
    }
    else if (this.bi_valid >= 8) {
      this.put_byte_withInt(this.bi_buf);
      this.bi_buf >>>= 8;
      this.bi_valid -= 8;
    }
  }

  bi_windup(): void {
    if (this.bi_valid > 8) {
      this.put_short(this.bi_buf);
    }
    else if (this.bi_valid > 0) {
      this.put_byte_withInt(this.bi_buf);
    }
    this.bi_buf = 0;
    this.bi_valid = 0;
  }

  copy_block(param1: number, param2: number, param3: boolean): void {
    param1 |= 0; param2 |= 0;
    this.bi_windup();
    this.last_eob_len = 8;
    if (param3) {
      this.put_short(param2);
      this.put_short(~param2 & 65535);
    }
    this.put_byte(this.window, param1, param2);
  }

  flush_block_only(param1: boolean): void {
    this._tr_flush_block(this.block_start >= 0 ? int(int(this.block_start)) : int(int(-1)), this.strstart - this.block_start, param1);
    this.block_start = this.strstart;
    this.strm.flush_pending();
  }

  deflate_stored(param1: number): number {
    param1 |= 0;
    var _loc3_: number = 0;
    var _loc2_: number = 0;
    if (_loc2_ > this.pending_buf_size - 5) {
      _loc2_ = this.pending_buf_size - 5;
    }
    while (true) {
      if (this.lookahead <= 1) {
        this.fill_window();
        if (this.lookahead == 0 && param1 == Deflate.Z_NO_FLUSH) {
          break;
        }
        if (this.lookahead == 0) {}
      }
      this.strstart += this.lookahead;
      this.lookahead = 0;
      _loc3_ = this.block_start + _loc2_;
      if (this.strstart == 0 || this.strstart >= _loc3_) {
        this.lookahead = int(this.strstart - _loc3_);
        this.strstart = int(_loc3_);
        this.flush_block_only(false);
        if (this.strm.avail_out == 0) {
          return Deflate.NeedMore;
        }
      }
      if (this.strstart - this.block_start >= this.w_size - Deflate.MIN_LOOKAHEAD) {
        this.flush_block_only(false);
        if (this.strm.avail_out == 0) {
          return Deflate.NeedMore;
        }
      }
    }
    return Deflate.NeedMore;
  }

  _tr_stored_block(param1: number, param2: number, param3: boolean): void {
    param1 |= 0; param2 |= 0;
    this.send_bits((Deflate.STORED_BLOCK << 1) + (!!param3 ? 1 : 0), 3);
    this.copy_block(param1, param2, true);
  }

  _tr_flush_block(param1: number, param2: number, param3: boolean): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    if (this.level > 0) {
      if (this.data_type == Deflate.Z_UNKNOWN) {
        this.set_data_type();
      }
      this.l_desc.build_tree(this);
      this.d_desc.build_tree(this);
      _loc6_ = this.build_bl_tree();
      _loc4_ = this.opt_len + 3 + 7 >>> 3;
      _loc5_ = this.static_len + 3 + 7 >>> 3;
      if (_loc5_ <= _loc4_) {
        _loc4_ = _loc5_;
      }
    }
    else {
      _loc4_ = _loc5_ = param2 + 5;
    }
    if (param2 + 4 <= _loc4_ && param1 != -1) {
      this._tr_stored_block(param1, param2, param3);
    }
    else if (_loc5_ == _loc4_) {
      this.send_bits((Deflate.STATIC_TREES << 1) + (!!param3 ? 1 : 0), 3);
      this.compress_block(StaticTree.static_ltree, StaticTree.static_dtree);
    }
    else {
      this.send_bits((Deflate.DYN_TREES << 1) + (!!param3 ? 1 : 0), 3);
      this.send_all_trees(this.l_desc.max_code + 1, this.d_desc.max_code + 1, _loc6_ + 1);
      this.compress_block(this.dyn_ltree, this.dyn_dtree);
    }
    this.init_block();
    if (param3) {
      this.bi_windup();
    }
  }

  fill_window(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    while (true) {
      _loc4_ = this.window_size - this.lookahead - this.strstart;
      if (_loc4_ == 0 && this.strstart == 0 && this.lookahead == 0) {
        _loc4_ = this.w_size;
      }
      else if (_loc4_ == -1) {
        _loc4_--;
      }
      else if (this.strstart >= this.w_size + this.w_size - Deflate.MIN_LOOKAHEAD) {
        System.byteArrayCopy(this.window, this.w_size, this.window, 0, this.w_size);
        this.match_start -= this.w_size;
        this.strstart -= this.w_size;
        this.block_start -= this.w_size;
        _loc1_ = this.hash_size;
        _loc3_ = _loc1_;
        do {
          _loc2_ = this.head[--_loc3_] & 65535;
          this.head[_loc3_] = _loc2_ >= this.w_size ? Cast.toShort(_loc2_ - this.w_size) : 0;
        }
        while (--_loc1_ != 0);
        _loc1_ = this.w_size;
        _loc3_ = _loc1_;
        do {
          _loc2_ = this.prev[--_loc3_] & 65535;
          this.prev[_loc3_] = _loc2_ >= this.w_size ? Cast.toShort(_loc2_ - this.w_size) : 0;
        }
        while (--_loc1_ != 0);
        _loc4_ += this.w_size;
      }
      if (this.strm.avail_in == 0) {
        break;
      }
      _loc1_ = this.strm.read_buf(this.window, this.strstart + this.lookahead, _loc4_);
      this.lookahead += _loc1_;
      if (this.lookahead >= Deflate.MIN_MATCH) {
        this.ins_h = this.window.$get(this.strstart) & 255;
        this.ins_h = (this.ins_h << this.hash_shift ^ this.window.$get(this.strstart + 1) & 255) & this.hash_mask;
      }
      if (!(this.lookahead < Deflate.MIN_LOOKAHEAD && this.strm.avail_in != 0)) {
        return;
      }
    }
  }

  deflate_fast(param1: number): number {
    param1 |= 0;
    var _loc3_: boolean = false;
    var _loc2_: number = 0;
    while (true) {
      if (this.lookahead < Deflate.MIN_LOOKAHEAD) {
        this.fill_window();
        if (this.lookahead < Deflate.MIN_LOOKAHEAD && param1 == Deflate.Z_NO_FLUSH) {
          break;
        }
        if (this.lookahead == 0) {}
      }
      if (this.lookahead >= Deflate.MIN_MATCH) {
        this.ins_h = (this.ins_h << this.hash_shift ^ this.window.$get(this.strstart + (Deflate.MIN_MATCH - 1)) & 255) & this.hash_mask;
        _loc2_ = int(this.head[this.ins_h]);
        this.prev[this.strstart & this.w_mask] = this.head[this.ins_h];
        this.head[this.ins_h] = Cast.toShort(this.strstart);
      }
      if (_loc2_ != 0 && this.strstart - _loc2_ <= this.w_size - Deflate.MIN_LOOKAHEAD) {
        if (this.strategy != Deflate.Z_HUFFMAN_ONLY) {
          this.match_length = this.longest_match(_loc2_);
        }
      }
      if (this.match_length >= Deflate.MIN_MATCH) {
        _loc3_ = this._tr_tally(this.strstart - this.match_start, this.match_length - Deflate.MIN_MATCH);
        this.lookahead -= this.match_length;
        if (this.match_length <= this.max_lazy_match && this.lookahead >= Deflate.MIN_MATCH) {
          --this.match_length;
          do {
            ++this.strstart;
            this.ins_h = (this.ins_h << this.hash_shift ^ this.window.$get(this.strstart + (Deflate.MIN_MATCH - 1)) & 255) & this.hash_mask;
            _loc2_ = this.head[this.ins_h] & 65535;
            this.prev[this.strstart & this.w_mask] = this.head[this.ins_h];
            this.head[this.ins_h] = Cast.toShort(this.strstart);
          }
          while (--this.match_length != 0);
          ++this.strstart;
        }
        else {
          this.strstart += this.match_length;
          this.match_length = 0;
          this.ins_h = int(this.window.$get(this.strstart));
          this.ins_h = (this.ins_h << this.hash_shift ^ this.window.$get(this.strstart + 1) & 255) & this.hash_mask;
        }
      }
      else {
        _loc3_ = this._tr_tally(0, this.window.$get(this.strstart) & 255);
        --this.lookahead;
        ++this.strstart;
      }
      if (_loc3_) {
        this.flush_block_only(false);
        if (this.strm.avail_out == 0) {
          return Deflate.NeedMore;
        }
      }
    }
    return Deflate.NeedMore;
  }

  deflate_slow(param1: number): number {
    param1 |= 0;
    var _loc3_: boolean = false;
    var _loc4_: number = 0;
    var _loc2_: number = 0;
    while (true) {
      if (this.lookahead < Deflate.MIN_LOOKAHEAD) {
        this.fill_window();
        if (this.lookahead < Deflate.MIN_LOOKAHEAD && param1 == Deflate.Z_NO_FLUSH) {
          break;
        }
        if (this.lookahead == 0) {}
      }
      if (this.lookahead >= Deflate.MIN_MATCH) {
        this.ins_h = (this.ins_h << this.hash_shift ^ this.window.$get(this.strstart + (Deflate.MIN_MATCH - 1)) & 255) & this.hash_mask;
        _loc2_ = this.head[this.ins_h] & 65535;
        this.prev[this.strstart & this.w_mask] = this.head[this.ins_h];
        this.head[this.ins_h] = Cast.toShort(this.strstart);
      }
      this.prev_length = this.match_length;
      this.prev_match = this.match_start;
      this.match_length = Deflate.MIN_MATCH - 1;
      if (_loc2_ != 0 && this.prev_length < this.max_lazy_match && (this.strstart - _loc2_ & 65535) <= this.w_size - Deflate.MIN_LOOKAHEAD) {
        if (this.strategy != Deflate.Z_HUFFMAN_ONLY) {
          this.match_length = this.longest_match(_loc2_);
        }
        if (this.match_length <= 5 && (this.strategy == Deflate.Z_FILTERED || this.match_length == Deflate.MIN_MATCH && this.strstart - this.match_start > 4096)) {
          this.match_length = Deflate.MIN_MATCH - 1;
        }
      }
      if (this.prev_length >= Deflate.MIN_MATCH && this.match_length <= this.prev_length) {
        _loc4_ = this.strstart + this.lookahead - Deflate.MIN_MATCH;
        _loc3_ = this._tr_tally(this.strstart - 1 - this.prev_match, this.prev_length - Deflate.MIN_MATCH);
        this.lookahead -= this.prev_length - 1;
        this.prev_length -= 2;
        do {
          if (++this.strstart <= _loc4_) {
            this.ins_h = (this.ins_h << this.hash_shift ^ this.window.$get(this.strstart + (Deflate.MIN_MATCH - 1)) & 255) & this.hash_mask;
            _loc2_ = this.head[this.ins_h] & 65535;
            this.prev[this.strstart & this.w_mask] = this.head[this.ins_h];
            this.head[this.ins_h] = Cast.toShort(this.strstart);
          }
        }
        while (--this.prev_length != 0);
        this.match_available = 0;
        this.match_length = Deflate.MIN_MATCH - 1;
        ++this.strstart;
        if (_loc3_) {
          this.flush_block_only(false);
          if (this.strm.avail_out == 0) {
            return Deflate.NeedMore;
          }
        }
      }
      else if (this.match_available != 0) {
        _loc3_ = this._tr_tally(0, this.window.$get(this.strstart - 1) & 255);
        if (_loc3_) {
          this.flush_block_only(false);
        }
        ++this.strstart;
        --this.lookahead;
        if (this.strm.avail_out == 0) {
          return Deflate.NeedMore;
        }
      }
      else {
        this.match_available = 1;
        ++this.strstart;
        --this.lookahead;
      }
    }
    return Deflate.NeedMore;
  }

  longest_match(param1: number): number {
    param1 |= 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc2_: number = this.max_chain_length;
    var _loc3_: number = this.strstart;
    var _loc6_: number = this.prev_length;
    var _loc7_: number = this.strstart > this.w_size - Deflate.MIN_LOOKAHEAD ? int(int(this.strstart - (this.w_size - Deflate.MIN_LOOKAHEAD))) : int(int(0));
    var _loc8_: number = this.nice_match;
    var _loc9_: number = this.w_mask;
    var _loc10_: number = this.strstart + Deflate.MAX_MATCH;
    var _loc11_: number = uint(this.window.$get(_loc3_ + _loc6_ - 1));
    var _loc12_: number = uint(this.window.$get(_loc3_ + _loc6_));
    if (this.prev_length >= this.good_match) {
      _loc2_ >>= 2;
    }
    if (_loc8_ > this.lookahead) {
      _loc8_ = this.lookahead;
    }
    do {
      _loc4_ = param1;
      if (!(this.window.$get(_loc4_ + _loc6_) != _loc12_ || this.window.$get(_loc4_ + _loc6_ - 1) != _loc11_ || this.window.$get(_loc4_) != this.window.$get(_loc3_) || this.window.$get(++_loc4_) != this.window.$get(_loc3_ + 1))) {
        _loc3_ += 2;
        _loc4_++;
        while (this.window.$get(++_loc3_) == this.window.$get(++_loc4_) && this.window.$get(++_loc3_) == this.window.$get(++_loc4_) && this.window.$get(++_loc3_) == this.window.$get(++_loc4_) && this.window.$get(++_loc3_) == this.window.$get(++_loc4_) && this.window.$get(++_loc3_) == this.window.$get(++_loc4_) && this.window.$get(++_loc3_) == this.window.$get(++_loc4_) && this.window.$get(++_loc3_) == this.window.$get(++_loc4_) && this.window.$get(++_loc3_) == this.window.$get(++_loc4_) && _loc3_ < _loc10_) {}
        _loc5_ = Deflate.MAX_MATCH - int(_loc10_ - _loc3_);
        _loc3_ = _loc10_ - Deflate.MAX_MATCH;
        if (_loc5_ > _loc6_) {
          this.match_start = param1;
          _loc6_ = _loc5_;
          if (_loc5_ >= _loc8_) {
            break;
          }
          _loc11_ = uint(this.window.$get(_loc3_ + _loc6_ - 1));
          _loc12_ = uint(this.window.$get(_loc3_ + _loc6_));
        }
      }
    }
    while ((param1 = this.prev[param1 & _loc9_] & 65535) > _loc7_ && --_loc2_ != 0);
    if (_loc6_ <= this.lookahead) {
      return _loc6_;
    }
    return this.lookahead;
  }

  deflateInitWithBits(param1: ZStream, param2: number, param3: number): number {
    param2 |= 0; param3 |= 0;
    return this.deflateInit2(param1, param2, Deflate.Z_DEFLATED, param3, Deflate.DEF_MEM_LEVEL, Deflate.Z_DEFAULT_STRATEGY);
  }

  deflateInit(param1: ZStream, param2: number): number {
    param2 |= 0;
    return this.deflateInitWithBits(param1, param2, Deflate.MAX_WBITS);
  }

  deflateInit2(param1: ZStream, param2: number, param3: number, param4: number, param5: number, param6: number): number {
    param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0; param6 |= 0;
    var _loc7_: number = 0;
    param1.msg = null;
    if (param2 == Deflate.Z_DEFAULT_COMPRESSION) {
      param2 = 6;
    }
    if (param4 < 0) {
      _loc7_ = 1;
      param4 = -param4;
    }
    if (param5 < 1 || param5 > Deflate.MAX_MEM_LEVEL || param3 != Deflate.Z_DEFLATED || param4 < 9 || param4 > 15 || param2 < 0 || param2 > 9 || param6 < 0 || param6 > Deflate.Z_HUFFMAN_ONLY) {
      return Deflate.Z_STREAM_ERROR;
    }
    param1.dstate = (this as Deflate);
    this.noheader = _loc7_;
    this.w_bits = param4;
    this.w_size = 1 << this.w_bits;
    this.w_mask = this.w_size - 1;
    this.hash_bits = param5 + 7;
    this.hash_size = 1 << this.hash_bits;
    this.hash_mask = this.hash_size - 1;
    this.hash_shift = int((this.hash_bits + Deflate.MIN_MATCH - 1) / Deflate.MIN_MATCH);
    this.window = new ByteArray();
    this.prev = new Array();
    this.head = new Array();
    this.lit_bufsize = 1 << param5 + 6;
    this.pending_buf = new ByteArray();
    this.pending_buf_size = this.lit_bufsize * 4;
    this.d_buf = int(this.lit_bufsize / 2);
    this.l_buf = (1 + 2) * this.lit_bufsize;
    this.level = param2;
    this.strategy = param6;
    this.method = uint(param3);
    return this.deflateReset(param1);
  }

  deflateReset(param1: ZStream): number {
    param1.total_out = 0;
    param1.total_in = 0;
    param1.msg = null;
    param1.data_type = Deflate.Z_UNKNOWN;
    this.pending = 0;
    this.pending_out = 0;
    this.pending_buf = new ByteArray();
    if (this.noheader < 0) {
      this.noheader = 0;
    }
    this.status = this.noheader != 0 ? int(int(Deflate.BUSY_STATE)) : int(int(Deflate.INIT_STATE));
    param1.adler = param1._adler.adler32(0, null, 0, 0);
    this.last_flush = Deflate.Z_NO_FLUSH;
    this.tr_init();
    this.lm_init();
    return Deflate.Z_OK;
  }

  deflateEnd(): number {
    if (this.status != Deflate.INIT_STATE && this.status != Deflate.BUSY_STATE && this.status != Deflate.FINISH_STATE) {
      return Deflate.Z_STREAM_ERROR;
    }
    this.pending_buf = null;
    this.head = null;
    this.prev = null;
    this.window = null;
    return this.status == Deflate.BUSY_STATE ? int(int(Deflate.Z_DATA_ERROR)) : int(int(Deflate.Z_OK));
  }

  deflateParams(param1: ZStream, param2: number, param3: number): number {
    param2 |= 0; param3 |= 0;
    var _loc4_: number = Deflate.Z_OK;
    if (param2 == Deflate.Z_DEFAULT_COMPRESSION) {
      param2 = 6;
    }
    if (param2 < 0 || param2 > 9 || param3 < 0 || param3 > Deflate.Z_HUFFMAN_ONLY) {
      return Deflate.Z_STREAM_ERROR;
    }
    if (Deflate.config_table[this.level].func != Deflate.config_table[param2].func && param1.total_in != 0) {
      _loc4_ = param1.deflate(Deflate.Z_PARTIAL_FLUSH);
    }
    if (this.level != param2) {
      this.level = param2;
      this.max_lazy_match = int(Deflate.config_table[this.level].max_lazy);
      this.good_match = int(Deflate.config_table[this.level].good_length);
      this.nice_match = int(Deflate.config_table[this.level].nice_length);
      this.max_chain_length = int(Deflate.config_table[this.level].max_chain);
    }
    this.strategy = param3;
    return _loc4_;
  }

  deflateSetDictionary(param1: ZStream, param2: ByteArray, param3: number): number {
    param3 |= 0;
    var _loc4_: number = param3;
    var _loc5_: number = 0;
    if (param2 == null || this.status != Deflate.INIT_STATE) {
      return Deflate.Z_STREAM_ERROR;
    }
    param1.adler = param1._adler.adler32(param1.adler, param2, 0, param3);
    if (_loc4_ < Deflate.MIN_MATCH) {
      return Deflate.Z_OK;
    }
    if (_loc4_ > this.w_size - Deflate.MIN_LOOKAHEAD) {
      _loc4_ = this.w_size - Deflate.MIN_LOOKAHEAD;
      _loc5_ = param3 - _loc4_;
    }
    System.byteArrayCopy(param2, _loc5_, this.window, 0, _loc4_);
    this.strstart = _loc4_;
    this.block_start = _loc4_;
    this.ins_h = this.window.$get(0) & 255;
    this.ins_h = (this.ins_h << this.hash_shift ^ this.window.$get(1) & 255) & this.hash_mask;
    var _loc6_: number = 0;
    while (_loc6_ <= _loc4_ - Deflate.MIN_MATCH) {
      this.ins_h = (this.ins_h << this.hash_shift ^ this.window.$get(_loc6_ + (Deflate.MIN_MATCH - 1)) & 255) & this.hash_mask;
      this.prev[_loc6_ & this.w_mask] = this.head[this.ins_h];
      this.head[this.ins_h] = Cast.toShort(_loc6_);
      _loc6_++;
    }
    return Deflate.Z_OK;
  }

  deflate(param1: ZStream, param2: number): number {
    param2 |= 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    if (param2 > Deflate.Z_FINISH || param2 < 0) {
      return Deflate.Z_STREAM_ERROR;
    }
    if (param1.next_out == null || param1.next_in == null && param1.avail_in != 0 || this.status == Deflate.FINISH_STATE && param2 != Deflate.Z_FINISH) {
      param1.msg = this.z_errmsg[Deflate.Z_NEED_DICT - Deflate.Z_STREAM_ERROR];
      return Deflate.Z_STREAM_ERROR;
    }
    if (param1.avail_out == 0) {
      param1.msg = this.z_errmsg[Deflate.Z_NEED_DICT - Deflate.Z_BUF_ERROR];
      return Deflate.Z_BUF_ERROR;
    }
    this.strm = param1;
    _loc3_ = this.last_flush;
    this.last_flush = param2;
    if (this.status == Deflate.INIT_STATE) {
      _loc4_ = Deflate.Z_DEFLATED + (this.w_bits - 8 << 4) << 8;
      _loc5_ = (this.level - 1 & 255) >> 1;
      if (_loc5_ > 3) {
        _loc5_ = 3;
      }
      _loc4_ |= _loc5_ << 6;
      if (this.strstart != 0) {
        _loc4_ |= Deflate.PRESET_DICT;
      }
      _loc4_ += 31 - _loc4_ % 31;
      this.status = Deflate.BUSY_STATE;
      this.putShortMSB(_loc4_);
      if (this.strstart != 0) {
        this.putShortMSB(int(param1.adler >>> 16));
        this.putShortMSB(int(param1.adler & 65535));
      }
      param1.adler = param1._adler.adler32(0, null, 0, 0);
    }
    if (this.pending != 0) {
      param1.flush_pending();
      if (param1.avail_out == 0) {
        this.last_flush = -1;
        return Deflate.Z_OK;
      }
    }
    else if (param1.avail_in == 0 && param2 <= _loc3_ && param2 != Deflate.Z_FINISH) {
      param1.msg = this.z_errmsg[Deflate.Z_NEED_DICT - Deflate.Z_BUF_ERROR];
      return Deflate.Z_BUF_ERROR;
    }
    if (this.status == Deflate.FINISH_STATE && param1.avail_in != 0) {
      param1.msg = this.z_errmsg[Deflate.Z_NEED_DICT - Deflate.Z_BUF_ERROR];
      return Deflate.Z_BUF_ERROR;
    }
    if (param1.avail_in != 0 || this.lookahead != 0 || param2 != Deflate.Z_NO_FLUSH && this.status != Deflate.FINISH_STATE) {
      _loc6_ = -1;
      switch (Deflate.config_table[this.level].func) {
        case Deflate.STORED:
          _loc6_ = this.deflate_stored(param2);
          break;
        case Deflate.FAST:
          _loc6_ = this.deflate_fast(param2);
          break;
        case Deflate.SLOW:
          _loc6_ = this.deflate_slow(param2);
      }
      if (_loc6_ == Deflate.FinishStarted || _loc6_ == Deflate.FinishDone) {
        this.status = Deflate.FINISH_STATE;
      }
      if (_loc6_ == Deflate.NeedMore || _loc6_ == Deflate.FinishStarted) {
        if (param1.avail_out == 0) {
          this.last_flush = -1;
        }
        return Deflate.Z_OK;
      }
      if (_loc6_ == Deflate.BlockDone) {
        if (param2 == Deflate.Z_PARTIAL_FLUSH) {
          this._tr_align();
        }
        else {
          this._tr_stored_block(0, 0, false);
          if (param2 == Deflate.Z_FULL_FLUSH) {
            _loc7_ = 0;
            while (_loc7_ < this.hash_size) {
              this.head[_loc7_] = 0;
              _loc7_++;
            }
          }
        }
        param1.flush_pending();
        if (param1.avail_out == 0) {
          this.last_flush = -1;
          return Deflate.Z_OK;
        }
      }
    }
    if (param2 != Deflate.Z_FINISH) {
      return Deflate.Z_OK;
    }
    if (this.noheader != 0) {
      return Deflate.Z_STREAM_END;
    }
    this.putShortMSB(int(param1.adler >>> 16));
    this.putShortMSB(int(param1.adler & 65535));
    param1.flush_pending();
    this.noheader = -1;
    return this.pending != 0 ? int(int(Deflate.Z_OK)) : int(int(Deflate.Z_STREAM_END));
  }

}
$class(Deflate, "com.wirelust.as3zlib.Deflate", {
  fields(this: Deflate) {
    this.z_errmsg ??= null;
    this.strm ??= null;
    this.status ??= 0;
    this.pending_buf ??= null;
    this.pending_buf_size ??= 0;
    this.pending_out ??= 0;
    this.pending ??= 0;
    this.noheader ??= 0;
    this.data_type ??= 0;
    this.method ??= 0;
    this.last_flush ??= 0;
    this.w_size ??= 0;
    this.w_bits ??= 0;
    this.w_mask ??= 0;
    this.window ??= null;
    this.window_size ??= 0;
    this.prev ??= null;
    this.head ??= null;
    this.ins_h ??= 0;
    this.hash_size ??= 0;
    this.hash_bits ??= 0;
    this.hash_mask ??= 0;
    this.hash_shift ??= 0;
    this.block_start ??= 0;
    this.match_length ??= 0;
    this.prev_match ??= 0;
    this.match_available ??= 0;
    this.strstart ??= 0;
    this.match_start ??= 0;
    this.lookahead ??= 0;
    this.prev_length ??= 0;
    this.max_chain_length ??= 0;
    this.max_lazy_match ??= 0;
    this.level ??= 0;
    this.strategy ??= 0;
    this.good_match ??= 0;
    this.nice_match ??= 0;
    this.dyn_ltree ??= null;
    this.dyn_dtree ??= null;
    this.bl_tree ??= null;
    this.l_desc ??= null;
    this.d_desc ??= null;
    this.bl_desc ??= null;
    this.bl_count ??= null;
    this.heap ??= null;
    this.heap_len ??= 0;
    this.heap_max ??= 0;
    this.depth ??= null;
    this.l_buf ??= 0;
    this.lit_bufsize ??= 0;
    this.last_lit ??= 0;
    this.d_buf ??= 0;
    this.opt_len ??= 0;
    this.static_len ??= 0;
    this.matches ??= 0;
    this.last_eob_len ??= 0;
    this.bi_buf ??= NaN;
    this.bi_valid ??= 0;
    this.z_errmsg = new Array("need dictionary", "stream end", "", "file error", "stream error", "data error", "insufficient memory", "buffer error", "incompatible version", "");
    this.l_desc = new Tree();
    this.d_desc = new Tree();
    this.bl_desc = new Tree();
    this.bl_count = new Array();
    this.heap = new Array();
    this.depth = new Array();
  },
  describe: "v:strm:com.wirelust.as3zlib::ZStream;v:status:int;v:pending_buf:flash.utils::ByteArray;v:pending_buf_size:int;v:pending_out:int;v:pending:int;v:noheader:int;v:data_type:uint;v:method:uint;v:last_flush:int;v:w_size:int;v:w_bits:int;v:w_mask:int;v:window:flash.utils::ByteArray;v:window_size:int;v:prev:Array;v:head:Array;v:ins_h:int;v:hash_size:int;v:hash_bits:int;v:hash_mask:int;v:hash_shift:int;v:block_start:int;v:match_length:int;v:prev_match:int;v:match_available:int;v:strstart:int;v:match_start:int;v:lookahead:int;v:prev_length:int;v:max_chain_length:int;v:max_lazy_match:int;v:level:int;v:strategy:int;v:good_match:int;v:nice_match:int",
});
$statics(Deflate, ["config_table","MIN_LOOKAHEAD","L_CODES","HEAP_SIZE"], () => {
  Deflate.config_table = new Array(new DeflateConfig(0, 0, 0, 0, Deflate.STORED), new DeflateConfig(4, 4, 8, 4, Deflate.FAST), new DeflateConfig(4, 5, 16, 8, Deflate.FAST), new DeflateConfig(4, 6, 32, 32, Deflate.FAST), new DeflateConfig(4, 4, 16, 16, Deflate.SLOW), new DeflateConfig(8, 16, 32, 32, Deflate.SLOW), new DeflateConfig(8, 16, 128, 128, Deflate.SLOW), new DeflateConfig(8, 32, 128, 256, Deflate.SLOW), new DeflateConfig(32, 128, 258, 1024, Deflate.SLOW), new DeflateConfig(32, 258, 258, 4096, Deflate.SLOW));
  Deflate.MIN_LOOKAHEAD = Deflate.MAX_MATCH + Deflate.MIN_MATCH + 1;
  Deflate.L_CODES = Deflate.LITERALS + 1 + Deflate.LENGTH_CODES;
  Deflate.HEAP_SIZE = 2 * Deflate.L_CODES + 1;
});
