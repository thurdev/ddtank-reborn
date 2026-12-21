// Gerado de `im/chatFrame/PrivateRecordFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { Event } from "@ddt/flash/events/Event";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { TextArea } from "../../com/pickgliss/ui/text/TextArea";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class PrivateRecordFrame extends Frame {
  declare _content: TextArea;
  declare _contentBG: ScaleBitmapImage;
  declare _close: SimpleBitmapButton;
  declare _messages: any[];
  declare _totalPage: number;
  declare _currentPage: number;
  declare _pageBG: Bitmap;
  declare _firstPage: SimpleBitmapButton;
  declare _prePage: SimpleBitmapButton;
  declare _nextPage: SimpleBitmapButton;
  declare _lastPage: SimpleBitmapButton;
  declare _pageInput: TextInput;
  declare _pageWord: FilterFrameText;

  static readonly PAGE_MESSAGE: number = 20;
  static readonly CLOSE: string = "close";

  constructor() {
    super();
    this._titleText = LanguageMgr.GetTranslation("IM.ChatFrame.recordFrame.title");
    this._contentBG = ComponentFactory.Instance.creatComponentByStylename("recordFrame.contentBG");
    this._content = ComponentFactory.Instance.creatComponentByStylename("recordFrame.content");
    this._close = ComponentFactory.Instance.creatComponentByStylename("recordFrame.close");
    this._pageBG = ComponentFactory.Instance.creatBitmap("asset.recordFrame.pageBG");
    this._firstPage = ComponentFactory.Instance.creatComponentByStylename("recordFrame.first");
    this._prePage = ComponentFactory.Instance.creatComponentByStylename("recordFrame.pre");
    this._nextPage = ComponentFactory.Instance.creatComponentByStylename("recordFrame.next");
    this._lastPage = ComponentFactory.Instance.creatComponentByStylename("recordFrame.last");
    this._pageInput = ComponentFactory.Instance.creatComponentByStylename("recordFrame.input");
    this._pageWord = ComponentFactory.Instance.creatComponentByStylename("recordFrame.word");
    this.addToContent(this._contentBG);
    this.addToContent(this._content);
    this.addToContent(this._close);
    this.addToContent(this._pageBG);
    this.addToContent(this._firstPage);
    this.addToContent(this._prePage);
    this.addToContent(this._nextPage);
    this.addToContent(this._lastPage);
    this.addToContent(this._pageInput);
    this.addToContent(this._pageWord);
    this._pageInput.textField.maxChars = 4;
    this._pageInput.textField.restrict = "0-9";
    this._close.addEventListener(MouseEvent.CLICK, $m(this, "__closeHandler"));
    this._pageInput.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
    this._firstPage.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._prePage.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._nextPage.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._lastPage.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._messages = [];
  }

  __clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._firstPage:
        this.showPage(this._totalPage);
        break;
      case this._prePage:
        if (this._currentPage < this._totalPage) {
          this.showPage(this._currentPage + 1);
        }
        break;
      case this._nextPage:
        if (this._currentPage > 1) {
          this.showPage(this._currentPage - 1);
        }
        break;
      case this._lastPage:
        this.showPage(1);
    }
  }

  __keyDownHandler(param1: KeyboardEvent): void {
    var _loc2_: number = 0;
    if (param1.keyCode == Keyboard.ENTER) {
      SoundManager.instance.play("008");
      _loc2_ = int(parseInt(this._pageInput.text));
      if (_loc2_ > this._totalPage) {
        _loc2_ = this._totalPage;
      }
      else if (_loc2_ < 1) {
        _loc2_ = 1;
      }
      this.showPage(this._totalPage + 1 - _loc2_);
    }
  }

  __closeHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispatchEvent(new Event(PrivateRecordFrame.CLOSE));
  }

  set playerId(param1: number) {
    param1 |= 0;
    if (SharedManager.Instance.privateChatRecord.get(param1)) {
      this._messages = SharedManager.Instance.privateChatRecord.get(param1);
    }
    else {
      this._messages = [];
    }
    this._totalPage = this._messages.length % PrivateRecordFrame.PAGE_MESSAGE == 0 ? int(int(this._messages.length / PrivateRecordFrame.PAGE_MESSAGE)) : int(int(int(this._messages.length / PrivateRecordFrame.PAGE_MESSAGE) + 1));
    this._totalPage = this._totalPage == 0 ? int(int(1)) : int(int(this._totalPage));
    this._pageWord.text = LanguageMgr.GetTranslation("IM.ChatFrame.recordFrame.pageWord", this._totalPage);
    this.showPage(1);
  }

  showPage(param1: number): void {
    param1 |= 0;
    if (param1 == 1) {
      this._lastPage.enable = false;
      this._nextPage.enable = false;
    }
    else {
      this._lastPage.enable = true;
      this._nextPage.enable = true;
    }
    if (param1 == this._totalPage) {
      this._firstPage.enable = false;
      this._prePage.enable = false;
    }
    else {
      this._firstPage.enable = true;
      this._prePage.enable = true;
    }
    this._pageInput.text = (this._totalPage + 1 - param1).toString();
    this._currentPage = param1;
    var _loc2_: string = "";
    var _loc3_: number = (this._totalPage - this._currentPage) * PrivateRecordFrame.PAGE_MESSAGE;
    var _loc4_: number = (this._totalPage - this._currentPage + 1) * PrivateRecordFrame.PAGE_MESSAGE;
    _loc3_ = _loc3_ < 0 ? int(int(0)) : int(int(_loc3_));
    _loc4_ = _loc4_ > this._messages.length ? int(int(this._messages.length)) : int(int(_loc4_));
    var _loc5_: number = _loc3_;
    while (_loc5_ < _loc4_) {
      _loc2_ += String(this._messages[_loc5_]) + "<br/>";
      _loc5_++;
    }
    this._content.htmlText = _loc2_;
    this._content.textField.setSelection(this._content.text.length - 1, this._content.text.length - 1);
    this._content.upScrollArea();
  }

  dispose(): void {
    super.dispose();
    this._close.removeEventListener(MouseEvent.CLICK, $m(this, "__closeHandler"));
    this._pageInput.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
    this._firstPage.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._prePage.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._nextPage.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._lastPage.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._messages = null;
    if (this._content) {
      ObjectUtils.disposeObject(this._content);
    }
    this._content = null;
    if (this._contentBG) {
      ObjectUtils.disposeObject(this._contentBG);
    }
    this._contentBG = null;
    if (this._close) {
      ObjectUtils.disposeObject(this._close);
    }
    this._close = null;
    if (this._pageBG) {
      ObjectUtils.disposeObject(this._pageBG);
    }
    this._pageBG = null;
    if (this._firstPage) {
      ObjectUtils.disposeObject(this._firstPage);
    }
    this._firstPage = null;
    if (this._prePage) {
      ObjectUtils.disposeObject(this._prePage);
    }
    this._prePage = null;
    if (this._nextPage) {
      ObjectUtils.disposeObject(this._nextPage);
    }
    this._nextPage = null;
    if (this._lastPage) {
      ObjectUtils.disposeObject(this._lastPage);
    }
    this._lastPage = null;
    if (this._pageInput) {
      ObjectUtils.disposeObject(this._pageInput);
    }
    this._pageInput = null;
    if (this._pageWord) {
      ObjectUtils.disposeObject(this._pageWord);
    }
    this._pageWord = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PrivateRecordFrame, "im.chatFrame.PrivateRecordFrame", {
  fields(this: PrivateRecordFrame) {
    this._content ??= null;
    this._contentBG ??= null;
    this._close ??= null;
    this._messages ??= null;
    this._totalPage = 1;
    this._currentPage ??= 0;
    this._pageBG ??= null;
    this._firstPage ??= null;
    this._prePage ??= null;
    this._nextPage ??= null;
    this._lastPage ??= null;
    this._pageInput ??= null;
    this._pageWord ??= null;
  },
  describe: "a:playerId:int:writeonly",
});
