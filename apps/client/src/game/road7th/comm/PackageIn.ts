// Gerado de `road7th/comm/PackageIn.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, XML, int, uint } from "@ddt/flash/as3";
import { ByteArray } from "@ddt/flash/utils/ByteArray";

export class PackageIn extends ByteArray {
  declare _len: number;
  declare _checksum: number;
  declare _clientId: number;
  declare _code: number;
  declare _extend1: number;
  declare _extend2: number;

  static readonly HEADER_SIZE: number = 20;

  constructor() {
    super();
    $init(this);
  }

  load(param1: ByteArray, param2: number): void {
    param2 |= 0;
    this.writeByte(param1.readByte());
    this.readHeader();
  }

  loadE(param1: ByteArray, param2: number, param3: ByteArray): void {
    param2 |= 0;
    var _loc4_: number = 0;
    var _loc5_: ByteArray = new ByteArray();
    var _loc6_: ByteArray = new ByteArray();
    _loc4_ = 0;
    while (_loc4_ < param2) {
      _loc5_.writeByte(param1.readByte());
      _loc6_.writeByte(_loc5_.$get(_loc4_));
      _loc4_++;
    }
    _loc4_ = 0;
    while (_loc4_ < param2) {
      if (_loc4_ > 0) {
        param3.$setAt(_loc4_ % 8, param3.$get(_loc4_ % 8) + _loc5_.$get(_loc4_ - 1) ^ _loc4_);
        _loc6_.$setAt(_loc4_, _loc5_.$get(_loc4_) - _loc5_.$get(_loc4_ - 1) ^ param3.$get(_loc4_ % 8));
      }
      else {
        _loc6_.$setAt(_loc4_, _loc5_.$get(_loc4_) ^ param3.$get(0));
      }
      _loc4_++;
    }
    _loc6_.position = 0;
    _loc4_ = 0;
    while (_loc4_ < param2) {
      this.writeByte(_loc6_.readByte());
      _loc4_++;
    }
    this.position = 0;
    this.readHeader();
  }

  readHeader(): void {
    this.readShort();
    this._len = this.readShort();
    this._checksum = this.readShort();
    this._code = this.readShort();
    this._clientId = this.readInt();
    this._extend1 = this.readInt();
    this._extend2 = this.readInt();
  }

  get checkSum(): number {
    return this._checksum;
  }

  get code(): number {
    return this._code;
  }

  get clientId(): number {
    return this._clientId;
  }

  get extend1(): number {
    return this._extend1;
  }

  get extend2(): number {
    return this._extend2;
  }

  get Len(): number {
    return this._len;
  }

  calculateCheckSum(): number {
    var _loc1_: number = 119;
    var _loc2_: number = 6;
    while (_loc2_ < this.length) {
      _loc1_ = int(_loc1_ + this.$get(_loc2_++));
    }
    return _loc1_ & 32639;
  }

  readXml(): XML {
    return new XML(this.readUTF());
  }

  readDateString(): string {
    return this.readShort() + "-" + this.readByte() + "-" + this.readByte() + " " + this.readByte() + ":" + this.readByte() + ":" + this.readByte();
  }

  readDate(): Date {
    var _loc1_: number = this.readShort();
    var _loc2_: number = this.readByte() - 1;
    var _loc3_: number = this.readByte();
    var _loc4_: number = this.readByte();
    var _loc5_: number = this.readByte();
    var _loc6_: number = this.readByte();
    return new Date(_loc1_, _loc2_, _loc3_, _loc4_, _loc5_, _loc6_);
  }

  readByteArray(): ByteArray {
    var _loc1_: ByteArray = new ByteArray();
    this.readBytes(_loc1_, 0, this._len - this.position);
    _loc1_.position = 0;
    return _loc1_;
  }

  deCompress(): void {
    this.position = uint(PackageIn.HEADER_SIZE);
    var _loc1_: ByteArray = new ByteArray();
    this.readBytes(_loc1_, 0, this._len - PackageIn.HEADER_SIZE);
    _loc1_.uncompress();
    this.position = uint(PackageIn.HEADER_SIZE);
    this.writeBytes(_loc1_, 0, _loc1_.length);
    this._len = int(PackageIn.HEADER_SIZE + _loc1_.length);
    this.position = uint(PackageIn.HEADER_SIZE);
  }

}
$class(PackageIn, "road7th.comm.PackageIn", {
  fields(this: PackageIn) {
    this._len ??= 0;
    this._checksum ??= 0;
    this._clientId ??= 0;
    this._code ??= 0;
    this._extend1 ??= 0;
    this._extend2 ??= 0;
  },
  describe: "a:checkSum:int:readonly;a:code:int:readonly;a:clientId:int:readonly;a:extend1:int:readonly;a:extend2:int:readonly;a:Len:int:readonly",
});
