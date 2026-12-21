// Gerado de `im/messagebox/MessageBox.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { MessageBoxItem } from "./MessageBoxItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { IMController } from "../IMController";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { PresentRecordInfo } from "../info/PresentRecordInfo";
import type { Event } from "@ddt/flash/events/Event";

export class MessageBox extends Sprite {
  declare _bg: ScaleBitmapImage;
  declare _sign: Bitmap;
  declare _title: FilterFrameText;
  declare _cancelFlash: SimpleBitmapButton;
  declare _vbox: VBox;
  declare _item: MessageBoxItem[];
  declare overState: boolean;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("messageBox.bg");
    this._sign = ComponentFactory.Instance.creatBitmap("asset.messagebox.sign");
    this._title = ComponentFactory.Instance.creatComponentByStylename("messageBox.title");
    this._cancelFlash = ComponentFactory.Instance.creatComponentByStylename("messageBox.cancelFlash");
    this._vbox = ComponentFactory.Instance.creatComponentByStylename("messagebox.vbox");
    this.addChild(this._bg);
    this.addChild(this._sign);
    this.addChild(this._title);
    this.addChild(this._cancelFlash);
    this.addChild(this._vbox);
    this._item = [];
    this._title.text = LanguageMgr.GetTranslation("IM.messagebox.title");
    this._cancelFlash.addEventListener(MouseEvent.CLICK, $m(this, "__cancelFlashHandler"));
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
  }

  __outHandler(param1: MouseEvent): void {
    this.overState = false;
    IMController.Instance.hideMessageBox();
  }

  __overHandler(param1: MouseEvent): void {
    this.overState = true;
  }

  __cancelFlashHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    IMController.Instance.cancelFlash();
  }

  set message(param1: PresentRecordInfo[]) {
    var _loc3_: MessageBoxItem = null;
    this.clearBox();
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      _loc3_ = new MessageBoxItem();
      _loc3_.recordInfo = param1[_loc2_];
      _loc3_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClickHandler"));
      _loc3_.addEventListener(MessageBoxItem.DELETE, $m(this, "__itemDeleteHandler"));
      this._vbox.addChild(_loc3_);
      this._item.push(_loc3_);
      _loc2_++;
    }
    this._bg.height = this._item.length * 28 + 88;
  }

  clearBox(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._item.length) {
      if (this._item[_loc1_]) {
        this._item[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__itemClickHandler"));
        this._item[_loc1_].removeEventListener(MessageBoxItem.DELETE, $m(this, "__itemDeleteHandler"));
        ObjectUtils.disposeObject(this._item[_loc1_]);
      }
      this._item[_loc1_] = null;
      _loc1_++;
    }
    this._item = [];
  }

  __itemDeleteHandler(param1: Event): void {
    var _loc2_: MessageBoxItem = $as(param1.currentTarget, MessageBoxItem);
    this._item.splice(this._item.indexOf(_loc2_), 1);
    if (_loc2_) {
      _loc2_.removeEventListener(MouseEvent.CLICK, $m(this, "__itemClickHandler"));
      _loc2_.removeEventListener(MessageBoxItem.DELETE, $m(this, "__itemDeleteHandler"));
      ObjectUtils.disposeObject(_loc2_);
    }
    _loc2_ = null;
    IMController.Instance.getMessage();
  }

  __itemClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: MessageBoxItem = $as(param1.currentTarget, MessageBoxItem);
    IMController.Instance.alertPrivateFrame(_loc2_.recordInfo.id);
    IMController.Instance.getMessage();
  }

  dispose(): void {
    this._cancelFlash.removeEventListener(MouseEvent.CLICK, $m(this, "__cancelFlashHandler"));
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    this.clearBox();
    this._item = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._sign) {
      ObjectUtils.disposeObject(this._sign);
    }
    this._sign = null;
    if (this._title) {
      ObjectUtils.disposeObject(this._title);
    }
    this._title = null;
    if (this._cancelFlash) {
      ObjectUtils.disposeObject(this._cancelFlash);
    }
    this._cancelFlash = null;
    if (this._vbox) {
      ObjectUtils.disposeObject(this._vbox);
    }
    this._vbox = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(MessageBox, "im.messagebox.MessageBox", {
  implements: [Disposeable],
  fields(this: MessageBox) {
    this._bg ??= null;
    this._sign ??= null;
    this._title ??= null;
    this._cancelFlash ??= null;
    this._vbox ??= null;
    this._item ??= null;
    this.overState ??= false;
  },
  describe: "v:overState:Boolean;a:message:__AS3__.vec::Vector.<im.info::PresentRecordInfo>:writeonly",
});
