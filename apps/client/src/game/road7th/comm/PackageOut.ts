// Gerado de `road7th/comm/PackageOut.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { ByteArray } from "@ddt/flash/utils/ByteArray";

export class PackageOut extends ByteArray {
  declare _checksum: number;
  declare _code: number;

  static readonly HEADER: number = 29099;

  constructor(param1: number, param2: number = 0, param3: number = 0, param4: number = 0) {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    super();
    $init(this);
    this.writeShort(PackageOut.HEADER);
    this.writeShort(0);
    this.writeShort(0);
    this.writeShort(param1);
    this.writeInt(param2);
    this.writeInt(param3);
    this.writeInt(param4);
    this._code = param1;
    this._checksum = 0;
  }

  get code(): number {
    return this._code;
  }

  pack(): void {
    this._checksum = this.calculateCheckSum();
    var _loc1_: ByteArray = new ByteArray();
    _loc1_.writeShort(this.length);
    _loc1_.writeShort(this._checksum);
    this.$setAt(2, _loc1_.$get(0));
    this.$setAt(3, _loc1_.$get(1));
    this.$setAt(4, _loc1_.$get(2));
    this.$setAt(5, _loc1_.$get(3));
  }

  calculateCheckSum(): number {
    var _loc1_: number = 119;
    var _loc2_: number = 6;
    while (_loc2_ < this.length) {
      _loc1_ = int(_loc1_ + this.$get(_loc2_++));
    }
    return _loc1_ & 32639;
  }

  writeDate(param1: Date): void {
    this.writeShort(param1.getFullYear());
    this.writeByte(param1.month + 1);
    this.writeByte(param1.date);
    this.writeByte(param1.hours);
    this.writeByte(param1.minutes);
    this.writeByte(param1.seconds);
  }

}
$class(PackageOut, "road7th.comm.PackageOut", {
  fields(this: PackageOut) {
    this._checksum ??= 0;
    this._code ??= 0;
  },
  describe: "a:code:int:readonly",
});
