// Gerado de `ddt/view/tips/PlayerThumbnailTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ITip } from "../../../com/pickgliss/ui/tip/ITip";
import { SimpleItem } from "../SimpleItem";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../utils/PositionUtils";
import { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { HeadFigure } from "../../../game/view/playerThumbnail/HeadFigure";
import { PlayerInfoViewControl } from "../../../bagAndInfo/info/PlayerInfoViewControl";
import { PlayerManager } from "../../manager/PlayerManager";
import { ChatManager } from "../../manager/ChatManager";
import { MessageTipManager } from "../../manager/MessageTipManager";
import { IMController } from "../../../im/IMController";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Image } from "../../../com/pickgliss/ui/image/Image";
import type { PlayerThumbnail } from "../../../game/view/playerThumbnail/PlayerThumbnail";
import type { Point } from "@ddt/flash/geom/Point";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class PlayerThumbnailTip extends Sprite {
  declare _bg: Image;
  declare _items: SimpleItem[];
  declare _playerTipDisplay: PlayerThumbnail;

  static readonly VIEW_INFO: number = 0;
  static readonly MAKE_FRIEND: number = 1;
  static readonly PRIVATE_CHAT: number = 2;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    var _loc1_: Point = null;
    var _loc3_: SimpleItem = null;
    _loc1_ = null;
    _loc3_ = null;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("game.playerThumbnailTipBg");
    this.addChild(this._bg);
    this._items = [];
    _loc1_ = PositionUtils.creatPoint("game.PlayerThumbnailTipItemPos");
    var _loc2_: number = 0;
    while (_loc2_ < 3) {
      _loc3_ = ComponentFactory.Instance.creatComponentByStylename("game.PlayerThumbnailTipItem");
      ($as(_loc3_.foreItems[0], FilterFrameText)).text = LanguageMgr.GetTranslation("game.PlayerThumbnailTipItemText_" + _loc2_.toString());
      _loc3_.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__onMouseOver"));
      _loc3_.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__onMouseOut"));
      _loc3_.addEventListener(MouseEvent.CLICK, $m(this, "__onMouseClick"));
      _loc3_.backItem.visible = false;
      _loc3_.buttonMode = true;
      _loc3_.x = _loc1_.x;
      _loc3_.y = _loc1_.y;
      _loc1_.y += _loc3_.height - 2;
      this._items.push(_loc3_);
      this.addChild(_loc3_);
      _loc2_++;
    }
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addStageEvent"));
    this.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__removeFromStage"));
  }

  set tipDisplay(param1: PlayerThumbnail) {
    this._playerTipDisplay = param1;
  }

  get tipDisplay(): PlayerThumbnail {
    return this._playerTipDisplay;
  }

  __addStageEvent(param1: Event): void {
    StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "__removeStageEvent"));
  }

  __removeStageEvent(param1: MouseEvent): void {
    if ($is(param1.target, HeadFigure)) {
      return;
    }
    StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__removeStageEvent"));
    param1.stopImmediatePropagation();
    param1.stopPropagation();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  __removeFromStage(param1: Event): void {
    this.dispatchEvent(new Event("playerThumbnailTipItemClick"));
  }

  __onMouseOver(param1: MouseEvent): void {
    var _loc2_: SimpleItem = $as(param1.currentTarget, SimpleItem);
    if (_loc2_ && _loc2_.backItem) {
      _loc2_.backItem.visible = true;
    }
  }

  __onMouseOut(param1: MouseEvent): void {
    var _loc2_: SimpleItem = $as(param1.currentTarget, SimpleItem);
    if (_loc2_ && _loc2_.backItem) {
      _loc2_.backItem.visible = false;
    }
  }

  __onMouseClick(param1: MouseEvent): void {
    var _loc4_: boolean = false;
    var _loc2_: SimpleItem = $as(param1.currentTarget, SimpleItem);
    var _loc3_: number = this._items.indexOf(_loc2_);
    switch (_loc3_) {
      case PlayerThumbnailTip.VIEW_INFO:
        PlayerInfoViewControl.view(this._playerTipDisplay.info, false);
        break;
      case PlayerThumbnailTip.MAKE_FRIEND:
        if (this._playerTipDisplay.info.ZoneID > 0 && this._playerTipDisplay.info.ZoneID != PlayerManager.Instance.Self.ZoneID) {
          ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("core.crossZone.AddFriendUnable"));
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("core.crossZone.AddFriendUnable"));
        }
        else {
          IMController.Instance.addFriend(this._playerTipDisplay.info.NickName);
        }
        break;
      case PlayerThumbnailTip.PRIVATE_CHAT:
        if (this._playerTipDisplay.info.ZoneID > 0 && this._playerTipDisplay.info.ZoneID != PlayerManager.Instance.Self.ZoneID) {
          ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("core.crossZone.PrivateChatToUnable"));
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("core.crossZone.PrivateChatToUnable"));
        }
        else {
          ChatManager.Instance.privateChatTo(this._playerTipDisplay.info.NickName);
          _loc4_ = true;
        }
    }
    StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__removeStageEvent"));
    if (this.parent) {
      this.parent.removeChild(this);
    }
    if (_loc4_) {
      ChatManager.Instance.setFocus();
    }
  }

  get tipData(): any {
    return null;
  }

  set tipData(param1: any) {
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    var _loc2_: SimpleItem = null;
    this._playerTipDisplay = null;
    ObjectUtils.disposeObject(this._bg);
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      _loc2_ = this._items[_loc1_];
      ObjectUtils.disposeObject(_loc2_);
      _loc2_ = null;
      _loc1_++;
    }
    this._items = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PlayerThumbnailTip, "ddt.view.tips.PlayerThumbnailTip", {
  implements: [Disposeable, ITip],
  fields(this: PlayerThumbnailTip) {
    this._bg ??= null;
    this._items ??= null;
    this._playerTipDisplay ??= null;
  },
  describe: "a:tipDisplay:game.view.playerThumbnail::PlayerThumbnail:readwrite;a:tipData:Object:readwrite",
});
