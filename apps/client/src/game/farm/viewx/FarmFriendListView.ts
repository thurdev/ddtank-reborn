// Gerado de `farm/viewx/FarmFriendListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TweenLite } from "../../com/greensock/TweenLite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { FarmModelController } from "../FarmModelController";
import { FarmEvent } from "../event/FarmEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { DictionaryEvent } from "../../road7th/data/DictionaryEvent";
import { FriendListPlayer } from "../../ddt/data/player/FriendListPlayer";
import { FramFriendStateInfo } from "../modelx/FramFriendStateInfo";
import { VectorListModel } from "../../com/pickgliss/ui/controls/list/VectorListModel";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PetBagController } from "../../petsBag/controller/PetBagController";
import { PetFarmGuildeTaskType } from "../../petsBag/data/PetFarmGuildeTaskType";
import { ArrowType } from "../../trainer/data/ArrowType";
import { Sine } from "../../com/greensock/easing/Sine";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ListPanel } from "../../com/pickgliss/ui/controls/ListPanel";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Event } from "@ddt/flash/events/Event";
import type { FarmFriendListItem } from "./FarmFriendListItem";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class FarmFriendListView extends Sprite {
  declare _list: ListPanel;
  declare _switchAsset: ScaleFrameImage;
  declare isOpen: boolean;
  declare _listBG: ScaleBitmapImage;
  declare _listBound: ScaleBitmapImage;
  declare _switchTween: TweenLite;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this._listBG = ComponentFactory.Instance.creatComponentByStylename("farm.friendListBg");
    this.addChild(this._listBG);
    this._listBound = ComponentFactory.Instance.creatComponentByStylename("farm.friendListBound");
    this.addChild(this._listBound);
    this._switchAsset = ComponentFactory.Instance.creatComponentByStylename("farm.listSwitch");
    this._switchAsset.buttonMode = true;
    if (this.isOpen) {
      this._switchAsset.setFrame(1);
    }
    this.addChild(this._switchAsset);
    this._list = ComponentFactory.Instance.creat("asset.farm.farmFriendListPanel");
    this._list.vScrollProxy = ScrollPanel.AUTO;
    this.addChild(this._list);
    this._list.list.updateListView();
    this.switchView();
    this.update();
  }

  initEvent(): void {
    PlayerManager.Instance.addEventListener(PlayerManager.FRIENDLIST_COMPLETE, $m(this, "__friendlistHandler"));
    FarmModelController.instance.addEventListener(FarmEvent.FRIEND_INFO_READY, $m(this, "__infoReady"));
    FarmModelController.instance.addEventListener(FarmEvent.FRIENDLIST_UPDATESTOLEN, $m(this, "__updateFriendListStolen"));
    this._switchAsset.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    this._switchAsset.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this._switchAsset.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    PlayerManager.Instance.friendList.addEventListener(DictionaryEvent.REMOVE, $m(this, "__playerRemove"));
  }

  __playerRemove(param1: DictionaryEvent): void {
    var _loc2_: FriendListPlayer = $as(param1.data, FriendListPlayer);
    FarmModelController.instance.model.friendStateList.remove(_loc2_.ID);
    this.update();
  }

  __outHandler(param1: MouseEvent): void {
    this._switchAsset.filters = null;
  }

  __overHandler(param1: MouseEvent): void {
    this._switchAsset.filters = ComponentFactory.Instance.creatFilters("lightFilter");
  }

  __friendlistHandler(param1: Event): void {
    this.update();
  }

  __infoReady(param1: FarmEvent): void {
    this.update();
  }

  __updateFriendListStolen(param1: FarmEvent): void {
    var _loc3_: FarmFriendListItem = null;
    var _loc4_: FramFriendStateInfo = null;
    var _loc2_: FramFriendStateInfo = FarmModelController.instance.model.friendStateListStolenInfo.get(FarmModelController.instance.model.currentFarmerId);
    for (_loc3_ of $each(this._list.list.cell)) {
      if (_loc3_.info) {
        if (_loc3_.info.id == _loc2_.id) {
          _loc3_.setCellValue(_loc2_);
          break;
        }
      }
    }
    for (_loc4_ of $each(($as(this._list.list.model, VectorListModel)).elements)) {
      if (_loc4_.id == _loc2_.id) {
        _loc4_.landStateVec = _loc2_.landStateVec;
        break;
      }
    }
  }

  __onClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.switchView();
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK6)) {
      PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.OPEN_IM);
    }
  }

  switchView(): void {
    var _loc1_: number = !!this.isOpen ? int(int(2)) : int(int(1));
    this._switchAsset.setFrame(_loc1_);
    if (this.isOpen) {
      this._switchTween = null;
      this._switchTween = TweenLite.to(this, 0.5, { "x": 952, "ease": $m(Sine, "easeInOut") });
    }
    else {
      FarmModelController.instance.updateSetupFriendListLoader();
      this._switchTween = null;
      this._switchTween = TweenLite.to(this, 0.5, { "x": 773, "ease": $m(Sine, "easeInOut") });
    }
    this.isOpen = _loc1_ == 1 ? Boolean(Boolean(true)) : Boolean(Boolean(false));
  }

  update(): void {
    var _loc1_: FramFriendStateInfo = null;
    var _loc2_: PlayerInfo = null;
    this._list.vectorListModel.clear();
    for (_loc1_ of $each(FarmModelController.instance.model.friendStateList)) {
      _loc2_ = _loc1_.playerinfo;
      if (_loc2_) {
        this._list.vectorListModel.insertElementAt(_loc1_, this.getInsertIndex(_loc2_));
      }
    }
    this._list.list.updateListView();
  }

  getInsertIndex(param1: PlayerInfo): number {
    var _loc4_: PlayerInfo = null;
    var _loc2_: number = 0;
    var _loc3_: any[] = this._list.vectorListModel.elements;
    if (_loc3_.length == 0) {
      return 0;
    }
    for (var _loc5_: number = _loc3_.length - 1; _loc5_ >= 0; ) {
      _loc4_ = ($as(_loc3_[_loc5_], FramFriendStateInfo)).playerinfo;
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

  removeEvent(): void {
    PlayerManager.Instance.removeEventListener(PlayerManager.FRIENDLIST_COMPLETE, $m(this, "__friendlistHandler"));
    FarmModelController.instance.removeEventListener(FarmEvent.FRIEND_INFO_READY, $m(this, "__infoReady"));
    FarmModelController.instance.removeEventListener(FarmEvent.FRIENDLIST_UPDATESTOLEN, $m(this, "__updateFriendListStolen"));
    this._switchAsset.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    this._switchAsset.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this._switchAsset.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    PlayerManager.Instance.friendList.removeEventListener(DictionaryEvent.REMOVE, $m(this, "__playerRemove"));
  }

  dispose(): void {
    this.removeEvent();
    if (this._switchTween) {
      this._switchTween.kill();
    }
    this._switchTween = null;
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this._switchAsset) {
      ObjectUtils.disposeObject(this._switchAsset);
    }
    this._switchAsset = null;
    if (this._listBG) {
      ObjectUtils.disposeObject(this._listBG);
    }
    this._listBG = null;
    if (this._listBound) {
      ObjectUtils.disposeObject(this._listBound);
    }
    this._listBound = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FarmFriendListView, "farm.viewx.FarmFriendListView", {
  implements: [Disposeable],
  fields(this: FarmFriendListView) {
    this._list ??= null;
    this._switchAsset ??= null;
    this.isOpen = true;
    this._listBG ??= null;
    this._listBound ??= null;
    this._switchTween ??= null;
  },
});
