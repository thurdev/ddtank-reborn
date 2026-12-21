// Gerado de `ddt/view/roulette/RouletteView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { TurnControl } from "./TurnControl";
import { RouletteGoodsCell } from "./RouletteGoodsCell";
import { InventoryItemInfo } from "../../data/goods/InventoryItemInfo";
import { RouletteGlintView } from "./RouletteGlintView";
import { BoxGoodsTempInfo } from "../../data/box/BoxGoodsTempInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { SocketManager } from "../../manager/SocketManager";
import { CrazyTankSocketEvent } from "../../events/CrazyTankSocketEvent";
import { RouletteManager } from "../../manager/RouletteManager";
import { RouletteEvent } from "./RouletteEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../manager/SoundManager";
import { EquipType } from "../../data/EquipType";
import { setTimeout, clearTimeout } from "@ddt/flash/utils/functions";
import { ItemManager } from "../../manager/ItemManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { HBox } from "../../../com/pickgliss/ui/controls/container/HBox";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Point } from "@ddt/flash/geom/Point";
import type { PackageIn } from "../../../road7th/comm/PackageIn";
import type { Event } from "@ddt/flash/events/Event";

export class RouletteView extends Sprite {
  declare _keyCount: number;
  declare _turnControl: TurnControl;
  declare _startButton: BaseButton;
  declare _buyKeyButton: BaseButton;
  declare _pointArray: any[];
  declare _selectNumber: number;
  declare _needKeyCount: any[];
  declare _goodsList: RouletteGoodsCell[];
  declare _templateIDList: any[];
  declare _selectGoodsList: RouletteGoodsCell[];
  declare _selectGoogsNumber: number;
  declare _turnSlectedNumber: number;
  declare _selectedGoodsInfo: InventoryItemInfo;
  declare _selectedGoodsNumberInTemplateIDList: number;
  declare _isTurn: boolean;
  declare _isCanClose: boolean;
  declare _isLoadSucceed: boolean;
  declare _winTimeOut: number;
  declare _glintView: RouletteGlintView;
  declare _selectedItemType: number;
  declare _selectedCount: number;
  declare _selectedCellBox: HBox;
  declare _keyConutText: FilterFrameText;
  declare _selectNumberText: FilterFrameText;
  declare _needKeyText: FilterFrameText;

  static readonly GLINT_ALL_GOODSTYPE: number = 4;
  static readonly SELECTGOODS_SUM: number = 8;
  static readonly GLINT_ONE_TIME: number = 3100;
  static readonly GLINT_ALL_TIME: number = 7500;

  constructor(param1: any[]) {
    super();
    $init(this);
    this._templateIDList = param1;
    this.init();
    this.initEvent();
  }

  init(): void {
    var _loc2_: number = 0;
    var _loc5_: RouletteGoodsCell = null;
    _loc2_ = 0;
    var _loc4_: Bitmap = null;
    _loc5_ = null;
    var _loc6_: BoxGoodsTempInfo = null;
    var _loc7_: InventoryItemInfo = null;
    var _loc8_: Bitmap = null;
    var _loc9_: RouletteGoodsCell = null;
    this._turnControl = new TurnControl();
    this._goodsList = [];
    this._selectGoodsList = [];
    var _loc1_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.awardSystem.roulette.RouletteBG");
    this.addChild(_loc1_);
    this._keyConutText = ComponentFactory.Instance.creat("roulette.RouletteStyleI");
    this._selectNumberText = ComponentFactory.Instance.creat("roulette.RouletteStyleII");
    this._needKeyText = ComponentFactory.Instance.creat("roulette.RouletteStyleIII");
    this.addChild(this._keyConutText);
    this.addChild(this._selectNumberText);
    this.addChild(this._needKeyText);
    this.getAllGoodsPoint();
    _loc2_ = 0;
    while (_loc2_ <= 17) {
      _loc4_ = ComponentFactory.Instance.creatBitmap("asset.awardSystem.roulette.CellBGAsset");
      _loc5_ = new RouletteGoodsCell(_loc4_, 10, 32);
      _loc5_.x = Number(this._pointArray[_loc2_].x);
      _loc5_.y = Number(this._pointArray[_loc2_].y);
      _loc5_.selected = true;
      _loc5_.cellBG = false;
      this.addChild(_loc5_);
      _loc6_ = $as(this._templateIDList[_loc2_], BoxGoodsTempInfo);
      _loc7_ = $as(this.getTemplateInfo(_loc6_.TemplateId), InventoryItemInfo);
      _loc7_.IsBinds = _loc6_.IsBind;
      _loc7_.ValidDate = _loc6_.ItemValid;
      _loc7_.IsJudge = true;
      _loc5_.info = _loc7_;
      _loc5_.count = _loc6_.ItemCount;
      this._goodsList.push(_loc5_);
      _loc2_++;
    }
    this._selectedCellBox = ComponentFactory.Instance.creat("roulette.SeletedHBox");
    this._selectedCellBox.beginChanges();
    var _loc3_: number = 0;
    while (_loc3_ < RouletteView.SELECTGOODS_SUM) {
      _loc8_ = ComponentFactory.Instance.creatBitmap("asset.awardSystem.roulette.SelectCellBGAsset");
      _loc9_ = new RouletteGoodsCell(_loc8_, 4, 26);
      _loc9_.selected = false;
      _loc9_.cellBG = false;
      this._selectGoodsList.push(_loc9_);
      this._selectedCellBox.addChild(_loc9_);
      _loc3_++;
    }
    this._selectedCellBox.commitChanges();
    this.addChild(this._selectedCellBox);
    this.selectNumber = 0;
    this._startButton = ComponentFactory.Instance.creat("roulette.StartTurnButton");
    this.addChild(this._startButton);
    this._buyKeyButton = ComponentFactory.Instance.creat("roulette.BuyKeyButton");
    this.addChild(this._buyKeyButton);
    this._glintView = new RouletteGlintView(this._pointArray);
    this.addChild(this._glintView);
    this._turnControl.turnPlateII(this._goodsList);
    this._turnControl.autoMove = false;
  }

  getAllGoodsPoint(): void {
    var _loc2_: Point = null;
    this._pointArray = new Array();
    var _loc1_: number = 0;
    while (_loc1_ < 18) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("roulette.point" + _loc1_);
      this._pointArray.push(_loc2_);
      _loc1_++;
    }
  }

  initEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LOTTERY_GET_ITEM, $m(this, "_getItem"));
    RouletteManager.instance.addEventListener(RouletteEvent.ROULETTE_KEYCOUNT_UPDATE, $m(this, "_keyUpdate"));
    this._turnControl.addEventListener(TurnControl.TURNCOMPLETE, $m(this, "_turnComplete"));
    this._startButton.addEventListener(MouseEvent.CLICK, $m(this, "_turnClick"));
    this._buyKeyButton.addEventListener(MouseEvent.CLICK, $m(this, "_buyKeyClick"));
  }

  _getItem(param1: CrazyTankSocketEvent): void {
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: boolean = _loc2_.readBoolean();
    if (_loc3_) {
      _loc4_ = _loc2_.readInt();
      _loc5_ = _loc2_.readInt();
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
      this._selectedGoodsNumberInTemplateIDList = this._findSelectedGoodsNumberInTemplateIDList(_loc4_, this._selectedCount);
      if (this.turnSlectedNumber == -1) {
        this.isTurn = false;
      }
      else {
        this._startTurn();
        this._isCanClose = false;
      }
    }
    else {
      this.isTurn = false;
      this._turnControl.autoMove = true;
    }
  }

  _turnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._turnControl.autoMove = false;
    if (this.needKeyCount <= this.keyCount && !this.isTurn) {
      this.isTurn = true;
      SocketManager.Instance.out.sendStartTurn();
    }
    else if (this.needKeyCount > this.keyCount) {
      RouletteManager.instance.showBuyRouletteKey(this._needKeyCount[this._selectNumber], EquipType.ROULETTE_KEY);
    }
  }

  _startTurn(): void {
    this._startButton.enable = false;
    this._turnControl.turnPlate(this._goodsList, this.turnSlectedNumber);
  }

  _buyKeyClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: number = this._needKeyCount[this._selectNumber] == 0 ? int(int(1)) : int(int(this._needKeyCount[this._selectNumber]));
    RouletteManager.instance.showBuyRouletteKey(_loc2_, EquipType.ROULETTE_KEY);
  }

  _keyUpdate(param1: RouletteEvent): void {
    this.keyCount = param1.keyCount;
  }

  _turnComplete(param1: Event): void {
    this._startButton.enable = true;
    this._goodsList[this.turnSlectedNumber].selected = false;
    this._winTimeOut = setTimeout($m(this, "_updateTurnList"), RouletteView.GLINT_ONE_TIME);
    this._glintView.showOneCell(this._selectedGoodsNumberInTemplateIDList, RouletteView.GLINT_ONE_TIME);
    SoundManager.instance.play("126");
  }

  _updateTurnList(): void {
    this._moveToSelctView();
    SoundManager.instance.play("125");
    this._isCanClose = true;
    if (this._selectedItemType >= RouletteView.GLINT_ALL_GOODSTYPE) {
      this._glintView.showTwoStep(RouletteView.GLINT_ALL_TIME);
      SoundManager.instance.play("063");
      this._glintView.addEventListener(RouletteGlintView.BIGGLINTCOMPLETE, $m(this, "_bigGlintComplete"));
    }
    else {
      ++this.selectNumber;
      this.isTurn = this._selectNumber >= RouletteView.SELECTGOODS_SUM ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    }
  }

  _bigGlintComplete(param1: Event): void {
    this._glintView.removeEventListener(RouletteGlintView.BIGGLINTCOMPLETE, $m(this, "_bigGlintComplete"));
    ++this.selectNumber;
    this.isTurn = this._selectNumber >= RouletteView.SELECTGOODS_SUM ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    SoundManager.instance.stop("063");
  }

  _moveToSelctView(): void {
    var _loc1_: Bitmap = null;
    _loc1_ = ComponentFactory.Instance.creat("asset.awardSystem.roulette.StopAsset");
    _loc1_.x = this._goodsList[this.turnSlectedNumber].x - 1;
    _loc1_.y = this._goodsList[this.turnSlectedNumber].y - 1;
    this.addChild(_loc1_);
    this._goodsList[this.turnSlectedNumber].visible = false;
    var _loc2_: RouletteGoodsCell = $as(this._goodsList.splice(this.turnSlectedNumber, 1)[0], RouletteGoodsCell);
    if (this.selectNumber < RouletteView.SELECTGOODS_SUM) {
      this._selectGoodsList[this.selectNumber].info = this._selectedGoodsInfo;
      this._selectGoodsList[this.selectNumber].count = this._selectedCount;
      this._selectGoodsList[this.selectNumber].cellBG = true;
      _loc2_.dispose();
    }
  }

  _findCellByItemID(param1: number, param2: number, param3: number, param4: boolean): number {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc5_: number = 0;
    while (_loc5_ < this._goodsList.length) {
      if (this._goodsList[_loc5_].info.TemplateID == param1 && this._goodsList[_loc5_].count == param2 && ($as(this._goodsList[_loc5_].info, InventoryItemInfo)).ValidDate == param3 && ($as(this._goodsList[_loc5_].info, InventoryItemInfo)).IsBinds == param4) {
        return _loc5_;
      }
      _loc5_++;
    }
    return -1;
  }

  _findSelectedGoodsNumberInTemplateIDList(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = 0;
    while (_loc3_ < this._templateIDList.length) {
      if (this._templateIDList[_loc3_].TemplateId == param1 && this._templateIDList[_loc3_].ItemCount == param2) {
        return _loc3_;
      }
      _loc3_++;
    }
    return -1;
  }

  _finish(): void {
    SocketManager.Instance.out.sendFinishRoulette();
  }

  set keyCount(param1: number) {
    param1 |= 0;
    this._keyCount = param1;
    this._keyConutText.text = String(this._keyCount);
  }

  get keyCount(): number {
    return this._keyCount;
  }

  set selectNumber(param1: number) {
    param1 |= 0;
    this._selectNumber = param1;
    this._selectNumberText.text = String(8 - this._selectNumber);
    this._needKeyText.text = String(this._needKeyCount[this._selectNumber]);
    if (this._selectNumber == 8) {
      this._startButton.enable = false;
    }
  }

  get needKeyCount(): number {
    return int(this._needKeyCount[this._selectNumber]);
  }

  get selectNumber(): number {
    return this._selectNumber;
  }

  set turnSlectedNumber(param1: number) {
    param1 |= 0;
    this._turnSlectedNumber = param1;
  }

  get turnSlectedNumber(): number {
    return this._turnSlectedNumber;
  }

  set isTurn(param1: boolean) {
    this._isTurn = param1;
    if (this._isTurn) {
      this._buyKeyButton.enable = false;
    }
    else {
      this._buyKeyButton.enable = true;
    }
  }

  get isTurn(): boolean {
    return this._isTurn;
  }

  get isCanClose(): boolean {
    return this._isCanClose;
  }

  getTemplateInfo(param1: number): InventoryItemInfo {
    param1 |= 0;
    var _loc2_: InventoryItemInfo = new InventoryItemInfo();
    _loc2_.TemplateID = param1;
    ItemManager.fill(_loc2_);
    return _loc2_;
  }

  dispose(): void {
    RouletteManager.instance.removeEventListener(RouletteEvent.ROULETTE_KEYCOUNT_UPDATE, $m(this, "_keyUpdate"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.LOTTERY_GET_ITEM, $m(this, "_getItem"));
    this._turnControl.removeEventListener(TurnControl.TURNCOMPLETE, $m(this, "_turnComplete"));
    this._startButton.removeEventListener(MouseEvent.CLICK, $m(this, "_turnClick"));
    this._buyKeyButton.removeEventListener(MouseEvent.CLICK, $m(this, "_buyKeyClick"));
    this._selectedGoodsInfo = null;
    if (this._turnControl) {
      this._turnControl.dispose();
      this._turnControl = null;
    }
    if (this._glintView) {
      this._glintView.removeEventListener(RouletteGlintView.BIGGLINTCOMPLETE, $m(this, "_bigGlintComplete"));
      this._glintView.dispose();
      this._glintView = null;
    }
    this._finish();
    this._templateIDList.splice(0, this._templateIDList.length);
    clearTimeout(this._winTimeOut);
    var _loc1_: number = 0;
    while (_loc1_ < this._goodsList.length) {
      this._goodsList[_loc1_].dispose();
      _loc1_++;
    }
    var _loc2_: number = 0;
    while (_loc2_ < this._selectGoodsList.length) {
      this._selectGoodsList[_loc2_].dispose();
      _loc2_++;
    }
    if (this._startButton) {
      ObjectUtils.disposeObject(this._startButton);
    }
    this._startButton = null;
    if (this._buyKeyButton) {
      ObjectUtils.disposeObject(this._buyKeyButton);
    }
    this._buyKeyButton = null;
    if (this._keyConutText) {
      ObjectUtils.disposeObject(this._keyConutText);
    }
    this._keyConutText = null;
    if (this._selectNumberText) {
      ObjectUtils.disposeObject(this._selectNumberText);
    }
    this._selectNumberText = null;
    if (this._needKeyText) {
      ObjectUtils.disposeObject(this._needKeyText);
    }
    this._needKeyText = null;
    if (this._selectedCellBox) {
      ObjectUtils.disposeObject(this._selectedCellBox);
    }
    this._selectedCellBox = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RouletteView, "ddt.view.roulette.RouletteView", {
  implements: [Disposeable],
  fields(this: RouletteView) {
    this._keyCount = 0;
    this._turnControl ??= null;
    this._startButton ??= null;
    this._buyKeyButton ??= null;
    this._pointArray ??= null;
    this._selectNumber = 0;
    this._needKeyCount ??= null;
    this._goodsList ??= null;
    this._templateIDList ??= null;
    this._selectGoodsList ??= null;
    this._selectGoogsNumber = 0;
    this._turnSlectedNumber = 0;
    this._selectedGoodsInfo ??= null;
    this._selectedGoodsNumberInTemplateIDList = 0;
    this._isTurn = false;
    this._isCanClose = true;
    this._isLoadSucceed = false;
    this._winTimeOut = 1;
    this._glintView ??= null;
    this._selectedItemType ??= 0;
    this._selectedCount ??= 0;
    this._selectedCellBox ??= null;
    this._keyConutText ??= null;
    this._selectNumberText ??= null;
    this._needKeyText ??= null;
    this._needKeyCount = [0, 2, 3, 4, 5, 6, 7, 8, 0];
  },
  describe: "a:keyCount:int:readwrite;a:selectNumber:int:readwrite;a:turnSlectedNumber:int:readwrite;a:isTurn:Boolean:readwrite;a:isCanClose:Boolean:readonly",
});
