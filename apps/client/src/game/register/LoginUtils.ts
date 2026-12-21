// Gerado de `register/LoginUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init } from "@ddt/flash/as3";
import { RSAKey } from "../com/hurlant/crypto/rsa/RSAKey";
import { Base64 } from "../com/hurlant/util/Base64";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { BigInteger } from "../com/hurlant/math/BigInteger";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { MD5 } from "../com/pickgliss/utils/MD5";
import { RegisterState } from "./RegisterState";

export class LoginUtils {
  static readonly m1: string = "zRSdzFcnZjOCxDMkWUbuRgiOZIQlk7frZMhElQ0a7VqZI9VgU3+lwo0ghZLU3Gg63kOY2UyJ5vFpQdwJUQydsF337ZAUJz4rwGRt/MNL70wm71nGfmdPv4ING+DyJ3ZxFawwE1zSMjMOqQtY4IV8his/HlgXuUfIHVDK87nMNLc=";
  static readonly m2: string = "AQAB";

  constructor() {
    $init(this);
  }

  static generateRsaLoginKey(): RSAKey {
    return LoginUtils.generateRsaKey(LoginUtils.m1, LoginUtils.m2);
  }

  static generateRsaKey(m: string, e: string): RSAKey {
    return LoginUtils.generateRsaKey2(Base64.decodeToByteArray(m), Base64.decodeToByteArray(e));
  }

  static generateRsaKey2(m: ByteArray, e: ByteArray): RSAKey {
    var mi: BigInteger = new BigInteger(m);
    var ei: BigInteger = new BigInteger(e);
    return new RSAKey(mi, ei.intValue());
  }

  static rsaEncry4(rsa: RSAKey, src: ByteArray): string {
    var dData: ByteArray = new ByteArray();
    rsa.encrypt(src, dData, src.length);
    return Base64.encodeByteArray(dData);
  }

  static creatWidthKey(mustNew: boolean): URLVariables {
    var data: URLVariables = new URLVariables();
    $dset(data, "key", MD5.hash(RegisterState.pass));
    $dset(data, "rnd", Math.random());
    return data;
  }

}
$class(LoginUtils, "register.LoginUtils");
