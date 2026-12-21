// Gerado de `ddt/view/caddyII/reader/AwardsItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { ChatFormats } from "../../chat/ChatFormats";
import { TextEvent } from "@ddt/flash/events/TextEvent";
import { ItemManager } from "../../../manager/ItemManager";
import { ChatData } from "../../chat/ChatData";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { CaddyModel } from "../CaddyModel";
import { Helpers } from "../../../utils/Helpers";
import { Point } from "@ddt/flash/geom/Point";
import { SoundManager } from "../../../manager/SoundManager";
import { PlayerManager } from "../../../manager/PlayerManager";
import { ChatManager } from "../../../manager/ChatManager";
import { IMView } from "../../../../im/IMView";
import { ChatEvent } from "../../chat/ChatEvent";
import { IMController } from "../../../../im/IMController";
import { IMEManager } from "../../../manager/IMEManager";
import { StageReferance } from "../../../../com/pickgliss/toplevel/StageReferance";
import { InventoryItemInfo } from "../../../data/goods/InventoryItemInfo";
import { CaddyEvent } from "../CaddyEvent";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { TextField } from "@ddt/flash/text/TextField";
import type { AwardsInfo } from "./AwardsInfo";
import type { ChatNamePanel } from "../../chat/ChatNamePanel";
import type { ItemTemplateInfo } from "../../../data/goods/ItemTemplateInfo";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class AwardsItem extends Sprite {
  declare _contentField: TextField;
  declare _info: AwardsInfo;
  declare _nameTip: ChatNamePanel;

  static readonly GOODSCLICK: string = "goods_click_awardsItem";

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this._contentField = ComponentFactory.Instance.creatCustomObject("caddy.readAward.ContentField");
    this._contentField.defaultTextFormat = ComponentFactory.Instance.model.getSet("caddy.readAward.ContentFieldTF");
    this._contentField.styleSheet = ChatFormats.styleSheet;
    this.addChild(this._contentField);
  }

  initEvents(): void {
    this._contentField.addEventListener(TextEvent.LINK, $m(this, "__onTextClicked"));
  }

  removeEvents(): void {
    this._contentField.removeEventListener(TextEvent.LINK, $m(this, "__onTextClicked"));
  }

  createMessage(): void {
    var _loc6_: string = null;
    var _loc1_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(this._info.TemplateId);
    var _loc2_: ChatData = new ChatData();
    var _loc3_: string = LanguageMgr.GetTranslation("tank.view.caddy.awardsPoint");
    var _loc4_: string = LanguageMgr.GetTranslation("tank.view.caddy.awardsGong");
    var _loc5_: string = "<font color=\'#c64100\'>" + ChatFormats.creatBracketsTag("[" + this._info.name + "] ", ChatFormats.CLICK_USERNAME) + "</font>";
    if (CaddyModel.instance.type == CaddyModel.BEAD_TYPE) {
      if (int(_loc1_.Property2) == 1) {
        _loc6_ = LanguageMgr.GetTranslation("tank.view.award.Attack");
      }
      else if (int(_loc1_.Property2) == 2) {
        _loc6_ = LanguageMgr.GetTranslation("tank.view.award.Defense");
      }
      else {
        _loc6_ = LanguageMgr.GetTranslation("tank.view.award.Attribute");
      }
    }
    else {
      _loc6_ = CaddyModel.instance.AwardsBuff;
    }
    var _loc7_: string = ChatFormats.creatGoodTag("[" + _loc1_.Name + "]", ChatFormats.CLICK_GOODS, _loc1_.TemplateID, _loc1_.Quality, true, _loc2_);
    if (this._info.isLong) {
      _loc2_.htmlMessage = _loc3_ + _loc4_ + LanguageMgr.GetTranslation("tank.view.award.Player") + _loc5_ + _loc6_ + _loc7_ + "(" + this._info.zone + ")";
    }
    else {
      _loc2_.htmlMessage = _loc3_ + _loc4_ + _loc5_ + _loc6_ + _loc7_;
    }
    this.setChats(_loc2_);
  }

  setChats(param1: ChatData): void {
    var _loc2_: string = "";
    _loc2_ += Helpers.deCodeString(param1.htmlMessage);
    this._contentField.htmlText = "<a>" + _loc2_ + "</a>";
  }

  __onTextClicked(param1: TextEvent): void {
    var _loc4_: Point = null;
    var _loc6_: any[] = null;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: RegExp = null;
    var _loc10_: string = null;
    var _loc11_: any = null;
    var _loc12_: number = 0;
    var _loc13_: number = 0;
    var _loc14_: Point = null;
    var _loc15_: number = 0;
    var _loc16_: Rectangle = null;
    var _loc17_: Point = null;
    var _loc18_: ItemTemplateInfo = null;
    SoundManager.instance.play("008");
    var _loc2_: any = {};
    var _loc3_: any[] = param1.text.split("|");
    var _loc5_: number = 0;
    while (_loc5_ < _loc3_.length) {
      if (_loc3_[_loc5_].indexOf(":")) {
        _loc6_ = _loc3_[_loc5_].split(":");
        $dset(_loc2_, _loc6_[0], _loc6_[1]);
      }
      _loc5_++;
    }
    if (int(_loc2_.clicktype) == ChatFormats.CLICK_USERNAME) {
      _loc7_ = PlayerManager.Instance.Self.ZoneID;
      _loc8_ = this._info.zoneID;
      if (_loc8_ > 0 && _loc8_ != _loc7_) {
        ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("core.crossZone.PrivateChatToUnable"));
        return;
      }
      if (IMView.IS_SHOW_SUB) {
        this.dispatchEvent(new ChatEvent(ChatEvent.NICKNAME_CLICK_TO_OUTSIDE, _loc2_.tagname));
      }
      else if (IMController.Instance.isFriend(String(_loc2_.tagname))) {
        IMEManager.enable();
        ChatManager.Instance.output.functionEnabled = true;
        ChatManager.Instance.privateChatTo(_loc2_.tagname);
      }
      else {
        if (this._nameTip == null) {
          this._nameTip = ComponentFactory.Instance.creatCustomObject("chat.NamePanel");
        }
        _loc9_ = new RegExp(String(_loc2_.tagname), "g");
        _loc10_ = this._contentField.text;
        _loc11_ = _loc9_.exec(_loc10_);
        while (_loc11_ != null) {
          _loc12_ = int(_loc11_.index);
          _loc13_ = _loc12_ + String(_loc2_.tagname).length;
          _loc14_ = this._contentField.globalToLocal(new Point(StageReferance.stage.mouseX, StageReferance.stage.mouseY));
          _loc15_ = this._contentField.getCharIndexAtPoint(_loc14_.x, _loc14_.y);
          if (_loc15_ >= _loc12_ && _loc15_ <= _loc13_) {
            this._contentField.setSelection(_loc12_, _loc13_);
            _loc16_ = this._contentField.getCharBoundaries(_loc13_);
            _loc17_ = this._contentField.localToGlobal(new Point(_loc16_.x, _loc16_.y));
            this._nameTip.x = _loc17_.x + _loc16_.width;
            this._nameTip.y = _loc17_.y - this._nameTip.getHeight;
            break;
          }
          _loc11_ = _loc9_.exec(_loc10_);
        }
        ChatManager.Instance.privateChatTo(_loc2_.tagname);
        this._nameTip.playerName = String(_loc2_.tagname);
        this._nameTip.setVisible = true;
      }
    }
    else if (int(_loc2_.clicktype) == ChatFormats.CLICK_GOODS) {
      _loc4_ = this._contentField.localToGlobal(new Point(this._contentField.mouseX, this._contentField.mouseY));
      _loc18_ = ItemManager.Instance.getTemplateById(_loc2_.templeteIDorItemID);
      _loc18_.BindType = _loc2_.isBind == "true" ? int(int(0)) : int(int(1));
      this._showLinkGoodsInfo(_loc18_);
    }
  }

  getTemplateInfo(param1: number): InventoryItemInfo {
    param1 |= 0;
    var _loc2_: InventoryItemInfo = new InventoryItemInfo();
    _loc2_.TemplateID = param1;
    ItemManager.fill(_loc2_);
    return _loc2_;
  }

  _showLinkGoodsInfo(param1: ItemTemplateInfo): void {
    var _loc2_: Point = this._contentField.localToGlobal(new Point(this._contentField.mouseX, this._contentField.mouseY));
    var _loc3_: CaddyEvent = new CaddyEvent(AwardsItem.GOODSCLICK);
    _loc3_.itemTemplateInfo = param1;
    _loc3_.point = _loc2_;
    this.dispatchEvent(_loc3_);
  }

  set info(param1: AwardsInfo) {
    this._info = param1;
    this.createMessage();
  }

  get info(): AwardsInfo {
    return this._info;
  }

  get height(): number {
    return this._contentField.textHeight + 5;
  }

  dispose(): void {
    this.removeEvents();
    this._info = null;
    if (this._contentField) {
      ObjectUtils.disposeObject(this._contentField);
    }
    this._contentField = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(AwardsItem, "ddt.view.caddyII.reader.AwardsItem", {
  implements: [Disposeable],
  fields(this: AwardsItem) {
    this._contentField ??= null;
    this._info ??= null;
    this._nameTip ??= null;
  },
  describe: "a:info:ddt.view.caddyII.reader::AwardsInfo:readwrite;a:height:Number:readonly",
});
