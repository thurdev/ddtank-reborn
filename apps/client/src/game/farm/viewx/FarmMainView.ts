// Gerado de `farm/viewx/FarmMainView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, Class } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { FarmFriendListView } from "./FarmFriendListView";
import { FarmKillCropCell } from "./FarmKillCropCell";
import { FarmFieldsView } from "./FarmFieldsView";
import { FarmPlayer } from "../player/FarmPlayer";
import { SceneScene } from "../../ddt/view/scenePathSearcher/SceneScene";
import { ManureOrSeedSelectedView } from "./ManureOrSeedSelectedView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { PNGHitAreaFactory } from "../../com/pickgliss/utils/PNGHitAreaFactory";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { FarmModelController } from "../FarmModelController";
import { ServerConfigManager } from "../../ddt/manager/ServerConfigManager";
import { PlayerVO } from "../player/vo/PlayerVO";
import { PathMapHitTester } from "../../ddt/view/scenePathSearcher/PathMapHitTester";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { SceneCharacterEvent } from "../../ddt/events/SceneCharacterEvent";
import { Point } from "@ddt/flash/geom/Point";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { getTimer } from "@ddt/flash/utils/functions";
import { SceneCharacterDirection } from "../../ddt/view/sceneCharacter/SceneCharacterDirection";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { FarmEvent } from "../event/FarmEvent";
import { PetBagController } from "../../petsBag/controller/PetBagController";
import { PetFarmGuildeTaskType } from "../../petsBag/data/PetFarmGuildeTaskType";
import { ArrowType } from "../../trainer/data/ArrowType";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { UpdatePetFarmGuildeEvent } from "../../petsBag/event/UpdatePetFarmGuildeEvent";
import { SelectComposeItemEvent } from "../view/compose/event/SelectComposeItemEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { UICreatShortcut } from "../../com/pickgliss/ui/UICreatShortcut";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { SimpleButton } from "@ddt/flash/display/SimpleButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { MovieImage } from "../../com/pickgliss/ui/image/MovieImage";
import type { FarmBuyExpFrame } from "./FarmBuyExpFrame";
import type { FarmHelperView } from "./helper/FarmHelperView";
import type { FarmShopView } from "./shop/FarmShopView";
import type { FieldVO } from "../modelx/FieldVO";
import type { AdoptPetsGuideView } from "../../petsBag/view/AdoptPetsGuideView";
import type { AdoptPetsView } from "../../petsBag/view/AdoptPetsView";

export class FarmMainView extends Sprite {
  declare _bgSprite: Sprite;
  declare _bg: Bitmap;
  declare _water: MovieClip;
  declare _water1: MovieClip;
  declare _waterwheel: MovieClip;
  declare _float: MovieClip;
  declare _pastureHouseBtn: MovieClip;
  declare _pastureHitArea: Sprite;
  declare _friendListView: FarmFriendListView;
  declare _farmHelperBtn: BaseButton;
  declare _farmShopBtn: BaseButton;
  declare _doSeedBtn: BaseButton;
  declare _doMatureBtn: BaseButton;
  declare _goHomeBtn: BaseButton;
  declare _buyExpBtn: SimpleBitmapButton;
  declare _goTreasureBtn: SimpleButton;
  declare _farmShovelBtn: FarmKillCropCell;
  declare _arrangeBtn: BaseButton;
  declare _fireflyMC1: MovieClip;
  declare _fireflyMC2: MovieClip;
  declare _fireflyMC3: MovieClip;
  declare _startHelperMC: MovieClip;
  declare _farmPromptPop: Bitmap;
  declare _fieldView: FarmFieldsView;
  declare _hostNameBmp: Bitmap;
  declare _farmName: FilterFrameText;
  declare _newPetPao: Bitmap;
  declare _newdragon: Bitmap;
  declare _newPetText: FilterFrameText;
  declare _buyExpText: FilterFrameText;
  declare _buyExpEffect: MovieImage;
  declare _selfPlayer: FarmPlayer;
  declare _friendPlayer: FarmPlayer;
  declare _currentLoadingPlayer: FarmPlayer;
  declare _lastClick: number;
  declare _clickInterval: number;
  declare _mouseMovie: MovieClip;
  declare _sceneScene: SceneScene;
  declare _meshLayer: Sprite;
  declare _needMoney: number;
  declare _farmBuyExpFrame: FarmBuyExpFrame;
  declare _selectedView: ManureOrSeedSelectedView;
  declare _farmHelper: FarmHelperView;
  declare _farmShop: FarmShopView;
  declare _currentFarmHelperFrame: number;
  declare _money: number;
  declare _outFun: Function;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.farm.mainViewBg");
    this._bgSprite = new Sprite();
    this._bgSprite.addChild(this._bg);
    this.addChild(this._bgSprite);
    this._water = ClassUtils.CreatInstance("asset.farm.water");
    PositionUtils.setPos(this._water, "farm.waterPos");
    this._water1 = ClassUtils.CreatInstance("asset.farm.water1");
    PositionUtils.setPos(this._water1, "farm.waterPos1");
    this._waterwheel = ClassUtils.CreatInstance("asset.farm.waterwheel");
    PositionUtils.setPos(this._waterwheel, "farm.waterwheelPos");
    this._float = ClassUtils.CreatInstance("asset.farm.float");
    PositionUtils.setPos(this._float, "farm.floatPos");
    this._fireflyMC1 = ClassUtils.CreatInstance("asset.farm.fireflyAsset");
    PositionUtils.setPos(this._fireflyMC1, "farm.fireflyPos1");
    this._fireflyMC2 = ClassUtils.CreatInstance("asset.farm.fireflyAsset");
    PositionUtils.setPos(this._fireflyMC2, "farm.fireflyPos2");
    this._fireflyMC3 = ClassUtils.CreatInstance("asset.farm.fireflyAsset");
    PositionUtils.setPos(this._fireflyMC3, "farm.fireflyPos3");
    this._water.mouseEnabled = this._water.mouseChildren = this._waterwheel.mouseEnabled = this._waterwheel.mouseChildren = this._float.mouseEnabled = this._float.mouseChildren = this._fireflyMC1.mouseEnabled = this._fireflyMC1.mouseChildren = this._fireflyMC2.mouseEnabled = this._fireflyMC2.mouseChildren = this._fireflyMC3.mouseEnabled = this._fireflyMC3.mouseChildren = this._water1.mouseEnabled = this._water1.mouseChildren = false;
    this.addChild(this._water);
    this.addChild(this._water1);
    this.addChild(this._waterwheel);
    this.addChild(this._float);
    this.addChild(this._fireflyMC1);
    this.addChild(this._fireflyMC2);
    this.addChild(this._fireflyMC3);
    this._meshLayer = $as(ComponentFactory.Instance.creat("asset.farm.zone"), Sprite);
    this._meshLayer.alpha = 0;
    this.addChild(this._meshLayer);
    this._fieldView = new FarmFieldsView();
    PositionUtils.setPos(this._fieldView, "farm.fieldsView");
    this.addChild(this._fieldView);
    this._pastureHouseBtn = ClassUtils.CreatInstance("asset.farm.pastureBtn");
    PositionUtils.setPos(this._pastureHouseBtn, "farm.pasturehousebtnPos");
    this._pastureHouseBtn.mouseChildren = false;
    this._pastureHouseBtn.mouseEnabled = false;
    this._pastureHouseBtn.gotoAndStop(1);
    this.addChild(this._pastureHouseBtn);
    this._pastureHitArea = PNGHitAreaFactory.drawHitArea(DisplayUtils.getDisplayBitmapData(this._pastureHouseBtn));
    this._pastureHouseBtn.hitArea = this._pastureHitArea;
    this._pastureHitArea.alpha = 0;
    this._pastureHitArea.x = this._pastureHouseBtn.x;
    this._pastureHitArea.y = this._pastureHouseBtn.y;
    this._pastureHitArea.buttonMode = true;
    this.initToolBtn();
    this._hostNameBmp = ComponentFactory.Instance.creatBitmap("asset.farm.fieldHostName");
    this._hostNameBmp.x = (StageReferance.stageWidth - this._hostNameBmp.width) / 2;
    this.addChild(this._hostNameBmp);
    this._farmName = ComponentFactory.Instance.creatComponentByStylename("farm.mainView.hostName");
    this.addChild(this._farmName);
    this._farmName.text = FarmModelController.instance.model.currentFarmerName;
    this._friendListView = new FarmFriendListView();
    PositionUtils.setPos(this._friendListView, "farm.friendListViewPos");
    this.petFarmGuilde();
    this._startHelperMC = $as(ClassUtils.CreatInstance("assets.farm.startHelper.mc"), MovieClip);
    this._startHelperMC.visible = false;
    PositionUtils.setPos(this._startHelperMC, "farm.helper.startHelper.mc.Pos");
    this.addChild(this._startHelperMC);
    this.addChild(this._pastureHitArea);
    if (ServerConfigManager.instance.petScoreEnable) {
      this._farmPromptPop = ComponentFactory.Instance.creatBitmap("assets.farmShop.promptPop");
      this.addChild(this._farmPromptPop);
    }
    this.addChild(this._friendListView);
    this.checkHelper();
    if (FarmModelController.instance.midAutumnFlag) {
      this.addSelfPlayer();
    }
  }

  addSelfPlayer(): void {
    var _loc2_: PlayerVO = null;
    var _loc1_: any = $as(ClassUtils.uiSourceDomain.getDefinition("asset.farm.MouseClickMovie"), "Class");
    this._mouseMovie = $as(new _loc1_(), MovieClip);
    this._mouseMovie.mouseChildren = false;
    this._mouseMovie.mouseEnabled = false;
    this._mouseMovie.stop();
    this.addChild(this._mouseMovie);
    this._sceneScene = new SceneScene();
    this._sceneScene.setHitTester(new PathMapHitTester(this._meshLayer));
    if (!this._selfPlayer) {
      _loc2_ = new PlayerVO();
      _loc2_.playerInfo = PlayerManager.Instance.Self;
      this._currentLoadingPlayer = new FarmPlayer(_loc2_, $m(this, "addPlayerCallBack"));
    }
  }

  addPlayerCallBack(param1: FarmPlayer, param2: boolean, param3: number): void {
    param3 |= 0;
    if (param3 == 0) {
      if (!param1) {
        return;
      }
      this._currentLoadingPlayer = null;
      param1.sceneScene = this._sceneScene;
      param1.setSceneCharacterDirectionDefault = param1.sceneCharacterDirection = param1.playerVO.scenePlayerDirection;
      if (!this._selfPlayer && param1.playerVO.playerInfo.ID == PlayerManager.Instance.Self.ID) {
        this._selfPlayer = param1;
        this.addChild(this._selfPlayer);
        this._selfPlayer.addEventListener(SceneCharacterEvent.CHARACTER_ACTION_CHANGE, $m(this, "playerActionChange"));
      }
      else {
        this._friendPlayer = param1;
        this.addChild(param1);
      }
      param1.playerPoint = new Point(200, 300);
      param1.sceneCharacterStateType = "natural";
      this.addEventListener(Event.ENTER_FRAME, $m(this, "__updateFrame"));
    }
  }

  playerActionChange(param1: SceneCharacterEvent): void {
    var _loc2_: string = param1.data.toString();
    if (_loc2_ == "naturalStandFront" || _loc2_ == "naturalStandBack") {
      this._mouseMovie.gotoAndStop(1);
    }
  }

  __onPlayerClick(param1: MouseEvent): void {
    var _loc2_: Point = null;
    _loc2_ = null;
    if (this._selfPlayer) {
      _loc2_ = this.globalToLocal(new Point(param1.stageX, param1.stageY));
      if (getTimer() - this._lastClick > this._clickInterval) {
        this._lastClick = getTimer();
        if (!this._sceneScene.hit(_loc2_)) {
          this._mouseMovie.x = _loc2_.x;
          this._mouseMovie.y = _loc2_.y;
          this._mouseMovie.play();
          this._selfPlayer.playerVO.walkPath = this._sceneScene.searchPath(this._selfPlayer.playerPoint, _loc2_);
          this._selfPlayer.playerVO.walkPath.shift();
          this._selfPlayer.playerVO.scenePlayerDirection = SceneCharacterDirection.getDirection(this._selfPlayer.playerPoint, this._selfPlayer.playerVO.walkPath[0]);
          this._selfPlayer.playerVO.currentWalkStartPoint = this._selfPlayer.currentWalkStartPoint;
        }
      }
    }
  }

  __updateFrame(param1: Event): void {
    if (this._selfPlayer) {
      this._selfPlayer.updatePlayer();
    }
    if (this._friendPlayer) {
      this._friendPlayer.updatePlayer();
    }
  }

  dargonPetShow(): void {
    this._newPetPao = ComponentFactory.Instance.creatBitmap("assets.farm.newPetPao");
    this.addChild(this._newPetPao);
    this._newdragon = ComponentFactory.Instance.creatBitmap("assets.farm.newdragon");
    this.addChild(this._newdragon);
    this._newPetText = ComponentFactory.Instance.creatComponentByStylename("confirmHelperMoneyAlertFrame.newPetComesTxt");
    this._newPetText.htmlText = LanguageMgr.GetTranslation("ddt.farms.newPetsComew");
    this.addChild(this._newPetText);
  }

  set newPetShowVisble(param1: boolean) {
    this._newPetPao.visible = param1;
    this._newdragon.visible = param1;
    this._newPetText.visible = param1;
  }

  checkHelper(): void {
    if (PlayerManager.Instance.Self.isFarmHelper && PlayerManager.Instance.Self.ID == FarmModelController.instance.model.currentFarmerId) {
      this._fieldView.setFieldByHelper();
      this.setVisibleByAuto(false);
      if (this._farmHelper == null) {
        this._farmHelper = ComponentFactory.Instance.creatComponentByStylename("farm.farmHelperView.helper");
        this._farmHelper.show();
      }
    }
  }

  setVisibleByAuto(param1: boolean = true): void {
    if (this._farmShopBtn) {
      this._farmShopBtn.enable = param1;
    }
    if (this._doSeedBtn) {
      this._doSeedBtn.enable = param1;
    }
    if (this._doMatureBtn) {
      this._doMatureBtn.enable = param1;
    }
    if (this._farmShovelBtn) {
      this._farmShovelBtn.setBtnVis(param1);
    }
    if (this._startHelperMC) {
      this._startHelperMC.visible = !param1;
    }
  }

  __setVisible(param1: FarmEvent): void {
    this.setVisibleByAuto(false);
  }

  __setVisibleFal(param1: FarmEvent): void {
    this.setVisibleByAuto(true);
  }

  petFarmGuilde(): void {
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK1)) {
      PetBagController.instance().showPetFarmGuildArrow(ArrowType.OPEN_ADOPT_PET, -150, "farmTrainer.openAdoptPetArrowPos", "asset.farmTrainer.clickHere", "farmTrainer.openAdoptPetTipPos", this);
    }
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK4)) {
      PetBagController.instance().showPetFarmGuildArrow(ArrowType.CLICK_SEEDING_BTN, -60, "farmTrainer.seedArrowPos", "asset.farmTrainer.seed", "farmTrainer.seedTipPos", this);
    }
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK5)) {
      PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.GRAIN_IN_FRAME);
      PetBagController.instance().showPetFarmGuildArrow(ArrowType.GAINS, -50, "farmTrainer.grainArrowPos", "asset.farmTrainer.grain2", "farmTrainer.grainFieldTipPos", this);
    }
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK6) && SharedManager.Instance.stoneFriend) {
      SharedManager.Instance.stoneFriend = false;
      SharedManager.Instance.save();
      PetBagController.instance().showPetFarmGuildArrow(ArrowType.OPEN_IM, -150, "farmTrainer.openFriendsArrowPos", "asset.farmTrainer.openFriends", "farmTrainer.openFriendsTipPos", this);
    }
  }

  petFarmGuildeClear(): void {
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK1)) {
      PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.OPEN_ADOPT_PET);
    }
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK4)) {
      PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.CLICK_SEEDING_BTN);
      PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.CLICK_SEEDING_BTN);
    }
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK5)) {
      PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.GAINS);
    }
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK6)) {
      PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.OPEN_IM);
    }
  }

  initToolBtn(): void {
    this._farmHelperBtn = ComponentFactory.Instance.creatComponentByStylename("farm.farmHelperBtn");
    this.addChild(this._farmHelperBtn);
    (this._farmHelperBtn.backgound as MovieClip).gotoAndStop(this._currentFarmHelperFrame);
    this._farmShopBtn = ComponentFactory.Instance.creatComponentByStylename("farm.farmShopBtn");
    this.addChild(this._farmShopBtn);
    this._doSeedBtn = ComponentFactory.Instance.creatComponentByStylename("farm.doSeedBtn");
    this.addChild(this._doSeedBtn);
    this._doMatureBtn = ComponentFactory.Instance.creatComponentByStylename("farm.doMatureBtn");
    this.addChild(this._doMatureBtn);
    this._goHomeBtn = ComponentFactory.Instance.creatComponentByStylename("farm.gohomeBtn");
    this.addChild(this._goHomeBtn);
    this._farmShovelBtn = new FarmKillCropCell();
    this.addChild(this._farmShovelBtn);
    PositionUtils.setPos(this._farmShovelBtn, "farm.farmShovelBtn");
    this._goHomeBtn.visible = false;
    this._farmShovelBtn.visible = true;
  }

  initEvent(): void {
    this._farmHelperBtn.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__farmHelperOver"));
    this._farmHelperBtn.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__farmHelperOut"));
    this._farmHelperBtn.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__farmHelperDown"));
    this._farmHelperBtn.addEventListener(MouseEvent.CLICK, $m(this, "__showHelper"));
    this._doSeedBtn.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__doSeedOver"));
    this._doSeedBtn.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__doSeedOut"));
    this._doMatureBtn.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__doMatureOver"));
    this._doMatureBtn.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__doMatureOut"));
    this._farmShopBtn.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__farmShopOver"));
    this._farmShopBtn.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__farmShopOut"));
    this._goHomeBtn.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__goHomeOver"));
    this._goHomeBtn.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__goHomeOut"));
    if (this._goTreasureBtn) {
      this._goTreasureBtn.addEventListener(MouseEvent.CLICK, $m(this, "__goTreasureBtn"));
    }
    this._doSeedBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onSelectedBtnClick"));
    this._doMatureBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onFastForwardSelectedBtnClick"));
    this._farmShopBtn.addEventListener(MouseEvent.CLICK, $m(this, "__showShop"));
    this._pastureHitArea.addEventListener(MouseEvent.CLICK, $m(this, "__pastureHouse"));
    this._pastureHitArea.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__pastureOver"));
    this._pastureHitArea.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__pastureOut"));
    this._goHomeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__goHomeHandler"));
    FarmModelController.instance.addEventListener(FarmEvent.FIELDS_INFO_READY, $m(this, "__enterFram"));
    PetBagController.instance().addEventListener(UpdatePetFarmGuildeEvent.FINISH, $m(this, "__updatePetFarmGuilde"));
    this._fieldView.addEventListener(SelectComposeItemEvent.KILLCROP_ICON, $m(this, "__killcrop_iconShow"));
    FarmModelController.instance.addEventListener(FarmEvent.BEGIN_HELPER, $m(this, "__setVisible"));
    FarmModelController.instance.addEventListener(FarmEvent.STOP_HELPER, $m(this, "__setVisibleFal"));
    FarmModelController.instance.addEventListener(FarmEvent.LOADER_SUPER_PET_FOOD_PRICET_LIST, $m(this, "__priectListLoadComplete"));
    FarmModelController.instance.addEventListener(FarmEvent.UPDATE_BUY_EXP_REMAIN_NUM, $m(this, "__updateNum"));
    FarmModelController.instance.addEventListener(FarmEvent.ARRANGE_FRIEND_FARM, $m(this, "__arrangeBackHandler"));
    this._bgSprite.addEventListener(MouseEvent.CLICK, $m(this, "__onPlayerClick"));
    this.addFieldBlockEvent();
  }

  __goTreasureBtn(param1: MouseEvent): void {
  }

  __arrangeBackHandler(param1: FarmEvent): void {
    this._arrangeBtn.dispatchEvent(new MouseEvent(MouseEvent.MOUSE_OUT));
    this._arrangeBtn.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__arrangeOver"));
    this._arrangeBtn.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__arrangeOut"));
    this._arrangeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__arrangeHandler"));
    this._arrangeBtn.filterString = "grayFilter,grayFilter,grayFilter,grayFilter";
    this._arrangeBtn.tipGapH = 100;
    this._arrangeBtn.tipStyle = "ddt.view.tips.OneLineTip";
    if (FarmModelController.instance.model.isArrange) {
      this._arrangeBtn.tipData = LanguageMgr.GetTranslation("ddt.farm.arrange.tips");
    }
    else {
      this._arrangeBtn.tipData = LanguageMgr.GetTranslation("ddt.farm.arrange2");
    }
  }

  addFieldBlockEvent(): void {
    var _loc1_: number = this._fieldView.fields.length;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_) {
      this._fieldView.fields[_loc2_].addEventListener(FarmEvent.FIELDBLOCK_CLICK, $m(this, "__onFieldBlockClick"));
      _loc2_++;
    }
  }

  __onFieldBlockClick(param1: FarmEvent): void {
    var _loc3_: Point = null;
    if (FarmModelController.instance.model.helperArray[0] || FarmModelController.instance.model.currentFarmerId != PlayerManager.Instance.Self.ID) {
      return;
    }
    SoundManager.instance.play("008");
    if (this._selectedView == null) {
      this._selectedView = new ManureOrSeedSelectedView();
      this.addChild(this._selectedView);
    }
    var _loc2_: number = this._fieldView.fields.length;
    var _loc4_: number = 0;
    while (_loc4_ < _loc2_) {
      if (param1.currentTarget == this._fieldView.fields[_loc4_]) {
        _loc3_ = PositionUtils.creatPoint("farm.fieldsView.fieldPos" + _loc4_);
      }
      _loc4_++;
    }
    var _loc5_: Point = PositionUtils.creatPoint("assets.farm.filedbolckRect");
    var _loc6_: number = this._selectedView.height / this._selectedView.width;
    this._selectedView.width = _loc5_.x;
    this._selectedView.height = _loc6_ * this._selectedView.width;
    this._selectedView.x = _loc3_.x + this._fieldView.x;
    if (this._selectedView.x + this._selectedView.width > StageReferance.stageWidth - 90) {
      this._selectedView.x = StageReferance.stageWidth - this._selectedView.width - 90;
    }
    this._selectedView.y = _loc3_.y + this._fieldView.y - this._selectedView.height;
    this._selectedView.viewType = ManureOrSeedSelectedView.SEED;
  }

  __updateNum(param1: FarmEvent): void {
    if (FarmModelController.instance.model.buyExpRemainNum > 0) {
      if (this._buyExpText) {
        this._buyExpText.text = FarmModelController.instance.model.buyExpRemainNum.toString();
      }
    }
    else {
      this._buyExpBtn.visible = false;
      this._buyExpText.visible = false;
      this._buyExpEffect.visible = false;
    }
  }

  __priectListLoadComplete(param1: Event): void {
    this._buyExpBtn = UICreatShortcut.creatAndAdd("Farm.FarmMainView.buyExpBtn", this);
    this._buyExpText = UICreatShortcut.creatTextAndAdd("Farm.FarmMainView.buyExpNumText", "", this);
    this._buyExpText.text = FarmModelController.instance.model.buyExpRemainNum.toString();
    this._buyExpEffect = UICreatShortcut.creatAndAdd("Farm.FarmMainView.buyExpBtnEffect", this);
    this._buyExpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBuyExpClick"));
    if (FarmModelController.instance.model.buyExpRemainNum <= 0) {
      this._buyExpBtn.visible = false;
      this._buyExpText.visible = false;
      this._buyExpEffect.visible = false;
    }
    FarmModelController.instance.removeEventListener(FarmEvent.LOADER_SUPER_PET_FOOD_PRICET_LIST, $m(this, "__priectListLoadComplete"));
  }

  __onBuyExpClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    this._farmBuyExpFrame = ComponentFactory.Instance.creatComponentByStylename("farm.viewx.farmBuyExpFrame");
    this._farmBuyExpFrame.show();
    this._farmBuyExpFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__BuyExpFrameResponse"));
  }

  __BuyExpFrameResponse(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.ESC_CLICK || param1.responseCode == FrameEvent.CLOSE_CLICK) {
      SoundManager.instance.playButtonSound();
      if (this._farmBuyExpFrame) {
        this._farmBuyExpFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__BuyExpFrameResponse"));
      }
      ObjectUtils.disposeObject(this._farmBuyExpFrame);
      this._farmBuyExpFrame = null;
    }
  }

  __doSeedOver(param1: MouseEvent): void {
    param1.currentTarget.x -= 15;
  }

  __doSeedOut(param1: MouseEvent): void {
    param1.currentTarget.x += 15;
  }

  __doMatureOver(param1: MouseEvent): void {
    param1.currentTarget.x -= 15;
  }

  __doMatureOut(param1: MouseEvent): void {
    param1.currentTarget.x += 15;
  }

  __farmShopOver(param1: MouseEvent): void {
    param1.currentTarget.x -= 15;
  }

  __farmShopOut(param1: MouseEvent): void {
    param1.currentTarget.x += 15;
  }

  __goHomeOver(param1: MouseEvent): void {
    param1.currentTarget.x -= 15;
  }

  __goHomeOut(param1: MouseEvent): void {
    param1.currentTarget.x += 15;
  }

  __arrangeOver(param1: MouseEvent): void {
    param1.currentTarget.x -= 15;
  }

  __arrangeOut(param1: MouseEvent): void {
    param1.currentTarget.x += 15;
  }

  __updatePetFarmGuilde(param1: UpdatePetFarmGuildeEvent): void {
    PetBagController.instance().finishTask();
    this.petFarmGuilde();
  }

  __killcrop_iconShow(param1: SelectComposeItemEvent): void {
    this._farmShovelBtn.dispatchEvent(new MouseEvent(MouseEvent.CLICK));
  }

  __pastureOut(param1: MouseEvent): void {
    this._pastureHouseBtn.gotoAndStop(1);
  }

  __pastureOver(param1: MouseEvent): void {
    this._pastureHouseBtn.gotoAndStop(2);
  }

  setFarmPlayerInfo(): void {
    if (this._friendPlayer) {
      this._friendPlayer.dispose();
      this._friendPlayer = null;
    }
    this.deleteSelfPlayer();
    this.addSelfPlayer();
  }

  __enterFram(param1: FarmEvent): void {
    var _loc2_: PlayerVO = null;
    if (FarmModelController.instance.midAutumnFlag) {
      this.setFarmPlayerInfo();
    }
    if (this._arrangeBtn && this._arrangeBtn.hasEventListener(MouseEvent.CLICK)) {
      this._arrangeBtn.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__arrangeOver"));
      this._arrangeBtn.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__arrangeOut"));
      this._arrangeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__arrangeHandler"));
    }
    if (PlayerManager.Instance.Self.ID == FarmModelController.instance.model.currentFarmerId) {
      if (PlayerManager.Instance.Self.isFarmHelper) {
        this.setVisibleByAuto(false);
      }
      else {
        this.setVisibleByAuto(true);
      }
    }
    else if (this._arrangeBtn && !FarmModelController.instance.model.isArrange) {
      this._arrangeBtn.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__arrangeOver"));
      this._arrangeBtn.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__arrangeOut"));
      this._arrangeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__arrangeHandler"));
    }
    this._farmName.text = FarmModelController.instance.model.currentFarmerName;
    if (FarmModelController.instance.model.currentFarmerId == PlayerManager.Instance.Self.ID) {
      this.petFarmGuilde();
      this._pastureHitArea.buttonMode = this._pastureHitArea.mouseEnabled = this._pastureHitArea.mouseChildren = true;
      this._farmShopBtn.visible = this._doSeedBtn.visible = this._doMatureBtn.visible = true;
      this._goHomeBtn.visible = false;
      if (this._arrangeBtn) {
        this._arrangeBtn.visible = false;
        this._arrangeBtn.tipStyle = null;
      }
      this._farmShovelBtn.visible = true;
      this._farmHelperBtn.visible = true;
      if (this._goTreasureBtn) {
        this._goTreasureBtn.visible = true;
      }
      if (FarmModelController.instance.model.buyExpRemainNum > 0) {
        this._buyExpBtn.visible = true;
        this._buyExpText.visible = true;
        this._buyExpEffect.visible = true;
      }
      if (PlayerManager.Instance.Self.isFarmHelper) {
        if (this._startHelperMC) {
          this._startHelperMC.visible = true;
        }
      }
    }
    else {
      this.petFarmGuildeClear();
      this._pastureHitArea.buttonMode = this._pastureHitArea.mouseEnabled = this._pastureHitArea.mouseChildren = false;
      this._farmShopBtn.visible = this._doSeedBtn.visible = this._doMatureBtn.visible = false;
      this._goHomeBtn.visible = true;
      if (this._arrangeBtn) {
        this._arrangeBtn.visible = true;
      }
      if (this._arrangeBtn) {
        if (FarmModelController.instance.model.isArrange) {
          this._arrangeBtn.filterString = "grayFilter,grayFilter,grayFilter,grayFilter";
          this._arrangeBtn.tipData = LanguageMgr.GetTranslation("ddt.farm.arrange.tips");
          this._arrangeBtn.tipStyle = "ddt.view.tips.OneLineTip";
          this._arrangeBtn.tipGapH = 100;
        }
        else {
          this._arrangeBtn.filterString = "null,lightFilter,null,grayFilter";
          this._arrangeBtn.tipGapH = -222;
          this._arrangeBtn.tipStyle = null;
        }
      }
      if (this._goTreasureBtn) {
        this._goTreasureBtn.visible = false;
      }
      this._farmShovelBtn.visible = false;
      this._farmHelperBtn.visible = false;
      this._buyExpBtn.visible = false;
      this._buyExpText.visible = false;
      this._buyExpEffect.visible = false;
      if (this._startHelperMC) {
        this._startHelperMC.visible = false;
      }
      if (this._selectedView) {
        this._selectedView.visible = false;
      }
      if (FarmModelController.instance.midAutumnFlag) {
        _loc2_ = new PlayerVO();
        _loc2_.playerInfo = PlayerManager.Instance.findPlayer(FarmModelController.instance.model.currentFarmerId);
        this._currentLoadingPlayer = new FarmPlayer(_loc2_, $m(this, "addPlayerCallBack"));
        this._currentLoadingPlayer.isChatBall = true;
        this._selfPlayer.playerPoint = new Point(356, 430);
        this._selfPlayer.sceneCharacterDirection = SceneCharacterDirection.LB;
      }
    }
  }

  __goHomeHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    FarmModelController.instance.goFarm(PlayerManager.Instance.Self.ID, PlayerManager.Instance.Self.NickName);
    PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.SHOW_STEAL);
  }

  __arrangeHandler(param1: MouseEvent): void {
    if (!FarmModelController.instance.model.isArrange) {
      SoundManager.instance.play("008");
      FarmModelController.instance.arrange();
    }
  }

  __onSelectedBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._selectedView != null) {
      this._selectedView.dispose();
      this._selectedView = null;
    }
    this._selectedView = new ManureOrSeedSelectedView();
    this.addChild(this._selectedView);
    PositionUtils.setPos(this._selectedView, "farm.seedSelectViewPos");
    switch (param1.currentTarget) {
      case this._doSeedBtn:
        this._selectedView.viewType = ManureOrSeedSelectedView.SEED;
        break;
      case this._doMatureBtn:
    }
  }

  __onFastForwardSelectedBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    this._needMoney = FarmModelController.instance.gropPrice * this.ripeNum();
    if (this._needMoney == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.farms.noFastForwardInfo"));
      return;
    }
    var _loc2_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("ddt.farms.fastForwardAllInfo", this._needMoney), "", LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND, null, "SimpleAlert", 30, true);
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
  }

  __onResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: boolean = ($as(param1.target, BaseAlerFrame)).isBand;
    ($as(param1.target, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    ($as(param1.target, BaseAlerFrame)).dispose();
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      if (this.checkMoney(_loc2_, this._needMoney)) {
        return;
      }
      SocketManager.Instance.out.fastForwardGrop(_loc2_, true, -1);
    }
  }

  checkMoney(param1: boolean, param2: number, param3: Function = null): boolean {
    param2 |= 0;
    this._money = param2;
    this._outFun = param3;
    if (PlayerManager.Instance.Self.Money < param2) {
      LeavePageManager.showFillFrame();
      return true;
    }
    return false;
  }

  ripeNum(): number {
    var _loc1_: number = 0;
    var _loc2_: FieldVO[] = FarmModelController.instance.model.fieldsInfo;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      if (_loc2_[_loc3_] && _loc2_[_loc3_].seedID != 0 && _loc2_[_loc3_].realNeedTime > 0) {
        _loc1_++;
      }
      _loc3_++;
    }
    return _loc1_;
  }

  __showHelper(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (this._selectedView) {
      this._selectedView.visible = false;
    }
    (this._farmHelperBtn.backgound as MovieClip).gotoAndStop(this._currentFarmHelperFrame);
    this._farmHelper = ComponentFactory.Instance.creatComponentByStylename("farm.farmHelperView.helper");
    this._farmHelper.show();
    this._farmHelper.addEventListener(FrameEvent.RESPONSE, $m(this, "__closeHelperView"));
  }

  __closeHelperView(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this._farmHelper.removeEventListener(FrameEvent.RESPONSE, $m(this, "__closeHelperView"));
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
    }
  }

  __showShop(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._farmShop = ComponentFactory.Instance.creatComponentByStylename("farm.farmShopView.shop");
    this._farmShop.addEventListener(FrameEvent.RESPONSE, $m(this, "__closeFarmShop"));
    this._farmShop.show();
  }

  __closeFarmShop(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this._farmShop.removeEventListener(FrameEvent.RESPONSE, $m(this, "__closeFarmShop"));
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        ObjectUtils.disposeObject(this._farmShop);
        this._farmShop = null;
    }
  }

  __pastureHouse(param1: MouseEvent): void {
    var _loc2_: AdoptPetsGuideView = null;
    var _loc3_: AdoptPetsView = null;
    if (FarmModelController.instance.model.currentFarmerId == PlayerManager.Instance.Self.ID) {
      SoundManager.instance.play("008");
      if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK1)) {
        _loc2_ = ComponentFactory.Instance.creatComponentByStylename("farm.adoptPetsView.adoptGuide");
        _loc2_.show();
      }
      else {
        _loc3_ = ComponentFactory.Instance.creatComponentByStylename("farm.adoptPetsView.adopt");
        _loc3_.show();
        _loc3_.x = 170;
      }
    }
  }

  __farmHelperOver(param1: MouseEvent): void {
    param1.currentTarget.x -= 15;
    (this._farmHelperBtn.backgound as MovieClip).gotoAndStop(this._currentFarmHelperFrame);
  }

  __farmHelperOut(param1: MouseEvent): void {
    param1.currentTarget.x += 15;
    (this._farmHelperBtn.backgound as MovieClip).gotoAndStop(this._currentFarmHelperFrame);
  }

  __farmHelperDown(param1: MouseEvent): void {
    (this._farmHelperBtn.backgound as MovieClip).gotoAndStop(this._currentFarmHelperFrame);
  }

  removeEvent(): void {
    this._farmHelperBtn.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__farmHelperOver"));
    this._farmHelperBtn.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__farmHelperOut"));
    this._farmHelperBtn.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__farmHelperDown"));
    this._farmHelperBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__showHelper"));
    this._doSeedBtn.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__doSeedOver"));
    this._doSeedBtn.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__doSeedOut"));
    this._doMatureBtn.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__doMatureOver"));
    this._doMatureBtn.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__doMatureOut"));
    this._farmShopBtn.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__farmShopOver"));
    this._farmShopBtn.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__farmShopOut"));
    this._goHomeBtn.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__goHomeOver"));
    this._goHomeBtn.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__goHomeOut"));
    if (this._goTreasureBtn) {
      this._goTreasureBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__goTreasureBtn"));
    }
    if (this._arrangeBtn && this._arrangeBtn.hasEventListener(MouseEvent.CLICK)) {
      this._arrangeBtn.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__arrangeOver"));
      this._arrangeBtn.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__arrangeOut"));
      this._arrangeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__arrangeHandler"));
    }
    this._doSeedBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onSelectedBtnClick"));
    this._doMatureBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onFastForwardSelectedBtnClick"));
    this._farmShopBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__showShop"));
    this._pastureHitArea.removeEventListener(MouseEvent.CLICK, $m(this, "__pastureHouse"));
    this._pastureHitArea.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__pastureOver"));
    this._pastureHitArea.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__pastureOut"));
    this._goHomeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__goHomeHandler"));
    if (this._buyExpBtn) {
      this._buyExpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBuyExpClick"));
    }
    FarmModelController.instance.removeEventListener(FarmEvent.FIELDS_INFO_READY, $m(this, "__enterFram"));
    PetBagController.instance().removeEventListener(UpdatePetFarmGuildeEvent.FINISH, $m(this, "__updatePetFarmGuilde"));
    this._fieldView.removeEventListener(SelectComposeItemEvent.KILLCROP_ICON, $m(this, "__killcrop_iconShow"));
    FarmModelController.instance.removeEventListener(FarmEvent.BEGIN_HELPER, $m(this, "__setVisible"));
    FarmModelController.instance.removeEventListener(FarmEvent.STOP_HELPER, $m(this, "__setVisibleFal"));
    FarmModelController.instance.removeEventListener(FarmEvent.LOADER_SUPER_PET_FOOD_PRICET_LIST, $m(this, "__priectListLoadComplete"));
    FarmModelController.instance.removeEventListener(FarmEvent.UPDATE_BUY_EXP_REMAIN_NUM, $m(this, "__updateNum"));
    FarmModelController.instance.removeEventListener(FarmEvent.ARRANGE_FRIEND_FARM, $m(this, "__arrangeBackHandler"));
    this.removeFieldBolckEvent();
  }

  removeFieldBolckEvent(): void {
    var _loc1_: number = this._fieldView.fields.length;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_) {
      this._fieldView.fields[_loc2_].removeEventListener(FarmEvent.FIELDBLOCK_CLICK, $m(this, "__onFieldBlockClick"));
      _loc2_++;
    }
  }

  deleteSelfPlayer(): void {
    if (this._selfPlayer) {
      this._selfPlayer.removeEventListener(SceneCharacterEvent.CHARACTER_ACTION_CHANGE, $m(this, "playerActionChange"));
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "__updateFrame"));
      this._selfPlayer.dispose();
      this._selfPlayer = null;
    }
    if (this._sceneScene) {
      this._sceneScene.dispose();
      this._sceneScene = null;
    }
    ObjectUtils.disposeObject(this._mouseMovie);
    this._mouseMovie = null;
  }

  dispose(): void {
    this.removeEvent();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._water) {
      ObjectUtils.disposeObject(this._water);
    }
    this._water = null;
    if (this._water1) {
      ObjectUtils.disposeObject(this._water1);
    }
    this._water1 = null;
    if (this._waterwheel) {
      ObjectUtils.disposeObject(this._waterwheel);
    }
    this._waterwheel = null;
    if (this._float) {
      ObjectUtils.disposeObject(this._float);
    }
    this._float = null;
    if (this._farmPromptPop) {
      ObjectUtils.disposeObject(this._farmPromptPop);
    }
    this._farmPromptPop = null;
    if (this._pastureHouseBtn) {
      ObjectUtils.disposeObject(this._pastureHouseBtn);
    }
    this._pastureHouseBtn = null;
    if (this._pastureHitArea) {
      ObjectUtils.disposeObject(this._pastureHitArea);
    }
    this._pastureHitArea = null;
    if (this._friendListView) {
      ObjectUtils.disposeObject(this._friendListView);
    }
    this._friendListView = null;
    if (this._farmHelperBtn) {
      ObjectUtils.disposeObject(this._farmHelperBtn);
    }
    this._farmHelperBtn = null;
    if (this._farmShopBtn) {
      ObjectUtils.disposeObject(this._farmShopBtn);
    }
    this._farmShopBtn = null;
    if (this._doSeedBtn) {
      ObjectUtils.disposeObject(this._doSeedBtn);
    }
    this._doSeedBtn = null;
    if (this._doMatureBtn) {
      ObjectUtils.disposeObject(this._doMatureBtn);
    }
    this._doMatureBtn = null;
    if (this._goHomeBtn) {
      ObjectUtils.disposeObject(this._goHomeBtn);
    }
    this._goHomeBtn = null;
    if (this._arrangeBtn) {
      ObjectUtils.disposeObject(this._arrangeBtn);
    }
    this._arrangeBtn = null;
    if (this._fireflyMC1) {
      ObjectUtils.disposeObject(this._fireflyMC1);
    }
    this._fireflyMC1 = null;
    if (this._fireflyMC2) {
      ObjectUtils.disposeObject(this._fireflyMC2);
    }
    this._fireflyMC2 = null;
    if (this._fireflyMC3) {
      ObjectUtils.disposeObject(this._fireflyMC3);
    }
    this._fireflyMC3 = null;
    if (this._fieldView) {
      ObjectUtils.disposeObject(this._fieldView);
    }
    this._fieldView = null;
    if (this._startHelperMC) {
      ObjectUtils.disposeObject(this._startHelperMC);
    }
    this._startHelperMC = null;
    if (this._hostNameBmp) {
      ObjectUtils.disposeObject(this._hostNameBmp);
    }
    this._hostNameBmp = null;
    if (this._farmName) {
      ObjectUtils.disposeObject(this._farmName);
    }
    this._farmName = null;
    if (this._selectedView) {
      ObjectUtils.disposeObject(this._selectedView);
    }
    this._selectedView = null;
    if (this._farmShovelBtn) {
      this._farmShovelBtn.dispose();
    }
    this._farmShovelBtn = null;
    if (this._newPetPao) {
      ObjectUtils.disposeObject(this._newPetPao);
    }
    this._newPetPao = null;
    if (this._newdragon) {
      ObjectUtils.disposeObject(this._newdragon);
    }
    this._newdragon = null;
    if (this._newPetText) {
      ObjectUtils.disposeObject(this._newPetText);
    }
    this._newPetText = null;
    if (this._goTreasureBtn) {
      ObjectUtils.disposeObject(this._goTreasureBtn);
    }
    this._goTreasureBtn = null;
    if (this._farmBuyExpFrame) {
      this._farmBuyExpFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__BuyExpFrameResponse"));
    }
    ObjectUtils.disposeObject(this._buyExpText);
    this._buyExpText = null;
    ObjectUtils.disposeObject(this._buyExpEffect);
    this._buyExpEffect = null;
    ObjectUtils.disposeObject(this._buyExpBtn);
    this._buyExpBtn = null;
    ObjectUtils.disposeObject(this._farmBuyExpFrame);
    this._farmBuyExpFrame = null;
    if (this._bgSprite) {
      this._bgSprite.removeEventListener(MouseEvent.CLICK, $m(this, "__onPlayerClick"));
      ObjectUtils.disposeObject(this._bgSprite);
      this._bgSprite = null;
    }
    this.deleteSelfPlayer();
    if (this._meshLayer) {
      ObjectUtils.disposeObject(this._meshLayer);
    }
    this._meshLayer = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FarmMainView, "farm.viewx.FarmMainView", {
  implements: [Disposeable],
  fields(this: FarmMainView) {
    this._bgSprite ??= null;
    this._bg ??= null;
    this._water ??= null;
    this._water1 ??= null;
    this._waterwheel ??= null;
    this._float ??= null;
    this._pastureHouseBtn ??= null;
    this._pastureHitArea ??= null;
    this._friendListView ??= null;
    this._farmHelperBtn ??= null;
    this._farmShopBtn ??= null;
    this._doSeedBtn ??= null;
    this._doMatureBtn ??= null;
    this._goHomeBtn ??= null;
    this._buyExpBtn ??= null;
    this._goTreasureBtn ??= null;
    this._farmShovelBtn ??= null;
    this._arrangeBtn ??= null;
    this._fireflyMC1 ??= null;
    this._fireflyMC2 ??= null;
    this._fireflyMC3 ??= null;
    this._startHelperMC ??= null;
    this._farmPromptPop ??= null;
    this._fieldView ??= null;
    this._hostNameBmp ??= null;
    this._farmName ??= null;
    this._newPetPao ??= null;
    this._newdragon ??= null;
    this._newPetText ??= null;
    this._buyExpText ??= null;
    this._buyExpEffect ??= null;
    this._selfPlayer ??= null;
    this._friendPlayer ??= null;
    this._currentLoadingPlayer ??= null;
    this._lastClick = 0;
    this._clickInterval = 200;
    this._mouseMovie ??= null;
    this._sceneScene ??= null;
    this._meshLayer ??= null;
    this._needMoney ??= 0;
    this._farmBuyExpFrame ??= null;
    this._selectedView ??= null;
    this._farmHelper ??= null;
    this._farmShop ??= null;
    this._currentFarmHelperFrame ??= 0;
    this._money ??= 0;
    this._outFun ??= null;
  },
});
