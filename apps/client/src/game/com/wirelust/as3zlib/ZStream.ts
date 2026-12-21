// Gerado de `com/wirelust/as3zlib/ZStream.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics, int } from "@ddt/flash/as3";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { Deflate } from "./Deflate";
import { Inflate } from "./Inflate";
import { Adler32 } from "./Adler32";
import { System } from "./System";

export class ZStream {
  declare next_in: ByteArray;
  declare next_in_index: number;
  declare avail_in: number;
  declare total_in: number;
  declare next_out: ByteArray;
  declare next_out_index: number;
  declare avail_out: number;
  declare total_out: number;
  declare msg: string;
  declare dstate: Deflate;
  declare istate: Inflate;
  declare data_type: number;
  declare adler: number;
  declare _adler: Adler32;

  static MAX_WBITS: number = 15;
  declare static DEF_WBITS: number;
  static Z_NO_FLUSH: number = 0;
  static Z_PARTIAL_FLUSH: number = 1;
  static Z_SYNC_FLUSH: number = 2;
  static Z_FULL_FLUSH: number = 3;
  static Z_FINISH: number = 4;
  static MAX_MEM_LEVEL: number = 9;
  static Z_OK: number = 0;
  static Z_STREAM_END: number = 1;
  static Z_NEED_DICT: number = 2;
  static Z_ERRNO: number = -1;
  static Z_STREAM_ERROR: number = -2;
  static Z_DATA_ERROR: number = -3;
  static Z_MEM_ERROR: number = -4;
  static Z_BUF_ERROR: number = -5;
  static Z_VERSION_ERROR: number = -6;

  constructor() {
    $init(this);
  }

  inflateInit(): number {
    return this.inflateInitWithWbits(ZStream.DEF_WBITS);
  }

  inflateInitWithNoWrap(param1: boolean): number {
    return this.inflateInitWithWbitsNoWrap(ZStream.DEF_WBITS, param1);
  }

  inflateInitWithWbits(param1: number): number {
    param1 |= 0;
    return this.inflateInitWithWbitsNoWrap(param1, false);
  }

  inflateInitWithWbitsNoWrap(param1: number, param2: boolean): number {
    param1 |= 0;
    this.istate = new Inflate();
    return this.istate.inflateInit(this, !!param2 ? int(int(-param1)) : int(int(param1)));
  }

  inflate(param1: number): number {
    param1 |= 0;
    if (this.istate == null) {
      return ZStream.Z_STREAM_ERROR;
    }
    return this.istate.inflate(this, param1);
  }

  inflateEnd(): number {
    if (this.istate == null) {
      return ZStream.Z_STREAM_ERROR;
    }
    var _loc1_: number = this.istate.inflateEnd(this);
    this.istate = null;
    return _loc1_;
  }

  inflateSync(): number {
    if (this.istate == null) {
      return ZStream.Z_STREAM_ERROR;
    }
    return this.istate.inflateSync(this);
  }

  inflateSetDictionary(param1: ByteArray, param2: number): number {
    param2 |= 0;
    if (this.istate == null) {
      return ZStream.Z_STREAM_ERROR;
    }
    return this.istate.inflateSetDictionary(this, param1, param2);
  }

  deflateInit(param1: number): number {
    param1 |= 0;
    return this.deflateInitWithIntInt(param1, ZStream.MAX_WBITS);
  }

  deflateInitWithBoolean(param1: number, param2: boolean): number {
    param1 |= 0;
    return this.deflateInitWithIntIntBoolean(param1, ZStream.MAX_WBITS, param2);
  }

  deflateInitWithIntInt(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    return this.deflateInitWithIntIntBoolean(param1, param2, false);
  }

  deflateInitWithIntIntBoolean(param1: number, param2: number, param3: boolean): number {
    param1 |= 0; param2 |= 0;
    this.dstate = new Deflate();
    return this.dstate.deflateInitWithBits(this, param1, !!param3 ? int(int(-param2)) : int(int(param2)));
  }

  deflate(param1: number): number {
    param1 |= 0;
    if (this.dstate == null) {
      return ZStream.Z_STREAM_ERROR;
    }
    return this.dstate.deflate(this, param1);
  }

  deflateEnd(): number {
    if (this.dstate == null) {
      return ZStream.Z_STREAM_ERROR;
    }
    var _loc1_: number = this.dstate.deflateEnd();
    this.dstate = null;
    return _loc1_;
  }

  deflateParams(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    if (this.dstate == null) {
      return ZStream.Z_STREAM_ERROR;
    }
    return this.dstate.deflateParams(this, param1, param2);
  }

  deflateSetDictionary(param1: ByteArray, param2: number): number {
    param2 |= 0;
    if (this.dstate == null) {
      return ZStream.Z_STREAM_ERROR;
    }
    return this.dstate.deflateSetDictionary(this, param1, param2);
  }

  flush_pending(): void {
    var _loc1_: number = this.dstate.pending;
    if (_loc1_ > this.avail_out) {
      _loc1_ = this.avail_out;
    }
    if (_loc1_ == 0) {
      return;
    }
    if (this.dstate.pending_buf.length <= this.dstate.pending_out || this.next_out.length <= this.next_out_index || this.dstate.pending_buf.length < this.dstate.pending_out + _loc1_ || this.next_out.length < this.next_out_index + _loc1_) {}
    System.byteArrayCopy(this.dstate.pending_buf, this.dstate.pending_out, this.next_out, this.next_out_index, _loc1_);
    this.next_out_index += _loc1_;
    this.dstate.pending_out += _loc1_;
    this.total_out += _loc1_;
    this.avail_out -= _loc1_;
    this.dstate.pending -= _loc1_;
    if (this.dstate.pending == 0) {
      this.dstate.pending_out = 0;
      this.dstate.pending_buf = new ByteArray();
    }
  }

  read_buf(param1: ByteArray, param2: number, param3: number): number {
    param2 |= 0; param3 |= 0;
    var _loc4_: number = this.avail_in;
    if (_loc4_ > param3) {
      _loc4_ = param3;
    }
    if (_loc4_ == 0) {
      return 0;
    }
    this.avail_in -= _loc4_;
    if (this.dstate.noheader == 0) {
      this.adler = this._adler.adler32(this.adler, this.next_in, this.next_in_index, _loc4_);
    }
    System.byteArrayCopy(this.next_in, this.next_in_index, param1, param2, _loc4_);
    this.next_in_index += _loc4_;
    this.total_in += _loc4_;
    return _loc4_;
  }

  free(): void {
    this.next_in = null;
    this.next_out = null;
    this.msg = null;
    this._adler = null;
  }

}
$class(ZStream, "com.wirelust.as3zlib.ZStream", {
  fields(this: ZStream) {
    this.next_in ??= null;
    this.next_in_index ??= 0;
    this.avail_in ??= 0;
    this.total_in ??= NaN;
    this.next_out ??= null;
    this.next_out_index ??= 0;
    this.avail_out ??= 0;
    this.total_out ??= NaN;
    this.msg ??= null;
    this.dstate ??= null;
    this.istate ??= null;
    this.data_type ??= 0;
    this.adler ??= NaN;
    this._adler ??= null;
    this._adler = new Adler32();
  },
  describe: "v:next_in:flash.utils::ByteArray;v:next_in_index:int;v:avail_in:int;v:total_in:Number;v:next_out:flash.utils::ByteArray;v:next_out_index:int;v:avail_out:int;v:total_out:Number;v:msg:String;v:dstate:com.wirelust.as3zlib::Deflate;v:istate:com.wirelust.as3zlib::Inflate;v:data_type:int;v:adler:Number;v:_adler:com.wirelust.as3zlib::Adler32",
});
$statics(ZStream, ["DEF_WBITS"], () => {
  ZStream.DEF_WBITS = ZStream.MAX_WBITS;
});
