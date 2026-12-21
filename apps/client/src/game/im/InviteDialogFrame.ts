// Gerado de `im/InviteDialogFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $m } from "@ddt/flash/as3";
import { AddFriendFrame } from "./AddFriendFrame";
import { AlertInfo } from "../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ServerManager } from "../ddt/manager/ServerManager";
import { Event } from "@ddt/flash/events/Event";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { SoundManager } from "../ddt/manager/SoundManager";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { URLLoader } from "@ddt/flash/net/URLLoader";
import { StringHelper } from "../road7th/utils/StringHelper";
import { PathManager } from "../ddt/manager/PathManager";
import { FilterWordManager } from "../ddt/utils/FilterWordManager";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { IOErrorEvent } from "@ddt/flash/events/IOErrorEvent";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import type { Scale9CornerImage } from "../com/pickgliss/ui/image/Scale9CornerImage";
import type { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";

export class InviteDialogFrame extends AddFriendFrame {
  declare _userName: string;
  declare _inviteCaption: string;
  declare _inputBG: Scale9CornerImage;
  declare _text: string;
  declare _initText: string;

  constructor() {
    super();
  }

  initContainer(): void {
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("im.InviteDialogFrame.name");
    this._alertInfo.showCancel = false;
    this._alertInfo.submitLabel = LanguageMgr.GetTranslation("im.InviteDialogFrame.send");
    this.info = this._alertInfo;
    this._inputBG = ComponentFactory.Instance.creatComponentByStylename("im.InviteDialogFrame.inputBg");
    this.addToContent(this._inputBG);
    this._inputText = ComponentFactory.Instance.creat("IM.InviteDialogFrame.Textinput");
    this._inputText.wordWrap = true;
    this._inputText.maxChars = 50;
    this.setText(LanguageMgr.GetTranslation("IM.InviteDialogFrame.info", ServerManager.Instance.zoneName));
    this._inputText.setSelection(this._inputText.text.length, this._inputText.text.length);
    this.addToContent(this._inputText);
    this._inputText.addEventListener(Event.CHANGE, $m(this, "__inputChange"));
  }

  __inputChange(param1: Event): void {
    if (this._inputText.text.length > 0) {
      this._text = this._inputText.text;
    }
    else {
      this._text = this._initText;
    }
  }

  setInfo(param1: string): void {
    this._userName = param1;
  }

  setText(param1: string = ""): void {
    this._inputText.text = param1;
    this._initText = this._text = param1;
    this._inputText.setSelection(this._inputText.text.length, this._inputText.text.length);
  }

  __fieldKeyDown(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      this.submit();
      SoundManager.instance.play("008");
    }
    else if (param1.keyCode == Keyboard.ESCAPE) {
      this.hide();
      SoundManager.instance.play("008");
    }
    param1.stopImmediatePropagation();
    param1.stopPropagation();
  }

  submit(): void {
    var _loc1_: URLRequest = null;
    var _loc2_: URLVariables = null;
    var _loc3_: URLLoader = null;
    var _loc4_: URLRequest = null;
    var _loc5_: URLVariables = null;
    var _loc6_: URLLoader = null;
    if (!StringHelper.isNullOrEmpty(PathManager.CommunityInvite())) {
      if (!FilterWordManager.isGotForbiddenWords(this._text)) {
        _loc1_ = new URLRequest(PathManager.CommunityInvite());
        _loc2_ = new URLVariables();
        $dset(_loc2_, "fuid", String(PlayerManager.Instance.Self.LoginName));
        $dset(_loc2_, "fnick", PlayerManager.Instance.Self.NickName);
        $dset(_loc2_, "tuid", this._userName);
        $dset(_loc2_, "inviteCaption", this._text);
        $dset(_loc2_, "rid", PlayerManager.Instance.Self.ID);
        $dset(_loc2_, "serverid", String(ServerManager.Instance.AgentID));
        $dset(_loc2_, "rnd", Math.random());
        _loc1_.data = _loc2_;
        _loc3_ = new URLLoader(_loc1_);
        _loc3_.load(_loc1_);
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("im.IMView.inviteInfo"));
        _loc4_ = new URLRequest(PathManager.solveRequestPath("LogInviteFriends.ashx"));
        _loc5_ = new URLVariables();
        $dset(_loc5_, "Username", PlayerManager.Instance.Self.NickName);
        $dset(_loc5_, "InviteUsername", this._userName);
        $dset(_loc5_, "IsSucceed", false);
        _loc4_.data = _loc5_;
        _loc6_ = new URLLoader(_loc4_);
        _loc6_.load(_loc4_);
        _loc6_.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "onIOError"));
        this.dispose();
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("im.IMView.inviteInfo1"));
      }
    }
  }

  onIOError(param1: IOErrorEvent): void {
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  dispose(): void {
    this._text = null;
    this._inputText.removeEventListener(Event.CHANGE, $m(this, "__inputChange"));
    if (this._inputBG) {
      this._inputBG.dispose();
    }
    this._inputBG = null;
    super.dispose();
  }

}
$class(InviteDialogFrame, "im.InviteDialogFrame", {
  fields(this: InviteDialogFrame) {
    this._userName ??= null;
    this._inviteCaption ??= null;
    this._inputBG ??= null;
    this._text ??= null;
    this._initText ??= null;
  },
});
