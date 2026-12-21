// Gerado de `deng/fzip/FZip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, uint } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { URLStream } from "@ddt/flash/net/URLStream";
import { FZipFile } from "./FZipFile";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { Endian } from "@ddt/flash/utils/Endian";
import { Event } from "@ddt/flash/events/Event";
import { FZipErrorEvent } from "./FZipErrorEvent";
import { FZipEvent } from "./FZipEvent";
import { HTTPStatusEvent } from "@ddt/flash/events/HTTPStatusEvent";
import { IOErrorEvent } from "@ddt/flash/events/IOErrorEvent";
import { SecurityErrorEvent } from "@ddt/flash/events/SecurityErrorEvent";
import { ProgressEvent } from "@ddt/flash/events/ProgressEvent";
import type { URLRequest } from "@ddt/flash/net/URLRequest";
import type { IDataOutput } from "@ddt/flash/utils/IDataOutput";
import type { IDataInput } from "@ddt/flash/utils/IDataInput";

export class FZip extends EventDispatcher {
  declare filesList: any[];
  declare filesDict: Dictionary;
  declare urlStream: URLStream;
  declare charEncoding: string;
  declare parseFunc: Function;
  declare currentFile: FZipFile;
  declare ddBuffer: ByteArray;
  declare ddSignature: number;
  declare ddCompressedSize: number;

  static readonly SIG_CENTRAL_FILE_HEADER: number = 33639248;
  static readonly SIG_SPANNING_MARKER: number = 808471376;
  static readonly SIG_LOCAL_FILE_HEADER: number = 67324752;
  static readonly SIG_DIGITAL_SIGNATURE: number = 84233040;
  static readonly SIG_END_OF_CENTRAL_DIRECTORY: number = 101010256;
  static readonly SIG_ZIP64_END_OF_CENTRAL_DIRECTORY: number = 101075792;
  static readonly SIG_ZIP64_END_OF_CENTRAL_DIRECTORY_LOCATOR: number = 117853008;
  static readonly SIG_DATA_DESCRIPTOR: number = 134695760;
  static readonly SIG_ARCHIVE_EXTRA_DATA: number = 134630224;
  static readonly SIG_SPANNING: number = 134695760;

  constructor(param1: string = "utf-8") {
    super();
    $init(this);
    this.charEncoding = param1;
    this.parseFunc = $m(this, "parseIdle");
  }

  get active(): boolean {
    return this.parseFunc !== $m(this, "parseIdle");
  }

  load(param1: URLRequest): void {
    if (!this.urlStream && this.parseFunc == $m(this, "parseIdle")) {
      this.urlStream = new URLStream();
      this.urlStream.endian = Endian.LITTLE_ENDIAN;
      this.addEventHandlers();
      this.filesList = [];
      this.filesDict = new Dictionary();
      this.parseFunc = $m(this, "parseSignature");
      this.urlStream.load(param1);
    }
  }

  loadBytes(param1: ByteArray): void {
    if (!this.urlStream && this.parseFunc == $m(this, "parseIdle")) {
      this.filesList = [];
      this.filesDict = new Dictionary();
      param1.position = 0;
      param1.endian = Endian.LITTLE_ENDIAN;
      this.parseFunc = $m(this, "parseSignature");
      if (this.parse(param1)) {
        this.parseFunc = $m(this, "parseIdle");
        this.dispatchEvent(new Event(Event.COMPLETE));
      }
      else {
        this.dispatchEvent(new FZipErrorEvent(FZipErrorEvent.PARSE_ERROR, "EOF"));
      }
    }
  }

  close(): void {
    if (this.urlStream) {
      this.parseFunc = $m(this, "parseIdle");
      this.removeEventHandlers();
      this.urlStream.close();
      this.urlStream = null;
    }
  }

  serialize(param1: IDataOutput, param2: boolean = false): void {
    var _loc3_: string = null;
    var _loc4_: ByteArray = null;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: FZipFile = null;
    if (param1 != null && this.filesList.length > 0) {
      _loc3_ = param1.endian;
      _loc4_ = new ByteArray();
      param1.endian = _loc4_.endian = Endian.LITTLE_ENDIAN;
      _loc5_ = 0;
      _loc6_ = 0;
      _loc7_ = 0;
      while (_loc7_ < this.filesList.length) {
        _loc8_ = $as(this.filesList[_loc7_], FZipFile);
        if (_loc8_ != null) {
          _loc8_.serialize(_loc4_, param2, true, _loc5_);
          _loc5_ += _loc8_.serialize(param1, param2);
          _loc6_++;
        }
        _loc7_++;
      }
      if (_loc4_.length > 0) {
        param1.writeBytes(_loc4_);
      }
      param1.writeUnsignedInt(FZip.SIG_END_OF_CENTRAL_DIRECTORY);
      param1.writeShort(0);
      param1.writeShort(0);
      param1.writeShort(_loc6_);
      param1.writeShort(_loc6_);
      param1.writeUnsignedInt(_loc4_.length);
      param1.writeUnsignedInt(_loc5_);
      param1.writeShort(0);
      param1.endian = _loc3_;
    }
  }

  getFileCount(): number {
    return !!Boolean(this.filesList) ? uint(uint(this.filesList.length)) : uint(uint(0));
  }

  getFileAt(param1: number): FZipFile {
    param1 >>>= 0;
    return !!Boolean(this.filesList) ? $as(this.filesList[param1], FZipFile) : null;
  }

  getFileByName(param1: string): FZipFile {
    return !!Boolean(this.filesDict.get(param1)) ? $as(this.filesDict.get(param1), FZipFile) : null;
  }

  addFile(param1: string, param2: ByteArray = null, param3: boolean = true): FZipFile {
    return this.addFileAt(!!Boolean(this.filesList) ? uint(uint(this.filesList.length)) : uint(uint(0)), param1, param2, param3);
  }

  addFileFromString(param1: string, param2: string, param3: string = "utf-8", param4: boolean = true): FZipFile {
    return this.addFileFromStringAt(!!Boolean(this.filesList) ? uint(uint(this.filesList.length)) : uint(uint(0)), param1, param2, param3, param4);
  }

  addFileAt(param1: number, param2: string, param3: ByteArray = null, param4: boolean = true): FZipFile {
    param1 >>>= 0;
    if (this.filesList == null) {
      this.filesList = [];
    }
    if (this.filesDict == null) {
      this.filesDict = new Dictionary();
    }
    else if (this.filesDict.get(param2)) {
      throw new Error("File already exists: " + param2 + ". Please remove first.");
    }
    var _loc5_: FZipFile = new FZipFile();
    _loc5_.filename = param2;
    _loc5_.setContent(param3, param4);
    if (param1 >= this.filesList.length) {
      this.filesList.push(_loc5_);
    }
    else {
      this.filesList.splice(param1, 0, _loc5_);
    }
    this.filesDict.set(param2, _loc5_);
    return _loc5_;
  }

  addFileFromStringAt(param1: number, param2: string, param3: string, param4: string = "utf-8", param5: boolean = true): FZipFile {
    param1 >>>= 0;
    if (this.filesList == null) {
      this.filesList = [];
    }
    if (this.filesDict == null) {
      this.filesDict = new Dictionary();
    }
    else if (this.filesDict.get(param2)) {
      throw new Error("File already exists: " + param2 + ". Please remove first.");
    }
    var _loc6_: FZipFile = new FZipFile();
    _loc6_.filename = param2;
    _loc6_.setContentAsString(param3, param4, param5);
    if (param1 >= this.filesList.length) {
      this.filesList.push(_loc6_);
    }
    else {
      this.filesList.splice(param1, 0, _loc6_);
    }
    this.filesDict.set(param2, _loc6_);
    return _loc6_;
  }

  removeFileAt(param1: number): FZipFile {
    param1 >>>= 0;
    var _loc2_: FZipFile = null;
    if (this.filesList != null && this.filesDict != null && param1 < this.filesList.length) {
      _loc2_ = $as(this.filesList[param1], FZipFile);
      if (_loc2_ != null) {
        this.filesList.splice(param1, 1);
        this.filesDict.delete(_loc2_.filename);
        return _loc2_;
      }
    }
    return null;
  }

  parse(param1: IDataInput): boolean {
    while (this.parseFunc(param1)) {}
    return this.parseFunc === $m(this, "parseIdle");
  }

  parseIdle(param1: IDataInput): boolean {
    return false;
  }

  parseSignature(param1: IDataInput): boolean {
    var _loc2_: number = 0;
    if (param1.bytesAvailable >= 4) {
      _loc2_ = param1.readUnsignedInt();
      switch (_loc2_) {
        case FZip.SIG_LOCAL_FILE_HEADER:
          this.parseFunc = $m(this, "parseLocalfile");
          this.currentFile = new FZipFile(this.charEncoding);
          break;
        case FZip.SIG_CENTRAL_FILE_HEADER:
        case FZip.SIG_END_OF_CENTRAL_DIRECTORY:
        case FZip.SIG_SPANNING_MARKER:
        case FZip.SIG_DIGITAL_SIGNATURE:
        case FZip.SIG_ZIP64_END_OF_CENTRAL_DIRECTORY:
        case FZip.SIG_ZIP64_END_OF_CENTRAL_DIRECTORY_LOCATOR:
        case FZip.SIG_DATA_DESCRIPTOR:
        case FZip.SIG_ARCHIVE_EXTRA_DATA:
        case FZip.SIG_SPANNING:
          this.parseFunc = $m(this, "parseIdle");
          break;
        default:
          throw new Error("Unknown record signature.");
      }
      return true;
    }
    return false;
  }

  parseLocalfile(param1: IDataInput): boolean {
    if (this.currentFile.parse(param1)) {
      if (this.currentFile.hasDataDescriptor) {
        this.parseFunc = $m(this, "findDataDescriptor");
        this.ddBuffer = new ByteArray();
        this.ddSignature = 0;
        this.ddCompressedSize = 0;
        return true;
      }
      this.onFileLoaded();
      if (this.parseFunc != $m(this, "parseIdle")) {
        this.parseFunc = $m(this, "parseSignature");
        return true;
      }
    }
    return false;
  }

  findDataDescriptor(param1: IDataInput): boolean {
    var _loc2_: number = 0;
    while (param1.bytesAvailable > 0) {
      _loc2_ = param1.readUnsignedByte();
      this.ddSignature = uint(this.ddSignature >>> 8 | _loc2_ << 24);
      if (this.ddSignature == FZip.SIG_DATA_DESCRIPTOR) {
        this.ddBuffer.length -= 3;
        this.parseFunc = $m(this, "validateDataDescriptor");
        return true;
      }
      this.ddBuffer.writeByte(_loc2_);
    }
    return false;
  }

  validateDataDescriptor(param1: IDataInput): boolean {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    if (param1.bytesAvailable >= 12) {
      _loc2_ = param1.readUnsignedInt();
      _loc3_ = param1.readUnsignedInt();
      _loc4_ = param1.readUnsignedInt();
      if (this.ddBuffer.length == _loc3_) {
        this.ddBuffer.position = 0;
        this.currentFile._crc32 = _loc2_;
        this.currentFile._sizeCompressed = _loc3_;
        this.currentFile._sizeUncompressed = _loc4_;
        this.currentFile.parseContent(this.ddBuffer);
        this.onFileLoaded();
        this.parseFunc = $m(this, "parseSignature");
      }
      else {
        this.ddBuffer.writeUnsignedInt(_loc2_);
        this.ddBuffer.writeUnsignedInt(_loc3_);
        this.ddBuffer.writeUnsignedInt(_loc4_);
        this.parseFunc = $m(this, "findDataDescriptor");
      }
      return true;
    }
    return false;
  }

  onFileLoaded(): void {
    this.filesList.push(this.currentFile);
    if (this.currentFile.filename) {
      this.filesDict.set(this.currentFile.filename, this.currentFile);
    }
    this.dispatchEvent(new FZipEvent(FZipEvent.FILE_LOADED, this.currentFile));
    this.currentFile = null;
  }

  progressHandler(param1: Event): void {
    var evt: Event = param1;
    this.dispatchEvent(evt.clone());
    try {
      if (this.parse(this.urlStream)) {
        this.close();
        this.dispatchEvent(new Event(Event.COMPLETE));
      }
      return;
    } catch (e: any) {
      this.close();
      if (this.hasEventListener(FZipErrorEvent.PARSE_ERROR)) {
        this.dispatchEvent(new FZipErrorEvent(FZipErrorEvent.PARSE_ERROR, e.message));
        return;
      }
      throw e;
    }
  }

  defaultHandler(param1: Event): void {
    this.dispatchEvent(param1.clone());
  }

  defaultErrorHandler(param1: Event): void {
    this.close();
    this.dispatchEvent(param1.clone());
  }

  addEventHandlers(): void {
    this.urlStream.addEventListener(Event.COMPLETE, $m(this, "defaultHandler"));
    this.urlStream.addEventListener(Event.OPEN, $m(this, "defaultHandler"));
    this.urlStream.addEventListener(HTTPStatusEvent.HTTP_STATUS, $m(this, "defaultHandler"));
    this.urlStream.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "defaultErrorHandler"));
    this.urlStream.addEventListener(SecurityErrorEvent.SECURITY_ERROR, $m(this, "defaultErrorHandler"));
    this.urlStream.addEventListener(ProgressEvent.PROGRESS, $m(this, "progressHandler"));
  }

  removeEventHandlers(): void {
    this.urlStream.removeEventListener(Event.COMPLETE, $m(this, "defaultHandler"));
    this.urlStream.removeEventListener(Event.OPEN, $m(this, "defaultHandler"));
    this.urlStream.removeEventListener(HTTPStatusEvent.HTTP_STATUS, $m(this, "defaultHandler"));
    this.urlStream.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "defaultErrorHandler"));
    this.urlStream.removeEventListener(SecurityErrorEvent.SECURITY_ERROR, $m(this, "defaultErrorHandler"));
    this.urlStream.removeEventListener(ProgressEvent.PROGRESS, $m(this, "progressHandler"));
  }

}
$class(FZip, "deng.fzip.FZip", {
  fields(this: FZip) {
    this.filesList ??= null;
    this.filesDict ??= null;
    this.urlStream ??= null;
    this.charEncoding ??= null;
    this.parseFunc ??= null;
    this.currentFile ??= null;
    this.ddBuffer ??= null;
    this.ddSignature ??= 0;
    this.ddCompressedSize ??= 0;
  },
  describe: "a:active:Boolean:readonly",
});
