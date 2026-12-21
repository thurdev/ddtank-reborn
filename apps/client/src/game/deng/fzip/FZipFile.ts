// Gerado de `deng/fzip/FZipFile.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $keys, $m, $statics, int, uint } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { Endian } from "@ddt/flash/utils/Endian";
import { ChecksumUtil } from "../utils/ChecksumUtil";
import { FZip } from "./FZip";
import { ZStream } from "../../com/wirelust/as3zlib/ZStream";
import { JZlib } from "../../com/wirelust/as3zlib/JZlib";
import { describeType } from "@ddt/flash/utils/functions";
import type { IDataOutput } from "@ddt/flash/utils/IDataOutput";
import type { IDataInput } from "@ddt/flash/utils/IDataInput";

export class FZipFile {
  declare _versionHost: number;
  declare _versionNumber: string;
  declare _compressionMethod: number;
  declare _encrypted: boolean;
  declare _implodeDictSize: number;
  declare _implodeShannonFanoTrees: number;
  declare _deflateSpeedOption: number;
  declare _hasDataDescriptor: boolean;
  declare _hasCompressedPatchedData: boolean;
  declare _date: Date;
  declare _adler32: number;
  declare _hasAdler32: boolean;
  declare _sizeFilename: number;
  declare _sizeExtra: number;
  declare _filename: string;
  declare _filenameEncoding: string;
  declare _extraFields: Dictionary;
  declare _comment: string;
  declare _content: ByteArray;
  declare _crc32: number;
  declare _sizeCompressed: number;
  declare _sizeUncompressed: number;
  declare isCompressed: boolean;
  declare parseFunc: Function;

  static readonly COMPRESSION_NONE: number = 0;
  static readonly COMPRESSION_SHRUNK: number = 1;
  static readonly COMPRESSION_REDUCED_1: number = 2;
  static readonly COMPRESSION_REDUCED_2: number = 3;
  static readonly COMPRESSION_REDUCED_3: number = 4;
  static readonly COMPRESSION_REDUCED_4: number = 5;
  static readonly COMPRESSION_IMPLODED: number = 6;
  static readonly COMPRESSION_TOKENIZED: number = 7;
  static readonly COMPRESSION_DEFLATED: number = 8;
  static readonly COMPRESSION_DEFLATED_EXT: number = 9;
  static readonly COMPRESSION_IMPLODED_PKWARE: number = 10;
  declare static HAS_INFLATE: boolean;

  constructor(param1: string = "utf-8") {
    $init(this);
    this._filenameEncoding = param1;
    this._extraFields = new Dictionary();
    this._content = new ByteArray();
    this._content.endian = Endian.BIG_ENDIAN;
  }

  get date(): Date {
    return this._date;
  }

  set date(param1: Date) {
    this._date = param1 != null ? param1 : new Date();
  }

  get filename(): string {
    return this._filename;
  }

  set filename(param1: string) {
    this._filename = param1;
  }

  get hasDataDescriptor(): boolean {
    return this._hasDataDescriptor;
  }

  get content(): ByteArray {
    if (this.isCompressed) {
      this.uncompress();
    }
    return this._content;
  }

  set content(param1: ByteArray) {
    this.setContent(param1);
  }

  setContent(param1: ByteArray, param2: boolean = true): void {
    if (param1 != null && param1.length > 0) {
      param1.position = 0;
      param1.readBytes(this._content, 0, param1.length);
      this._crc32 = ChecksumUtil.CRC32(this._content);
      this._hasAdler32 = false;
    }
    else {
      this._content.length = 0;
      this._content.position = 0;
      this.isCompressed = false;
    }
    if (param2) {
      this.compress();
    }
    else {
      this._sizeUncompressed = this._sizeCompressed = this._content.length;
    }
  }

  get versionNumber(): string {
    return this._versionNumber;
  }

  get sizeCompressed(): number {
    return this._sizeCompressed;
  }

  get sizeUncompressed(): number {
    return this._sizeUncompressed;
  }

  getContentAsString(param1: boolean = true, param2: string = "utf-8"): string {
    var _loc3_: string = null;
    if (this.isCompressed) {
      this.uncompress();
    }
    this._content.position = 0;
    if (param2 == "utf-8") {
      _loc3_ = this._content.readUTFBytes(this._content.bytesAvailable);
    }
    else {
      _loc3_ = this._content.readMultiByte(this._content.bytesAvailable, param2);
    }
    this._content.position = 0;
    if (param1) {
      this.compress();
    }
    return _loc3_;
  }

  setContentAsString(param1: string, param2: string = "utf-8", param3: boolean = true): void {
    this._content.length = 0;
    this._content.position = 0;
    this.isCompressed = false;
    if (param1 != null && param1.length > 0) {
      if (param2 == "utf-8") {
        this._content.writeUTFBytes(param1);
      }
      else {
        this._content.writeMultiByte(param1, param2);
      }
      this._crc32 = ChecksumUtil.CRC32(this._content);
      this._hasAdler32 = false;
    }
    if (param3) {
      this.compress();
    }
    else {
      this._sizeUncompressed = this._sizeCompressed = this._content.length;
    }
  }

  serialize(param1: IDataOutput, param2: boolean, param3: boolean = false, param4: number = 0): number {
    param4 >>>= 0;
    var _loc10_: any = null;
    var _loc15_: ByteArray = null;
    var _loc16_: boolean = false;
    if (param1 == null) {
      return 0;
    }
    if (param3) {
      param1.writeUnsignedInt(FZip.SIG_CENTRAL_FILE_HEADER);
      param1.writeShort(this._versionHost << 8 | 20);
    }
    else {
      param1.writeUnsignedInt(FZip.SIG_LOCAL_FILE_HEADER);
    }
    param1.writeShort(this._versionHost << 8 | 20);
    param1.writeShort(this._filenameEncoding == "utf-8" ? int(int(2048)) : int(int(0)));
    param1.writeShort(!!this.isCompressed ? int(int(FZipFile.COMPRESSION_DEFLATED)) : int(int(FZipFile.COMPRESSION_NONE)));
    var _loc5_: Date = this._date != null ? this._date : new Date();
    var _loc6_: number = uint(uint(_loc5_.getSeconds()) | uint(_loc5_.getMinutes()) << 5 | uint(_loc5_.getHours()) << 11);
    var _loc7_: number = uint(uint(_loc5_.getDate()) | uint(_loc5_.getMonth() + 1) << 5 | uint(_loc5_.getFullYear() - 1980) << 9);
    param1.writeShort(_loc6_);
    param1.writeShort(_loc7_);
    param1.writeUnsignedInt(this._crc32);
    param1.writeUnsignedInt(this._sizeCompressed);
    param1.writeUnsignedInt(this._sizeUncompressed);
    var _loc8_: ByteArray = new ByteArray();
    _loc8_.endian = Endian.LITTLE_ENDIAN;
    if (this._filenameEncoding == "utf-8") {
      _loc8_.writeUTFBytes(this._filename);
    }
    else {
      _loc8_.writeMultiByte(this._filename, this._filenameEncoding);
    }
    var _loc9_: number = _loc8_.position;
    for (_loc10_ of $keys(this._extraFields)) {
      _loc15_ = $as(this._extraFields.get(_loc10_), ByteArray);
      if (_loc15_ != null) {
        _loc8_.writeShort(uint(_loc10_));
        _loc8_.writeShort(uint(_loc15_.length));
        _loc8_.writeBytes(_loc15_);
      }
    }
    if (param2) {
      if (!this._hasAdler32) {
        _loc16_ = this.isCompressed;
        if (_loc16_) {
          this.uncompress();
        }
        this._adler32 = ChecksumUtil.Adler32(this._content, 0, this._content.length);
        this._hasAdler32 = true;
        if (_loc16_) {
          this.compress();
        }
      }
      _loc8_.writeShort(56026);
      _loc8_.writeShort(4);
      _loc8_.writeUnsignedInt(this._adler32);
    }
    var _loc11_: number = uint(_loc8_.position - _loc9_);
    if (param3 && this._comment.length > 0) {
      if (this._filenameEncoding == "utf-8") {
        _loc8_.writeUTFBytes(this._comment);
      }
      else {
        _loc8_.writeMultiByte(this._comment, this._filenameEncoding);
      }
    }
    var _loc12_: number = uint(_loc8_.position - _loc9_ - _loc11_);
    param1.writeShort(_loc9_);
    param1.writeShort(_loc11_);
    if (param3) {
      param1.writeShort(_loc12_);
      param1.writeShort(0);
      param1.writeShort(0);
      param1.writeUnsignedInt(0);
      param1.writeUnsignedInt(param4);
    }
    if (_loc9_ + _loc11_ + _loc12_ > 0) {
      param1.writeBytes(_loc8_);
    }
    var _loc13_: number = 0;
    if (!param3 && this._content.length > 0) {
      if (this.isCompressed) {
        if (FZipFile.HAS_INFLATE) {
          _loc13_ = this._content.length;
          param1.writeBytes(this._content, 0, _loc13_);
        }
        else {
          _loc13_ = uint(this._content.length - 6);
          param1.writeBytes(this._content, 2, _loc13_);
        }
      }
      else {
        _loc13_ = this._content.length;
        param1.writeBytes(this._content, 0, _loc13_);
      }
    }
    var _loc14_: number = uint(30 + _loc9_ + _loc11_ + _loc12_ + _loc13_);
    if (param3) {
      _loc14_ += 16;
    }
    return _loc14_;
  }

  parse(param1: IDataInput): boolean {
    while (param1.bytesAvailable && this.parseFunc(param1)) {}
    return this.parseFunc === $m(this, "parseFileIdle");
  }

  parseFileIdle(param1: IDataInput): boolean {
    return false;
  }

  parseFileHead(param1: IDataInput): boolean {
    if (param1.bytesAvailable >= 30) {
      this.parseHead(param1);
      if (this._sizeFilename + this._sizeExtra > 0) {
        this.parseFunc = $m(this, "parseFileHeadExt");
      }
      else {
        this.parseFunc = $m(this, "parseFileContent");
      }
      return true;
    }
    return false;
  }

  parseFileHeadExt(param1: IDataInput): boolean {
    if (param1.bytesAvailable >= this._sizeFilename + this._sizeExtra) {
      this.parseHeadExt(param1);
      this.parseFunc = $m(this, "parseFileContent");
      return true;
    }
    return false;
  }

  parseFileContent(param1: IDataInput): boolean {
    var _loc2_: boolean = true;
    if (this._hasDataDescriptor) {
      this.parseFunc = $m(this, "parseFileIdle");
      _loc2_ = false;
    }
    else if (this._sizeCompressed == 0) {
      this.parseFunc = $m(this, "parseFileIdle");
    }
    else if (param1.bytesAvailable >= this._sizeCompressed) {
      this.parseContent(param1);
      this.parseFunc = $m(this, "parseFileIdle");
    }
    else {
      _loc2_ = false;
    }
    return _loc2_;
  }

  parseHead(param1: IDataInput): void {
    var _loc2_: number = param1.readUnsignedShort();
    this._versionHost = _loc2_ >> 8;
    this._versionNumber = Math.floor((_loc2_ & 255) / 10) + "." + (_loc2_ & 255) % 10;
    var _loc3_: number = param1.readUnsignedShort();
    this._compressionMethod = param1.readUnsignedShort();
    this._encrypted = (_loc3_ & 1) !== 0;
    this._hasDataDescriptor = (_loc3_ & 8) !== 0;
    this._hasCompressedPatchedData = (_loc3_ & 32) !== 0;
    if ((_loc3_ & 800) !== 0) {
      this._filenameEncoding = "utf-8";
    }
    if (this._compressionMethod === FZipFile.COMPRESSION_IMPLODED) {
      this._implodeDictSize = (_loc3_ & 2) !== 0 ? int(8192) : int(4096);
      this._implodeShannonFanoTrees = (_loc3_ & 4) !== 0 ? int(3) : int(2);
    }
    else if (this._compressionMethod === FZipFile.COMPRESSION_DEFLATED) {
      this._deflateSpeedOption = (_loc3_ & 6) >> 1;
    }
    var _loc4_: number = param1.readUnsignedShort();
    var _loc5_: number = param1.readUnsignedShort();
    var _loc6_: number = _loc4_ & 31;
    var _loc7_: number = (_loc4_ & 2016) >> 5;
    var _loc8_: number = (_loc4_ & 63488) >> 11;
    var _loc9_: number = _loc5_ & 31;
    var _loc10_: number = (_loc5_ & 480) >> 5;
    var _loc11_: number = ((_loc5_ & 65024) >> 9) + 1980;
    this._date = new Date(_loc11_, _loc10_ - 1, _loc9_, _loc8_, _loc7_, _loc6_, 0);
    this._crc32 = param1.readUnsignedInt();
    this._sizeCompressed = param1.readUnsignedInt();
    this._sizeUncompressed = param1.readUnsignedInt();
    this._sizeFilename = param1.readUnsignedShort();
    this._sizeExtra = param1.readUnsignedShort();
  }

  parseHeadExt(param1: IDataInput): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: ByteArray = null;
    if (this._filenameEncoding == "utf-8") {
      this._filename = param1.readUTFBytes(this._sizeFilename);
    }
    else {
      this._filename = param1.readMultiByte(this._sizeFilename, this._filenameEncoding);
    }
    var _loc2_: number = this._sizeExtra;
    while (_loc2_ > 4) {
      _loc3_ = param1.readUnsignedShort();
      _loc4_ = param1.readUnsignedShort();
      if (_loc4_ > _loc2_) {
        throw new Error("Parse error in file " + this._filename + ": Extra field data size too big.");
      }
      if (_loc3_ === 56026 && _loc4_ === 4) {
        this._adler32 = param1.readUnsignedInt();
        this._hasAdler32 = true;
      }
      else if (_loc4_ > 0) {
        _loc5_ = new ByteArray();
        param1.readBytes(_loc5_, 0, _loc4_);
        this._extraFields.set(_loc3_, _loc5_);
      }
      _loc2_ -= _loc4_ + 4;
    }
    if (_loc2_ > 0) {
      param1.readBytes(new ByteArray(), 0, _loc2_);
    }
  }

  parseContent(param1: IDataInput): void {
    var _loc2_: number = 0;
    if (this._compressionMethod === FZipFile.COMPRESSION_DEFLATED && !this._encrypted) {
      if (FZipFile.HAS_INFLATE) {
        param1.readBytes(this._content, 0, this._sizeCompressed);
      }
      else if (this._hasAdler32) {
        this._content.writeByte(120);
        _loc2_ = uint(~this._deflateSpeedOption << 6 & 192);
        _loc2_ += 31 - (120 << 8 | _loc2_) % 31;
        this._content.writeByte(_loc2_);
        param1.readBytes(this._content, 2, this._sizeCompressed);
        this._content.position = this._content.length;
        this._content.writeUnsignedInt(this._adler32);
      }
      else {
        param1.readBytes(this._content, 0, this._sizeCompressed);
      }
      this.isCompressed = true;
    }
    else {
      if (this._compressionMethod != FZipFile.COMPRESSION_NONE) {
        throw new Error("Compression method " + this._compressionMethod + " is not supported.");
      }
      param1.readBytes(this._content, 0, this._sizeCompressed);
      this.isCompressed = false;
    }
    this._content.position = 0;
  }

  compress(): void {
    if (!this.isCompressed) {
      if (this._content.length > 0) {
        this._content.position = 0;
        this._sizeUncompressed = this._content.length;
        if (FZipFile.HAS_INFLATE) {
          $m(this._content, "compress").apply(this._content, ["deflate"]);
          this._sizeCompressed = this._content.length;
        }
        else {
          this._content.compress();
          this._sizeCompressed = uint(this._content.length - 6);
        }
        this._content.position = 0;
        this.isCompressed = true;
      }
      else {
        this._sizeCompressed = 0;
        this._sizeUncompressed = 0;
      }
    }
  }

  uncompress(): void {
    var _loc1_: ByteArray = null;
    var _loc2_: ZStream = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    if (this.isCompressed && this._content.length > 0) {
      this._content.position = 0;
      if (FZipFile.HAS_INFLATE) {
        $m(this._content, "uncompress").apply(this._content, ["deflate"]);
      }
      else if (this._hasAdler32) {
        this._content.uncompress();
      }
      else {
        _loc1_ = new ByteArray();
        _loc2_ = new ZStream();
        _loc2_.next_in = this._content;
        _loc2_.next_in_index = 0;
        _loc2_.next_out = _loc1_;
        _loc2_.next_out_index = 0;
        _loc3_ = _loc2_.inflateInitWithNoWrap(true);
        _loc4_ = 0;
        while (_loc2_.total_in <= this._content.length && _loc4_ <= this._content.length * 4) {
          _loc2_.avail_out = 10;
          _loc2_.avail_in = 10;
          _loc3_ = _loc2_.inflate(JZlib.Z_NO_FLUSH);
          if (_loc3_ == JZlib.Z_STREAM_END) {
            break;
          }
          if (_loc3_ == JZlib.Z_STREAM_ERROR) {
            break;
          }
          if (_loc3_ == JZlib.Z_DATA_ERROR) {
            break;
          }
          _loc4_++;
        }
        _loc3_ = _loc2_.inflateEnd();
        this._content = _loc1_;
      }
      this._content.position = 0;
      this.isCompressed = false;
    }
  }

  toString(): string {
    return "[FZipFile]" + "\n  name:" + this._filename + "\n  date:" + this._date + "\n  sizeCompressed:" + this._sizeCompressed + "\n  sizeUncompressed:" + this._sizeUncompressed + "\n  versionHost:" + this._versionHost + "\n  versionNumber:" + this._versionNumber + "\n  compressionMethod:" + this._compressionMethod + "\n  encrypted:" + this._encrypted + "\n  hasDataDescriptor:" + this._hasDataDescriptor + "\n  hasCompressedPatchedData:" + this._hasCompressedPatchedData + "\n  filenameEncoding:" + this._filenameEncoding + "\n  crc32:" + this._crc32.toString(16) + "\n  adler32:" + this._adler32.toString(16);
  }

}
$class(FZipFile, "deng.fzip.FZipFile", {
  fields(this: FZipFile) {
    this._versionHost = 0;
    this._versionNumber = "2.0";
    this._compressionMethod = 8;
    this._encrypted = false;
    this._implodeDictSize = -1;
    this._implodeShannonFanoTrees = -1;
    this._deflateSpeedOption = -1;
    this._hasDataDescriptor = false;
    this._hasCompressedPatchedData = false;
    this._date ??= null;
    this._adler32 ??= 0;
    this._hasAdler32 = false;
    this._sizeFilename = 0;
    this._sizeExtra = 0;
    this._filename = "";
    this._filenameEncoding ??= null;
    this._extraFields ??= null;
    this._comment = "";
    this._content ??= null;
    this._crc32 ??= 0;
    this._sizeCompressed = 0;
    this._sizeUncompressed = 0;
    this.isCompressed = false;
    this.parseFunc ??= null;
    this.parseFunc = $m(this, "parseFileHead");
  },
  describe: "a:date:Date:readwrite;a:filename:String:readwrite;a:content:flash.utils::ByteArray:readwrite;a:versionNumber:String:readonly;a:sizeCompressed:uint:readonly;a:sizeUncompressed:uint:readonly",
});
$statics(FZipFile, ["HAS_INFLATE"], () => {
  FZipFile.HAS_INFLATE = describeType(ByteArray).child("factory").child("method").filter(($filterItem: any) => $filterItem.attribute("name").toString() == "uncompress").hasComplexContent();
});
