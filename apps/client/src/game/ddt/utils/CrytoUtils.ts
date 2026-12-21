// Gerado de `ddt/utils/CrytoUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Base64 } from "../../com/hurlant/util/Base64";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { BigInteger } from "../../com/hurlant/math/BigInteger";
import { RSAKey } from "../../com/hurlant/crypto/rsa/RSAKey";

export class CrytoUtils {
  constructor() {
    $init(this);
  }

  static rsaEncry(param1: string, param2: string, param3: string): string {
    return CrytoUtils.rsaEncry2(Base64.decodeToByteArray(param1), Base64.decodeToByteArray(param2), param3);
  }

  static rsaEncry2(param1: ByteArray, param2: ByteArray, param3: string): string {
    var _loc4_: BigInteger = new BigInteger(param1);
    var _loc5_: BigInteger = new BigInteger(param2);
    var _loc6_: RSAKey = new RSAKey(_loc4_, _loc5_.intValue());
    return CrytoUtils.rsaEncry3(_loc6_, param3);
  }

  static generateRsaKey(param1: string, param2: string): RSAKey {
    return CrytoUtils.generateRsaKey2(Base64.decodeToByteArray(param1), Base64.decodeToByteArray(param2));
  }

  static generateRsaKey2(param1: ByteArray, param2: ByteArray): RSAKey {
    var _loc3_: BigInteger = new BigInteger(param1);
    var _loc4_: BigInteger = new BigInteger(param2);
    return new RSAKey(_loc3_, _loc4_.intValue());
  }

  static rsaEncry3(param1: RSAKey, param2: string): string {
    var _loc3_: ByteArray = new ByteArray();
    _loc3_.writeUTF(param2);
    var _loc4_: ByteArray = new ByteArray();
    param1.encrypt(_loc3_, _loc4_, _loc3_.length);
    return Base64.encodeByteArray(_loc4_);
  }

  static rsaEncry4(param1: RSAKey, param2: ByteArray): string {
    var _loc3_: ByteArray = new ByteArray();
    param1.encrypt(param2, _loc3_, param2.length);
    return Base64.encodeByteArray(_loc3_);
  }

  static rsaEncry5(param1: RSAKey, param2: ByteArray): ByteArray {
    var _loc3_: ByteArray = new ByteArray();
    param1.encrypt(param2, _loc3_, param2.length);
    return _loc3_;
  }

}
$class(CrytoUtils, "ddt.utils.CrytoUtils");
