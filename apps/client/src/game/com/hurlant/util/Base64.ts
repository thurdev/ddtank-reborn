// Gerado de `com/hurlant/util/Base64.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, uint } from "@ddt/flash/as3";
import { ByteArray } from "@ddt/flash/utils/ByteArray";

export class Base64 {
  static readonly version: string = "1.0.0";
  static readonly BASE64_CHARS: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";

  constructor() {
    $init(this);
    throw new Error("Base64 class is static container only");
  }

  static encode(data: string): string {
    var bytes: ByteArray = null;
    bytes = new ByteArray();
    bytes.writeUTFBytes(data);
    return Base64.encodeByteArray(bytes);
  }

  static encodeByteArray(data: ByteArray): string {
    var output: string = null;
    var dataBuffer: any[] = null;
    var outputBuffer: any[] = null;
    var i: number = 0;
    var j: number = 0;
    var k: number = 0;
    output = "";
    outputBuffer = new Array(4);
    data.position = 0;
    while (data.bytesAvailable > 0) {
      dataBuffer = new Array();
      i = 0;
      while (i < 3 && data.bytesAvailable > 0) {
        dataBuffer[i] = data.readUnsignedByte();
        i++;
      }
      outputBuffer[0] = (dataBuffer[0] & 252) >> 2;
      outputBuffer[1] = (dataBuffer[0] & 3) << 4 | dataBuffer[1] >> 4;
      outputBuffer[2] = (dataBuffer[1] & 15) << 2 | dataBuffer[2] >> 6;
      outputBuffer[3] = dataBuffer[2] & 63;
      for (j = uint(dataBuffer.length); j < 3; j++) {
        outputBuffer[j + 1] = 64;
      }
      for (k = 0; k < outputBuffer.length; k++) {
        output += Base64.BASE64_CHARS.charAt(outputBuffer[k]);
      }
    }
    return output;
  }

  static decode(data: string): string {
    var bytes: ByteArray = null;
    bytes = Base64.decodeToByteArray(data);
    return bytes.readUTFBytes(bytes.length);
  }

  static decodeToByteArray(data: string): ByteArray {
    var output: ByteArray = null;
    var dataBuffer: any[] = null;
    var outputBuffer: any[] = null;
    var i: number = 0;
    var j: number = 0;
    var k: number = 0;
    output = new ByteArray();
    dataBuffer = new Array(4);
    outputBuffer = new Array(3);
    for (i = 0; i < data.length; i += 4) {
      j = 0;
      while (j < 4 && i + j < data.length) {
        dataBuffer[j] = Base64.BASE64_CHARS.indexOf(data.charAt(i + j));
        j++;
      }
      outputBuffer[0] = (dataBuffer[0] << 2) + ((dataBuffer[1] & 48) >> 4);
      outputBuffer[1] = ((dataBuffer[1] & 15) << 4) + ((dataBuffer[2] & 60) >> 2);
      outputBuffer[2] = ((dataBuffer[2] & 3) << 6) + dataBuffer[3];
      for (k = 0; k < outputBuffer.length; k++) {
        if (dataBuffer[k + 1] == 64) {
          break;
        }
        output.writeByte(outputBuffer[k]);
      }
    }
    output.position = 0;
    return output;
  }

}
$class(Base64, "com.hurlant.util.Base64");
