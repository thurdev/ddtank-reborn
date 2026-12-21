// Gerado de `bagAndInfo/bag/NecklacePtetrochemicalView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { PersonalInfoCell } from "../cell/PersonalInfoCell";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { EquipType } from "../../ddt/data/EquipType";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { CellFactory } from "../cell/CellFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BagInfo } from "../../ddt/data/BagInfo";
import { BagEvent } from "../../ddt/events/BagEvent";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { getTimer } from "@ddt/flash/utils/functions";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { StoreEquipExperience } from "../../store/data/StoreEquipExperience";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { NecklaceLevelProgress } from "../info/NecklaceLevelProgress";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";

export class NecklacePtetrochemicalView extends BaseAlerFrame {
  declare _bg: Bitmap;
  declare _levelText: FilterFrameText;
  declare _currentLevel: FilterFrameText;
  declare _nextLevel: FilterFrameText;
  declare _numText: FilterFrameText;
  declare _expText: FilterFrameText;
  declare _progress: NecklaceLevelProgress;
  declare _stoneCell: PersonalInfoCell;
  declare _stoneInfo: InventoryItemInfo;
  declare _minNum: number;
  declare _maxNum: number;
  declare _num: number;
  declare _maxBtn: SimpleBitmapButton;
  declare _lastCreatTime: number;

  constructor() {
    super();
  }

  init(): void {
    super.init();
    SocketManager.Instance.out.necklaceStrength(0, 0, 1);
    this.info = new AlertInfo(LanguageMgr.GetTranslation("bagAndInfo.bag.NecklacePtetrochemicalView.title"), "", "");
    this._bg = ComponentFactory.Instance.creatBitmap("asset.bagAndInfo.bag.NecklacePtetrochemicalView.bg");
    this.addToContent(this._bg);
    this._levelText = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.bag.NecklacePtetrochemicalView.levelText");
    this.addToContent(this._levelText);
    this._currentLevel = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.bag.NecklacePtetrochemicalView.currentLevel");
    this.addToContent(this._currentLevel);
    this._nextLevel = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.bag.NecklacePtetrochemicalView.nextLevel");
    this.addToContent(this._nextLevel);
    this._numText = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.bag.NecklacePtetrochemicalView.numText");
    this._numText.restrict = "0-9";
    this._numText.maxChars = 5;
    this.addToContent(this._numText);
    this._expText = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.bag.NecklacePtetrochemicalView.expText");
    this.addToContent(this._expText);
    this._progress = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.info.necklaceLevelProgress");
    this.addToContent(this._progress);
    this._maxBtn = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.bag.NecklacePtetrochemicalView.maxBtn");
    this.addToContent(this._maxBtn);
    this._progress.setProgress(20, 100);
    this._stoneInfo = new InventoryItemInfo();
    this._stoneInfo.TemplateID = EquipType.NECKLACE_PTETROCHEM_STONE;
    this._stoneInfo = ItemManager.fill(this._stoneInfo);
    this._stoneInfo.isShowBind = false;
    this._stoneCell = $as(CellFactory.instance.createPersonalInfoCell(0, this._stoneInfo), PersonalInfoCell);
    this._stoneCell.setContentSize(55, 55);
    this._stoneCell.setCount(0);
    PositionUtils.setPos(this._stoneCell, "bagAndInfo.bag.NecklacePtetrochemicalView.cellPos");
    this.addToContent(this._stoneCell);
    this._num = 1;
    this._numText.text = "1";
    var _loc1_: number = PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG).getItemCountByTemplateId(EquipType.NECKLACE_PTETROCHEM_STONE);
    if (this._stoneInfo) {
      this._stoneCell.setCount(_loc1_);
    }
    this.initEvent();
    this.updateView();
  }

  initEvent(): void {
    PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG).addEventListener(BagEvent.UPDATE, $m(this, "__onBagUpdate"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__updateInfo"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__onFrameEvent"));
    this._numText.addEventListener(Event.CHANGE, $m(this, "__onInput"));
    this._maxBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onMax"));
  }

  removeEvent(): void {
    PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG).removeEventListener(BagEvent.UPDATE, $m(this, "__onBagUpdate"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__updateInfo"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onFrameEvent"));
    this._numText.removeEventListener(Event.CHANGE, $m(this, "__onInput"));
    this._maxBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onMax"));
  }

  __onMax(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    var _loc2_: number = PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG).getItemCountByTemplateId(EquipType.NECKLACE_PTETROCHEM_STONE);
    if (this._stoneInfo) {
      this._numText.text = String(_loc2_);
      this._num = _loc2_;
    }
  }

  __updateInfo(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("necklaceExp") || param1.changedProperties.get("necklaceExpAdd")) {
      this.updateView();
    }
  }

  __onInput(param1: Event): void {
    this.number = int(this._numText.text);
  }

  __onFrameEvent(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      SoundManager.instance.playButtonSound();
      if (PlayerManager.Instance.Self.bagLocked) {
        BaglockedManager.Instance.show();
        return;
      }
      if (getTimer() - this._lastCreatTime > 1000) {
        this._lastCreatTime = getTimer();
        this._stoneInfo = PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG).getItemByTemplateId(EquipType.NECKLACE_PTETROCHEM_STONE);
        if (this.isStrength()) {
          SocketManager.Instance.out.necklaceStrength(this._num, this._stoneInfo.Place);
        }
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.storeIIStrength.startStrengthClickTimerMsg"));
      }
    }
  }

  isStrength(): boolean {
    if (!this._stoneInfo || this._num == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("bagAndInfo.bag.NecklacePtetrochemicalView.Warning"));
      return false;
    }
    return true;
  }

  __onBagUpdate(param1: BagEvent): void {
    var _loc2_: number = PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG).getItemCountByTemplateId(EquipType.NECKLACE_PTETROCHEM_STONE);
    if (this._stoneInfo) {
      this._stoneCell.setCount(_loc2_);
    }
    else {
      this._stoneCell.setCount(0);
      this._numText.text = "1";
    }
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  set number(param1: number) {
    param1 |= 0;
    var _loc2_: number = PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG).getItemCountByTemplateId(EquipType.NECKLACE_PTETROCHEM_STONE);
    if (param1 < this._minNum) {
      param1 = this._minNum;
    }
    else if (param1 > this._maxNum) {
      param1 = this._maxNum;
    }
    if (param1 > _loc2_) {
      param1 = _loc2_;
    }
    this._num = param1;
    this.updateView();
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  updateView(): void {
    var _loc6_: number = 0;
    var _loc1_: number = PlayerManager.Instance.Self.necklaceExp;
    var _loc2_: number = PlayerManager.Instance.Self.necklaceExpAdd;
    var _loc3_: number = PlayerManager.Instance.Self.necklaceLevel;
    this._numText.text = this._num.toString();
    this._expText.text = String(_loc2_);
    this._levelText.text = "Lv. " + _loc3_.toString();
    var _loc4_: number = StoreEquipExperience.getNecklaceStrengthPlus(_loc3_);
    this._currentLevel.text = LanguageMgr.GetTranslation("bagAndInfo.bag.NecklacePtetrochemicalView.info", _loc4_);
    if (_loc3_ < StoreEquipExperience.NECKLACE_MAX_LEVEL) {
      _loc6_ = StoreEquipExperience.getNecklaceStrengthPlus(_loc3_ + 1);
      this._nextLevel.text = LanguageMgr.GetTranslation("bagAndInfo.bag.NecklacePtetrochemicalView.info", _loc6_);
    }
    else {
      this._nextLevel.text = LanguageMgr.GetTranslation("bagAndInfo.bag.NecklacePtetrochemicalView.infoII");
    }
    if (_loc3_ < StoreEquipExperience.NECKLACE_MAX_LEVEL) {
      this._progress.setProgress(StoreEquipExperience.getNecklaceCurrentlevelExp(_loc1_), StoreEquipExperience.getNecklaceCurrentlevelMaxExp(_loc3_));
    }
    else {
      this._progress.setProgress(1, 1);
    }
    var _loc5_: number = PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG).getItemCountByTemplateId(EquipType.NECKLACE_PTETROCHEM_STONE);
    if (this._num > _loc5_) {
      if (this._stoneInfo) {
        this._numText.text = String(_loc5_);
        this._num = _loc5_;
      }
    }
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._levelText);
    this._levelText = null;
    ObjectUtils.disposeObject(this._currentLevel);
    this._currentLevel = null;
    ObjectUtils.disposeObject(this._nextLevel);
    this._nextLevel = null;
    ObjectUtils.disposeObject(this._numText);
    this._numText = null;
    ObjectUtils.disposeObject(this._expText);
    this._expText = null;
    ObjectUtils.disposeObject(this._progress);
    this._progress = null;
    ObjectUtils.disposeObject(this._stoneCell);
    this._stoneCell = null;
    ObjectUtils.disposeObject(this._maxBtn);
    this._maxBtn = null;
    super.dispose();
  }

}
$class(NecklacePtetrochemicalView, "bagAndInfo.bag.NecklacePtetrochemicalView", {
  fields(this: NecklacePtetrochemicalView) {
    this._bg ??= null;
    this._levelText ??= null;
    this._currentLevel ??= null;
    this._nextLevel ??= null;
    this._numText ??= null;
    this._expText ??= null;
    this._progress ??= null;
    this._stoneCell ??= null;
    this._stoneInfo ??= null;
    this._minNum = 1;
    this._maxNum = 999;
    this._num ??= 0;
    this._maxBtn ??= null;
    this._lastCreatTime = 0;
  },
  describe: "a:number:int:writeonly",
});
