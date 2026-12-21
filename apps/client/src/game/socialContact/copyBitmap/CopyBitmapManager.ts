// Gerado de `socialContact/copyBitmap/CopyBitmapManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { CopyBitmapFrame } from "./CopyBitmapFrame";
import { CopyBitmapMode } from "./CopyBitmapMode";
import { CopyBitmapSaveBmp } from "./CopyBitmapSaveBmp";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { FileReference } from "@ddt/flash/net/FileReference";

export class CopyBitmapManager {
  declare _view: CopyBitmapFrame;
  declare _mode: CopyBitmapMode;
  declare _saveBmpMode: CopyBitmapSaveBmp;
  declare P_KEY: number;

  static _instance: CopyBitmapManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): CopyBitmapManager {
    if (CopyBitmapManager._instance == null) {
      CopyBitmapManager._instance = new CopyBitmapManager();
    }
    return CopyBitmapManager._instance;
  }

  init(): void {
    this._saveBmpMode = new CopyBitmapSaveBmp();
    this._addEvt();
  }

  _addEvt(): void {
    StageReferance.stage.addEventListener(KeyboardEvent.KEY_UP, $m(this, "_stageKeyUp"));
  }

  _stageKeyUp(param1: KeyboardEvent): void {
    if (param1.keyCode == this.P_KEY) {
      this._show();
    }
  }

  _show(): void {
    if (this._mode && this._view) {
      return;
    }
    this._mode = new CopyBitmapMode();
    this._view = new CopyBitmapFrame(this._mode);
    this._view.show();
  }

  get mode(): CopyBitmapMode {
    return this._mode;
  }

  close(): void {
    this._view.dispose();
    if (this._view.parent) {
      this._view.parent.removeChild(this._view);
    }
    this._view = null;
    this._mode = null;
  }

  saveBmp(): void {
    this._saveBmpMode.copyBmp(this._mode.startX, this._mode.startY, this._mode.endX, this._mode.endY);
    this.close();
    var _loc1_: FileReference = new FileReference();
    _loc1_.save(this._saveBmpMode.bitmapData);
  }

}
$class(CopyBitmapManager, "socialContact.copyBitmap.CopyBitmapManager", {
  fields(this: CopyBitmapManager) {
    this._view ??= null;
    this._mode ??= null;
    this._saveBmpMode ??= null;
    this.P_KEY = 80;
  },
});
