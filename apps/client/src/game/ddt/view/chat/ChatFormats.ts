// Gerado de `ddt/view/chat/ChatFormats.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $statics, int, uint } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { StyleSheet } from "@ddt/flash/text/StyleSheet";
import { StringHelper } from "../../../road7th/utils/StringHelper";
import { PlayerManager } from "../../manager/PlayerManager";
import { ChatInputView } from "./ChatInputView";
import { Helpers } from "../../utils/Helpers";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { ItemManager } from "../../manager/ItemManager";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { QualityType } from "../../data/goods/QualityType";
import type { ChatData } from "./ChatData";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";

export class ChatFormats {
  static readonly CHAT_COLORS: any[] = [2358015, 16751360, 16740090, 4970320, 8423901, 16777215, 16776960, 16776960, 16776960, 16777215, 5035345, 16724787, 16777011, 16777215, 16711846, 16515684];
  static readonly BIG_BUGGLE_COLOR: any[] = [11408476, 16635586, 15987916, 16514727, 12053748];
  static readonly BIG_BUGGLE_TYPE_STRING: any[] = ["Primeiro Amor", "Feliz Aniversário", "Mão Amiga", "Rei do Desafio", "Invicto na Vida"];
  static readonly CLICK_CHANNEL: number = 0;
  static readonly CLICK_GOODS: number = 2;
  static readonly CLICK_USERNAME: number = 1;
  static readonly CLICK_DIFF_ZONE: number = 4;
  static readonly CLICK_INVENTORY_GOODS: number = 3;
  static readonly CLICK_EFFORT: number = 100;
  declare static Channel_Set: any;
  static hasYaHei: boolean = false;
  static _formats: Dictionary = null;
  static _styleSheet: StyleSheet = null;
  static _gameStyleSheet: StyleSheet = null;
  static _styleSheetData: Dictionary = null;
  static _chatData: ChatData = null;
  static readonly unacceptableChar: any[] = ["\"", "\'", "<", ">"];
  static readonly IN_GAME: number = 1;
  static readonly NORMAL: number = 0;
  static readonly CLICK_LANTERN_BEGIN: number = 104;
  static readonly CLICK_TIME_GIFTPACK: number = 105;

  constructor() {
    $init(this);
  }

  static formatChatStyle(param1: ChatData): void {
    if (param1.htmlMessage != "") {
      return;
    }
    param1.msg = StringHelper.rePlaceHtmlTextField(param1.msg);
    var _loc2_: any[] = ChatFormats.getTagsByChannel(param1.channel);
    var _loc3_: string = ChatFormats.creatChannelTag(param1.channel, param1.bigBuggleType, param1);
    var _loc4_: string = ChatFormats.creatSenderTag(param1);
    var _loc5_: string = ChatFormats.creatContentTag(param1);
    param1.htmlMessage = _loc2_[0] + _loc3_ + _loc4_ + _loc5_ + _loc2_[1] + "<BR>";
  }

  static creatBracketsTag(param1: string, param2: number, param3: any[] = null, param4: ChatData = null): string {
    param2 |= 0;
    var _loc9_: string = null;
    var _loc5_: RegExp = /\[([^\]]*)]*/g;
    var _loc6_: any[] = (param1.match(_loc5_) ?? []);
    var _loc7_: string = "";
    if (param3) {
      _loc7_ = param3.join("|");
    }
    var _loc8_: number = 0;
    var _valueLantern_: number = 0;
    if (param2 == ChatFormats.CLICK_LANTERN_BEGIN) {
      _valueLantern_ = param1.indexOf(".") + 1;
      param1 = param1.slice(0, _valueLantern_) + "<u>" + "<a href=\"event:" + "clicktype:" + param2.toString() + "\">" + param1.slice(_valueLantern_, param1.length) + "</a></u>";
    }
    while (_loc8_ < _loc6_.length) {
      _loc9_ = _loc6_[_loc8_].substr(1, _loc6_[_loc8_].length - 2);
      if (param2 != ChatFormats.CLICK_USERNAME || _loc9_ != PlayerManager.Instance.Self.NickName) {
        if (param4 && param4.channel == ChatInputView.CROSS_NOTICE) {
          param1 = param1.replace("[" + _loc9_ + "]", "<a href=\"event:" + "clicktype:" + param2.toString() + "|tagname:" + _loc9_ + "|zoneID:" + String(param4.zoneID) + _loc7_ + "\">" + Helpers.enCodeString("[" + _loc9_ + "]") + "</a>");
        }
        else if (_loc9_ == ChatFormats.Channel_Set[12]) {
          param1 = "";
        }
        else {
          param1 = param1.replace("[" + _loc9_ + "]", "<a href=\"event:" + "clicktype:" + param2.toString() + "|tagname:" + _loc9_ + "|" + _loc7_ + "\">" + Helpers.enCodeString("[" + _loc9_ + "]") + "</a>");
        }
      }
      else {
        param1 = param1.replace("[" + _loc9_ + "]", Helpers.enCodeString("[" + _loc9_ + "]"));
      }
      _loc8_++;
    }
    return param1;
  }

  static creatGoodTag(param1: string, param2: number, param3: number, param4: number, param5: boolean, param6: ChatData = null, param7: string = "", param8: number = -1): string {
    param2 |= 0; param3 |= 0; param4 |= 0; param8 |= 0;
    var _loc14_: string = null;
    var _loc9_: any[] = ChatFormats.getTagsByQuality(param4);
    var _loc10_: RegExp = /\[([^\]]*)]*/g;
    var _loc11_: any[] = (param1.match(_loc10_) ?? []);
    var _loc12_: number = param6.zoneID;
    var _loc13_: number = 0;
    while (_loc13_ < _loc11_.length) {
      _loc14_ = _loc11_[_loc13_].substr(1, _loc11_[_loc13_].length - 2);
      param1 = param1.replace("[" + _loc14_ + "]", _loc9_[0] + "<a href=\"event:" + "clicktype:" + param2.toString() + "|type:" + param8 + "|tagname:" + _loc14_ + "|isBind:" + param5.toString() + "|templeteIDorItemID:" + param3.toString() + "|key:" + param7 + "|zoneID:" + _loc12_ + "\">" + Helpers.enCodeString("[" + _loc14_ + "]") + "</a>" + _loc9_[1]);
      _loc13_++;
    }
    return param1;
  }

  static getColorByChannel(param1: number): number {
    param1 |= 0;
    return int(ChatFormats.CHAT_COLORS[param1]);
  }

  static getColorByBigBuggleType(param1: number): number {
    param1 |= 0;
    return int(ChatFormats.BIG_BUGGLE_COLOR[param1]);
  }

  static getTagsByChannel(param1: number): any[] {
    param1 |= 0;
    return ["<CT" + param1.toString() + ">", "</CT" + param1.toString() + ">"];
  }

  static getTagsByQuality(param1: number): any[] {
    param1 |= 0;
    return ["<QT" + param1.toString() + ">", "</QT" + param1.toString() + ">"];
  }

  static getTextFormatByChannel(param1: number): TextFormat {
    param1 |= 0;
    return ChatFormats._formats.get(param1);
  }

  static setup(): void {
    ChatFormats.setupFormat();
    ChatFormats.setupStyle();
  }

  static get styleSheet(): StyleSheet {
    return ChatFormats._styleSheet;
  }

  static get gameStyleSheet(): StyleSheet {
    return ChatFormats._gameStyleSheet;
  }

  static getBigBuggleTypeString(param1: number): string {
    param1 |= 0;
    return ChatFormats.BIG_BUGGLE_TYPE_STRING[param1 - 1];
  }

  static creatChannelTag(param1: number, param2: number = 0, param3: ChatData = null): string {
    param1 |= 0; param2 |= 0;
    var _loc4_: string = "";
    if (ChatFormats.Channel_Set[param1] && param1 != ChatInputView.PRIVATE) {
      if (param2 == 0) {
        if (param1 != 15) {
          _loc4_ = ChatFormats.creatBracketsTag("[" + ChatFormats.Channel_Set[param1] + "]", ChatFormats.CLICK_CHANNEL, ["channel:" + param1.toString()]);
        }
        else {
          _loc4_ = ChatFormats.creatBracketsTag("[" + ChatFormats.Channel_Set[param1] + "]" + "&lt;" + param3.zoneName + "&gt;", ChatFormats.CLICK_CHANNEL, ["channel:" + param1.toString()]);
        }
      }
      else {
        _loc4_ = "[" + ChatFormats.getBigBuggleTypeString(param2) + ChatFormats.Channel_Set[param1] + "]";
      }
    }
    return _loc4_;
  }

  static creatContentTag(param1: ChatData): string {
    var _loc4_: any = null;
    var _loc5_: number = NaN;
    var _loc6_: number = 0;
    var _loc7_: ItemTemplateInfo = null;
    var _loc8_: string = null;
    var _loc9_: number = 0;
    var _loc10_: string = null;
    var _loc2_: string = param1.msg;
    var _loc3_: number = 0;
    if (param1.link) {
      param1.link.sortOn("index");
      for (_loc4_ of $each(param1.link)) {
        _loc5_ = Number(_loc4_.ItemID);
        _loc6_ = int(_loc4_.TemplateID);
        _loc7_ = ItemManager.Instance.getTemplateById(_loc6_);
        _loc8_ = _loc4_.key;
        _loc9_ = uint(_loc4_.index + _loc3_);
        if (_loc5_ <= 0) {
          _loc10_ = ChatFormats.creatGoodTag("[" + _loc7_.Name + "]", ChatFormats.CLICK_GOODS, _loc7_.TemplateID, _loc7_.Quality, true, param1);
        }
        else if (param1.type == 20 || param1.type == 18) {
          _loc10_ = ChatFormats.creatGoodTag("[" + _loc7_.Name + "]", ChatFormats.CLICK_INVENTORY_GOODS, _loc5_, _loc7_.Quality, true, param1, _loc8_, param1.type);
        }
        else {
          _loc10_ = ChatFormats.creatGoodTag("[" + _loc7_.Name + "]", ChatFormats.CLICK_INVENTORY_GOODS, _loc5_, _loc7_.Quality, true, param1, _loc8_);
        }
        _loc2_ = _loc2_.substring(0, _loc9_) + _loc10_ + _loc2_.substring(_loc9_);
        _loc3_ += _loc10_.length;
      }
    }
    if (param1.type == ChatFormats.CLICK_EFFORT) {
      return ChatFormats.creatBracketsTag(_loc2_, ChatFormats.CLICK_EFFORT, null, param1);
    }
    if (param1.type == ChatFormats.CLICK_LANTERN_BEGIN || param1.type == ChatFormats.CLICK_TIME_GIFTPACK) {
      return ChatFormats.creatBracketsTag(_loc2_, param1.type, null, param1);
    }
    if (param1.channel <= 5) {
      if (param1.type == ChatFormats.CLICK_USERNAME || param1.type == ChatFormats.CLICK_DIFF_ZONE) {
        return ChatFormats.creatBracketsTag(_loc2_, ChatFormats.CLICK_USERNAME, null, param1);
      }
      return _loc2_;
    }
    return ChatFormats.creatBracketsTag(_loc2_, ChatFormats.CLICK_USERNAME, null, param1);
  }

  static creatSenderTag(param1: ChatData): string {
    var _loc2_: string = "";
    if (param1.sender == "") {
      return _loc2_;
    }
    if (param1.channel == ChatInputView.PRIVATE) {
      if (param1.sender == PlayerManager.Instance.Self.NickName) {
        _loc2_ = ChatFormats.creatBracketsTag(LanguageMgr.GetTranslation("tank.view.chatsystem.sendTo") + "[" + param1.receiver + "]: ", ChatFormats.CLICK_USERNAME, null, param1);
      }
      else {
        _loc2_ = ChatFormats.creatBracketsTag("[" + param1.sender + "]" + LanguageMgr.GetTranslation("tank.view.chatsystem.privateSayToYou"), ChatFormats.CLICK_USERNAME, null, param1);
      }
    }
    else if (param1.zoneID == PlayerManager.Instance.Self.ZoneID || param1.zoneID <= 0) {
      _loc2_ = ChatFormats.creatBracketsTag("[" + param1.sender + "]: ", ChatFormats.CLICK_USERNAME, null, param1);
    }
    else {
      _loc2_ = ChatFormats.creatBracketsTag("[" + param1.sender + "]: ", ChatFormats.CLICK_DIFF_ZONE, null, param1);
    }
    return _loc2_;
  }

  static replaceUnacceptableChar(param1: string): string {
    var _loc2_: number = 0;
    while (_loc2_ < ChatFormats.unacceptableChar.length) {
      param1 = param1.replace(ChatFormats.unacceptableChar[_loc2_], "");
      _loc2_++;
    }
    return param1;
  }

  static creatStyleObject(param1: number, param2: number = 0): any {
    param1 |= 0; param2 >>>= 0;
    var _loc3_: any = null;
    var _loc4_: string = null;
    switch (param2) {
      case ChatFormats.NORMAL:
        _loc4_ = "13";
        break;
      case ChatFormats.IN_GAME:
        _loc4_ = "12";
    }
    return { "color": "#" + param1.toString(16), "leading": "5", "fontFamily": "Arial", "display": "inline", "fontSize": _loc4_ };
  }

  static setupFormat(): void {
    var _loc2_: TextFormat = null;
    ChatFormats._formats = new Dictionary();
    var _loc1_: number = 0;
    while (_loc1_ < ChatFormats.CHAT_COLORS.length) {
      _loc2_ = new TextFormat();
      _loc2_.font = "Arial";
      _loc2_.size = 13;
      _loc2_.color = ChatFormats.CHAT_COLORS[_loc1_];
      ChatFormats._formats.set(_loc1_, _loc2_);
      _loc1_++;
    }
  }

  static setupStyle(): void {
    var _loc3_: any = null;
    var _loc4_: any = null;
    var _loc5_: any = null;
    var _loc6_: any = null;
    ChatFormats._styleSheetData = new Dictionary();
    ChatFormats._styleSheet = new StyleSheet();
    ChatFormats._gameStyleSheet = new StyleSheet();
    var _loc1_: number = 0;
    while (_loc1_ < QualityType.QUALITY_COLOR.length) {
      _loc3_ = ChatFormats.creatStyleObject(QualityType.QUALITY_COLOR[_loc1_]);
      _loc4_ = ChatFormats.creatStyleObject(QualityType.QUALITY_COLOR[_loc1_], 1);
      ChatFormats._styleSheetData.set("QT" + _loc1_, _loc3_);
      ChatFormats._styleSheet.setStyle("QT" + _loc1_, _loc3_);
      ChatFormats._gameStyleSheet.setStyle("QT" + _loc1_, _loc4_);
      _loc1_++;
    }
    var _loc2_: number = 0;
    while (_loc2_ <= ChatFormats.CHAT_COLORS.length) {
      _loc5_ = ChatFormats.creatStyleObject(ChatFormats.CHAT_COLORS[_loc2_]);
      _loc6_ = ChatFormats.creatStyleObject(ChatFormats.CHAT_COLORS[_loc2_], 1);
      ChatFormats._styleSheetData.set("CT" + String(_loc2_), _loc5_);
      ChatFormats._styleSheet.setStyle("CT" + String(_loc2_), _loc5_);
      ChatFormats._gameStyleSheet.setStyle("CT" + String(_loc2_), _loc6_);
      _loc2_++;
    }
  }

}
$class(ChatFormats, "ddt.view.chat.ChatFormats");
$statics(ChatFormats, ["Channel_Set"], () => {
  ChatFormats.Channel_Set = { 0: LanguageMgr.GetTranslation("tank.view.chat.ChannelListSelectView.big"), 1: LanguageMgr.GetTranslation("tank.view.chat.ChannelListSelectView.small"), 2: LanguageMgr.GetTranslation("tank.view.chat.ChannelListSelectView.private"), 3: LanguageMgr.GetTranslation("tank.view.chat.ChannelListSelectView.consortia"), 4: LanguageMgr.GetTranslation("tank.view.chat.ChannelListSelectView.ream"), 5: LanguageMgr.GetTranslation("tank.view.chat.ChannelListSelectView.current"), 9: LanguageMgr.GetTranslation("tank.view.chat.ChannelListSelectView.current"), 12: LanguageMgr.GetTranslation("tank.view.chat.ChannelListSelectView.cross"), 13: LanguageMgr.GetTranslation("tank.view.chat.ChannelListSelectView.current"), 15: LanguageMgr.GetTranslation("tank.view.chat.ChannelListSelectView.crossBugle") };
});
