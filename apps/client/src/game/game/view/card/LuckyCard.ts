// Gerado de `game/view/card/LuckyCard.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { Point } from "@ddt/flash/geom/Point";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TweenLite } from "../../../com/greensock/TweenLite";
import { Quint } from "../../../com/greensock/easing/Quint";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { GameManager } from "../../GameManager";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { RoomManager } from "../../../room/RoomManager";
import { RoomInfo } from "../../../room/model/RoomInfo";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { VipController } from "../../../vip/VipController";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { ChatManager } from "../../../ddt/manager/ChatManager";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Player } from "../../model/Player";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../../com/pickgliss/ui/text/GradientText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import type { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";

export class LuckyCard extends Sprite {
  declare allowClick: boolean;
  declare msg: string;
  declare isPayed: boolean;
  declare _idx: number;
  declare _cardType: number;
  declare _luckyCardMc: MovieClip;
  declare _info: Player;
  declare _templateID: number;
  declare _count: number;
  declare _isVip: boolean;
  declare _nickName: FilterFrameText;
  declare _itemName: FilterFrameText;
  declare _vipNameTxt: GradientText;
  declare _itemCell: BagCell;
  declare _itemGoldTxt: Bitmap;
  declare _itemBitmap: Bitmap;
  declare _goldTxt: FilterFrameText;
  declare _overShape: Sprite;
  declare _overEffect: GlowFilter;
  declare _overEffectPoint: Point;
  declare _payAlert: BaseAlerFrame;

  static readonly AFTER_GAME_CARD: number = 0;
  static readonly WITHIN_GAME_CARD: number = 1;

  constructor(param1: number, param2: number) {
    param1 |= 0; param2 |= 0;
    super();
    $init(this);
    this._idx = param1;
    this._cardType = param2;
    this.init();
  }

  init(): void {
    this.buttonMode = true;
    this._overShape = new Sprite();
    this._overShape.graphics.lineStyle(1.8, 16777215);
    this._overShape.graphics.drawRoundRect(4, 2, 100, 148, 15, 15);
    this._overEffect = ComponentFactory.Instance.model.getSet("takeoutCard.LuckyCardOverFilter");
    this._overShape.filters = [this._overEffect];
    this._luckyCardMc = ComponentFactory.Instance.creat("asset.takeoutCard.LuckyCard");
    this._luckyCardMc.addEventListener(Event.ENTER_FRAME, $m(this, "__checkMovie"));
    this.addChild(this._luckyCardMc);
  }

  __checkMovie(param1: Event): void {
    if (this._luckyCardMc.numChildren == 5) {
      if (this._luckyCardMc.cardMc.totalFrames == 5) {
        this._luckyCardMc.removeEventListener(Event.ENTER_FRAME, $m(this, "__checkMovie"));
        this._luckyCardMc.cardMc.addFrameScript(this._luckyCardMc.cardMc.totalFrames - 1, $m(this, "showResult"));
      }
    }
  }

  set enabled(param1: boolean) {
    this.buttonMode = param1;
    if (param1) {
      this._overEffectPoint = new Point(this.y, this.y - 14);
      this.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
      this.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__onRollOver"));
      this.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__onRollOut"));
    }
    else {
      this.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
      this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__onRollOver"));
      this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__onRollOut"));
      this.__onRollOut();
    }
  }

  __onRollOver(param1: MouseEvent = null): void {
    if (!this._overEffectPoint) {
      return;
    }
    this.addChild(this._overShape);
    TweenLite.killTweensOf(this);
    TweenLite.to(this, 0.3, { "y": this._overEffectPoint.y, "ease": $m(Quint, "easeOut") });
  }

  __onRollOut(param1: MouseEvent = null): void {
    if (!this._overEffectPoint) {
      return;
    }
    if (this.contains(this._overShape)) {
      this.removeChild(this._overShape);
    }
    TweenLite.killTweensOf(this);
    TweenLite.to(this, 0.3, { "y": this._overEffectPoint.x, "ease": $m(Quint, "easeOut") });
  }

  __onClick(param1: MouseEvent): void {
    if (this.allowClick) {
      SoundManager.instance.play("008");
      if (this.isPayed) {
        if (GameManager.Instance.Current.selfGamePlayer.hasGardGet) {
          GameInSocketOut.sendPaymentTakeCard(this._idx);
          GameManager.Instance.Current.selfGamePlayer.hasGardGet = false;
          this.enabled = false;
        }
        else {
          this.payAlert();
        }
      }
      else {
        if (RoomManager.Instance.current.type == RoomInfo.FRESHMAN_ROOM) {
          GameInSocketOut.sendBossTakeOut(this._idx);
        }
        else if (this._cardType == LuckyCard.WITHIN_GAME_CARD) {
          GameInSocketOut.sendBossTakeOut(this._idx);
        }
        else {
          GameInSocketOut.sendGameTakeOut(this._idx);
        }
        this.enabled = false;
      }
    }
    else {
      MessageTipManager.getInstance().show(this.msg);
    }
  }

  payAlert(): void {
    var _loc1_: string = null;
    if (PlayerManager.Instance.Self.IsVIP) {
      _loc1_ = LanguageMgr.GetTranslation("tank.gameover.payConfirm.contentVip");
    }
    else {
      _loc1_ = LanguageMgr.GetTranslation("tank.gameover.payConfirm.contentCommon");
    }
    this._payAlert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.gameover.payConfirm.title"), _loc1_, LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
    if (this._payAlert.parent) {
      this._payAlert.parent.removeChild(this._payAlert);
    }
    LayerManager.Instance.addToLayer(this._payAlert, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
    this._payAlert.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this.__onRollOut();
  }

  onFrameResponse(param1: FrameEvent): void {
    this._payAlert.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      GameInSocketOut.sendPaymentTakeCard(this._idx);
      this.enabled = false;
    }
    ObjectUtils.disposeObject(this._payAlert);
    this._payAlert = null;
  }

  play(param1: Player, param2: number, param3: number, param4: boolean): void {
    param2 |= 0; param3 |= 0;
    this._info = param1;
    this._templateID = param2;
    this._count = param3;
    this._isVip = param4;
    if (!param1 || !this._info.isSelf) {
      this._luckyCardMc.lightFrame.visible = false;
      this._luckyCardMc.vipLightFrame.visible = false;
      this._luckyCardMc.starMc.visible = false;
    }
    SoundManager.instance.play("048");
    if (param4) {
      this.openVipCard();
    }
    else {
      this.openNormalCard();
    }
    this.enabled = false;
  }

  openNormalCard(): void {
    this._luckyCardMc["lightFrame"].gotoAndPlay(2);
    this._luckyCardMc["cardMc"].gotoAndPlay(2);
    this._luckyCardMc["vipLightFrame"].gotoAndStop(1);
    this._luckyCardMc["vipCardMc"].gotoAndStop(1);
    this._luckyCardMc["starMc"].gotoAndPlay(2);
  }

  openVipCard(): void {
    this._luckyCardMc["lightFrame"].gotoAndStop(1);
    this._luckyCardMc["cardMc"].gotoAndPlay(2);
    this._luckyCardMc["vipLightFrame"].gotoAndPlay(2);
    this._luckyCardMc["vipCardMc"].gotoAndPlay(2);
    this._luckyCardMc["starMc"].gotoAndPlay(2);
  }

  showResult(): void {
    var textFormat: TextFormat = null;
    var tempInfo: ItemTemplateInfo = null;
    try {
      this._luckyCardMc["cardMc"].stop();
      return;
    } catch (e: any) {
      return;
    } finally {
      if (this._info) {
        this._nickName = ComponentFactory.Instance.creatComponentByStylename("takeoutCard.PlayerItemNameTxt");
        this._nickName.text = !!Boolean(this._info.playerInfo) ? this._info.playerInfo.NickName : "";
        if (this._info.playerInfo && this._info.playerInfo.IsVIP) {
          this._vipNameTxt = VipController.instance.getVipNameTxt(90, this._info.playerInfo.typeVIP);
          this._vipNameTxt.x = this._nickName.x;
          this._vipNameTxt.y = this._nickName.y + 1;
          textFormat = new TextFormat();
          textFormat.align = "center";
          textFormat.bold = true;
          this._vipNameTxt.textField.defaultTextFormat = textFormat;
          this._vipNameTxt.text = this._nickName.text;
          this.addChild(this._vipNameTxt);
        }
        else {
          this.addChild(this._nickName);
        }
      }
      if (this._templateID > 0) {
        this._itemCell = new BagCell(0);
        this._itemCell.BGVisible = false;
        this._itemName = ComponentFactory.Instance.creatComponentByStylename("takeoutCard.CardItemNameTxt");
        tempInfo = ItemManager.Instance.getTemplateById(this._templateID);
        if (tempInfo && this._itemCell) {
          this._itemCell.info = tempInfo;
          this._itemName.text = tempInfo.Name;
          this._itemCell.x = 32;
          this._itemCell.y = 57;
          this._itemCell.mouseChildren = false;
          this._itemCell.mouseEnabled = false;
          if (this._itemName.numLines > 1) {
            this._itemName.y -= 9;
          }
          this.addChild(this._itemCell);
          this.addChild(this._itemName);
        }
      }
      else if (this._templateID == -100) {
        this._itemGoldTxt = ComponentFactory.Instance.creatBitmap("asset.takeoutCard.GoldTxt");
        this._itemBitmap = ComponentFactory.Instance.creatBitmap("asset.takeoutCard.GoldBitmap");
        this._goldTxt = ComponentFactory.Instance.creatComponentByStylename("takeoutCard.GoldTxt");
        this._goldTxt.text = this._count.toString();
        this.addChild(this._itemGoldTxt);
        this.addChild(this._itemBitmap);
        this.addChild(this._goldTxt);
        if (this._info && this._info.isSelf) {
          ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("tank.gameover.takecard.getgold", this._count));
        }
      }
      else if (this._templateID != -200) {
        if (this._templateID == -300) {}
      }
    }
  }

  dispose(): void {
    if (this._payAlert) {
      this._payAlert.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    }
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__onRollOver"));
    this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__onRollOut"));
    ObjectUtils.disposeObject(this._luckyCardMc);
    this._luckyCardMc = null;
    ObjectUtils.disposeObject(this._nickName);
    this._nickName = null;
    ObjectUtils.disposeObject(this._itemName);
    this._itemName = null;
    ObjectUtils.disposeObject(this._vipNameTxt);
    this._vipNameTxt = null;
    ObjectUtils.disposeObject(this._itemCell);
    this._itemCell = null;
    ObjectUtils.disposeObject(this._itemGoldTxt);
    this._itemGoldTxt = null;
    ObjectUtils.disposeObject(this._itemBitmap);
    this._itemBitmap = null;
    ObjectUtils.disposeObject(this._goldTxt);
    this._goldTxt = null;
    ObjectUtils.disposeObject(this._payAlert);
    this._payAlert = null;
    if (this._overShape && this._overShape.parent) {
      this._overShape.parent.removeChild(this._overShape);
    }
    this._overShape = null;
    this._overEffect = null;
    this._overEffectPoint = null;
    this._info = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LuckyCard, "game.view.card.LuckyCard", {
  implements: [Disposeable],
  fields(this: LuckyCard) {
    this.allowClick ??= false;
    this.msg ??= null;
    this.isPayed ??= false;
    this._idx ??= 0;
    this._cardType ??= 0;
    this._luckyCardMc ??= null;
    this._info ??= null;
    this._templateID ??= 0;
    this._count ??= 0;
    this._isVip ??= false;
    this._nickName ??= null;
    this._itemName ??= null;
    this._vipNameTxt ??= null;
    this._itemCell ??= null;
    this._itemGoldTxt ??= null;
    this._itemBitmap ??= null;
    this._goldTxt ??= null;
    this._overShape ??= null;
    this._overEffect ??= null;
    this._overEffectPoint ??= null;
    this._payAlert ??= null;
  },
  describe: "v:allowClick:Boolean;v:msg:String;v:isPayed:Boolean;a:enabled:Boolean:writeonly",
});
