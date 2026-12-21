// Gerado de `im/LikeFriendListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { LikeFriendInfo } from "../ddt/data/player/LikeFriendInfo";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ScrollPanel } from "../com/pickgliss/ui/controls/ScrollPanel";
import { IMController } from "./IMController";
import { ListItemEvent } from "../com/pickgliss/events/ListItemEvent";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { RequestVairableCreater } from "../ddt/utils/RequestVairableCreater";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { LikeFriendAnalyzer } from "../ddt/data/analyze/LikeFriendAnalyzer";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { AlertManager } from "../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { IntPoint } from "../com/pickgliss/geom/IntPoint";
import type { ListPanel } from "../com/pickgliss/ui/controls/ListPanel";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class LikeFriendListView extends Sprite {
  declare _list: ListPanel;
  declare _likeFriendList: any[];
  declare _currentItem: LikeFriendInfo;
  declare _pos: number;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this._list = ComponentFactory.Instance.creatComponentByStylename("IM.LikeFriendListPanel");
    this._list.vScrollProxy = ScrollPanel.AUTO;
    this.addChild(this._list);
    this._list.list.updateListView();
    if (IMController.Instance.likeFriendList != null) {
      this._likeFriendList = IMController.Instance.likeFriendList;
      this.__updateList();
    }
    this.creatItemTempleteLoader();
  }

  initEvents(): void {
    this._list.list.addEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__itemClick"));
  }

  removeEvents(): void {
    this._list.list.removeEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__itemClick"));
  }

  creatItemTempleteLoader(): BaseLoader {
    var _loc1_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc1_, "selfid", PlayerManager.Instance.Self.ID);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("SameCityIMLoad.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingLikeFriendTemplateFailure");
    _loc2_.analyzer = new LikeFriendAnalyzer($m(this, "__loadComplete"));
    _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    LoaderManager.Instance.startLoad(_loc2_);
    return _loc2_;
  }

  __onLoadError(param1: LoaderEvent): void {
    var _loc2_: string = param1.loader.loadErrorMessage;
    if (param1.loader.analyzer) {
      if (param1.loader.analyzer.message != null) {
        _loc2_ = param1.loader.loadErrorMessage + "\n" + param1.loader.analyzer.message;
      }
    }
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), _loc2_, LanguageMgr.GetTranslation("tank.room.RoomIIView2.affirm"));
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  __onAlertResponse(param1: FrameEvent): void {
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  __loadComplete(param1: LikeFriendAnalyzer): void {
    this._likeFriendList = IMController.Instance.likeFriendList = param1.likeFriendList;
    this.__updateList();
  }

  __itemClick(param1: ListItemEvent): void {
    if (!this._currentItem) {
      this._currentItem = $as(param1.cellValue, LikeFriendInfo);
      this._currentItem.isSelected = true;
    }
    else if (this._currentItem != $as(param1.cellValue, LikeFriendInfo)) {
      this._currentItem.isSelected = false;
      this._currentItem = $as(param1.cellValue, LikeFriendInfo);
      this._currentItem.isSelected = true;
    }
    this._list.list.updateListView();
  }

  __updateList(): void {
    if (this._list == null) {
      return;
    }
    this._pos = this._list.list.viewPosition.y;
    this.update();
    var _loc1_: IntPoint = new IntPoint(0, this._pos);
    this._list.list.viewPosition = _loc1_;
  }

  update(): void {
    var _loc4_: LikeFriendInfo = null;
    var _loc1_: any[] = [];
    var _loc2_: any[] = [];
    var _loc3_: number = 0;
    while (_loc3_ < this._likeFriendList.length) {
      _loc4_ = this._likeFriendList[_loc3_];
      if (_loc4_.IsVIP) {
        _loc1_.push(_loc4_);
      }
      else {
        _loc2_.push(_loc4_);
      }
      _loc3_++;
    }
    _loc1_ = _loc1_.sortOn("Grade", Array.NUMERIC | Array.DESCENDING);
    _loc2_ = _loc2_.sortOn("Grade", Array.NUMERIC | Array.DESCENDING);
    this._likeFriendList = _loc1_.concat(_loc2_);
    this._list.vectorListModel.clear();
    this._list.vectorListModel.appendAll(this._likeFriendList);
    this._list.list.updateListView();
  }

  dispose(): void {
    this.removeEvents();
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    this._likeFriendList = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LikeFriendListView, "im.LikeFriendListView", {
  implements: [Disposeable],
  fields(this: LikeFriendListView) {
    this._list ??= null;
    this._likeFriendList ??= null;
    this._currentItem ??= null;
    this._pos ??= 0;
  },
});
