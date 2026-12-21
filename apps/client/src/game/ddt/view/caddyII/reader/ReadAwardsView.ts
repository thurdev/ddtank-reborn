// Gerado de `ddt/view/caddyII/reader/ReadAwardsView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { CaddyUpdate } from "./CaddyUpdate";
import { CardBoxTipPanel } from "../../tips/CardBoxTipPanel";
import { Point } from "@ddt/flash/geom/Point";
import { AwardsInfo } from "./AwardsInfo";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { SocketManager } from "../../../manager/SocketManager";
import { CrazyTankSocketEvent } from "../../../events/CrazyTankSocketEvent";
import { CaddyModel } from "../CaddyModel";
import { EquipType } from "../../../data/EquipType";
import { StageReferance } from "../../../../com/pickgliss/toplevel/StageReferance";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { AwardsItem } from "./AwardsItem";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { ScaleBitmapImage } from "../../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { VBox } from "../../../../com/pickgliss/ui/controls/container/VBox";
import type { ScrollPanel } from "../../../../com/pickgliss/ui/controls/ScrollPanel";
import type { GoodTip } from "../../tips/GoodTip";
import type { PackageIn } from "../../../../road7th/comm/PackageIn";
import type { Event } from "@ddt/flash/events/Event";
import type { CaddyEvent } from "../CaddyEvent";
import type { ItemTemplateInfo } from "../../../data/goods/ItemTemplateInfo";
import type { BaseTip } from "../../../../com/pickgliss/ui/tip/BaseTip";

export class ReadAwardsView extends Sprite {
  declare _bg1: Scale9CornerImage;
  declare _bg2: ScaleBitmapImage;
  declare _node: Bitmap;
  declare _list: VBox;
  declare _panel: ScrollPanel;
  declare _goodTip: GoodTip;
  declare _cardTip: CardBoxTipPanel;
  declare _goodTipPos: Point;
  declare _tipStageClickCount: number;
  declare _isMySelf: boolean;
  declare tempArr: AwardsInfo[];

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
    this.requestAwards();
  }

  initView(): void {
    this._bg1 = ComponentFactory.Instance.creatComponentByStylename("caddy.readAwardsBGI");
    this._bg2 = ComponentFactory.Instance.creatComponentByStylename("caddy.readAwardsBGII");
    this._node = ComponentFactory.Instance.creatBitmap("asset.caddy.AwardsNode");
    this._list = ComponentFactory.Instance.creatComponentByStylename("caddy.readVBox");
    this._panel = ComponentFactory.Instance.creatComponentByStylename("caddy.ReaderScrollpanel");
    this._panel.setView(this._list);
    this._panel.invalidateViewport();
    this.addChild(this._bg1);
    this.addChild(this._bg2);
    this.addChild(this._panel);
    this.addChild(this._node);
    this._goodTipPos = new Point();
    this._panel.invalidateViewport(true);
  }

  initEvents(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.CADDY_GET_AWARDS, $m(this, "_getAwards"));
    CaddyModel.instance.addEventListener(CaddyModel.AWARDS_CHANGE, $m(this, "_awardsChange"));
  }

  removeEvents(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.CADDY_GET_AWARDS, $m(this, "_getAwards"));
    CaddyModel.instance.removeEventListener(CaddyModel.AWARDS_CHANGE, $m(this, "_awardsChange"));
  }

  requestAwards(): void {
    SocketManager.Instance.out.sendRequestAwards(CaddyModel.instance.type + 2);
  }

  _getAwards(param1: CrazyTankSocketEvent): void {
    var _loc5_: AwardsInfo = null;
    var _loc2_: PackageIn = param1.pkg;
    this._isMySelf = _loc2_.readBoolean();
    var _loc3_: number = _loc2_.readInt();
    this.tempArr = [];
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      _loc5_ = new AwardsInfo();
      _loc5_.name = _loc2_.readUTF();
      _loc5_.TemplateId = _loc2_.readInt();
      _loc5_.zoneID = _loc2_.readInt();
      _loc5_.isLong = _loc2_.readBoolean();
      if (_loc5_.isLong) {
        _loc5_.zone = _loc2_.readUTF();
      }
      this.tempArr.push(_loc5_);
      _loc4_++;
    }
    if (this._isMySelf) {
      CaddyModel.instance.clearAwardsList();
    }
    CaddyModel.instance.addAwardsInfoByArr(this.tempArr);
  }

  removeListChildEvent(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._list.numChildren) {
      _loc1_++;
    }
  }

  _awardsChange(param1: Event): void {
    this.removeListChildEvent();
    this._list.disposeAllChildren();
    var _loc2_: number = 0;
    while (_loc2_ < CaddyModel.instance.awardsList.length) {
      this.addItem(CaddyModel.instance.awardsList[_loc2_]);
      _loc2_++;
    }
    this._panel.invalidateViewport(true);
    this._panel.vScrollbar.scrollValue = 0;
  }

  _showLinkGoodsInfo(param1: CaddyEvent): void {
    this._goodTipPos.x = param1.point.x;
    this._goodTipPos.y = param1.point.y;
    this.showLinkGoodsInfo(param1.itemTemplateInfo);
  }

  showLinkGoodsInfo(param1: ItemTemplateInfo, param2: number = 0): void {
    param2 >>>= 0;
    if (param1.CategoryID == EquipType.CARDBOX) {
      if (this._cardTip == null) {
        this._cardTip = new CardBoxTipPanel();
      }
      this._cardTip.tipData = param1;
      this.setTipPos(this._cardTip);
    }
    else {
      if (!this._goodTip) {
        this._goodTip = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTip");
      }
      this._goodTip.showTip(param1);
      this.setTipPos(this._goodTip);
    }
    this._tipStageClickCount = param2;
  }

  setTipPos(param1: BaseTip): void {
    param1.x = this._goodTipPos.x - param1.width;
    param1.y = this._goodTipPos.y - param1.height - 10;
    if (param1.y < 0) {
      param1.y = 10;
    }
    StageReferance.stage.addChild(param1);
    StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "__stageClickHandler"));
  }

  __stageClickHandler(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    param1.stopPropagation();
    if (this._tipStageClickCount > 0) {
      if (this._goodTip) {
        this._goodTip.parent.removeChild(this._goodTip);
      }
      if (this._cardTip) {
        this._cardTip.parent.removeChild(this._cardTip);
      }
      if (StageReferance.stage) {
        StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__stageClickHandler"));
      }
    }
    else {
      ++this._tipStageClickCount;
    }
  }

  addItem(param1: AwardsInfo): void {
    var _loc2_: AwardsItem = new AwardsItem();
    _loc2_.info = param1;
    _loc2_.addEventListener(AwardsItem.GOODSCLICK, $m(this, "_showLinkGoodsInfo"));
    this._list.addChild(_loc2_);
  }

  update(): void {
    if (!this._isMySelf) {
      CaddyModel.instance.addAwardsInfoByArr(this.tempArr);
      this._isMySelf = true;
    }
  }

  dispose(): void {
    this.removeListChildEvent();
    this.removeEvents();
    if (this._bg1) {
      ObjectUtils.disposeObject(this._bg1);
    }
    this._bg1 = null;
    if (this._bg2) {
      ObjectUtils.disposeObject(this._bg2);
    }
    this._bg2 = null;
    if (this._node) {
      ObjectUtils.disposeObject(this._node);
    }
    this._node = null;
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this._panel) {
      ObjectUtils.disposeObject(this._panel);
    }
    this._panel = null;
    this._goodTipPos = null;
    this.tempArr = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ReadAwardsView, "ddt.view.caddyII.reader.ReadAwardsView", {
  implements: [Disposeable, CaddyUpdate],
  fields(this: ReadAwardsView) {
    this._bg1 ??= null;
    this._bg2 ??= null;
    this._node ??= null;
    this._list ??= null;
    this._panel ??= null;
    this._goodTip ??= null;
    this._cardTip ??= null;
    this._goodTipPos ??= null;
    this._tipStageClickCount ??= 0;
    this._isMySelf ??= false;
    this.tempArr ??= null;
  },
});
