// Gerado de `surpriseRoulette/view/SurpriseRouletteView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SurpriseRouletteTurn } from "../manager/SurpriseRouletteTurn";
import { SimpleTileList } from "../../com/pickgliss/ui/controls/container/SimpleTileList";
import { SurpriseRouletteCell } from "./SurpriseRouletteCell";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { BoxGoodsTempInfo } from "../../ddt/data/box/BoxGoodsTempInfo";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { RouletteManager } from "../../ddt/manager/RouletteManager";
import { RouletteEvent } from "../../ddt/view/roulette/RouletteEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { setTimeout } from "@ddt/flash/utils/functions";
import { MovieClipWrapper } from "../../road7th/utils/MovieClipWrapper";
import { EquipType } from "../../ddt/data/EquipType";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ItemManager } from "../../ddt/manager/ItemManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { Point } from "@ddt/flash/geom/Point";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { Event } from "@ddt/flash/events/Event";

export class SurpriseRouletteView extends Sprite {
  declare _turnControl: SurpriseRouletteTurn;
  declare _bg: Bitmap;
  declare _bg1: Bitmap;
  declare _btnBuy: BaseButton;
  declare _btnStart: BaseButton;
  declare _btnClose: BaseButton;
  declare _tileSelected: SimpleTileList;
  declare _txtKeyCount: FilterFrameText;
  declare _txtNeedKey: FilterFrameText;
  declare _mcGreen: MovieClip;
  declare _mcBig: MovieClip;
  declare _pos: any[];
  declare _turnCount: number;
  declare _keyCount: number;
  declare _needKeyCount: any[];
  declare _isTurn: boolean;
  declare _canClose: boolean;
  declare _selectedItemType: number;
  declare _turnSlectedNumber: number;
  declare _selectedCount: number;
  declare _list: SurpriseRouletteCell[];
  declare _selectedList: SurpriseRouletteCell[];
  declare _tidList: any[];
  declare _selectedGoodsInfo: InventoryItemInfo;
  declare _musicVolumn: number;

  static readonly GLINT_ALL_GOODSTYPE: number = 5;
  static readonly MAX_SELECTED: number = 8;
  static readonly NUM: number = 18;
  static readonly GLINT_ONE_TIME: number = 3000;

  constructor(param1: any[]) {
    super();
    $init(this);
    this._tidList = param1;
    this.init();
    this.initEvent();
  }

  get turnCount(): number {
    return this._turnCount;
  }

  set turnCount(param1: number) {
    param1 |= 0;
    this._turnCount = param1;
    this._txtNeedKey.text = this.needKeyCount.toString();
  }

  set keyCount(param1: number) {
    param1 |= 0;
    this._keyCount = param1;
    this._txtKeyCount.text = this._keyCount.toString();
  }

  get keyCount(): number {
    return this._keyCount;
  }

  get needKeyCount(): number {
    return int(this._needKeyCount[this.turnCount]);
  }

  get isTurn(): boolean {
    return this._isTurn;
  }

  set isTurn(param1: boolean) {
    this._isTurn = param1;
    if (param1) {
      this._btnStart.enable = false;
      this._btnBuy.enable = false;
    }
    else {
      this._btnStart.enable = true;
      this._btnBuy.enable = true;
    }
  }

  set turnSlectedNumber(param1: number) {
    param1 |= 0;
    this._turnSlectedNumber = param1;
  }

  get turnSlectedNumber(): number {
    return this._turnSlectedNumber;
  }

  get canClose(): boolean {
    return this._canClose;
  }

  init(): void {
    var _loc7_: SurpriseRouletteCell = null;
    var _loc3_: Rectangle = null;
    var _loc5_: Point = null;
    var _loc6_: Bitmap = null;
    _loc7_ = null;
    var _loc8_: BoxGoodsTempInfo = null;
    var _loc9_: InventoryItemInfo = null;
    var _loc10_: Bitmap = null;
    var _loc11_: SurpriseRouletteCell = null;
    this._musicVolumn = SharedManager.Instance.musicVolumn;
    SharedManager.Instance.musicVolumn = 0;
    SharedManager.Instance.changed();
    this._turnControl = new SurpriseRouletteTurn();
    this._pos = [];
    this._canClose = true;
    this._needKeyCount = [0, 2, 3, 4, 5, 6, 7, 8, 0];
    this._list = [];
    this._selectedList = [];
    var _loc1_: number = 0;
    while (_loc1_ < SurpriseRouletteView.NUM) {
      _loc5_ = ComponentFactory.Instance.creatCustomObject("surpriseRoulette.pos" + _loc1_);
      this._pos.push(_loc5_);
      _loc1_++;
    }
    this._bg = ComponentFactory.Instance.creatBitmap("asset.awardSystem.surpriseRoulette.bg");
    this._mcGreen = ClassUtils.CreatInstance("asset.awardSystem.surpriseRoulette.green");
    this._mcGreen.stop();
    PositionUtils.setPos(this._mcGreen, "surpriseRoulette.posGreen");
    this._bg1 = ComponentFactory.Instance.creatBitmap("asset.awardSystem.surpriseRoulette.bg1");
    this._btnStart = ComponentFactory.Instance.creatComponentByStylename("surpriseRoulette.start");
    this._btnBuy = ComponentFactory.Instance.creatComponentByStylename("surpriseRoulette.buy");
    this._btnClose = ComponentFactory.Instance.creatComponentByStylename("surpriseRoulette.close");
    this._txtKeyCount = ComponentFactory.Instance.creatComponentByStylename("surpriseRoulette.txtKeyCount");
    this._txtNeedKey = ComponentFactory.Instance.creatComponentByStylename("surpriseRoulette.txtNeedKey");
    this._mcBig = ClassUtils.CreatInstance("asset.awardSystem.surpriseRoulette.mcBig");
    this._mcBig.gotoAndStop(1);
    this._mcBig.mouseEnabled = false;
    this._mcBig.mouseChildren = false;
    PositionUtils.setPos(this._mcBig, "surpriseRoulette.posBig");
    this.addChild(this._bg);
    this.addChild(this._mcGreen);
    this.addChild(this._bg1);
    this.addChild(this._btnStart);
    this.addChild(this._btnBuy);
    this.addChild(this._btnClose);
    this.addChild(this._txtKeyCount);
    this.addChild(this._txtNeedKey);
    var _loc2_: number = 0;
    while (_loc2_ < SurpriseRouletteView.NUM) {
      _loc6_ = ComponentFactory.Instance.creatBitmap("asset.awardSystem.surpriseRoulette.cellBg");
      _loc7_ = new SurpriseRouletteCell(_loc6_, -19, 1);
      _loc7_.x = Number(this._pos[_loc2_].x);
      _loc7_.y = Number(this._pos[_loc2_].y);
      this.addChild(_loc7_);
      _loc8_ = $as(this._tidList[_loc2_], BoxGoodsTempInfo);
      _loc9_ = $as(this.getTemplateInfo(_loc8_.TemplateId), InventoryItemInfo);
      _loc9_.IsBinds = _loc8_.IsBind;
      _loc9_.ValidDate = _loc8_.ItemValid;
      _loc9_.IsJudge = true;
      _loc7_.info = _loc9_;
      _loc7_.count = _loc8_.ItemCount;
      this._list.push(_loc7_);
      _loc2_++;
    }
    _loc3_ = ComponentFactory.Instance.creatCustomObject("surpriseRoulette.rect");
    this._tileSelected = new SimpleTileList(4);
    this._tileSelected.hSpace = _loc3_.width;
    this._tileSelected.vSpace = _loc3_.height;
    this._tileSelected.x = _loc3_.x;
    this._tileSelected.y = _loc3_.y;
    var _loc4_: number = 0;
    while (_loc4_ < SurpriseRouletteView.MAX_SELECTED) {
      _loc10_ = ComponentFactory.Instance.creatBitmap("asset.awardSystem.surpriseRoulette.selectedCellBg");
      _loc11_ = new SurpriseRouletteCell(_loc10_, -19, 1);
      _loc11_.count = 0;
      this._tileSelected.addChild(_loc11_);
      this._selectedList.push(_loc11_);
      _loc4_++;
    }
    this.addChild(this._tileSelected);
    this.turnCount = 0;
  }

  initEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LOTTERY_GET_ITEM, $m(this, "__getItem"));
    RouletteManager.instance.addEventListener(RouletteEvent.ROULETTE_KEYCOUNT_UPDATE, $m(this, "__keyUpdate"));
    this._turnControl.addEventListener(SurpriseRouletteTurn.COMPLETE, $m(this, "__turnComplete"));
    this._btnStart.addEventListener(MouseEvent.CLICK, $m(this, "_startClick"));
    this._btnBuy.addEventListener(MouseEvent.CLICK, $m(this, "_buyClick"));
    this._btnClose.addEventListener(MouseEvent.CLICK, $m(this, "_closeClick"));
  }

  removeEvent(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.LOTTERY_GET_ITEM, $m(this, "__getItem"));
    RouletteManager.instance.removeEventListener(RouletteEvent.ROULETTE_KEYCOUNT_UPDATE, $m(this, "__keyUpdate"));
    this._turnControl.removeEventListener(SurpriseRouletteTurn.COMPLETE, $m(this, "__turnComplete"));
    this._btnStart.removeEventListener(MouseEvent.CLICK, $m(this, "_startClick"));
    this._btnBuy.removeEventListener(MouseEvent.CLICK, $m(this, "_buyClick"));
    this._btnClose.removeEventListener(MouseEvent.CLICK, $m(this, "_closeClick"));
  }

  __getItem(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: boolean = _loc2_.readBoolean();
    var _loc4_: number = _loc2_.readInt();
    var _loc5_: number = _loc2_.readInt();
    this._selectedGoodsInfo = $as(this.getTemplateInfo(_loc4_), InventoryItemInfo);
    this._selectedGoodsInfo.StrengthenLevel = _loc2_.readInt();
    this._selectedGoodsInfo.AttackCompose = _loc2_.readInt();
    this._selectedGoodsInfo.DefendCompose = _loc2_.readInt();
    this._selectedGoodsInfo.LuckCompose = _loc2_.readInt();
    this._selectedGoodsInfo.AgilityCompose = _loc2_.readInt();
    this._selectedGoodsInfo.IsBinds = _loc2_.readBoolean();
    this._selectedGoodsInfo.ValidDate = _loc2_.readInt();
    this._selectedCount = _loc2_.readByte();
    this._selectedGoodsInfo.IsJudge = true;
    this._selectedItemType = _loc5_;
    this.turnSlectedNumber = this._findCellByItemID(_loc4_, this._selectedCount, this._selectedGoodsInfo.ValidDate, this._selectedGoodsInfo.IsBinds);
    if (this.turnSlectedNumber == -1) {
      this.isTurn = false;
    }
    else {
      this._turnControl.turnPlate(this._list, this.turnSlectedNumber);
      this._canClose = false;
    }
  }

  __keyUpdate(param1: RouletteEvent): void {
    this.keyCount = param1.keyCount;
  }

  __turnComplete(param1: Event): void {
    SoundManager.instance.play("126");
    this._mcGreen.stop();
    this.addChild(this._mcBig);
    this._mcBig.play();
    setTimeout($m(this, "updateTurnList"), SurpriseRouletteView.GLINT_ONE_TIME);
  }

  updateTurnList(): void {
    var _loc1_: MovieClip = null;
    _loc1_ = null;
    if (this._mcBig.parent) {
      this.removeChild(this._mcBig);
      this._mcBig.gotoAndStop(1);
    }
    _loc1_ = ClassUtils.CreatInstance("asset.awardSystem.surpriseRoulette.mcGetItem");
    _loc1_.x = this._tileSelected.x + this._selectedList[this.turnCount].x;
    _loc1_.y = this._tileSelected.y + this._selectedList[this.turnCount].y;
    var _loc2_: MovieClipWrapper = new MovieClipWrapper(_loc1_, true, true);
    this.addChild(_loc2_.movie);
    this._moveToSelctView();
    SoundManager.instance.play("125");
    this._canClose = true;
    ++this.turnCount;
    if (this._selectedItemType >= SurpriseRouletteView.GLINT_ALL_GOODSTYPE) {
      SoundManager.instance.play("063");
    }
    this.isTurn = this.turnCount >= SurpriseRouletteView.MAX_SELECTED ? Boolean(Boolean(true)) : Boolean(Boolean(false));
  }

  _moveToSelctView(): void {
    var _loc1_: Bitmap = null;
    _loc1_ = ComponentFactory.Instance.creat("asset.awardSystem.roulette.StopAsset");
    _loc1_.width = _loc1_.height = this._list[this.turnSlectedNumber].width;
    _loc1_.smoothing = true;
    _loc1_.x = this._list[this.turnSlectedNumber].x - this._list[this.turnSlectedNumber].width / 2;
    _loc1_.y = this._list[this.turnSlectedNumber].y - this._list[this.turnSlectedNumber].width / 2;
    this.addChild(_loc1_);
    this._list[this.turnSlectedNumber].visible = false;
    var _loc2_: SurpriseRouletteCell = $as(this._list.splice(this.turnSlectedNumber, 1)[0], SurpriseRouletteCell);
    if (this.turnCount < SurpriseRouletteView.MAX_SELECTED) {
      this._selectedList[this.turnCount].info = this._selectedGoodsInfo;
      this._selectedList[this.turnCount].count = this._selectedCount;
      _loc2_.dispose();
    }
  }

  _startClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!this.isTurn) {
      if (this.needKeyCount <= this.keyCount) {
        this.isTurn = true;
        SocketManager.Instance.out.sendStartTurn();
        this._mcGreen.play();
      }
      else {
        RouletteManager.instance.showBuyRouletteKey(this._needKeyCount[this.turnCount], EquipType.SURPRISE_ROULETTE_KEY);
      }
    }
  }

  _buyClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: number = this._needKeyCount[this.turnCount] == 0 ? int(int(1)) : int(int(this._needKeyCount[this.turnCount]));
    RouletteManager.instance.showBuyRouletteKey(_loc2_, EquipType.SURPRISE_ROULETTE_KEY);
  }

  _closeClick(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (!this._canClose && this._turnCount < SurpriseRouletteView.MAX_SELECTED) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.surpriseRoulette.quit"));
    }
    else {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.surpriseRoulette.close"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    }
  }

  _response(param1: FrameEvent): void {
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    ObjectUtils.disposeObject(param1.target);
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.dispose();
    }
  }

  getTemplateInfo(param1: number): InventoryItemInfo {
    param1 |= 0;
    var _loc2_: InventoryItemInfo = new InventoryItemInfo();
    _loc2_.TemplateID = param1;
    ItemManager.fill(_loc2_);
    return _loc2_;
  }

  _findCellByItemID(param1: number, param2: number, param3: number, param4: boolean): number {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc5_: number = 0;
    while (_loc5_ < this._list.length) {
      if (this._list[_loc5_].info.TemplateID == param1 && this._list[_loc5_].count == param2 && ($as(this._list[_loc5_].info, InventoryItemInfo)).ValidDate == param3 && ($as(this._list[_loc5_].info, InventoryItemInfo)).IsBinds == param4) {
        return _loc5_;
      }
      _loc5_++;
    }
    return -1;
  }

  _findSelectedGoodsNumberInTemplateIDList(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = 0;
    while (_loc3_ < this._tidList.length) {
      if (this._tidList[_loc3_].TemplateId == param1 && this._tidList[_loc3_].ItemCount == param2) {
        return _loc3_;
      }
      _loc3_++;
    }
    return -1;
  }

  dispose(): void {
    SharedManager.Instance.musicVolumn = this._musicVolumn;
    SharedManager.Instance.changed();
    SocketManager.Instance.out.sendFinishRoulette();
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    if (this._turnControl) {
      this._turnControl.dispose();
      this._turnControl = null;
    }
    this._bg = null;
    this._bg1 = null;
    this._btnStart = null;
    this._btnBuy = null;
    this._btnClose = null;
    this._txtKeyCount = null;
    this._txtNeedKey = null;
    this._pos = null;
    this._needKeyCount = null;
    this._mcBig = null;
    this._mcGreen = null;
    this._tileSelected = null;
    this._list = null;
    this._selectedList = null;
    this._selectedGoodsInfo = null;
    this._tidList.splice(0, this._tidList.length);
    this._tidList = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(SurpriseRouletteView, "surpriseRoulette.view.SurpriseRouletteView", {
  implements: [Disposeable],
  fields(this: SurpriseRouletteView) {
    this._turnControl ??= null;
    this._bg ??= null;
    this._bg1 ??= null;
    this._btnBuy ??= null;
    this._btnStart ??= null;
    this._btnClose ??= null;
    this._tileSelected ??= null;
    this._txtKeyCount ??= null;
    this._txtNeedKey ??= null;
    this._mcGreen ??= null;
    this._mcBig ??= null;
    this._pos ??= null;
    this._turnCount ??= 0;
    this._keyCount ??= 0;
    this._needKeyCount ??= null;
    this._isTurn ??= false;
    this._canClose ??= false;
    this._selectedItemType ??= 0;
    this._turnSlectedNumber = 0;
    this._selectedCount ??= 0;
    this._list ??= null;
    this._selectedList ??= null;
    this._tidList ??= null;
    this._selectedGoodsInfo ??= null;
    this._musicVolumn ??= 0;
  },
  describe: "a:turnCount:int:readwrite;a:keyCount:int:readwrite;a:needKeyCount:int:readonly;a:isTurn:Boolean:readwrite;a:turnSlectedNumber:int:readwrite;a:canClose:Boolean:readonly",
});
