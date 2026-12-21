// Gerado de `road7th/comm/ByteSocket.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { debugGamePacket, dlog } from "@ddt/flash/debug";
import { $class, $init, $m, int, uint } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Socket } from "@ddt/flash/net/Socket";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { ErrorEvent } from "@ddt/flash/events/ErrorEvent";
import { Event } from "@ddt/flash/events/Event";
import { ProgressEvent } from "@ddt/flash/events/ProgressEvent";
import { IOErrorEvent } from "@ddt/flash/events/IOErrorEvent";
import { SecurityErrorEvent } from "@ddt/flash/events/SecurityErrorEvent";
import { PackageOut } from "./PackageOut";
import { PackageIn } from "./PackageIn";
import { SocketEvent } from "./SocketEvent";

export class ByteSocket extends EventDispatcher {
  declare _debug: boolean;
  declare _socket: Socket;
  declare _ip: string;
  declare _port: number;
  declare _send_fsm: FSM;
  declare _receive_fsm: FSM;
  declare _encrypted: boolean;
  declare _readBuffer: ByteArray;
  declare _readOffset: number;
  declare _writeOffset: number;
  declare _headerTemp: ByteArray;
  declare pkgNumber: number;

  static KEY: any[] = [174, 191, 86, 120, 171, 205, 239, 241];
  static RECEIVE_KEY: ByteArray = null;
  static SEND_KEY: ByteArray = null;

  constructor(param1: boolean = true, param2: boolean = false) {
    super();
    $init(this);
    this._readBuffer = new ByteArray();
    this._send_fsm = new FSM(2059198199, 1501);
    this._receive_fsm = new FSM(2059198199, 1501);
    this._headerTemp = new ByteArray();
    this._encrypted = param1;
    this._debug = param2;
    this.setKey(ByteSocket.KEY);
  }

  setKey(param1: any[]): void {
    ByteSocket.RECEIVE_KEY = new ByteArray();
    ByteSocket.SEND_KEY = new ByteArray();
    var _loc2_: number = 0;
    while (_loc2_ < 8) {
      ByteSocket.RECEIVE_KEY.writeByte(param1[_loc2_]);
      ByteSocket.SEND_KEY.writeByte(param1[_loc2_]);
      _loc2_++;
    }
  }

  resetKey(): void {
    this.setKey(ByteSocket.KEY);
  }

  setFsm(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._send_fsm.setup(param1, param2);
    this._receive_fsm.setup(param1, param2);
  }

  connect(param1: string, param2: number): void {
    param2 = +param2;
    var ip: string = param1;
    var port: number = param2;
    try {
      if (this._socket) {
        this.close();
      }
      this._socket = new Socket();
      this.addEvent(this._socket);
      this._ip = ip;
      this._port = port;
      this._readBuffer.position = 0;
      this._readOffset = 0;
      this._writeOffset = 0;
      this._socket.connect(ip, port);
      return;
    } catch (err: any) {
      this.dispatchEvent(new ErrorEvent(ErrorEvent.ERROR, false, false, err.message));
      return;
    }
  }

  addEvent(param1: Socket): void {
    param1.addEventListener(Event.CONNECT, $m(this, "handleConnect"));
    param1.addEventListener(Event.CLOSE, $m(this, "handleClose"));
    param1.addEventListener(ProgressEvent.SOCKET_DATA, $m(this, "handleIncoming"));
    param1.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "handleIoError"));
    param1.addEventListener(SecurityErrorEvent.SECURITY_ERROR, $m(this, "handleIoError"));
  }

  removeEvent(param1: Socket): void {
    param1.removeEventListener(Event.CONNECT, $m(this, "handleConnect"));
    param1.removeEventListener(Event.CLOSE, $m(this, "handleClose"));
    param1.removeEventListener(ProgressEvent.SOCKET_DATA, $m(this, "handleIncoming"));
    param1.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "handleIoError"));
    param1.removeEventListener(SecurityErrorEvent.SECURITY_ERROR, $m(this, "handleIoError"));
  }

  get connected(): boolean {
    return this._socket && this._socket.connected;
  }

  isSame(param1: string, param2: number): boolean {
    param2 |= 0;
    return this._ip == param1 && param2 == this._port;
  }

  send(param1: PackageOut): void {
    var _loc2_: number = 0;
    if (this._socket && this._socket.connected) {
      param1.pack();
      debugGamePacket("out", param1.code, param1.length, param1);
      if (this._debug) {}
      if (this._encrypted) {
        _loc2_ = 0;
        while (_loc2_ < param1.length) {
          if (_loc2_ > 0) {
            ByteSocket.SEND_KEY.$setAt(_loc2_ % 8, ByteSocket.SEND_KEY.$get(_loc2_ % 8) + param1.$get(_loc2_ - 1) ^ _loc2_);
            param1.$setAt(_loc2_, (param1.$get(_loc2_) ^ ByteSocket.SEND_KEY.$get(_loc2_ % 8)) + param1.$get(_loc2_ - 1));
          }
          else {
            param1.$setAt(0, param1.$get(0) ^ ByteSocket.SEND_KEY.$get(0));
          }
          _loc2_++;
        }
      }
      this._socket.writeBytes(param1, 0, param1.length);
      this._socket.flush();
    }
  }

  sendString(param1: string): void {
    if (this._socket.connected) {
      this._socket.writeUTF(param1);
      this._socket.flush();
    }
  }

  close(): void {
    this.removeEvent(this._socket);
    if (this._socket.connected) {
      this._socket.close();
    }
  }

  handleConnect(param1: Event): void {
    try {
      this._send_fsm.reset();
      this._receive_fsm.reset();
      this._send_fsm.setup(2059198199, 1501);
      this._receive_fsm.setup(2059198199, 1501);
      this.dispatchEvent(new Event(Event.CONNECT));
      return;
    } catch (e: any) {
      return;
    }
  }

  handleClose(param1: Event): void {
    try {
      this.removeEvent(this._socket);
      this.dispatchEvent(new Event(Event.CLOSE));
      return;
    } catch (e: any) {
      return;
    }
  }

  handleIoError(param1: ErrorEvent): void {
    try {
      this.dispatchEvent(new ErrorEvent(ErrorEvent.ERROR, false, false, param1.text));
      return;
    } catch (e: any) {
      return;
    }
  }

  handleIncoming(param1: ProgressEvent): void {
    var _loc2_: number = 0;
    if (this._socket.bytesAvailable > 0) {
      _loc2_ = this._socket.bytesAvailable;
      this._socket.readBytes(this._readBuffer, this._writeOffset, this._socket.bytesAvailable);
      this._writeOffset += _loc2_;
      if (this._writeOffset > 1) {
        this._readBuffer.position = 0;
        this._readOffset = 0;
        if (this._readBuffer.bytesAvailable >= PackageIn.HEADER_SIZE) {
          this.readPackage();
        }
      }
    }
  }

  readPackage(): void {
    var _loc2_: number = 0;
    var _loc3_: PackageIn = null;
    var _loc1_: number = this._writeOffset - this._readOffset;
    do {
      _loc2_ = 0;
      while (this._readOffset + 4 < this._writeOffset) {
        this._headerTemp.position = 0;
        this._headerTemp.writeByte(this._readBuffer.$get(this._readOffset));
        this._headerTemp.writeByte(this._readBuffer.$get(this._readOffset + 1));
        this._headerTemp.writeByte(this._readBuffer.$get(this._readOffset + 2));
        this._headerTemp.writeByte(this._readBuffer.$get(this._readOffset + 3));
        if (this._encrypted) {
          this._headerTemp = this.decrptBytes(this._headerTemp, 4, this.copyByteArray(ByteSocket.RECEIVE_KEY));
        }
        this._headerTemp.position = 0;
        if (this._headerTemp.readShort() == PackageOut.HEADER) {
          _loc2_ = this._headerTemp.readUnsignedShort();
          break;
        }
        ++this._readOffset;
      }
      _loc1_ = this._writeOffset - this._readOffset;
      if (!(_loc1_ >= _loc2_ && _loc2_ != 0)) {
        break;
      }
      this._readBuffer.position = uint(this._readOffset);
      _loc3_ = new PackageIn();
      if (this._encrypted) {
        _loc3_.loadE(this._readBuffer, _loc2_, ByteSocket.RECEIVE_KEY);
      }
      else {
        _loc3_.load(this._readBuffer, _loc2_);
      }
      this._readOffset += _loc2_;
      _loc1_ = this._writeOffset - this._readOffset;
      this.handlePackage(_loc3_);
    }
    while (_loc1_ >= PackageIn.HEADER_SIZE);
    this._readBuffer.position = 0;
    if (_loc1_ > 0) {
      this._readBuffer.writeBytes(this._readBuffer, this._readOffset, _loc1_);
    }
    this._readOffset = 0;
    this._writeOffset = _loc1_;
  }

  copyByteArray(param1: ByteArray): ByteArray {
    var _loc2_: ByteArray = new ByteArray();
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      _loc2_.writeByte(param1.$get(_loc3_));
      _loc3_++;
    }
    return _loc2_;
  }

  decrptBytes(param1: ByteArray, param2: number, param3: ByteArray): ByteArray {
    param2 |= 0;
    var _loc4_: number = 0;
    var _loc5_: ByteArray = new ByteArray();
    _loc4_ = 0;
    while (_loc4_ < param2) {
      _loc5_.writeByte(param1.$get(_loc4_));
      _loc4_++;
    }
    _loc4_ = 0;
    while (_loc4_ < param2) {
      if (_loc4_ > 0) {
        param3.$setAt(_loc4_ % 8, param3.$get(_loc4_ % 8) + param1.$get(_loc4_ - 1) ^ _loc4_);
        _loc5_.$setAt(_loc4_, param1.$get(_loc4_) - param1.$get(_loc4_ - 1) ^ param3.$get(_loc4_ % 8));
      }
      else {
        _loc5_.$setAt(0, param1.$get(0) ^ param3.$get(0));
      }
      _loc4_++;
    }
    return _loc5_;
  }

  tracePkg(param1: ByteArray, param2: string, param3: number = -1): void {
    param3 |= 0;
    var _loc4_: string = param2;
    var _loc5_: number = param3 < 0 ? int(int(param1.length)) : int(int(param3));
    var _loc6_: number = 0;
    while (_loc6_ < _loc5_) {
      _loc4_ += String(param1.$get(_loc6_)) + ", ";
      _loc6_++;
    }
  }

  traceArr(param1: ByteArray): void {
    var _loc2_: string = "[";
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      _loc2_ += param1.$get(_loc3_) + " ";
      _loc3_++;
    }
    _loc2_ += "]";
  }

  handlePackage(param1: PackageIn): void {
    debugGamePacket("in", param1.code, param1.length, param1);
    if (this._debug) {}
    try {
      if (param1.checkSum == param1.calculateCheckSum()) {
        param1.position = uint(PackageIn.HEADER_SIZE);
        this.dispatchEvent(new SocketEvent(SocketEvent.DATA, param1));
      }
      return;
    } catch (err: any) {
      console.error(`[pacote] erro tratando pacote ${param1.code}:`, err);
      dlog("error", `erro tratando pacote ${param1.code}: ${err?.message ?? err}`, err);
      return;
    }
  }

  dispose(): void {
    if (this._socket.connected) {
      this._socket.close();
    }
    this._socket = null;
  }

}
$class(ByteSocket, "road7th.comm.ByteSocket", {
  fields(this: ByteSocket) {
    this._debug ??= false;
    this._socket ??= null;
    this._ip ??= null;
    this._port ??= NaN;
    this._send_fsm ??= null;
    this._receive_fsm ??= null;
    this._encrypted ??= false;
    this._readBuffer ??= null;
    this._readOffset ??= 0;
    this._writeOffset ??= 0;
    this._headerTemp ??= null;
    this.pkgNumber = 0;
  },
  describe: "a:connected:Boolean:readonly",
});

class FSM {
  declare _state: number;
  declare _adder: number;
  declare _multiper: number;

  constructor(param1: number, param2: number) {
    param1 |= 0; param2 |= 0;
    $init(this);
    this.setup(param1, param2);
  }

  getState(): number {
    return this._state;
  }

  reset(): void {
    this._state = 0;
  }

  setup(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._adder = param1;
    this._multiper = param2;
    this.updateState();
  }

  updateState(): number {
    this._state = (~this._state + this._adder) * this._multiper;
    this._state ^= this._state >> 16;
    return this._state;
  }

}
$class(FSM, "road7th.comm.FSM", {
  fields(this: FSM) {
    this._state ??= 0;
    this._adder ??= 0;
    this._multiper ??= 0;
  },
});
