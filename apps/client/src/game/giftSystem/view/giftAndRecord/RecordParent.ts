// Gerado de `giftSystem/view/giftAndRecord/RecordParent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { RecordItem } from "../../element/RecordItem";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { PlayerInfo } from "../../../ddt/data/player/PlayerInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import type { RecordInfo } from "../../data/RecordInfo";

export class RecordParent extends Sprite {
  declare _playerInfo: PlayerInfo;
  declare _canClick: boolean;
  declare _noGift: Bitmap;
  declare _container: VBox;
  declare _panel: ScrollPanel;
  declare _itemArr: RecordItem[];

  static readonly RECEIVED: number = 0;
  static readonly SENDED: number = 1;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._itemArr = [];
    this._container = ComponentFactory.Instance.creatComponentByStylename("RecordParent.container");
    this._panel = ComponentFactory.Instance.creatComponentByStylename("RecordParent.Panel");
    this._panel.setView(this._container);
    this.addChild(this._panel);
  }

  set playerInfo(param1: PlayerInfo) {
    if (this._playerInfo == param1) {
      return;
    }
    this._playerInfo = param1;
    if (this._playerInfo.ID == PlayerManager.Instance.Self.ID) {
      this._canClick = true;
    }
  }

  setList(param1: RecordInfo, param2: number): void {
    param2 |= 0;
    this.clear();
    this._itemArr = [];
    switch (param2) {
      case RecordParent.RECEIVED:
        this.setReceived(param1);
        break;
      case RecordParent.SENDED:
        this.setSended(param1);
    }
  }

  setReceived(param1: RecordInfo): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: RecordItem = null;
    if (param1) {
      _loc2_ = param1.recordList.length;
      if (_loc2_ != 0) {
        _loc3_ = 0;
        while (_loc3_ < _loc2_) {
          _loc4_ = new RecordItem();
          _loc4_.setup(this._playerInfo);
          _loc4_.setItemInfoType(param1.recordList[_loc3_], RecordParent.RECEIVED);
          this._container.addChild(_loc4_);
          this._itemArr.push(_loc4_);
          _loc3_++;
        }
      }
    }
    this._panel.invalidateViewport();
  }

  setSended(param1: RecordInfo): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: RecordItem = null;
    if (param1) {
      _loc2_ = param1.recordList.length;
      if (_loc2_ == 0) {
        this._noGift = ComponentFactory.Instance.creatBitmap("asset.GiftRecord.noGift");
        this.addChild(this._noGift);
      }
      _loc3_ = 0;
      while (_loc3_ < _loc2_) {
        _loc4_ = new RecordItem();
        _loc4_.setup(this._playerInfo);
        _loc4_.setItemInfoType(param1.recordList[_loc3_], RecordParent.SENDED);
        this._container.addChild(_loc4_);
        this._itemArr.push(_loc4_);
        _loc3_++;
      }
    }
    this._panel.invalidateViewport();
  }

  clear(): void {
    if (this._noGift) {
      ObjectUtils.disposeObject(this._noGift);
    }
    this._noGift = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._itemArr.length) {
      if (this._itemArr[_loc1_]) {
        this._itemArr[_loc1_].dispose();
      }
      this._itemArr[_loc1_] = null;
      _loc1_++;
    }
    this._itemArr = null;
  }

  initEvent(): void {
  }

  removeEvent(): void {
  }

  dispose(): void {
    this.removeEvent();
    this.clear();
    if (this._container) {
      ObjectUtils.disposeObject(this._container);
    }
    this._container = null;
    if (this._panel) {
      ObjectUtils.disposeObject(this._panel);
    }
    this._panel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RecordParent, "giftSystem.view.giftAndRecord.RecordParent", {
  implements: [Disposeable],
  fields(this: RecordParent) {
    this._playerInfo ??= null;
    this._canClick = false;
    this._noGift ??= null;
    this._container ??= null;
    this._panel ??= null;
    this._itemArr ??= null;
  },
  describe: "a:playerInfo:ddt.data.player::PlayerInfo:writeonly",
});
