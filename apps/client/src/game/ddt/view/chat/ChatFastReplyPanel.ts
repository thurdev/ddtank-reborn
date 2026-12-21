// Gerado de `ddt/view/chat/ChatFastReplyPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $keys, $m, $pre, $statics, uint } from "@ddt/flash/as3";
import { ChatBasePanel } from "./ChatBasePanel";
import { ChatFastReplyItem } from "./ChatFastReplyItem";
import { Shape } from "@ddt/flash/display/Shape";
import { ChatManager } from "../../manager/ChatManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { ChatEvent } from "./ChatEvent";
import { SharedManager } from "../../manager/SharedManager";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { FilterWordManager } from "../../utils/FilterWordManager";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { FocusEvent } from "@ddt/flash/events/FocusEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { TextEvent } from "@ddt/flash/events/TextEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class ChatFastReplyPanel extends ChatBasePanel {
  declare _bg: ScaleBitmapImage;
  declare _box: VBox;
  declare _inGame: boolean;
  declare _items: ChatFastReplyItem[];
  declare _selected: string;
  declare _boundary: Bitmap;
  declare _inputBg: Bitmap;
  declare _enterBtn: SimpleBitmapButton;
  declare _inputBox: FilterFrameText;
  declare _defaultStr: string;
  declare _customCnt: number;
  declare _isDeleting: boolean;
  declare _customBg: Shape;
  declare _tempText: string;
  declare _isEditing: boolean;

  static readonly SELECTED_INGAME: string = "selectedingame";
  declare static FASTREPLYS: any[];

  constructor(param1: boolean = false) {
    var $pre__inGame: boolean = false;
    $pre__inGame = param1;
    super(...$pre(new.target, { "_inGame": $pre__inGame }, []) as []);
  }

  get isEditing(): boolean {
    return this._isEditing;
  }

  set isEditing(param1: boolean) {
    this._isEditing = param1;
  }

  get selectedWrod(): string {
    return this._selected;
  }

  set setVisible(param1: boolean) {
    super.setVisible = param1;
    if (param1) {
      if (ChatManager.Instance.isInGame) {
        this.isEditing = true;
      }
      this.fixVerticalPos();
      this._tempText = this._inputBox.text;
      this._inputBox.text = this._defaultStr;
      this._inputBox.scrollH = 0;
    }
  }

  setText(): void {
    this.visible = true;
    this._inputBox.text = this._tempText;
    this.y += (this._items.length - 5) * 21;
    this.isEditing = false;
  }

  __itemClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: ChatFastReplyItem = $as(param1.currentTarget, ChatFastReplyItem);
    this._selected = _loc2_.word;
    if (this._inGame) {
      this.dispatchEvent(new Event(ChatFastReplyPanel.SELECTED_INGAME));
    }
    else {
      this.dispatchEvent(new Event(Event.SELECT));
    }
  }

  __mouseClick(param1: any): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    switch (param1.currentTarget) {
      case this._inputBox:
        if (this._inputBox.text == this._defaultStr) {
          this._inputBox.text = "";
        }
        break;
      case this._enterBtn:
        this.createCustomItem();
        break;
      default:
        if (this._isDeleting) {
          this._isDeleting = false;
          return;
        }
        break;
    }
  }

  __deleteItem(param1: ChatEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: ChatFastReplyItem = $as(param1.data, ChatFastReplyItem);
    var _loc3_: number = uint(this._items.indexOf(_loc2_));
    _loc2_.removeEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
    _loc2_.dispose();
    this._items.splice(_loc3_, 1);
    ChatManager.Instance.model.customFastReply.splice(_loc3_ - 5, 1);
    delete SharedManager.Instance.fastReplys[_loc2_.word];
    SharedManager.Instance.save();
    --this._customCnt;
    this.updatePos(-1);
    this._isDeleting = true;
  }

  createCustomItem(): void {
    if (this._inputBox.text == "" || this._inputBox.text == this._defaultStr) {
      return;
    }
    if (this._customCnt >= 5) {
      ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("chat.FastReplyCustomCountLimit"));
      return;
    }
    var _loc1_: string = FilterWordManager.filterWrod(this._inputBox.text);
    var _loc2_: ChatFastReplyItem = new ChatFastReplyItem(_loc1_, true);
    _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
    _loc2_.addEventListener(ChatEvent.DELETE, $m(this, "__deleteItem"));
    this._items.push(_loc2_);
    ChatManager.Instance.model.customFastReply.push(_loc2_.word);
    this._box.addChild(_loc2_);
    $dset(SharedManager.Instance.fastReplys, _loc2_.word, _loc2_.word);
    SharedManager.Instance.save();
    ++this._customCnt;
    this.updatePos(1);
    this._inputBox.text = this._defaultStr;
    this._inputBox.scrollH = 0;
    StageReferance.stage.focus = null;
  }

  updatePos(param1: number): void {
    param1 |= 0;
    this._inputBg.y = this._box.height + 10;
    this._enterBtn.y = this._inputBg.y + 2;
    this._inputBox.y = this._enterBtn.y + 2;
    this._bg.height = this._inputBox.y + this._inputBox.height + 6;
    this._customBg.y = this._boundary.y + this._boundary.height + 8;
    if (this._customCnt == 0) {
      this._customBg.height = 0;
    }
    else {
      this._customBg.height = this._box.height - this._customBg.y + 8;
    }
    this.y -= 21 * param1;
  }

  fixVerticalPos(): void {
    var _loc1_: number = uint(this._items.length - 5);
    this.y -= _loc1_ * 21;
  }

  init(): void {
    var _loc2_: any = null;
    var _loc3_: ChatFastReplyItem = null;
    var _loc4_: ChatFastReplyItem = null;
    super.init();
    this._defaultStr = LanguageMgr.GetTranslation("chat.FastReplyDefaultStr");
    this._bg = ComponentFactory.Instance.creatComponentByStylename("chat.FastReplyBg");
    this._box = ComponentFactory.Instance.creatComponentByStylename("chat.FastReplyList");
    this._boundary = ComponentFactory.Instance.creatBitmap("asset.chat.FastReplyBoundary");
    this._inputBg = ComponentFactory.Instance.creatBitmap("asset.chat.FastReplyInputBg");
    this._enterBtn = ComponentFactory.Instance.creatComponentByStylename("chat.FastReplyEnterBtn");
    this._inputBox = ComponentFactory.Instance.creatComponentByStylename("chat.FastReplyInputTxt");
    this._customBg = new Shape();
    this._customBg.graphics.beginFill(12166, 0.4);
    this._customBg.graphics.drawRect(5, 0, 168, 1);
    this._customBg.graphics.endFill();
    this._items = [];
    var _loc1_: number = 0;
    while (_loc1_ < ChatFastReplyPanel.FASTREPLYS.length) {
      _loc3_ = new ChatFastReplyItem(ChatFastReplyPanel.FASTREPLYS[_loc1_]);
      _loc3_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      this._items.push(_loc3_);
      this._box.addChild(_loc3_);
      _loc1_++;
    }
    this._box.addChild(this._boundary);
    for (_loc2_ of $keys(SharedManager.Instance.fastReplys)) {
      _loc4_ = new ChatFastReplyItem(SharedManager.Instance.fastReplys[_loc2_], true);
      _loc4_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      _loc4_.addEventListener(ChatEvent.DELETE, $m(this, "__deleteItem"));
      ChatManager.Instance.model.customFastReply.push(_loc4_.word);
      this._items.push(_loc4_);
      this._box.addChild(_loc4_);
      ++this._customCnt;
    }
    this._inputBox.maxChars = 20;
    this._inputBox.text = this._defaultStr;
    this._selected = "";
    this.updatePos(0);
    this.fixVerticalPos();
    this.addChild(this._bg);
    this.addChild(this._customBg);
    this.addChild(this._box);
    this.addChild(this._inputBg);
    this.addChild(this._enterBtn);
    this.addChild(this._inputBox);
  }

  initEvent(): void {
    super.initEvent();
    this._inputBox.addEventListener(FocusEvent.FOCUS_OUT, $m(this, "__focusOut"));
    this._inputBox.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__creatItem"));
    this._inputBox.addEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
    this._inputBox.addEventListener(TextEvent.TEXT_INPUT, $m(this, "__checkMaxChars"));
    this._enterBtn.addEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "__spriteClick"));
  }

  __spriteClick(param1: MouseEvent): void {
    this.isEditing = false;
  }

  __checkMaxChars(param1: TextEvent): void {
    if (this._inputBox.length >= 20) {
      ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("chat.FastReplyCustomTextLengthLimit"));
    }
  }

  __creatItem(param1: KeyboardEvent): void {
    param1.stopImmediatePropagation();
    if (param1.keyCode == Keyboard.ENTER) {
      SoundManager.instance.play("008");
      this.createCustomItem();
    }
  }

  __focusOut(param1: FocusEvent): void {
    if (param1.currentTarget.text == "" || param1.currentTarget.text == this._defaultStr) {
      param1.currentTarget.text = this._defaultStr;
    }
  }

}
$class(ChatFastReplyPanel, "ddt.view.chat.ChatFastReplyPanel", {
  fields(this: ChatFastReplyPanel) {
    this._bg ??= null;
    this._box ??= null;
    this._inGame ??= false;
    this._items ??= null;
    this._selected ??= null;
    this._boundary ??= null;
    this._inputBg ??= null;
    this._enterBtn ??= null;
    this._inputBox ??= null;
    this._defaultStr ??= null;
    this._customCnt ??= 0;
    this._isDeleting ??= false;
    this._customBg ??= null;
    this._tempText ??= null;
    this._isEditing ??= false;
  },
  describe: "a:isEditing:Boolean:readwrite;a:selectedWrod:String:readonly;a:setVisible:Boolean:writeonly",
});
$statics(ChatFastReplyPanel, ["FASTREPLYS"], () => {
  ChatFastReplyPanel.FASTREPLYS = [LanguageMgr.GetTranslation("chat.fastRepley.Message0"), LanguageMgr.GetTranslation("chat.fastRepley.Message1"), LanguageMgr.GetTranslation("chat.fastRepley.Message2"), LanguageMgr.GetTranslation("chat.fastRepley.Message3"), LanguageMgr.GetTranslation("chat.fastRepley.Message4")];
});
