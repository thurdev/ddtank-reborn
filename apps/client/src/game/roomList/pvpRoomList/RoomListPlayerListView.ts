// Gerado de `roomList/pvpRoomList/RoomListPlayerListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, $pre, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { RoomListPlayerItem } from "./RoomListPlayerItem";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { CharactoryFactory } from "../../ddt/view/character/CharactoryFactory";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { ListItemEvent } from "../../com/pickgliss/events/ListItemEvent";
import { DictionaryEvent } from "../../road7th/data/DictionaryEvent";
import { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SelfInfo } from "../../ddt/data/player/SelfInfo";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { ICharacter } from "../../ddt/view/character/ICharacter";
import type { LevelIcon } from "../../ddt/view/common/LevelIcon";
import type { VipLevelIcon } from "../../ddt/view/common/VipLevelIcon";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ListPanel } from "../../com/pickgliss/ui/controls/ListPanel";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { MarriedIcon } from "../../ddt/view/common/MarriedIcon";
import type { BuffControl } from "../../ddt/view/buff/BuffControl";
import type { AcademyIcon } from "../../ddt/view/academyCommon/academyIcon/AcademyIcon";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { Point } from "@ddt/flash/geom/Point";

export class RoomListPlayerListView extends Sprite {
  declare _selfInfo: SelfInfo;
  declare _playerListBG: ScaleFrameImage;
  declare _player: ICharacter;
  declare _levelIcon: LevelIcon;
  declare _vipIcon: VipLevelIcon;
  declare _nickNameText: FilterFrameText;
  declare _consortiaNameText: FilterFrameText;
  declare _reputeText: FilterFrameText;
  declare _gesteText: FilterFrameText;
  declare _playerList: ListPanel;
  declare _data: DictionaryData;
  declare _currentItem: RoomListPlayerItem;
  declare _marriedIcon: MarriedIcon;
  declare _buff: BuffControl;
  declare _academyIcon: AcademyIcon;
  declare _vipName: GradientText;

  constructor(param1: DictionaryData) {
    var $pre__data: DictionaryData = null;
    $pre__data = param1;
    super(...$pre(new.target, { "_data": $pre__data }, []) as []);
    $init(this);
    this.init();
    this.initEvent();
  }

  set type(param1: number) {
    param1 |= 0;
    this._playerListBG.setFrame(param1);
  }

  init(): void {
    this._selfInfo = PlayerManager.Instance.Self;
    this._playerListBG = ComponentFactory.Instance.creat("roomList.pvpRoomList.playerListBG");
    this._playerListBG.setFrame(1);
    this.addChild(this._playerListBG);
    this._nickNameText = ComponentFactory.Instance.creat("roomList.pvpRoomList.nickNameText");
    this.addChild(this._nickNameText);
    this._vipName = PlayerManager.Instance.Self.getVipNameTxt(104);
    this._vipName.textSize = 16;
    this._vipName.x = this._nickNameText.x;
    this._vipName.y = this._nickNameText.y - 2;
    this.addChild(this._vipName);
    this._consortiaNameText = ComponentFactory.Instance.creat("roomList.pvpRoomList.consortiaNameText");
    this.addChild(this._consortiaNameText);
    this._reputeText = ComponentFactory.Instance.creat("roomList.pvpRoomList.reputeText");
    this.addChild(this._reputeText);
    this._gesteText = ComponentFactory.Instance.creat("roomList.pvpRoomList.gesteText");
    this.addChild(this._gesteText);
    this._nickNameText.text = this._selfInfo.NickName;
    if (this._selfInfo.IsVIP) {
      this._vipName.text = this._nickNameText.text;
      this._vipName.visible = true;
      this._nickNameText.visible = false;
    }
    else {
      this._vipName.visible = false;
      this._nickNameText.visible = true;
    }
    this._reputeText.text = String(this._selfInfo.Repute);
    this._gesteText.text = String(this._selfInfo.Offer);
    if (this._selfInfo.ConsortiaName == "") {
      this._consortiaNameText.text = "";
    }
    else {
      this._consortiaNameText.text = String("<" + this._selfInfo.ConsortiaName + ">");
    }
    if (this._consortiaNameText.text.substr(this._consortiaNameText.text.length - 1) == ".") {
      this._consortiaNameText.text += ">";
    }
    this._player = CharactoryFactory.createCharacter(this._selfInfo);
    this._player.show();
    this._player.setShowLight(true);
    var _loc1_: Point = ComponentFactory.Instance.creat("roomList.playerPos");
    this._player.x = _loc1_.x;
    this._player.y = _loc1_.y;
    this.addChild($as(this._player, DisplayObject));
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("roomList.levelIcon");
    this._levelIcon.setInfo(this._selfInfo.Grade, this._selfInfo.Repute, this._selfInfo.WinCount, this._selfInfo.TotalCount, this._selfInfo.FightPower, this._selfInfo.Offer, true, false);
    this.addChild(this._levelIcon);
    this._vipIcon = ComponentFactory.Instance.creatCustomObject("roomList.VipIcon");
    this._vipIcon.setInfo(this._selfInfo);
    this.addChild(this._vipIcon);
    if (!this._selfInfo.IsVIP) {
      this._vipIcon.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    }
    if (this._selfInfo.SpouseID > 0 && !this._marriedIcon) {
      this._marriedIcon = ComponentFactory.Instance.creatCustomObject("roomList.MarriedIcon");
      this._marriedIcon.tipData = { "nickName": this._selfInfo.SpouseName, "gender": this._selfInfo.Sex };
      this.addChild(this._marriedIcon);
    }
    this._academyIcon = ComponentFactory.Instance.creatCustomObject("roomList.roomListPlayerItem.AcademyIcon");
    this._academyIcon.tipData = this._selfInfo;
    this.addChild(this._academyIcon);
    this.updateIconPos();
    this._playerList = ComponentFactory.Instance.creatComponentByStylename("roomList.pvpRoomList.playerlistII");
    this.addChild(this._playerList);
    this._playerList.list.updateListView();
    this._playerList.list.addEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__itemClick"));
    this._buff = ComponentFactory.Instance.creatCustomObject("asset.roomList.buff");
    this.addChild(this._buff);
  }

  updateIconPos(): void {
    if (this._vipIcon) {
      if (this._marriedIcon) {
        this._marriedIcon.y = this._vipIcon.y + 37;
        this._academyIcon.y = this._marriedIcon.y + this._marriedIcon.height + 5;
      }
      else {
        this._academyIcon.y = this._vipIcon.y + this._vipIcon.height + 5;
      }
    }
    else if (!this._vipIcon) {
      if (this._marriedIcon) {
        this._marriedIcon.y = this._levelIcon.y + 37;
        this._academyIcon.y = this._marriedIcon.y + this._marriedIcon.height + 5;
      }
      else {
        this._academyIcon.y = this._levelIcon.y + this._levelIcon.height + 5;
      }
    }
  }

  initEvent(): void {
    this._data.addEventListener(DictionaryEvent.ADD, $m(this, "__addPlayer"));
    this._data.addEventListener(DictionaryEvent.REMOVE, $m(this, "__removePlayer"));
    this._data.addEventListener(DictionaryEvent.UPDATE, $m(this, "__updatePlayer"));
  }

  __updatePlayer(param1: DictionaryEvent): void {
    var _loc2_: PlayerInfo = $as(param1.data, PlayerInfo);
    this._playerList.vectorListModel.remove(_loc2_);
    this._playerList.vectorListModel.insertElementAt(_loc2_, this.getInsertIndex(_loc2_));
    this._playerList.list.updateListView();
    this.upSelfItem();
  }

  __addPlayer(param1: DictionaryEvent): void {
    var _loc2_: PlayerInfo = $as(param1.data, PlayerInfo);
    this._playerList.vectorListModel.insertElementAt(_loc2_, this.getInsertIndex(_loc2_));
    this.upSelfItem();
  }

  __removePlayer(param1: DictionaryEvent): void {
    var _loc2_: PlayerInfo = $as(param1.data, PlayerInfo);
    this._playerList.vectorListModel.remove(_loc2_);
    this.upSelfItem();
  }

  upSelfItem(): void {
    var _loc1_: PlayerInfo = this._data.get(PlayerManager.Instance.Self.ID);
    var _loc2_: number = this._playerList.vectorListModel.indexOf(_loc1_);
    if (_loc2_ == -1 || _loc2_ == 0) {
      return;
    }
    this._playerList.vectorListModel.removeAt(_loc2_);
    this._playerList.vectorListModel.append(_loc1_, 0);
  }

  __itemClick(param1: ListItemEvent): void {
    SoundManager.instance.play("008");
    if (!this._currentItem) {
      this._currentItem = $as(param1.cell, RoomListPlayerItem);
      this._currentItem.setListCellStatus(this._playerList.list, true, param1.index);
    }
    if (this._currentItem != $as(param1.cell, RoomListPlayerItem)) {
      this._currentItem.setListCellStatus(this._playerList.list, false, param1.index);
      this._currentItem = $as(param1.cell, RoomListPlayerItem);
      this._currentItem.setListCellStatus(this._playerList.list, true, param1.index);
    }
  }

  getInsertIndex(param1: PlayerInfo): number {
    var _loc2_: number = 0;
    var _loc4_: PlayerInfo = null;
    var _loc3_: any[] = this._playerList.vectorListModel.elements;
    if (_loc3_.length == 0) {
      return 0;
    }
    _loc2_ = 0;
    var _loc5_: number = _loc3_.length - 1;
    while (_loc5_ >= 0) {
      _loc4_ = $as(_loc3_[_loc5_], PlayerInfo);
      if (!(param1.IsVIP && !_loc4_.IsVIP)) {
        if (!param1.IsVIP && _loc4_.IsVIP) {
          return _loc5_ + 1;
        }
        if (param1.IsVIP == _loc4_.IsVIP) {
          if (param1.Grade <= _loc4_.Grade) {
            return _loc5_ + 1;
          }
          _loc2_ = _loc5_ - 1;
        }
      }
      _loc5_--;
    }
    return _loc2_ < 0 ? int(int(0)) : int(int(_loc2_));
  }

  dispose(): void {
    this._data.removeEventListener(DictionaryEvent.ADD, $m(this, "__addPlayer"));
    this._data.removeEventListener(DictionaryEvent.REMOVE, $m(this, "__removePlayer"));
    this._data.removeEventListener(DictionaryEvent.UPDATE, $m(this, "__updatePlayer"));
    this._playerListBG.dispose();
    this._playerListBG = null;
    this._player.dispose();
    this._player = null;
    this._levelIcon.dispose();
    this._levelIcon = null;
    if (this._vipIcon.filters) {
      this._vipIcon.filters = null;
    }
    this._vipIcon.dispose();
    this._vipIcon = null;
    this._nickNameText.dispose();
    this._nickNameText = null;
    this._consortiaNameText.dispose();
    this._consortiaNameText = null;
    this._reputeText.dispose();
    this._reputeText = null;
    this._gesteText.dispose();
    this._gesteText = null;
    this._playerList.vectorListModel.clear();
    this._playerList.dispose();
    this._playerList = null;
    if (this._marriedIcon && this._marriedIcon.parent) {
      this._marriedIcon.parent.removeChild(this._marriedIcon);
      this._marriedIcon.dispose();
      this._marriedIcon = null;
    }
    if (this._academyIcon) {
      this._academyIcon.dispose();
      this._academyIcon = null;
    }
    this._data = null;
    if (this._currentItem) {
      this._currentItem.dispose();
    }
    this._currentItem = null;
    this._buff.dispose();
    this._buff = null;
    if (this._vipName) {
      ObjectUtils.disposeObject(this._vipName);
    }
    this._vipName = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomListPlayerListView, "roomList.pvpRoomList.RoomListPlayerListView", {
  implements: [Disposeable],
  fields(this: RoomListPlayerListView) {
    this._selfInfo ??= null;
    this._playerListBG ??= null;
    this._player ??= null;
    this._levelIcon ??= null;
    this._vipIcon ??= null;
    this._nickNameText ??= null;
    this._consortiaNameText ??= null;
    this._reputeText ??= null;
    this._gesteText ??= null;
    this._playerList ??= null;
    this._data ??= null;
    this._currentItem ??= null;
    this._marriedIcon ??= null;
    this._buff ??= null;
    this._academyIcon ??= null;
    this._vipName ??= null;
  },
  describe: "a:type:int:writeonly",
});
