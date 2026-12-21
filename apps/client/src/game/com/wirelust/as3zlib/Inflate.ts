// Gerado de `com/wirelust/as3zlib/Inflate.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics, int } from "@ddt/flash/as3";
import { InfBlocks } from "./InfBlocks";
import type { ZStream } from "./ZStream";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";

export class Inflate {
  declare mode: number;
  declare method: number;
  declare was: any[];
  declare need: number;
  declare marker: number;
  declare nowrap: number;
  declare wbits: number;
  declare blocks: InfBlocks;

  static readonly MAX_WBITS: number = 15;
  static readonly PRESET_DICT: number = 32;
  static readonly Z_NO_FLUSH: number = 0;
  static readonly Z_PARTIAL_FLUSH: number = 1;
  static readonly Z_SYNC_FLUSH: number = 2;
  static readonly Z_FULL_FLUSH: number = 3;
  static readonly Z_FINISH: number = 4;
  static readonly Z_DEFLATED: number = 8;
  static readonly Z_OK: number = 0;
  static readonly Z_STREAM_END: number = 1;
  static readonly Z_NEED_DICT: number = 2;
  static readonly Z_ERRNO: number = -1;
  static readonly Z_STREAM_ERROR: number = -2;
  static readonly Z_DATA_ERROR: number = -3;
  static readonly Z_MEM_ERROR: number = -4;
  static readonly Z_BUF_ERROR: number = -5;
  static readonly Z_VERSION_ERROR: number = -6;
  static readonly METHOD: number = 0;
  static readonly FLAG: number = 1;
  static readonly DICT4: number = 2;
  static readonly DICT3: number = 3;
  static readonly DICT2: number = 4;
  static readonly DICT1: number = 5;
  static readonly DICT0: number = 6;
  static readonly BLOCKS: number = 7;
  static readonly CHECK4: number = 8;
  static readonly CHECK3: number = 9;
  static readonly CHECK2: number = 10;
  static readonly CHECK1: number = 11;
  static readonly DONE: number = 12;
  static readonly BAD: number = 13;
  declare static mark: any[];

  constructor() {
    $init(this);
  }

  inflateReset(param1: ZStream): number {
    if (param1 == null || param1.istate == null) {
      return Inflate.Z_STREAM_ERROR;
    }
    param1.total_out = 0;
    param1.total_in = 0;
    param1.msg = null;
    param1.istate.mode = param1.istate.nowrap != 0 ? int(int(Inflate.BLOCKS)) : int(int(Inflate.METHOD));
    param1.istate.blocks.reset(param1, null);
    return Inflate.Z_OK;
  }

  inflateEnd(param1: ZStream): number {
    if (this.blocks != null) {
      this.blocks.free(param1);
    }
    this.blocks = null;
    return Inflate.Z_OK;
  }

  inflateInit(param1: ZStream, param2: number): number {
    param2 |= 0;
    param1.msg = null;
    this.blocks = null;
    this.nowrap = 0;
    if (param2 < 0) {
      param2 = -param2;
      this.nowrap = 1;
    }
    if (param2 < 8 || param2 > 15) {
      this.inflateEnd(param1);
      return Inflate.Z_STREAM_ERROR;
    }
    this.wbits = param2;
    param1.istate.blocks = new InfBlocks(param1, param1.istate.nowrap != 0 ? null : this, 1 << param2);
    this.inflateReset(param1);
    return Inflate.Z_OK;
  }

  inflate(param1: ZStream, param2: number): number {
    param2 |= 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    if (param1 == null || param1.istate == null || param1.next_in == null) {
      return Inflate.Z_STREAM_ERROR;
    }
    param2 = param2 == Inflate.Z_FINISH ? int(int(Inflate.Z_BUF_ERROR)) : int(int(Inflate.Z_OK));
    _loc3_ = Inflate.Z_BUF_ERROR;
    loop0:
    while (true) {
      if (true) {
        switch (param1.istate.mode) {
          case Inflate.METHOD:
            if (param1.avail_in == 0) {
              return _loc3_;
            }
            _loc3_ = param2;
            param1.avail_in--;
            param1.total_in++;
            if (((param1.istate.method = int(param1.next_in.$get(param1.next_in_index++))) & 15) != Inflate.Z_DEFLATED) {
              param1.istate.mode = Inflate.BAD;
              param1.msg = "unknown compression method";
              param1.istate.marker = 5;
              continue;
            }
            if ((param1.istate.method >> 4) + 8 > param1.istate.wbits) {
              param1.istate.mode = Inflate.BAD;
              param1.msg = "invalid window size";
              param1.istate.marker = 5;
              continue;
            }
            param1.istate.mode = Inflate.FLAG;
          case Inflate.FLAG:
            if (param1.avail_in == 0) {
              return _loc3_;
            }
            _loc3_ = param2;
            param1.avail_in--;
            param1.total_in++;
            _loc4_ = param1.next_in.$get(param1.next_in_index++) & 255;
            _loc5_ = ((param1.istate.method << 8) + _loc4_) % 31;
            if (_loc5_ != 0) {
              param1.istate.mode = Inflate.BAD;
              param1.msg = "incorrect header check";
              param1.istate.marker = 5;
              continue;
            }
            if ((_loc4_ & Inflate.PRESET_DICT) == 0) {
              param1.istate.mode = Inflate.BLOCKS;
              continue;
            }
            param1.istate.mode = Inflate.DICT4;
          case Inflate.DICT4:
            if (param1.avail_in == 0) {
              return _loc3_;
            }
            _loc3_ = param2;
            param1.avail_in--;
            param1.total_in++;
            param1.istate.need = (param1.next_in.$get(param1.next_in_index++) & 255) << 24 & 4278190080;
            param1.istate.mode = Inflate.DICT3;
          case Inflate.DICT3:
            if (param1.avail_in == 0) {
              return _loc3_;
            }
            _loc3_ = param2;
            param1.avail_in--;
            param1.total_in++;
            param1.istate.need = param1.istate.need + ((param1.next_in.$get(param1.next_in_index++) & 255) << 16 & 16711680);
            param1.istate.mode = Inflate.DICT2;
          case Inflate.DICT2:
            if (param1.avail_in == 0) {
              return _loc3_;
            }
            _loc3_ = param2;
            param1.avail_in--;
            param1.total_in++;
            param1.istate.need = param1.istate.need + ((param1.next_in.$get(param1.next_in_index++) & 255) << 8 & 65280);
            param1.istate.mode = Inflate.DICT1;
          case Inflate.DICT1:
            if (param1.avail_in == 0) {
              return _loc3_;
            }
            _loc3_ = param2;
            param1.avail_in--;
            param1.total_in++;
            param1.istate.need = param1.istate.need + (param1.next_in.$get(param1.next_in_index++) & 255);
            param1.adler = param1.istate.need;
            param1.istate.mode = Inflate.DICT0;
            return Inflate.Z_NEED_DICT;
          case Inflate.DICT0:
            break loop0;
          case Inflate.BLOCKS:
            _loc3_ = param1.istate.blocks.proc(param1, _loc3_);
            if (_loc3_ == Inflate.Z_DATA_ERROR) {
              param1.istate.mode = Inflate.BAD;
              param1.istate.marker = 0;
              continue;
            }
            if (_loc3_ == Inflate.Z_OK) {
              _loc3_ = param2;
            }
            if (_loc3_ != Inflate.Z_STREAM_END) {
              return _loc3_;
            }
            _loc3_ = param2;
            param1.istate.blocks.reset(param1, param1.istate.was);
            if (param1.istate.nowrap != 0) {
              param1.istate.mode = Inflate.DONE;
              continue;
            }
            param1.istate.mode = Inflate.CHECK4;
          case Inflate.CHECK4:
            if (param1.avail_in == 0) {
              return _loc3_;
            }
            _loc3_ = param2;
            param1.avail_in--;
            param1.total_in++;
            param1.istate.need = (param1.next_in.$get(param1.next_in_index++) & 255) << 24 & 4278190080;
            param1.istate.mode = Inflate.CHECK3;
          case Inflate.CHECK3:
            if (param1.avail_in == 0) {
              return _loc3_;
            }
            _loc3_ = param2;
            param1.avail_in--;
            param1.total_in++;
            param1.istate.need = param1.istate.need + ((param1.next_in.$get(param1.next_in_index++) & 255) << 16 & 16711680);
            param1.istate.mode = Inflate.CHECK2;
          case Inflate.CHECK2:
            if (param1.avail_in == 0) {
              return _loc3_;
            }
            _loc3_ = param2;
            param1.avail_in--;
            param1.total_in++;
            param1.istate.need = param1.istate.need + ((param1.next_in.$get(param1.next_in_index++) & 255) << 8 & 65280);
            param1.istate.mode = Inflate.CHECK1;
          case Inflate.CHECK1:
            if (param1.avail_in == 0) {
              return _loc3_;
            }
            _loc3_ = param2;
            param1.avail_in--;
            param1.total_in++;
            param1.istate.need = param1.istate.need + (param1.next_in.$get(param1.next_in_index++) & 255);
            if (int(param1.istate.was[0]) != int(param1.istate.need)) {
              param1.istate.mode = Inflate.BAD;
              param1.msg = "incorrect data check";
              param1.istate.marker = 5;
              continue;
            }
            param1.istate.mode = Inflate.DONE;
          case Inflate.DONE:
            return Inflate.Z_STREAM_END;
          case Inflate.BAD:
            return Inflate.Z_DATA_ERROR;
        }
      }
      return Inflate.Z_STREAM_ERROR;
    }
    param1.istate.mode = Inflate.BAD;
    param1.msg = "need dictionary";
    param1.istate.marker = 0;
    return Inflate.Z_STREAM_ERROR;
  }

  inflateSetDictionary(param1: ZStream, param2: ByteArray, param3: number): number {
    param3 |= 0;
    var _loc4_: number = 0;
    var _loc5_: number = param3;
    if (param1 == null || param1.istate == null || param1.istate.mode != Inflate.DICT0) {
      return Inflate.Z_STREAM_ERROR;
    }
    if (param1._adler.adler32(1, param2, 0, param3) != param1.adler) {
      return Inflate.Z_DATA_ERROR;
    }
    param1.adler = param1._adler.adler32(0, null, 0, 0);
    if (_loc5_ >= 1 << param1.istate.wbits) {
      _loc5_ = (1 << param1.istate.wbits) - 1;
      _loc4_ = param3 - _loc5_;
    }
    param1.istate.blocks.set_dictionary(param2, _loc4_, _loc5_);
    param1.istate.mode = Inflate.BLOCKS;
    return Inflate.Z_OK;
  }

  inflateSync(param1: ZStream): number {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = NaN;
    var _loc6_: number = NaN;
    if (param1 == null || param1.istate == null) {
      return Inflate.Z_STREAM_ERROR;
    }
    if (param1.istate.mode != Inflate.BAD) {
      param1.istate.mode = Inflate.BAD;
      param1.istate.marker = 0;
    }
    if ((_loc2_ = param1.avail_in) == 0) {
      return Inflate.Z_BUF_ERROR;
    }
    _loc3_ = param1.next_in_index;
    _loc4_ = param1.istate.marker;
    while (_loc2_ != 0 && _loc4_ < 4) {
      if (param1.next_in.$get(_loc3_) == Inflate.mark[_loc4_]) {
        _loc4_++;
      }
      else if (param1.next_in.$get(_loc3_) != 0) {
        _loc4_ = 0;
      }
      else {
        _loc4_ = 4 - _loc4_;
      }
      _loc3_++;
      _loc2_--;
    }
    param1.total_in += _loc3_ - param1.next_in_index;
    param1.next_in_index = _loc3_;
    param1.avail_in = _loc2_;
    param1.istate.marker = _loc4_;
    if (_loc4_ != 4) {
      return Inflate.Z_DATA_ERROR;
    }
    _loc5_ = param1.total_in;
    _loc6_ = param1.total_out;
    this.inflateReset(param1);
    param1.total_in = _loc5_;
    param1.total_out = _loc6_;
    param1.istate.mode = Inflate.BLOCKS;
    return Inflate.Z_OK;
  }

  inflateSyncPoint(param1: ZStream): number {
    if (param1 == null || param1.istate == null || param1.istate.blocks == null) {
      return Inflate.Z_STREAM_ERROR;
    }
    return param1.istate.blocks.sync_point();
  }

}
$class(Inflate, "com.wirelust.as3zlib.Inflate", {
  fields(this: Inflate) {
    this.mode ??= 0;
    this.method ??= 0;
    this.was ??= null;
    this.need ??= NaN;
    this.marker ??= 0;
    this.nowrap ??= 0;
    this.wbits ??= 0;
    this.blocks ??= null;
    this.was = new Array();
  },
  describe: "v:mode:int;v:method:int;v:was:Array;v:need:Number;v:marker:int;v:nowrap:int;v:wbits:int;v:blocks:com.wirelust.as3zlib::InfBlocks",
});
$statics(Inflate, ["mark"], () => {
  Inflate.mark = new Array(0, 0, 255, 255);
});
