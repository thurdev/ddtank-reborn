// Gerado de `giftSystem/element/RecordItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ShopItemCell } from "../../shop/view/ShopItemCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { CellFactory } from "../../bagAndInfo/cell/CellFactory";
import { RecordParent } from "../view/giftAndRecord/RecordParent";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { GiftController } from "../GiftController";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { RebackMenu } from "./RebackMenu";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { RecordItemInfo } from "../data/RecordItemInfo";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";

export class RecordItem extends Sprite {
  declare _playerInfo: PlayerInfo;
  declare _info: RecordItemInfo;
  declare _headTxt: FilterFrameText;
  declare _giftNameTxt: FilterFrameText;
  declare _giftCountTxt: FilterFrameText;
  declare _playerName: FilterFrameText;
  declare _itemCell: ShopItemCell;
  declare _clickSp: Sprite;
  declare _nameAction: boolean;
  declare _showed: boolean;

  static THISHEIGHT: number = 52;

  constructor() {
    super();
    $init(this);
  }

  setup(param1: PlayerInfo): void {
    this.initView();
    this._playerInfo = param1;
  }

  initView(): void {
    this._headTxt = ComponentFactory.Instance.creatComponentByStylename("RecordItem.headTxt");
    this._giftNameTxt = ComponentFactory.Instance.creatComponentByStylename("RecordItem.giftNameTxt");
    this._giftCountTxt = ComponentFactory.Instance.creatComponentByStylename("RecordItem.giftCountTxt");
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 50, 50);
    _loc1_.graphics.endFill();
    this._itemCell = $as(CellFactory.instance.createShopItemCell(_loc1_, null, true, true), ShopItemCell);
    this._itemCell.cellSize = 46;
    this.addChild(this._headTxt);
    this.addChild(this._giftNameTxt);
    this.addChild(this._giftCountTxt);
    this.addChild(this._itemCell);
  }

  setItemInfoType(param1: RecordItemInfo, param2: number): void {
    param2 |= 0;
    if (this._info == param1 || param1 == null) {
      return;
    }
    this._info = param1;
    var _loc3_: ShopItemInfo = this._info.info;
    if (_loc3_ == null) {
      return;
    }
    this._itemCell.info = _loc3_.TemplateInfo;
    switch (param2) {
      case RecordParent.RECEIVED:
        this.upReceivedItemView();
        break;
      case RecordParent.SENDED:
        this.upSendedItemView();
    }
  }

  upReceivedItemView(): void {
    this._headTxt.text = LanguageMgr.GetTranslation("ddt.giftSystem.RecordItem.receivedHeadTxt");
    this._giftNameTxt.text = LanguageMgr.GetTranslation("ddt.giftSystem.RecordItem.receivedGiftName", this._info.info.TemplateInfo.Name);
    this._giftCountTxt.text = LanguageMgr.GetTranslation("ddt.giftSystem.RecordItem.giftCount", this._info.count);
    this._playerName = ComponentFactory.Instance.creatComponentByStylename("RecordItem.receiverTxt");
    this.addChild(this._playerName);
    this._playerName.text = this._info.name;
    if (GiftController.Instance.canActive && this._info.playerID != 0 && !GiftController.Instance.inChurch) {
      this._clickSp = new Sprite();
      this._clickSp.graphics.beginFill(16711680, 0);
      this._clickSp.graphics.drawRect(0, 0, this._playerName.textWidth, this._playerName.textHeight);
      this._clickSp.graphics.endFill();
      this.addChild(this._clickSp);
      this._clickSp.buttonMode = true;
      this._clickSp.y = this._playerName.y;
      this._clickSp.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    }
    this.upPos();
  }

  upSendedItemView(): void {
    this._headTxt.text = LanguageMgr.GetTranslation("ddt.giftSystem.RecordItem.sendedHeadTxt");
    this._giftNameTxt.text = this._info.info.TemplateInfo.Name;
    this._giftCountTxt.text = LanguageMgr.GetTranslation("ddt.giftSystem.RecordItem.giftCount", this._info.count);
    this._playerName = ComponentFactory.Instance.creatComponentByStylename("RecordItem.senderTxt");
    this.addChild(this._playerName);
    this._playerName.text = this._info.name;
    this.upPos();
  }

  upPos(): void {
    this._playerName.x = this._headTxt.x + this._headTxt.textWidth + 4;
    if (this._clickSp) {
      this._clickSp.x = this._playerName.x;
    }
    this._giftNameTxt.x = this._playerName.x + this._playerName.textWidth + 4;
    this._itemCell.x = this._giftNameTxt.x + this._giftNameTxt.textWidth;
    this._giftCountTxt.x = this._itemCell.x + this._itemCell.width + 4;
  }

  __clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    RebackMenu.Instance.show(this._info, StageReferance.stage.mouseX, StageReferance.stage.mouseY);
  }

  get height(): number {
    return RecordItem.THISHEIGHT;
  }

  dispose(): void {
    if (GiftController.Instance.canActive && this._playerName) {
      this._playerName.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    }
    this._info = null;
    if (this._headTxt) {
      ObjectUtils.disposeObject(this._headTxt);
    }
    this._headTxt = null;
    if (this._giftNameTxt) {
      ObjectUtils.disposeObject(this._giftNameTxt);
    }
    this._giftNameTxt = null;
    if (this._giftCountTxt) {
      ObjectUtils.disposeObject(this._giftCountTxt);
    }
    this._giftCountTxt = null;
    if (this._playerName) {
      ObjectUtils.disposeObject(this._playerName);
    }
    this._playerName = null;
    if (this._itemCell) {
      ObjectUtils.disposeObject(this._itemCell);
    }
    this._itemCell = null;
    if (this._clickSp) {
      ObjectUtils.disposeObject(this._clickSp);
    }
    this._clickSp = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(RecordItem, "giftSystem.element.RecordItem", {
  implements: [Disposeable],
  fields(this: RecordItem) {
    this._playerInfo ??= null;
    this._info ??= null;
    this._headTxt ??= null;
    this._giftNameTxt ??= null;
    this._giftCountTxt ??= null;
    this._playerName ??= null;
    this._itemCell ??= null;
    this._clickSp ??= null;
    this._nameAction ??= false;
    this._showed = false;
  },
  describe: "a:height:Number:readonly",
});
