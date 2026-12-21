// Gerado de `auctionHouse/view/BrowseLeftMenuItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { IMenuItem } from "./IMenuItem";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BrowserLeftStripAsset } from "./BrowserLeftStripAsset";
import type { CateCoryInfo } from "../../ddt/data/goods/CateCoryInfo";

export class BrowseLeftMenuItem extends Sprite {
  declare accect: BrowserLeftStripAsset;
  declare _info: CateCoryInfo;
  declare _isOpen: boolean;
  declare _hasIcon: boolean;
  declare _hideIcon: boolean;

  constructor(param1: BrowserLeftStripAsset, param2: CateCoryInfo, param3: boolean = false) {
    super();
    $init(this);
    this.accect = param1;
    this._info = param2;
    this._hideIcon = param3;
    this.buttonMode = true;
    this.addChild(this.accect);
    this.initView();
    this.initEvent();
  }

  initEvent(): void {
    this.accect.addEventListener(MouseEvent.CLICK, $m(this, "btnClickHandler"));
    this.addRollEvent();
    if (this.accect.icon) {
      this._hasIcon = true;
      if (this._hideIcon) {
        this.accect.icon.visible = false;
      }
      this.accect.icon.setFrame(1);
    }
  }

  dispose(): void {
    if (this.accect) {
      this.removeRollEvent();
      ObjectUtils.disposeObject(this.accect);
    }
    this.accect = null;
    this._info = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  removeRollEvent(): void {
    this.accect.removeEventListener(MouseEvent.CLICK, $m(this, "btnClickHandler"));
    this.accect.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "btnClickHandler"));
    this.accect.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "btnClickHandler"));
  }

  addRollEvent(): void {
    this.accect.addEventListener(MouseEvent.ROLL_OVER, $m(this, "btnClickHandler"));
    this.accect.addEventListener(MouseEvent.ROLL_OUT, $m(this, "btnClickHandler"));
  }

  initView(): void {
    this.accect.type_txt.text = this._info.Name;
    this.accect.type_text = this._info.Name;
  }

  get info(): any {
    return this._info;
  }

  get isOpen(): boolean {
    return this._isOpen;
  }

  set isOpen(param1: boolean) {
    this._isOpen = param1;
    if (this._isOpen && this._hasIcon) {
      this.accect.icon.setFrame(2);
    }
    else if (!this._isOpen && this._hasIcon) {
      this.accect.icon.setFrame(1);
    }
  }

  set enable(param1: boolean) {
    if (param1) {
      this.accect.bg.setFrame(1);
      this.addRollEvent();
    }
    else {
      this.accect.bg.setFrame(2);
      this.removeRollEvent();
    }
  }

  btnClickHandler(param1: MouseEvent): void {
    switch (param1.type) {
      case MouseEvent.CLICK:
        this.accect.bg.setFrame(2);
        break;
      case MouseEvent.ROLL_OVER:
        this.accect.bg.setFrame(2);
        break;
      case MouseEvent.ROLL_OUT:
        this.accect.bg.setFrame(1);
    }
  }

}
$class(BrowseLeftMenuItem, "auctionHouse.view.BrowseLeftMenuItem", {
  implements: [Disposeable, IMenuItem],
  fields(this: BrowseLeftMenuItem) {
    this.accect ??= null;
    this._info ??= null;
    this._isOpen = false;
    this._hasIcon ??= false;
    this._hideIcon ??= false;
  },
  describe: "a:info:Object:readonly;a:isOpen:Boolean:readwrite;a:enable:Boolean:writeonly",
});
