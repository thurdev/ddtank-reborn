// Gerado de `bagAndInfo/bag/BagView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $m, int, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Shape } from "@ddt/flash/display/Shape";
import { BagEquipListView } from "./BagEquipListView";
import { PetBagListView } from "./PetBagListView";
import { SellGoodsBtn } from "./SellGoodsBtn";
import { OneLineTip } from "../../ddt/view/tips/OneLineTip";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ChangeColorController } from "../../changeColor/ChangeColorController";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { BagLockedController } from "../../baglocked/BagLockedController";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { BagCell } from "../cell/BagCell";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { SoundTransform } from "@ddt/flash/media/SoundTransform";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { WeakGuildManager } from "../../trainer/controller/WeakGuildManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { Step } from "../../trainer/data/Step";
import { TaskManager } from "../../ddt/manager/TaskManager";
import { MainToolBar } from "../../ddt/view/MainToolBar";
import { NewHandQueue } from "../../trainer/controller/NewHandQueue";
import { Event } from "@ddt/flash/events/Event";
import { NewHandContainer } from "../../trainer/view/NewHandContainer";
import { ArrowType } from "../../trainer/data/ArrowType";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { BagProListView } from "./BagProListView";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { BagInfo } from "../../ddt/data/BagInfo";
import { BagEvent } from "../../ddt/events/BagEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { CellEvent } from "../../ddt/events/CellEvent";
import { CellMenu } from "./CellMenu";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { DictionaryEvent } from "../../road7th/data/DictionaryEvent";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { UIModuleSmallLoading } from "../../ddt/view/UIModuleSmallLoading";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../../ddt/data/UIModuleTypes";
import { CardControl } from "../../cardSystem/CardControl";
import { DragManager } from "../../ddt/manager/DragManager";
import { CardInfo } from "../../cardSystem/data/CardInfo";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { RetrieveController } from "../../equipretrieve/RetrieveController";
import { Point } from "@ddt/flash/geom/Point";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { Mouse } from "@ddt/flash/ui/Mouse";
import { EquipType } from "../../ddt/data/EquipType";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { PetBagController } from "../../petsBag/controller/PetBagController";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { AddPricePanel } from "../../ddt/view/goods/AddPricePanel";
import { RouletteManager } from "../../ddt/manager/RouletteManager";
import { DateUtils } from "../../road7th/utils/DateUtils";
import { TimeManager } from "../../ddt/manager/TimeManager";
import { BagStore } from "../../ddt/bagStore/BagStore";
import { TexpManager } from "../../texpSystem/controller/TexpManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import { BaseCell } from "../cell/BaseCell";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { ChangeSexAlertFrame } from "../changeSex/ChangeSexAlertFrame";
import { ComponentEvent } from "../../com/pickgliss/events/ComponentEvent";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import type { SelfInfo } from "../../ddt/data/player/SelfInfo";
import type { BagListView } from "./BagListView";
import type { ContinueGoodsBtn } from "./ContinueGoodsBtn";
import type { BreakGoodsBtn } from "./BreakGoodsBtn";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { KeySetFrame } from "./KeySetFrame";
import type { ChatBugleInputFrame } from "../../ddt/view/chat/ChatBugleInputFrame";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { RichesButton } from "./RichesButton";
import type { MutipleImage } from "../../com/pickgliss/ui/image/MutipleImage";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ReworkNameFrame } from "../ReworkName/ReworkNameFrame";
import type { ReworkNameConsortia } from "../ReworkName/ReworkNameConsortia";
import type { OutMainListPanel } from "../../com/pickgliss/ui/controls/OutMainListPanel";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { OpenBatchView } from "./OpenBatchView";
import type { BreakGoodsView } from "./BreakGoodsView";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { SimpleAlert } from "../../com/pickgliss/ui/controls/alert/SimpleAlert";
import { $late, $cls } from "@ddt/flash/as3";
// referências resolvidas depois que todos os módulos carregam (ciclo de import)
import type * as $lazy_ConsortionBankBagView from "../../consortion/view/selfConsortia/ConsortionBankBagView";
let ConsortionBankBagView!: typeof $lazy_ConsortionBankBagView.ConsortionBankBagView; type ConsortionBankBagView = $lazy_ConsortionBankBagView.ConsortionBankBagView;
$late(() => { ConsortionBankBagView = $cls("consortion.view.selfConsortia.ConsortionBankBagView"); });

export class BagView extends Sprite {
  declare _index: number;
  declare STATE_SELL: number;
  declare _bgShape: Shape;
  declare _bgShapeII: Shape;
  declare state: number;
  declare _info: SelfInfo;
  declare _equiplist: BagEquipListView;
  declare _proplist: BagListView;
  declare _petlist: PetBagListView;
  declare _sellBtn: SellGoodsBtn;
  declare _continueBtn: ContinueGoodsBtn;
  declare _lists: any[];
  declare _currentList: BagListView;
  declare _breakBtn: BreakGoodsBtn;
  declare _keySetBtn: SimpleBitmapButton;
  declare _keySetFrame: KeySetFrame;
  declare _chatBugleInputFrame: ChatBugleInputFrame;
  declare _bagType: number;
  declare _settedLockBtn: SimpleBitmapButton;
  declare _settingLockBtn: SimpleBitmapButton;
  declare _bagLocked: boolean;
  declare _sortBagBtn: SimpleBitmapButton;
  declare _trieveBtn: SimpleBitmapButton;
  declare _trieveBtnSprite: Sprite;
  declare _trieveBtnTip: OneLineTip;
  declare _self: SelfInfo;
  declare _goldText: FilterFrameText;
  declare _moneyText: FilterFrameText;
  declare _giftText: FilterFrameText;
  declare _medalField: FilterFrameText;
  declare _goldButton: RichesButton;
  declare _giftButton: RichesButton;
  declare _moneyButton: RichesButton;
  declare _medalButton: RichesButton;
  declare _bg: MutipleImage;
  declare _tabBtn1: Sprite;
  declare _tabBtn2: Sprite;
  declare _equipBtn: SelectedButton;
  declare _propBtn: SelectedButton;
  declare _cardBtn: SelectedButton;
  declare _btnGroup: SelectedButtonGroup;
  declare _goodsNumInfoBg: Bitmap;
  declare _goodsNumInfoText: FilterFrameText;
  declare _goodsNumTotalText: FilterFrameText;
  declare _changeColorController: ChangeColorController;
  declare _reworknameView: ReworkNameFrame;
  declare _consortaiReworkName: ReworkNameConsortia;
  declare _baseAlerFrame: BaseAlerFrame;
  declare _openBagLock: boolean;
  declare _TRIEVENEEDLEVEL: number;
  declare _bagList: OutMainListPanel;
  declare _isScreenFood: boolean;
  declare _isPetBag: boolean;
  declare _petbagBg: Bitmap;
  declare _petbagText: FilterFrameText;
  declare _flag: boolean;
  declare _bagLockControl: BagLockedController;
  declare temInfo: InventoryItemInfo;
  declare _currentCell: BagCell;
  declare _tmpCell: BagCell;
  declare getNewCardMovie: MovieClip;
  declare _soundControl: SoundTransform;
  declare _equipBagPage: number;

  static isFlag: boolean = false;
  static readonly FIRST_GET_CARD: string = "firstGetCard";
  static readonly TABCHANGE: string = "tabChange";
  static readonly EQUIP: number = 0;
  static readonly PROP: number = 1;
  static readonly CARD: number = 2;
  static readonly CONSORTION: number = 3;
  static readonly PET: number = 5;
  static isShowCardBag: boolean = false;
  static readonly UseColorShellLevel: number = 10;

  constructor(param1: boolean = false) {
    super();
    $init(this);
    this._isPetBag = param1;
    this.init();
    this.initEvent();
  }

  get bagType(): number {
    return this._bagType;
  }

  init(): void {
    this.initBackGround();
    this.initBagList();
    this.initMoneyTexts();
    this.initButtons();
    this.initTabButtons();
    this.initGoodsNumInfo();
    this.set_breakBtn_enable();
    this.set_text_location();
    this.set_btn_location();
    this.setBagType(BagView.EQUIP);
    this._keySetFrame = ComponentFactory.Instance.creatComponentByStylename("keySetFrame");
    if (WeakGuildManager.Instance.switchUserGuide) {
      this.userGuide();
    }
  }

  userGuide(): void {
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.BAGVIEW_WEAPON) && !TaskManager.isAchieved(TaskManager.getQuestByID(537))) {
      MainToolBar.Instance.addEventListener("SHOW_ARROW_BAGVIEW", $m(this, "showArrowBagView"));
      NewHandQueue.Instance.push(new Step(1, $m(this, "expWeaponTip"), $m(this, "preWeaponTip"), $m(this, "finStoneTip")));
    }
  }

  showArrowBagView(param1: Event): void {
    NewHandContainer.Instance.showArrow(ArrowType.BAG_WEAPON_BACK, -90, "trainer.BagViewWeaponArrowBackPos");
  }

  expWeaponTip(): void {
  }

  preWeaponTip(): void {
    NewHandContainer.Instance.showArrow(ArrowType.BAG_WEAPON, 180, "trainer.BagViewWeaponArrowPos", "asset.trainer.txtWeaponTip", "trainer.BagViewWeaponTipPos");
    BagView.isFlag = true;
  }

  finStoneTip(): void {
    this.disposeUserGuide();
  }

  disposeUserGuide(): void {
    NewHandContainer.Instance.clearArrowByID(ArrowType.BAG_WEAPON);
  }

  initBackGround(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("bagBGAsset");
    this.addChild(this._bg);
    if (this._isPetBag) {
      this._petbagBg = ComponentFactory.Instance.creatBitmap("assets.petsBag.bgView");
      this.addChild(this._petbagBg);
      this._petbagText = ComponentFactory.Instance.creatComponentByStylename("assets.petsBag.petbagText");
      this._petbagText.text = LanguageMgr.GetTranslation("assets.petsBag.petbagTextLG");
      this.addChild(this._petbagText);
    }
    this._bgShape = new Shape();
    this._bgShape.graphics.beginFill(15262671, 1);
    this._bgShape.graphics.drawRoundRect(0, 0, 327, 328, 2, 2);
    this._bgShape.graphics.endFill();
    this._bgShape.x = 11;
    this._bgShape.y = 50;
    this.addChild(this._bgShape);
    this._bgShapeII = new Shape();
    this._bgShapeII.graphics.beginFill(4658695, 1);
    this._bgShapeII.graphics.drawRoundRect(0, 0, 333, 331, 2, 2);
    this._bgShapeII.graphics.endFill();
    this._bgShapeII.x = 7;
    this._bgShapeII.y = 47;
    this.addChild(this._bgShapeII);
    this._bgShapeII.visible = false;
  }

  initBagList(): void {
    this._equiplist = new BagEquipListView(0, 31, 79, 7, this._equipBagPage);
    this._proplist = new BagProListView(1, 0, 48);
    this._petlist = new PetBagListView(1);
    PositionUtils.setPos(this._petlist, "bagAndInfo.bagView.petBag.pos18");
    this._equiplist.x = this._proplist.x = 14;
    this._equiplist.y = this._proplist.y = 54;
    this._equiplist.width = this._proplist.width = this._petlist.width = 330;
    this._equiplist.height = this._proplist.height = this._petlist.height = 320;
    this._proplist.visible = false;
    this._petlist.visible = false;
    this._lists = [this._equiplist, this._proplist, this._petlist];
    this._currentList = this._equiplist;
    this.addChild(this._equiplist);
    this.addChild(this._proplist);
    this.addChild(this._petlist);
  }

  initMoneyTexts(): void {
    this._moneyText = ComponentFactory.Instance.creatComponentByStylename("BagMoneyInfoText");
    this._goldText = ComponentFactory.Instance.creatComponentByStylename("BagGoldInfoText");
    this._giftText = ComponentFactory.Instance.creatComponentByStylename("BagGiftInfoText");
    this._medalField = ComponentFactory.Instance.creatComponentByStylename("BagMedalInfoText");
    this.addChild(this._goldText);
    this.addChild(this._moneyText);
    this.addChild(this._giftText);
    this.addChild(this._medalField);
    this._goldButton = ComponentFactory.Instance.creatCustomObject("bagAndInfo.bag.GoldButton");
    this._goldButton.tipData = LanguageMgr.GetTranslation("tank.view.bagII.GoldDirections");
    this.addChild(this._goldButton);
    this._giftButton = ComponentFactory.Instance.creatCustomObject("bagAndInfo.bag.GiftButton");
    this._giftButton.tipData = LanguageMgr.GetTranslation("tank.view.bagII.GiftDirections");
    this.addChild(this._giftButton);
    this._moneyButton = ComponentFactory.Instance.creatCustomObject("bagAndInfo.bag.MoneyButton");
    this._moneyButton.tipData = LanguageMgr.GetTranslation("tank.view.bagII.MoneyDirections");
    this.addChild(this._moneyButton);
    this._medalButton = ComponentFactory.Instance.creatCustomObject("bagAndInfo.bag.MedalButton");
    this._medalButton.tipData = LanguageMgr.GetTranslation("tank.view.bagII.MedalDirections");
    this.addChild(this._medalButton);
  }

  initButtons(): void {
    this._sellBtn = ComponentFactory.Instance.creatComponentByStylename("bagSellButton");
    this.addChild(this._sellBtn);
    this._continueBtn = ComponentFactory.Instance.creatComponentByStylename("bagContinueButton");
    this.addChild(this._continueBtn);
    this._breakBtn = ComponentFactory.Instance.creatComponentByStylename("bagBreakButton");
    this.addChild(this._breakBtn);
    this._keySetBtn = ComponentFactory.Instance.creatComponentByStylename("bagKeySetButton");
    this.addChild(this._keySetBtn);
    this._keySetBtn.enable = this._isSkillCanUse();
    this._settingLockBtn = ComponentFactory.Instance.creatComponentByStylename("bagSetPWDButton");
    this._settingLockBtn.tipData = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.BagLockedSetFrame.titleText");
    this.addChild(this._settingLockBtn);
    this._settedLockBtn = ComponentFactory.Instance.creatComponentByStylename("bagSettedPWDButton");
    this._settedLockBtn.tipData = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.BagLockedSetFrame.titleText");
    this.addChild(this._settedLockBtn);
    this._sortBagBtn = ComponentFactory.Instance.creatComponentByStylename("sortBagButton");
    this._sortBagBtn.tipData = LanguageMgr.GetTranslation("tank.view.bagII.BagIIView.bagFinishingBtn");
    this.addChild(this._sortBagBtn);
    this._trieveBtnSprite = new Sprite();
    this._trieveBtn = ComponentFactory.Instance.creatComponentByStylename("trieveButton");
    this._trieveBtnSprite.addChild(this._trieveBtn);
    this.addChild(this._trieveBtnSprite);
    this._trieveBtnTip = new OneLineTip();
    this._trieveBtnTip.visible = false;
    if (PlayerManager.Instance.Self.Grade < this._TRIEVENEEDLEVEL) {
      this._trieveBtn.enable = false;
      this._trieveBtnTip.tipData = LanguageMgr.GetTranslation("tank.view.equipretrieve.needsixteen");
    }
    else {
      this._trieveBtn.enable = true;
      this._trieveBtn.tipData = LanguageMgr.GetTranslation("tank.view.equipretrieve.tip");
    }
  }

  set sortBagEnable(param1: boolean) {
    this._sortBagBtn.enable = param1;
  }

  set breakBtnEnable(param1: boolean) {
    this._breakBtn.enable = param1;
  }

  set trieveBtnEnable(param1: boolean) {
    this._trieveBtn.enable = param1;
  }

  set sortBagFilter(param1: any[]) {
    this._sortBagBtn.filters = param1;
  }

  set breakBtnFilter(param1: any[]) {
    this._breakBtn.filters = param1;
  }

  set isScreenFood(param1: boolean) {
    this._isScreenFood = param1;
  }

  initTabButtons(): void {
    this._equipBtn = ComponentFactory.Instance.creatComponentByStylename("bagView.equipBtn");
    this._propBtn = ComponentFactory.Instance.creatComponentByStylename("bagView.propBtn");
    this._cardBtn = ComponentFactory.Instance.creatComponentByStylename("bagView.cardBtn");
    this.addChild(this._equipBtn);
    this.addChild(this._propBtn);
    this.addChild(this._cardBtn);
    this._btnGroup = new SelectedButtonGroup();
    this._btnGroup.addSelectItem(this._equipBtn);
    this._btnGroup.addSelectItem(this._propBtn);
    this._btnGroup.addSelectItem(this._cardBtn);
    this._btnGroup.selectIndex = 0;
  }

  initGoodsNumInfo(): void {
    this._goodsNumInfoText = ComponentFactory.Instance.creatComponentByStylename("bagGoodsInfoNumText");
    this._goodsNumTotalText = ComponentFactory.Instance.creatComponentByStylename("bagGoodsInfoNumTotalText");
    this._goodsNumTotalText.text = "/ " + String(BagInfo.MAXPROPCOUNT + 1);
  }

  hideForConsortia(): void {
    this.removeChild(this._goodsNumInfoText);
    this.removeChild(this._goodsNumTotalText);
    this.removeChild(this._settingLockBtn);
    this.removeChild(this._settedLockBtn);
    this.removeChild(this._sortBagBtn);
    this._trieveBtnSprite.removeChild(this._trieveBtn);
    this.removeChild(this._trieveBtnSprite);
  }

  updateView(): void {
    this.updateMoney();
    this.updateBagList();
    this.updateLockState();
  }

  updateBagList(): void {
    if (this._info) {
      this._equiplist.setData(this._info.Bag);
      if (this._isScreenFood) {
        this._petlist.setData(this._info.PropBag);
      }
      else {
        this._proplist.setData(this._info.PropBag);
      }
    }
    else {
      this._equiplist.setData(null);
      this._proplist.setData(null);
      this._petlist.setData(null);
    }
  }

  updateLockState(): void {
    if (this._flag) {
      return;
    }
    this._settingLockBtn.visible = !this._info.bagLocked;
    this._settedLockBtn.visible = this._info.bagLocked;
  }

  __clearHandler(param1: BagEvent): void {
    this.updateLockState();
  }

  set sorGoodsEnabel(param1: boolean) {
    this._sortBagBtn.enable = param1;
  }

  initEvent(): void {
    this._sellBtn.addEventListener(MouseEvent.CLICK, $m(this, "__sellClick"));
    this._breakBtn.addEventListener(MouseEvent.CLICK, $m(this, "__breakClick"));
    this._equiplist.addEventListener(CellEvent.ITEM_CLICK, $m(this, "__cellClick"));
    this._equiplist.addEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"));
    this._equiplist.addEventListener(Event.CHANGE, $m(this, "__listChange"));
    this._proplist.addEventListener(CellEvent.ITEM_CLICK, $m(this, "__cellClick"));
    if (this._petlist) {
      this._petlist.addEventListener(CellEvent.ITEM_CLICK, $m(this, "__cellClick"));
    }
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__tabClick"));
    CellMenu.instance.addEventListener(CellMenu.ADDPRICE, $m(this, "__cellAddPrice"));
    CellMenu.instance.addEventListener(CellMenu.MOVE, $m(this, "__cellMove"));
    if (!this.hasEventListener(CellMenu.OPEN_CellMenu)) {
      CellMenu.instance.addEventListener(CellMenu.OPEN_CellMenu, $m(this, "__cellOpen"));
    }
    CellMenu.instance.addEventListener(CellMenu.USE, $m(this, "__cellUse"));
    CellMenu.instance.addEventListener(CellMenu.OPEN_BATCH, $m(this, "__cellOpenBatch"));
    this._keySetBtn.addEventListener(MouseEvent.CLICK, $m(this, "__keySetFrameClick"));
    this._settingLockBtn.addEventListener(MouseEvent.CLICK, $m(this, "__openSettingLock"));
    this._settedLockBtn.addEventListener(MouseEvent.CLICK, $m(this, "__openModifyLock"));
    this._sortBagBtn.addEventListener(MouseEvent.CLICK, $m(this, "__sortBagClick"));
    this._trieveBtn.addEventListener(MouseEvent.CLICK, $m(this, "___trieveBtnClick"));
    this._trieveBtnSprite.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "___trieveBtnOver"));
    this._trieveBtnSprite.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "___trieveBtnOut"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.USE_COLOR_SHELL, $m(this, "__useColorShell"));
    this.adjustEvent();
  }

  adjustEvent(): void {
  }

  __useColorShell(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: boolean = _loc2_.readBoolean();
    if (_loc3_) {
      SoundManager.instance.play("063");
    }
  }

  removeEvents(): void {
    this._sellBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__sellClick"));
    this._breakBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__breakClick"));
    this._equiplist.removeEventListener(CellEvent.ITEM_CLICK, $m(this, "__cellClick"));
    this._equiplist.removeEventListener(Event.CHANGE, $m(this, "__listChange"));
    this._equiplist.removeEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"));
    this._proplist.removeEventListener(CellEvent.ITEM_CLICK, $m(this, "__cellClick"));
    this._proplist.removeEventListener(Event.CHANGE, $m(this, "__listChange"));
    if (this._petlist) {
      this._petlist.removeEventListener(CellEvent.ITEM_CLICK, $m(this, "__cellClick"));
    }
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__tabClick"));
    this._sortBagBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__sortBagClick"));
    this._trieveBtn.removeEventListener(MouseEvent.CLICK, $m(this, "___trieveBtnClick"));
    this._trieveBtnSprite.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "___trieveBtnOver"));
    this._trieveBtnSprite.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "___trieveBtnOut"));
    CellMenu.instance.removeEventListener(CellMenu.ADDPRICE, $m(this, "__cellAddPrice"));
    CellMenu.instance.removeEventListener(CellMenu.MOVE, $m(this, "__cellMove"));
    CellMenu.instance.removeEventListener(CellMenu.OPEN_CellMenu, $m(this, "__cellOpen"));
    CellMenu.instance.removeEventListener(CellMenu.USE, $m(this, "__cellUse"));
    CellMenu.instance.removeEventListener(CellMenu.OPEN_BATCH, $m(this, "__cellOpenBatch"));
    this._settingLockBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__openSettingLock"));
    this._settedLockBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__openModifyLock"));
    this._keySetBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__keySetFrameClick"));
    PlayerManager.Instance.Self.removeEventListener(BagEvent.CLEAR, $m(this, "__clearHandler"));
    PlayerManager.Instance.Self.removeEventListener(BagEvent.AFTERDEL, $m(this, "__clearHandler"));
    PlayerManager.Instance.Self.removeEventListener(BagEvent.CHANGEPSW, $m(this, "__clearHandler"));
    PlayerManager.Instance.Self.cardBagDic.removeEventListener(DictionaryEvent.ADD, $m(this, "__upData"));
    PlayerManager.Instance.Self.cardBagDic.removeEventListener(DictionaryEvent.UPDATE, $m(this, "__upData"));
    PlayerManager.Instance.Self.cardBagDic.removeEventListener(DictionaryEvent.REMOVE, $m(this, "__remove"));
    if (this._info) {
      this._info.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
      this._info.getBag(BagInfo.EQUIPBAG).removeEventListener(BagEvent.UPDATE, $m(this, "__onBagUpdateEQUIPBAG"));
      this._info.getBag(BagInfo.PROPBAG).removeEventListener(BagEvent.UPDATE, $m(this, "__onBagUpdatePROPBAG"));
    }
    if (this._bagLockControl) {
      this._bagLockControl.addEventListener(Event.COMPLETE, $m(this, "__onLockComplete"));
    }
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.USE_COLOR_SHELL, $m(this, "__useColorShell"));
  }

  __tabClick(param1: Event): void {
    SoundManager.instance.play("008");
    switch (this._btnGroup.selectIndex) {
      case 0:
        if (this._bagType == BagView.EQUIP) {
          return;
        }
        this.setBagType(BagView.EQUIP);
        break;
      case 1:
        if (this._bagType == BagView.PROP || this._bagType == BagView.PET) {
          return;
        }
        this.setBagType(!!this._isScreenFood ? int(int(BagView.PET)) : int(int(BagView.PROP)));
        break;
      case 2:
        if (PlayerManager.Instance.Self.Grade < 20) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.giftSystem.openCardBtn.text"));
          this._btnGroup.selectIndex = this._bagType;
          return;
        }
        if (this._bagType == BagView.CARD) {
          return;
        }
        this.createCard();
        break;
    }
  }

  createCard(): void {
    if (!BagView.isShowCardBag) {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onSmallLoadingClose"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIComplete"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUIProgress"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.CARD_SYSTEM);
    }
    else {
      if (this._bagList == null) {
        this._bagList = ComponentFactory.Instance.creatComponentByStylename("cardSyste.cardBagList");
        this.addChild(this._bagList);
        this._bagList.vectorListModel.appendAll(CardControl.Instance.model.getBagListData());
        DragManager.ListenWheelEvent($m(this._bagList, "onMouseWheel"));
        DragManager.changeCardState($m(CardControl.Instance, "setSignLockedCardNone"));
        PlayerManager.Instance.Self.cardBagDic.addEventListener(DictionaryEvent.ADD, $m(this, "__upData"));
        PlayerManager.Instance.Self.cardBagDic.addEventListener(DictionaryEvent.UPDATE, $m(this, "__upData"));
        PlayerManager.Instance.Self.cardBagDic.addEventListener(DictionaryEvent.REMOVE, $m(this, "__remove"));
      }
      this.setBagType(BagView.CARD);
    }
  }

  __onUIComplete(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.CARD_SYSTEM) {
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onSmallLoadingClose"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIComplete"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUIProgress"));
      UIModuleSmallLoading.Instance.hide();
      BagView.isShowCardBag = true;
      this.createCard();
    }
  }

  __onSmallLoadingClose(param1: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onSmallLoadingClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUIProgress"));
  }

  __onUIProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.CARD_SYSTEM) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  __upData(param1: DictionaryEvent): void {
    var _loc5_: any[] = null;
    var _loc6_: any[] = null;
    var _loc2_: CardInfo = $as(param1.data, CardInfo);
    var _loc3_: number = _loc2_.Place % 4 == 0 ? int(int(_loc2_.Place / 4 - 2)) : int(int(_loc2_.Place / 4 - 1));
    var _loc4_: number = _loc2_.Place % 4 == 0 ? int(int(4)) : int(int(_loc2_.Place % 4));
    if (this._bagList.vectorListModel.elements[_loc3_] == null) {
      _loc5_ = new Array();
      _loc5_[0] = _loc3_ + 1;
      _loc5_[_loc4_] = _loc2_;
      this._bagList.vectorListModel.append(_loc5_);
    }
    else {
      _loc6_ = $as(this._bagList.vectorListModel.elements[_loc3_], "Array");
      _loc6_[_loc4_] = _loc2_;
      this._bagList.vectorListModel.replaceAt(_loc3_, _loc6_);
    }
  }

  __remove(param1: DictionaryEvent): void {
    var _loc2_: CardInfo = $as(param1.data, CardInfo);
    var _loc3_: number = _loc2_.Place % 4 == 0 ? int(int(_loc2_.Place / 4 - 2)) : int(int(_loc2_.Place / 4 - 1));
    var _loc4_: number = _loc2_.Place % 4 == 0 ? int(int(4)) : int(int(_loc2_.Place % 4));
    var _loc5_: any[] = $as(this._bagList.vectorListModel.elements[_loc3_], "Array");
    _loc5_[_loc4_] = null;
    this._bagList.vectorListModel.replaceAt(_loc3_, _loc5_);
  }

  setBagType(param1: number): void {
    param1 |= 0;
    if (this._bagType == param1) {
      return;
    }
    this._bagType = param1;
    this.dispatchEvent(new Event(BagView.TABCHANGE));
    if (param1 == BagView.PET) {
      this._btnGroup.selectIndex = 1;
    }
    else {
      this._btnGroup.selectIndex = param1;
    }
    this._bgShape.visible = this._bagType == BagView.EQUIP || this._bagType == BagView.PROP || this._bagType == BagView.PET;
    this._equiplist.visible = this._bagType == BagView.EQUIP;
    this._proplist.visible = this._bagType == BagView.PROP;
    if (this._bagList) {
      this._bagList.visible = this._bgShapeII.visible = this._bagType == BagView.CARD;
    }
    this.set_breakBtn_enable();
    this._sellBtn.enable = this._breakBtn.enable = this._continueBtn.enable = this._bagType != BagView.CARD;
    if (this._petlist) {
      this._petlist.visible = this._bagType == BagView.PET;
    }
  }

  enableOrdisableSB(param1: boolean): void {
    if (this._tabBtn1) {
      this._tabBtn1.visible = param1;
    }
    if (this._tabBtn2) {
      this._tabBtn2.visible = param1;
    }
  }

  setBtnY(): void {
    if (this._continueBtn) {
      this._continueBtn.y = 400;
    }
    if (this._sellBtn) {
      this._sellBtn.y = 400;
    }
  }

  enableDressSelectedBtn(param1: boolean): void {
    this._flag = true;
    if (this._cardBtn) {
      this._cardBtn.visible = param1;
    }
    if (this._trieveBtnSprite) {
      this._trieveBtnSprite.visible = param1;
    }
    if (this._settedLockBtn) {
      this._settedLockBtn.visible = param1;
    }
    if (this._settingLockBtn) {
      this._settingLockBtn.visible = param1;
    }
    if (this._sortBagBtn) {
      this._sortBagBtn.visible = param1;
    }
    if (this._keySetBtn) {
      this._keySetBtn.visible = param1;
    }
    if (this._breakBtn) {
      this._breakBtn.visible = param1;
    }
  }

  deleteButtonForPet(): void {
  }

  isNeedCard(param1: boolean): void {
    this._cardBtn.enable = param1;
  }

  set_breakBtn_enable(): void {
  }

  set_text_location(): void {
  }

  set_btn_location(): void {
  }

  __onBagUpdateEQUIPBAG(param1: BagEvent): void {
    this.setBagCountShow(BagInfo.EQUIPBAG);
  }

  __onBagUpdatePROPBAG(param1: BagEvent): void {
    if (this.bagType != 21 && !this._isScreenFood && this.bagType != 2) {
      this.setBagCountShow(BagInfo.PROPBAG);
    }
  }

  __openSettingLock(param1: MouseEvent): void {
    if (this._openBagLock) {
      return;
    }
    SoundManager.instance.play("008");
    if (!this._bagLockControl) {
      this._bagLockControl = new BagLockedController();
    }
    this._openBagLock = true;
    this._bagLockControl.show();
    this._bagLockControl.addEventListener(Event.COMPLETE, $m(this, "__onLockComplete"));
    SharedManager.Instance.setBagLocked = true;
    SharedManager.Instance.save();
  }

  __openModifyLock(param1: MouseEvent): void {
    if (this._openBagLock) {
      return;
    }
    SoundManager.instance.play("008");
    if (!this._bagLockControl) {
      this._bagLockControl = new BagLockedController();
    }
    this._bagLockControl.show();
    this._openBagLock = true;
    this._bagLockControl.addEventListener(Event.COMPLETE, $m(this, "__onLockComplete"));
    SharedManager.Instance.setBagLocked = true;
    SharedManager.Instance.save();
  }

  __onLockComplete(param1: Event): void {
    this._bagLockControl.removeEventListener(Event.COMPLETE, $m(this, "__onLockComplete"));
    this._openBagLock = false;
  }

  ___trieveBtnClick(param1: MouseEvent): void {
    if (PlayerManager.Instance.Self.Grade < this._TRIEVENEEDLEVEL) {
      this._trieveBtn.setFrame(4);
      return;
    }
    SoundManager.instance.play("008");
    RetrieveController.Instance.start();
    RetrieveController.Instance.isBagOpen = true;
  }

  ___trieveBtnOver(param1: MouseEvent): void {
    var _loc2_: Point = null;
    if (PlayerManager.Instance.Self.Grade < this._TRIEVENEEDLEVEL) {
      this._trieveBtnTip.visible = true;
      LayerManager.Instance.addToLayer(this._trieveBtnTip, LayerManager.GAME_TOP_LAYER);
      _loc2_ = this._trieveBtn.localToGlobal(new Point(0, 0));
      this._trieveBtnTip.x = _loc2_.x;
      this._trieveBtnTip.y = _loc2_.y - this._trieveBtn.height;
    }
  }

  ___trieveBtnOut(param1: MouseEvent): void {
    this._trieveBtnTip.visible = false;
  }

  __sortBagClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: string = this._bagType == BagView.CARD ? LanguageMgr.GetTranslation("bagAndInfo.bag.sortBagClick.isSegistration2") : LanguageMgr.GetTranslation("bagAndInfo.bag.sortBagClick.isSegistration");
    AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), _loc2_, LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND).addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent$BagView"));
  }

  __frameEvent$BagView(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = $as(param1.target, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent$BagView"));
    _loc2_.dispose();
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        PlayerManager.Instance.Self.PropBag.sortBag(this._bagType, PlayerManager.Instance.Self.getBag(this._bagType), 0, 48, true);
        break;
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        PlayerManager.Instance.Self.PropBag.sortBag(this._bagType, PlayerManager.Instance.Self.getBag(this._bagType), 0, 48, false);
    }
  }

  __keySetFrameClick(param1: MouseEvent): void {
    SoundManager.instance.play("047");
    if (this._keySetFrame.visible) {
      this._keySetFrame.close();
    }
    else {
      this._keySetFrame.show();
    }
  }

  __onKeySetComplete(param1: Event): void {
    this._keySetFrame.removeEventListener(Event.COMPLETE, $m(this, "__onKeySetComplete"));
  }

  closeKeySetFrame(): void {
    if (this._keySetFrame.visible) {
      this._keySetFrame.close();
    }
  }

  __propertyChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get(PlayerInfo.MONEY) || param1.changedProperties.get(PlayerInfo.GOLD) || param1.changedProperties.get(PlayerInfo.MEDAL) || param1.changedProperties.get(PlayerInfo.GIFT)) {
      this.updateMoney();
    }
    else if (param1.changedProperties.get("bagLocked")) {
      this._bagLocked = this._info.bagLocked;
      this.updateLockState();
    }
    if (param1.changedProperties.get("Grade")) {
      if (PlayerManager.Instance.Self.Grade >= this._TRIEVENEEDLEVEL) {
        this._trieveBtn.enable = true;
        this._trieveBtn.setFrame(1);
        this._trieveBtnTip.visible = false;
        this._trieveBtn.tipData = LanguageMgr.GetTranslation("tank.view.equipretrieve.tip");
      }
    }
  }

  updateMoney(): void {
    if (this._info) {
      this._goldText.text = String(this._info.Gold);
      this._moneyText.text = String(this._info.Money);
      this._giftText.text = String(this._info.Gift);
      this._medalField.text = String(this._info.medal);
    }
    else {
      this._goldText.text = this._moneyText.text = this._giftText.text = "";
    }
  }

  __listChange(param1: Event): void {
    this.setBagType(BagInfo.EQUIPBAG);
  }

  __sellClick(param1: MouseEvent): void {
    if (!(this.state & this.STATE_SELL)) {
      this.state |= this.STATE_SELL;
      SoundManager.instance.play("008");
      this._sellBtn.dragStart(param1.stageX, param1.stageY);
      this._sellBtn.addEventListener(SellGoodsBtn.StopSell, $m(this, "__stopSell"));
      this.dispatchEvent(new Event("sellstart"));
      this.stage.addEventListener(MouseEvent.CLICK, $m(this, "__onStageClick_SellBtn"));
      param1.stopImmediatePropagation();
    }
    else {
      this.state = uint(~this.STATE_SELL & this.state);
      this._sellBtn.stopDrag();
    }
  }

  __stopSell(param1: Event): void {
    this.state = uint(~this.STATE_SELL & this.state);
    this._sellBtn.removeEventListener(SellGoodsBtn.StopSell, $m(this, "__stopSell"));
    this.dispatchEvent(new Event("sellstop"));
    if (this.stage) {
      this.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__onStageClick_SellBtn"));
    }
  }

  __onStageClick_SellBtn(param1: Event): void {
    this.state = uint(~this.STATE_SELL & this.state);
    this.dispatchEvent(new Event("sellstop"));
    if (this.stage) {
      this.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__onStageClick_SellBtn"));
    }
  }

  __breakClick(param1: MouseEvent): void {
    if (this._breakBtn.enable) {
      SoundManager.instance.play("008");
      if (PlayerManager.Instance.Self.bagLocked) {
        BaglockedManager.Instance.show();
      }
      else {
        this._breakBtn.dragStart(param1.stageX, param1.stageY);
      }
    }
  }

  resetMouse(): void {
    this.state = uint(~this.STATE_SELL & this.state);
    LayerManager.Instance.clearnStageDynamic();
    Mouse.show();
    this._breakBtn.stopDrag();
  }

  isOnlyGivingGoods(param1: InventoryItemInfo): boolean {
    return param1.IsBinds == false && EquipType.isPackage(param1) && param1.Property2 == "10";
  }

  __cellClick(param1: CellEvent): void {
    var _loc2_: BagCell = null;
    var _loc3_: InventoryItemInfo = null;
    var _loc4_: Point = null;
    if (!this._sellBtn.isActive) {
      param1.stopImmediatePropagation();
      _loc2_ = $as(param1.data, BagCell);
      if (_loc2_) {
        _loc3_ = $as(_loc2_.info, InventoryItemInfo);
      }
      if (_loc3_ == null) {
        return;
      }
      if (!_loc2_.locked) {
        SoundManager.instance.play("008");
        if (!this.isOnlyGivingGoods(_loc3_) && (_loc3_.getRemainDate() <= 0 && !EquipType.isProp(_loc3_) || EquipType.isPackage(_loc3_) || _loc3_.getRemainDate() <= 0 && _loc3_.TemplateID == 10200 || EquipType.canBeUsed(_loc3_))) {
          _loc4_ = this.localToGlobal(new Point(_loc2_.x, _loc2_.y));
          CellMenu.instance.show(_loc2_, _loc4_.x + 35, _loc4_.y + 77);
        }
        else {
          _loc2_.dragStart();
        }
      }
    }
  }

  set cellDoubleClickEnable(param1: boolean) {
    if (param1) {
      this._equiplist.addEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"));
    }
    else {
      this._equiplist.removeEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"));
    }
  }

  __cellDoubleClick(param1: CellEvent): void {
    var _loc6_: BaseAlerFrame = null;
    var _loc7_: number = 0;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    param1.stopImmediatePropagation();
    var _loc2_: BagCell = $as(param1.data, BagCell);
    var _loc3_: InventoryItemInfo = $as(_loc2_.info, InventoryItemInfo);
    var _loc4_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(_loc3_.TemplateID);
    var _loc5_: number = !!PlayerManager.Instance.Self.Sex ? int(int(1)) : int(int(2));
    if (_loc3_.getRemainDate() <= 0) {
      return;
    }
    if (_loc4_.NeedSex != _loc5_ && _loc4_.NeedSex != 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.data.player.SelfInfo.object"));
      return;
    }
    if (!_loc2_.locked) {
      if ((_loc2_.info.BindType == 1 || _loc2_.info.BindType == 2 || _loc2_.info.BindType == 3) && _loc2_.itemInfo.IsBinds == false) {
        _loc6_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.bagII.BagIIView.BindsInfo"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND);
        _loc6_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
        this.temInfo = _loc3_;
      }
      else {
        SoundManager.instance.play("008");
        if (PlayerManager.Instance.Self.canEquip(_loc3_)) {
          if (_loc3_.CategoryID == 50 || _loc3_.CategoryID == 51 || _loc3_.CategoryID == 52) {
            if (PetBagController.instance().view && PetBagController.instance().view.parent) {
              if (!PetBagController.instance().petModel.currentPetInfo) {
                MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.petEquipNo"));
                return;
              }
              SocketManager.Instance.out.addPetEquip(_loc2_.place, PetBagController.instance().petModel.currentPetInfo.Place, BagInfo.EQUIPBAG);
            }
            return;
          }
          _loc7_ = PlayerManager.Instance.getDressEquipPlace(_loc3_);
          SocketManager.Instance.out.sendMoveGoods(BagInfo.EQUIPBAG, _loc3_.Place, BagInfo.EQUIPBAG, _loc7_, _loc3_.Count);
        }
      }
    }
  }

  __onResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.target, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    _loc2_.dispose();
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      this.sendDefy();
    }
  }

  sendDefy(): void {
    var _loc1_: number = 0;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.canEquip(this.temInfo)) {
      if (this.temInfo.CategoryID == 50 || this.temInfo.CategoryID == 51 || this.temInfo.CategoryID == 52) {
        if (PetBagController.instance().view && PetBagController.instance().view.parent) {
          if (!PetBagController.instance().petModel.currentPetInfo) {
            return;
          }
          SocketManager.Instance.out.addPetEquip(this.temInfo.Place, PetBagController.instance().petModel.currentPetInfo.Place, BagInfo.EQUIPBAG);
        }
        return;
      }
      _loc1_ = PlayerManager.Instance.getDressEquipPlace(this.temInfo);
      SocketManager.Instance.out.sendMoveGoods(BagInfo.EQUIPBAG, this.temInfo.Place, BagInfo.EQUIPBAG, _loc1_, this.temInfo.Count);
    }
  }

  __cellAddPrice(param1: Event): void {
    var _loc2_: BagCell = CellMenu.instance.cell;
    if (_loc2_) {
      if (ShopManager.Instance.canAddPrice(_loc2_.itemInfo.TemplateID)) {
        if (PlayerManager.Instance.Self.bagLocked) {
          BaglockedManager.Instance.show();
          return;
        }
        AddPricePanel.Instance.setInfo(_loc2_.itemInfo, false);
        AddPricePanel.Instance.show();
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.cantAddPrice"));
      }
    }
  }

  __cellMove(param1: Event): void {
    var _loc2_: BagCell = CellMenu.instance.cell;
    if (_loc2_) {
      _loc2_.dragStart();
    }
  }

  __cellOpenBatch(param1: Event): void {
    var _loc3_: OpenBatchView = null;
    var _loc2_: BagCell = $as(CellMenu.instance.cell, BagCell);
    if (_loc2_ != null && _loc2_.itemInfo != null) {
      if (PlayerManager.Instance.Self.bagLocked) {
        BaglockedManager.Instance.show();
        return;
      }
      _loc3_ = ComponentFactory.Instance.creatComponentByStylename("bag.OpenBatchView");
      _loc3_.item = _loc2_.itemInfo;
      LayerManager.Instance.addToLayer(_loc3_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
  }

  __cellOpen(param1: Event): void {
    var _loc3_: number = NaN;
    var _loc4_: Date = null;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    param1.stopPropagation();
    var _loc2_: BagCell = $as(CellMenu.instance.cell, BagCell);
    this._currentCell = _loc2_;
    if (_loc2_ != null && _loc2_.itemInfo != null) {
      if (PlayerManager.Instance.Self.bagLocked) {
        BaglockedManager.Instance.show();
        return;
      }
      _loc3_ = !!PlayerManager.Instance.Self.Sex ? Number(Number(1)) : Number(Number(2));
      if (_loc2_.info.NeedSex != 0 && _loc3_ != _loc2_.info.NeedSex) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.sexErr"));
        return;
      }
      if (PlayerManager.Instance.Self.Grade >= _loc2_.info.NeedLevel) {
        if (_loc2_.info.TemplateID == EquipType.VIP_COIN && !PlayerManager.Instance.Self.IsVIP) {
          param1.stopImmediatePropagation();
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.vip.vipIcon.notVip"));
        }
        else if (_loc2_.info.TemplateID == EquipType.ROULETTE_BOX) {
          RouletteManager.instance.useRouletteBox(_loc2_);
        }
        else if (_loc2_.info.TemplateID == EquipType.SURPRISE_ROULETTE_BOX) {
          param1.stopImmediatePropagation();
          RouletteManager.instance.useSurpriseRoulette(_loc2_);
        }
        else if (EquipType.isCaddy(_loc2_.info)) {
          param1.stopImmediatePropagation();
          RouletteManager.instance.useCaddy(_loc2_);
        }
        else if (EquipType.isBeadNeedOpen(_loc2_.info)) {
          param1.stopImmediatePropagation();
          RouletteManager.instance.useBead(_loc2_.info.TemplateID);
        }
        else if (EquipType.isOfferPackage(_loc2_.info)) {
          param1.stopImmediatePropagation();
          RouletteManager.instance.useOfferPack(_loc2_);
        }
        else if (EquipType.isTimeBox(_loc2_.info)) {
          _loc4_ = DateUtils.getDateByStr((_loc2_.info as InventoryItemInfo).BeginDate);
          _loc5_ = int(int(_loc2_.info.Property3) * 60 - (TimeManager.Instance.Now().getTime() - _loc4_.getTime()) / 1000);
          if (_loc5_ <= 0) {
            SocketManager.Instance.out.sendItemOpenUp(_loc2_.itemInfo.BagType, _loc2_["place"]);
          }
          else {
            _loc6_ = int(_loc5_ / 3600);
            _loc7_ = int(_loc5_ % 3600 / 60);
            _loc7_ = _loc7_ > 0 ? int(int(_loc7_)) : int(int(1));
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.userGuild.boxTip", _loc6_, _loc7_));
          }
        }
        else if (_loc2_.info.CategoryID == EquipType.CARDBOX) {
          param1.stopImmediatePropagation();
          RouletteManager.instance.useCard(_loc2_);
        }
        else if (_loc2_.info.TemplateID == EquipType.MY_CARDBOX) {
          RouletteManager.instance.useBead(_loc2_.info.TemplateID);
        }
        else if (EquipType.PET_EGG == _loc2_.info.CategoryID) {
          SocketManager.Instance.out.sendAddPet(_loc2_.itemInfo.Place, _loc2_.itemInfo.BagType);
        }
        else {
          SocketManager.Instance.out.sendItemOpenUp(_loc2_.itemInfo.BagType, _loc2_["place"]);
        }
      }
      else if (_loc2_.info.CategoryID == EquipType.CARDBOX) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.cardSystem.bagView.openCardBox.level"));
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.BagIIView.level"));
      }
    }
  }

  __cellUse(param1: Event): void {
    var _loc3_: BaseAlerFrame = null;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    param1.stopImmediatePropagation();
    var _loc2_: BagCell = $as(CellMenu.instance.cell, BagCell);
    if (!_loc2_ || _loc2_.info == null) {
      return;
    }
    if (_loc2_.info.TemplateID == EquipType.WISHBEAD_ATTACK || _loc2_.info.TemplateID == EquipType.WISHBEAD_DEFENSE || _loc2_.info.TemplateID == EquipType.WISHBEAD_AGILE) {
      BagStore.instance.show(BagStore.FORGE_STORE, 1);
      return;
    }
    if (_loc2_.info.TemplateID == EquipType.REWORK_NAME) {
      this.startReworkName(_loc2_.bagType, _loc2_.place);
      return;
    }
    if (_loc2_.info.CategoryID == 11 && _loc2_.info.Property1 == "5" && _loc2_.info.Property2 != "0") {
      this.showChatBugleInputFrame(_loc2_.info.TemplateID);
      return;
    }
    if (_loc2_.info.CategoryID == EquipType.TEXP_TASK) {
      if (PlayerManager.Instance.Self.Grade < 10) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("texpSystem.view.TexpCell.noGrade"));
        return;
      }
      if (TexpManager.Instance.getLv(TexpManager.Instance.getExp(int(_loc2_.info.Property1))) >= PlayerManager.Instance.Self.Grade + 5) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("texpSystem.view.TexpCell.lvToplimit"));
        return;
      }
      if (TaskManager.texpQuests.length > 0) {
        this._tmpCell = _loc2_;
        _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("texpSystem.view.TexpView.refreshTaskTip"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND);
        _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__texpResponse"));
        return;
      }
      SocketManager.Instance.out.sendTexp(-1, _loc2_.info.TemplateID, _loc2_.place);
      return;
    }
    if (_loc2_.info.TemplateID == EquipType.CONSORTIA_REWORK_NAME) {
      if (PlayerManager.Instance.Self.ConsortiaID == 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.ConsortiaReworkNameView.consortiaNameAlert1"));
        return;
      }
      if (PlayerManager.Instance.Self.NickName != PlayerManager.Instance.Self.consortiaInfo.ChairmanName) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.ConsortiaReworkNameView.consortiaNameAlert2"));
        return;
      }
      this.startupConsortiaReworkName(_loc2_.bagType, _loc2_.place);
      return;
    }
    if (_loc2_.info.TemplateID == EquipType.CHANGE_SEX) {
      this.startupChangeSex(_loc2_.bagType, _loc2_.place);
      return;
    }
    if (_loc2_.info.CategoryID == EquipType.TITLE_CARD) {
      SocketManager.Instance.out.sendNewTitleCard(_loc2_.itemInfo.Place, _loc2_.itemInfo.BagType);
    }
    if (_loc2_.info.CategoryID == 11 && int(_loc2_.info.Property1) == 37) {
      if (!PlayerManager.Instance.Self.Bag.getItemAt(6)) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.bagAndInfo.ColorShell.NoWeapon"));
        return;
      }
      if (PlayerManager.Instance.Self.Bag.getItemAt(6).StrengthenLevel >= 10) {
        SocketManager.Instance.out.sendUseChangeColorShell(_loc2_.bagType, _loc2_.place);
        return;
      }
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("bagAndInfo.bag.UnableUseColorShell"));
    }
    if (_loc2_.info.TemplateID == EquipType.COLORCARD) {
      if (!this._changeColorController) {
        this._changeColorController = new ChangeColorController();
      }
      this._changeColorController.changeColorModel.place = _loc2_.place;
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__changeColorProgress"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__changeColorComplete"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.CHANGECOLOR);
    }
    else if (_loc2_.info.TemplateID != EquipType.TRANSFER_PROP) {
      if (_loc2_.info.CategoryID == 11 && (int(_loc2_.info.Property1) == 27 || int(_loc2_.info.Property1) == 29)) {
        if (this._self.Grade < 25) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.pets.openTxt", 25));
          return;
        }
      }
      else {
        if (PlayerManager.Instance.Self.bagLocked) {
          BaglockedManager.Instance.show();
          return;
        }
        if (_loc2_.info.CategoryID == 11 && int(_loc2_.info.Property1) == 100) {
          this.useProp(_loc2_.itemInfo);
        }
        else {
          this.useCard(_loc2_.itemInfo);
        }
      }
    }
    else if (_loc2_.info.TemplateID == EquipType.GEMSTONE) {
      if (PlayerManager.Instance.Self.Grade < 30) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("gemstone.limitLevel.tipTxt"));
        return;
      }
      if ($is(this, ConsortionBankBagView)) {
        BagStore.instance.isFromConsortionBankFrame = true;
      }
      else {
        BagStore.instance.isFromBagFrame = true;
      }
      BagStore.instance.show(BagStore.FORGE_STORE, 3);
    }
  }

  __texpResponse(param1: FrameEvent): void {
    SoundManager.instance.playButtonSound();
    var _loc2_: BaseAlerFrame = $as(param1.target, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__texpResponse"));
    _loc2_.dispose();
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      if (PlayerManager.Instance.Self.Money < 100) {
        LeavePageManager.showFillFrame();
        this._tmpCell = null;
        return;
      }
      SocketManager.Instance.out.sendTexp(-1, this._tmpCell.info.TemplateID, this._tmpCell.place);
      this._tmpCell = null;
    }
  }

  __onClose(param1: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__changeColorProgress"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__changeColorComplete"));
  }

  __changeColorProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.CHANGECOLOR) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  __changeColorComplete(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.CHANGECOLOR) {
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__changeColorProgress"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__changeColorComplete"));
      UIModuleSmallLoading.Instance.hide();
      this._changeColorController.show();
    }
  }

  useCard(param1: InventoryItemInfo): void {
    if (param1.TemplateID == EquipType.FREE_PROP_CARD || param1.TemplateID == EquipType.DOUBLE_EXP_CARD || param1.TemplateID == EquipType.DOUBLE_GESTE_CARD || param1.TemplateID == EquipType.PREVENT_KICK || param1.TemplateID.toString().substring(0, 3) == "119" || param1.TemplateID == EquipType.VIPCARD) {
      if (this._self.Grade < 3 && (param1.TemplateID == EquipType.VIPCARD || param1.TemplateID == EquipType.VIPCARD_TEST)) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.functionLimitTip", 3));
        return;
      }
      SocketManager.Instance.out.sendUseCard(param1.BagType, param1.Place, [param1.TemplateID], param1.PayType);
    }
  }

  useProp(param1: InventoryItemInfo): void {
    if (!param1) {
      return;
    }
    SocketManager.Instance.out.sendUseProp(param1.BagType, param1.Place, [param1.TemplateID], param1.PayType);
  }

  createBreakWin(param1: BagCell): void {
    SoundManager.instance.play("008");
    var _loc2_: BreakGoodsView = ComponentFactory.Instance.creatComponentByStylename("breakGoodsView");
  }

  setCellInfo(param1: number, param2: InventoryItemInfo): void {
    param1 |= 0;
    this._currentList.setCellInfo(param1, param2);
  }

  dispose(): void {
    this._flag = false;
    this.removeEvents();
    this.resetMouse();
    NewHandContainer.Instance.clearArrowByID(ArrowType.BAG_WEAPON_BACK);
    BagView.isFlag = false;
    this._changeColorController = null;
    if (this._bagLockControl) {
      this._bagLockControl.close();
    }
    this._bagLockControl = null;
    this._info = null;
    this._lists = null;
    this._tmpCell = null;
    this._self.getBag(BagInfo.EQUIPBAG).removeEventListener(BagEvent.UPDATE, $m(this, "__onBagUpdateEQUIPBAG"));
    this._self.getBag(BagInfo.PROPBAG).removeEventListener(BagEvent.UPDATE, $m(this, "__onBagUpdatePROPBAG"));
    this._sellBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__sellClick"));
    this._sellBtn.removeEventListener(SellGoodsBtn.StopSell, $m(this, "__stopSell"));
    this._breakBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__breakClick"));
    if (this._goodsNumInfoBg) {
      ObjectUtils.disposeObject(this._goodsNumInfoBg);
    }
    this._goodsNumInfoBg = null;
    if (this._goodsNumInfoText) {
      ObjectUtils.disposeObject(this._goodsNumInfoText);
    }
    this._goodsNumInfoText = null;
    if (this._goodsNumTotalText) {
      ObjectUtils.disposeObject(this._goodsNumTotalText);
    }
    this._goodsNumTotalText = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._petlist) {
      ObjectUtils.disposeObject(this._petlist);
    }
    this._petlist = null;
    if (this._goldText) {
      ObjectUtils.disposeObject(this._goldText);
    }
    this._goldText = null;
    if (this._moneyText) {
      ObjectUtils.disposeObject(this._moneyText);
    }
    this._moneyText = null;
    if (this._giftText) {
      ObjectUtils.disposeObject(this._giftText);
    }
    this._giftText = null;
    if (this._medalField) {
      ObjectUtils.disposeObject(this._medalField);
    }
    this._medalField = null;
    if (this._sortBagBtn) {
      ObjectUtils.disposeObject(this._sortBagBtn);
    }
    this._sortBagBtn = null;
    if (this._trieveBtn) {
      ObjectUtils.disposeObject(this._trieveBtn);
    }
    this._trieveBtn = null;
    if (this._settingLockBtn) {
      ObjectUtils.disposeObject(this._settingLockBtn);
    }
    this._settingLockBtn = null;
    if (this._settedLockBtn) {
      ObjectUtils.disposeObject(this._settedLockBtn);
    }
    this._settedLockBtn = null;
    if (this._keySetFrame) {
      ObjectUtils.disposeObject(this._keySetFrame);
    }
    this._keySetFrame = null;
    if (this._keySetBtn) {
      ObjectUtils.disposeObject(this._keySetBtn);
    }
    this._keySetBtn = null;
    if (this._breakBtn) {
      ObjectUtils.disposeObject(this._breakBtn);
    }
    this._breakBtn = null;
    if (this._currentList) {
      ObjectUtils.disposeObject(this._currentList);
    }
    this._currentList = null;
    if (this._sellBtn) {
      ObjectUtils.disposeObject(this._sellBtn);
    }
    this._sellBtn = null;
    if (this._proplist) {
      ObjectUtils.disposeObject(this._proplist);
    }
    this._proplist = null;
    if (this._equiplist) {
      ObjectUtils.disposeObject(this._equiplist);
    }
    this._equiplist = null;
    if (this._bgShape) {
      ObjectUtils.disposeObject(this._bgShape);
    }
    this._bgShape = null;
    if (this._goldButton) {
      ObjectUtils.disposeObject(this._goldButton);
    }
    this._goldButton = null;
    if (this._giftButton) {
      ObjectUtils.disposeObject(this._giftButton);
    }
    this._giftButton = null;
    if (this._moneyButton) {
      ObjectUtils.disposeObject(this._moneyButton);
    }
    this._moneyButton = null;
    if (this._medalButton) {
      ObjectUtils.disposeObject(this._medalButton);
    }
    this._medalButton = null;
    if (this._trieveBtnSprite) {
      ObjectUtils.disposeObject(this._trieveBtnSprite);
    }
    this._trieveBtnSprite = null;
    if (this._trieveBtnTip) {
      ObjectUtils.disposeObject(this._trieveBtnTip);
    }
    this._trieveBtnTip = null;
    if (this._continueBtn) {
      ObjectUtils.disposeObject(this._continueBtn);
    }
    this._continueBtn = null;
    if (this._chatBugleInputFrame) {
      ObjectUtils.disposeObject(this._chatBugleInputFrame);
    }
    this._chatBugleInputFrame = null;
    if (this._bgShapeII) {
      ObjectUtils.disposeObject(this._bgShapeII);
    }
    this._bgShapeII = null;
    if (this._bagList) {
      ObjectUtils.disposeObject(this._bagList);
    }
    this._bagList = null;
    if (this._equipBtn) {
      ObjectUtils.disposeObject(this._equipBtn);
    }
    this._equipBtn = null;
    if (this._propBtn) {
      ObjectUtils.disposeObject(this._propBtn);
    }
    this._propBtn = null;
    if (this._cardBtn) {
      ObjectUtils.disposeObject(this._cardBtn);
    }
    this._cardBtn = null;
    if (this._reworknameView) {
      this.shutdownReworkName();
    }
    if (this._consortaiReworkName) {
      this.shutdownConsortiaReworkName();
    }
    if (CellMenu.instance.showed) {
      CellMenu.instance.hide();
    }
    AddPricePanel.Instance.close();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  setBagCountShow(param1: number): void {
    param1 |= 0;
    var _loc2_: number = 0;
    var _loc3_: GlowFilter = null;
    var _loc4_: number = 0;
    switch (param1) {
      case BagInfo.EQUIPBAG:
        _loc2_ = PlayerManager.Instance.Self.getBag(param1).itemBgNumber(this._equiplist._startIndex, this._equiplist._stopIndex);
        if (_loc2_ >= 49) {
          _loc4_ = 16711680;
          _loc3_ = new GlowFilter(16777215, 0.5, 3, 3, 10);
        }
        else {
          _loc4_ = 1310468;
          _loc3_ = new GlowFilter(876032, 0.5, 3, 3, 10);
        }
        break;
      case BagInfo.PROPBAG:
        _loc2_ = PlayerManager.Instance.Self.getBag(param1).itemBgNumber(0, BagInfo.MAXPROPCOUNT);
        if (_loc2_ >= BagInfo.MAXPROPCOUNT + 1) {
          _loc4_ = 16711680;
          _loc3_ = new GlowFilter(16777215, 0.5, 3, 3, 10);
        }
        else {
          _loc4_ = 1310468;
          _loc3_ = new GlowFilter(876032, 0.5, 3, 3, 10);
        }
    }
    this._goodsNumInfoText.textColor = _loc4_;
    this._goodsNumInfoText.filters = [_loc3_];
    this._goodsNumInfoText.text = _loc2_.toString();
    this.setBagType(param1);
  }

  get info(): SelfInfo {
    return this._info;
  }

  set info(param1: SelfInfo) {
    if (this._info) {
      this._info.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
      this._info.getBag(BagInfo.EQUIPBAG).removeEventListener(BagEvent.UPDATE, $m(this, "__onBagUpdateEQUIPBAG"));
      this._info.getBag(BagInfo.PROPBAG).removeEventListener(BagEvent.UPDATE, $m(this, "__onBagUpdatePROPBAG"));
      PlayerManager.Instance.Self.removeEventListener(BagEvent.CLEAR, $m(this, "__clearHandler"));
      PlayerManager.Instance.Self.removeEventListener(BagEvent.AFTERDEL, $m(this, "__clearHandler"));
      PlayerManager.Instance.Self.removeEventListener(BagEvent.CHANGEPSW, $m(this, "__clearHandler"));
    }
    this._info = param1;
    if (this._info) {
      this._info.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
      this._info.getBag(BagInfo.EQUIPBAG).addEventListener(BagEvent.UPDATE, $m(this, "__onBagUpdateEQUIPBAG"));
      this._info.getBag(BagInfo.PROPBAG).addEventListener(BagEvent.UPDATE, $m(this, "__onBagUpdatePROPBAG"));
      PlayerManager.Instance.Self.addEventListener(BagEvent.CLEAR, $m(this, "__clearHandler"));
      PlayerManager.Instance.Self.addEventListener(BagEvent.AFTERDEL, $m(this, "__clearHandler"));
      PlayerManager.Instance.Self.addEventListener(BagEvent.CHANGEPSW, $m(this, "__clearHandler"));
    }
    this.updateView();
  }

  startReworkName(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._reworknameView = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.ReworkName.ReworkNameFrame");
    LayerManager.Instance.addToLayer(this._reworknameView, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this._reworknameView.initialize(param1, param2);
    this._reworknameView.addEventListener(Event.COMPLETE, $m(this, "__onRenameComplete"));
  }

  shutdownReworkName(): void {
    this._reworknameView.removeEventListener(Event.COMPLETE, $m(this, "__onRenameComplete"));
    ObjectUtils.disposeObject(this._reworknameView);
    this._reworknameView = null;
  }

  __onRenameComplete(param1: Event): void {
    this.shutdownReworkName();
  }

  startupConsortiaReworkName(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._consortaiReworkName = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.ReworkName.ReworkNameConsortia");
    LayerManager.Instance.addToLayer(this._consortaiReworkName, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this._consortaiReworkName.initialize(param1, param2);
    this._consortaiReworkName.addEventListener(Event.COMPLETE, $m(this, "__onConsortiaRenameComplete"));
  }

  shutdownConsortiaReworkName(): void {
    this._consortaiReworkName.removeEventListener(Event.COMPLETE, $m(this, "__onConsortiaRenameComplete"));
    ObjectUtils.disposeObject(this._consortaiReworkName);
    this._consortaiReworkName = null;
  }

  showChatBugleInputFrame(param1: number): void {
    param1 |= 0;
    if (this._chatBugleInputFrame == null) {
      this._chatBugleInputFrame = ComponentFactory.Instance.creat("chat.BugleInputFrame");
    }
    this._chatBugleInputFrame.templateID = param1;
    LayerManager.Instance.addToLayer(this._chatBugleInputFrame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  __onConsortiaRenameComplete(param1: Event): void {
    this.shutdownConsortiaReworkName();
  }

  hide(): void {
    if (this._reworknameView) {
      this.shutdownReworkName();
    }
    if (this._consortaiReworkName) {
      this.shutdownConsortiaReworkName();
    }
    this.closeKeySetFrame();
  }

  judgeAndPlayCardMovie(): void {
    var _loc3_: CardInfo = null;
    var _loc4_: Sprite = null;
    var _loc5_: ItemTemplateInfo = null;
    var _loc6_: BaseCell = null;
    var _loc7_: GradientText = null;
    var _loc1_: ItemTemplateInfo = this._currentCell.info;
    var _loc2_: DictionaryData = PlayerManager.Instance.Self.cardBagDic;
    for (_loc3_ of $each(_loc2_)) {
      if (_loc3_.TemplateID == int(_loc1_.Property5)) {
        return;
      }
    }
    SocketManager.Instance.out.sendFirstGetCards();
    this.dispatchEvent(new Event(BagView.FIRST_GET_CARD, true));
    this.getNewCardMovie = $as(ClassUtils.CreatInstance("asset.getNecCard.movie"), MovieClip);
    PositionUtils.setPos(this.getNewCardMovie, "BagView.NewCardMovie.Pos");
    _loc4_ = new Sprite();
    _loc4_.graphics.beginFill(16777215, 0);
    _loc4_.graphics.drawRect(0, 0, 113, 156);
    _loc4_.graphics.endFill();
    _loc5_ = ItemManager.Instance.getTemplateById(int(_loc1_.Property5));
    _loc6_ = new BaseCell(_loc4_, _loc5_);
    this.getNewCardMovie["card"].addChild(_loc6_);
    _loc7_ = ComponentFactory.Instance.creatComponentByStylename("getNewCardMovie.text");
    _loc7_.text = LanguageMgr.GetTranslation("ddt.cardSystem.getNewCard.name", _loc5_.Name);
    _loc7_.x -= (_loc7_.textWidth - _loc6_.width) / 6;
    this.getNewCardMovie["word"].addChild(_loc7_);
    LayerManager.Instance.addToLayer(this.getNewCardMovie, LayerManager.STAGE_TOP_LAYER, false, LayerManager.ALPHA_BLOCKGOUND);
    this.getNewCardMovie.gotoAndPlay(1);
    this.getNewCardMovie.addEventListener(Event.COMPLETE, $m(this, "__showOver"));
    this._soundControl = new SoundTransform();
    if (SoundManager.instance.allowSound) {
      this._soundControl.volume = 1;
    }
    else {
      this._soundControl.volume = 0;
    }
    this.getNewCardMovie.soundTransform = this._soundControl;
  }

  __showOver(param1: Event): void {
    this.getNewCardMovie.removeEventListener(Event.COMPLETE, $m(this, "__showOver"));
    this._soundControl.volume = 0;
    this.getNewCardMovie.soundTransform = this._soundControl;
    this._soundControl = null;
    ObjectUtils.disposeObject(this.getNewCardMovie);
    this.getNewCardMovie = null;
  }

  _isSkillCanUse(): boolean {
    var _loc1_: boolean = false;
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GAIN_TEN_PERSENT) && PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GAIN_ADDONE) && PlayerManager.Instance.Self.IsWeakGuildFinish(Step.THREE_OPEN) && PlayerManager.Instance.Self.IsWeakGuildFinish(Step.TWO_OPEN) && PlayerManager.Instance.Self.IsWeakGuildFinish(Step.THIRTY_OPEN)) {
      _loc1_ = true;
    }
    return _loc1_;
  }

  startupChangeSex(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: ChangeSexAlertFrame = ComponentFactory.Instance.creat("bagAndInfo.bag.changeSexAlert");
    _loc3_.bagType = param1;
    _loc3_.place = param2;
    _loc3_.info = this.getAlertInfo("tank.view.bagII.changeSexAlert", true);
    _loc3_.addEventListener(ComponentEvent.PROPERTIES_CHANGED, $m(this, "__onAlertSizeChanged"));
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    LayerManager.Instance.addToLayer(_loc3_, LayerManager.GAME_DYNAMIC_LAYER, _loc3_.info.frameCenter, LayerManager.BLCAK_BLOCKGOUND);
    StageReferance.stage.focus = _loc3_;
  }

  getAlertInfo(param1: string, param2: boolean = false): AlertInfo {
    var _loc3_: AlertInfo = new AlertInfo();
    _loc3_.autoDispose = true;
    _loc3_.showSubmit = true;
    _loc3_.showCancel = param2;
    _loc3_.enterEnable = true;
    _loc3_.escEnable = true;
    _loc3_.moveEnable = false;
    _loc3_.title = LanguageMgr.GetTranslation("AlertDialog.Info");
    _loc3_.data = LanguageMgr.GetTranslation(param1);
    return _loc3_;
  }

  __onAlertSizeChanged(param1: ComponentEvent): void {
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    if (_loc2_.info.frameCenter) {
      _loc2_.x = (StageReferance.stageWidth - _loc2_.width) / 2;
      _loc2_.y = (StageReferance.stageHeight - _loc2_.height) / 2;
    }
  }

  __onAlertResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: ChangeSexAlertFrame = (param1.currentTarget as ChangeSexAlertFrame);
    _loc2_.removeEventListener(ComponentEvent.PROPERTIES_CHANGED, $m(this, "__onAlertSizeChanged"));
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        SocketManager.Instance.out.sendChangeSex(_loc2_.bagType, _loc2_.place);
    }
    _loc2_.dispose();
    _loc2_ = null;
  }

  __changeSexHandler(param1: CrazyTankSocketEvent): void {
    var _loc3_: SimpleAlert = null;
    SocketManager.Instance.socket.close();
    var _loc2_: boolean = param1.pkg.readBoolean();
    if (_loc2_) {
      _loc3_ = ComponentFactory.Instance.creat("sellGoodsAlert");
      _loc3_.info = this.getAlertInfo("tank.view.bagII.changeSexAlert.success", false);
      _loc3_.addEventListener(ComponentEvent.PROPERTIES_CHANGED, $m(this, "__onAlertSizeChanged"));
      _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onSuccessAlertResponse"));
      LayerManager.Instance.addToLayer(_loc3_, LayerManager.GAME_DYNAMIC_LAYER, _loc3_.info.frameCenter, LayerManager.BLCAK_BLOCKGOUND);
      StageReferance.stage.focus = _loc3_;
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.changeSexAlert.failed"));
    }
  }

  __onSuccessAlertResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    ExternalInterface.call("WindowReturn");
  }

}
$class(BagView, "bagAndInfo.bag.BagView", {
  fields(this: BagView) {
    this._index = 0;
    this.STATE_SELL = 1;
    this._bgShape ??= null;
    this._bgShapeII ??= null;
    this.state = 0;
    this._info ??= null;
    this._equiplist ??= null;
    this._proplist ??= null;
    this._petlist ??= null;
    this._sellBtn ??= null;
    this._continueBtn ??= null;
    this._lists ??= null;
    this._currentList ??= null;
    this._breakBtn ??= null;
    this._keySetBtn ??= null;
    this._keySetFrame ??= null;
    this._chatBugleInputFrame ??= null;
    this._bagType ??= 0;
    this._settedLockBtn ??= null;
    this._settingLockBtn ??= null;
    this._bagLocked ??= false;
    this._sortBagBtn ??= null;
    this._trieveBtn ??= null;
    this._trieveBtnSprite ??= null;
    this._trieveBtnTip ??= null;
    this._self ??= null;
    this._goldText ??= null;
    this._moneyText ??= null;
    this._giftText ??= null;
    this._medalField ??= null;
    this._goldButton ??= null;
    this._giftButton ??= null;
    this._moneyButton ??= null;
    this._medalButton ??= null;
    this._bg ??= null;
    this._tabBtn1 ??= null;
    this._tabBtn2 ??= null;
    this._equipBtn ??= null;
    this._propBtn ??= null;
    this._cardBtn ??= null;
    this._btnGroup ??= null;
    this._goodsNumInfoBg ??= null;
    this._goodsNumInfoText ??= null;
    this._goodsNumTotalText ??= null;
    this._changeColorController ??= null;
    this._reworknameView ??= null;
    this._consortaiReworkName ??= null;
    this._baseAlerFrame ??= null;
    this._openBagLock = false;
    this._TRIEVENEEDLEVEL = 16;
    this._bagList ??= null;
    this._isScreenFood = false;
    this._isPetBag ??= false;
    this._petbagBg ??= null;
    this._petbagText ??= null;
    this._flag = false;
    this._bagLockControl ??= null;
    this.temInfo ??= null;
    this._currentCell ??= null;
    this._tmpCell ??= null;
    this.getNewCardMovie ??= null;
    this._soundControl ??= null;
    this._equipBagPage = 1;
    this._self = PlayerManager.Instance.Self;
  },
  describe: "a:bagType:int:readonly;a:sortBagEnable:Boolean:writeonly;a:breakBtnEnable:Boolean:writeonly;a:trieveBtnEnable:Boolean:writeonly;a:sortBagFilter:Array:writeonly;a:breakBtnFilter:Array:writeonly;a:isScreenFood:Boolean:writeonly;a:sorGoodsEnabel:Boolean:writeonly;a:cellDoubleClickEnable:Boolean:writeonly;a:info:ddt.data.player::SelfInfo:readwrite",
});
