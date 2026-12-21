// Gerado de `bagAndInfo/info/PlayerInfoView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $keys, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { PlayerInfoEffortHonorView } from "./PlayerInfoEffortHonorView";
import { LevelIcon } from "../../ddt/view/common/LevelIcon";
import { Badge } from "../../consortion/view/selfConsortia/Badge";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { RoomCharacter } from "../../ddt/view/character/RoomCharacter";
import { PersonalInfoCell } from "../cell/PersonalInfoCell";
import { PersonalInfoDragInArea } from "./PersonalInfoDragInArea";
import { Point } from "@ddt/flash/geom/Point";
import { TexpInfoTipArea } from "../../texpSystem/view/TexpInfoTipArea";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PathManager } from "../../ddt/manager/PathManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { EffectManager } from "../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../com/pickgliss/effect/EffectTypes";
import { TaskManager } from "../../ddt/manager/TaskManager";
import { SelfInfo } from "../../ddt/data/player/SelfInfo";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../../ddt/data/UIModuleTypes";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TaskEvent } from "../../ddt/events/TaskEvent";
import { Event } from "@ddt/flash/events/Event";
import { BagEvent } from "../../ddt/events/BagEvent";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { WeakGuildManager } from "../../trainer/controller/WeakGuildManager";
import { Step } from "../../trainer/data/Step";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { BagStore } from "../../ddt/bagStore/BagStore";
import { EffortManager } from "../../ddt/manager/EffortManager";
import { BagAndInfoManager } from "../BagAndInfoManager";
import { PlayerInfoViewControl } from "./PlayerInfoViewControl";
import { IMController } from "../../im/IMController";
import { ShopBuyManager } from "../../shop/manager/ShopBuyManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { EquipType } from "../../ddt/data/EquipType";
import { CellFactory } from "../cell/CellFactory";
import { CellEvent } from "../../ddt/events/CellEvent";
import { BagInfo } from "../../ddt/data/BagInfo";
import { GemstoneManager } from "../../gemstone/GemstoneManager";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { CharactoryFactory } from "../../ddt/view/character/CharactoryFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { GameManager } from "../../game/GameManager";
import { VipController } from "../../vip/VipController";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { StaticFormula } from "../../ddt/utils/StaticFormula";
import { RoomManager } from "../../room/RoomManager";
import { Experience } from "../../ddt/data/Experience";
import { AcademyManager } from "../../ddt/manager/AcademyManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { VipLevelIcon } from "../../ddt/view/common/VipLevelIcon";
import type { MarriedIcon } from "../../ddt/view/common/MarriedIcon";
import type { AcademyIcon } from "../../ddt/view/academyCommon/academyIcon/AcademyIcon";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { IEffect } from "../../com/pickgliss/effect/IEffect";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { GlowPropButton } from "./GlowPropButton";
import type { PropButton } from "./PropButton";
import type { LevelProgress } from "./LevelProgress";
import type { BuffControl } from "../../ddt/view/buff/BuffControl";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { CardEquipView } from "../../cardSystem/view/cardEquip/CardEquipView";
import type { NecklacePtetrochemicalView } from "../bag/NecklacePtetrochemicalView";
import type { Image } from "../../com/pickgliss/ui/image/Image";
import type { CardInfo } from "../../cardSystem/data/CardInfo";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { GemstListInfo } from "../../gemstone/info/GemstListInfo";

export class PlayerInfoView extends Sprite {
  declare _info: PlayerInfo;
  declare _showSelfOperation: boolean;
  declare _cellPos: any[];
  declare _honorNameTxt: FilterFrameText;
  declare _playerInfoEffortHonorView: PlayerInfoEffortHonorView;
  declare _nickNameTxt: FilterFrameText;
  declare _consortiaTxt: FilterFrameText;
  declare _dutyField: FilterFrameText;
  declare _storeBtn: BaseButton;
  declare _reputeField: FilterFrameText;
  declare _gesteField: FilterFrameText;
  declare _iconContainer: VBox;
  declare _levelIcon: LevelIcon;
  declare _vipIcon: VipLevelIcon;
  declare _marriedIcon: MarriedIcon;
  declare _academyIcon: AcademyIcon;
  declare _badge: Badge;
  declare _bagDefinitionGroup: SelectedButtonGroup;
  declare _bagDefinitionBtnI: SelectedCheckButton;
  declare _bagDefinitionBtnII: SelectedCheckButton;
  declare _battle: FilterFrameText;
  declare _levelTxt: FilterFrameText;
  declare _hiddenControlsBg: Bitmap;
  declare _hideHatBtn: SelectedCheckButton;
  declare _hideGlassBtn: SelectedCheckButton;
  declare _hideSuitBtn: SelectedCheckButton;
  declare _hideWingBtn: SelectedCheckButton;
  declare _achvBtn: BaseButton;
  declare _achvLight: IEffect;
  declare _achvEnable: boolean;
  declare _addFriendBtn: BaseButton;
  declare _buyAvatar: SimpleBitmapButton;
  declare _attackTxt: FilterFrameText;
  declare _agilityTxt: FilterFrameText;
  declare _defenceTxt: FilterFrameText;
  declare _luckTxt: FilterFrameText;
  declare _attackButton: GlowPropButton;
  declare _agilityButton: GlowPropButton;
  declare _defenceButton: GlowPropButton;
  declare _luckButton: GlowPropButton;
  declare _damageTxt: FilterFrameText;
  declare _damageButton: PropButton;
  declare _armorTxt: FilterFrameText;
  declare _armorButton: PropButton;
  declare _HPText: FilterFrameText;
  declare _hpButton: PropButton;
  declare _vitality: FilterFrameText;
  declare _vitalityBuntton: PropButton;
  declare _textLevelPrpgress: FilterFrameText;
  declare _progressLevel: LevelProgress;
  declare _cellContent: Sprite;
  declare _character: RoomCharacter;
  declare _cells: PersonalInfoCell[];
  declare _buff: BuffControl;
  declare _dragDropArea: PersonalInfoDragInArea;
  declare _offerLabel: Bitmap;
  declare _offerSourcePosition: Point;
  declare _vipName: GradientText;
  declare _showEquip: Sprite;
  declare _showCard: Sprite;
  declare _cardEquipView: CardEquipView;
  declare _bg: Bitmap;
  declare _characterSprite: TexpInfoTipArea;
  declare _switchShowII: boolean;
  declare _openNecklacePtetrochemicalView: SimpleBitmapButton;
  declare _necklacePtetrochemicalView: NecklacePtetrochemicalView;
  declare _fineSuitIcon: Image;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initProperties();
    this.initPos();
    this.creatCells();
    this.initEvents();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("bagAndInfo.info.personalInfoBgAsset");
    this.addChild(this._bg);
    this._dragDropArea = new PersonalInfoDragInArea();
    this.addChild(this._dragDropArea);
    this._showEquip = new Sprite();
    this.addChild(this._showEquip);
    this._iconContainer = ComponentFactory.Instance.creatComponentByStylename("asset.bagAndInfo.iconContainer");
    this._showEquip.addChild(this._iconContainer);
    this._showCard = new Sprite();
    this.addChild(this._showCard);
    this._showCard.visible = false;
    this._honorNameTxt = ComponentFactory.Instance.creatComponentByStylename("personInfoViewNameText");
    if (PathManager.solveAchieveEnable()) {
      this.addChild(this._honorNameTxt);
    }
    this._honorNameTxt.setTextFormat(this._honorNameTxt.getTextFormat());
    this._nickNameTxt = ComponentFactory.Instance.creatComponentByStylename("personInfoViewNickNameText");
    this._consortiaTxt = ComponentFactory.Instance.creatComponentByStylename("personInfoViewConsortiaText");
    this.addChild(this._consortiaTxt);
    this._battle = ComponentFactory.Instance.creatComponentByStylename("personInfoViewBattleText");
    this._showEquip.addChild(this._battle);
    this._levelTxt = ComponentFactory.Instance.creatComponentByStylename("personInfoViewLevelText");
    this._showEquip.addChild(this._levelTxt);
    this._progressLevel = ComponentFactory.Instance.creatComponentByStylename("LevelProgress");
    this._showEquip.addChild(this._progressLevel);
    this._progressLevel.tipStyle = "ddt.view.tips.OneLineTip";
    this._progressLevel.tipDirctions = "3,7,6";
    this._progressLevel.tipGapV = 4;
    this._bagDefinitionBtnI = ComponentFactory.Instance.creat("bag.DefinitionBtnI");
    this.addChild(this._bagDefinitionBtnI);
    this._bagDefinitionBtnII = ComponentFactory.Instance.creat("bag.DefinitionBtnII");
    this.addChild(this._bagDefinitionBtnII);
    this._bagDefinitionGroup = new SelectedButtonGroup();
    this._bagDefinitionGroup.addSelectItem(this._bagDefinitionBtnI);
    this._bagDefinitionGroup.addSelectItem(this._bagDefinitionBtnII);
    this._bagDefinitionBtnI.visible = false;
    this._bagDefinitionBtnII.visible = false;
    this._attackTxt = ComponentFactory.Instance.creatComponentByStylename("personInfoViewAttackText");
    this.addChild(this._attackTxt);
    this._attackButton = ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.AttackButton");
    this._attackButton.property = LanguageMgr.GetTranslation("tank.view.personalinfoII.attact");
    this._attackButton.detail = LanguageMgr.GetTranslation("tank.view.personalinfoII.attactDetail");
    ShowTipManager.Instance.addTip(this._attackButton);
    this.addChild(this._attackButton);
    this._agilityTxt = ComponentFactory.Instance.creatComponentByStylename("personInfoViewAgilityText");
    this.addChild(this._agilityTxt);
    this._agilityButton = ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.AgilityButton");
    this._agilityButton.property = LanguageMgr.GetTranslation("tank.view.personalinfoII.agility");
    this._agilityButton.detail = LanguageMgr.GetTranslation("tank.view.personalinfoII.agilityDetail");
    ShowTipManager.Instance.addTip(this._agilityButton);
    this.addChild(this._agilityButton);
    this._defenceTxt = ComponentFactory.Instance.creatComponentByStylename("personInfoViewDefenceText");
    this.addChild(this._defenceTxt);
    this._defenceButton = ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.DefenceButton");
    this._defenceButton.property = LanguageMgr.GetTranslation("tank.view.personalinfoII.defense");
    this._defenceButton.detail = LanguageMgr.GetTranslation("tank.view.personalinfoII.defenseDetail");
    ShowTipManager.Instance.addTip(this._defenceButton);
    this.addChild(this._defenceButton);
    this._luckTxt = ComponentFactory.Instance.creatComponentByStylename("personInfoViewLuckText");
    this.addChild(this._luckTxt);
    this._luckButton = ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.LuckButton");
    this._luckButton.property = LanguageMgr.GetTranslation("tank.view.personalinfoII.luck");
    this._luckButton.detail = LanguageMgr.GetTranslation("tank.view.personalinfoII.luckDetail");
    ShowTipManager.Instance.addTip(this._luckButton);
    this.addChild(this._luckButton);
    this._damageTxt = ComponentFactory.Instance.creatComponentByStylename("personInfoViewDamageText");
    this.addChild(this._damageTxt);
    this._damageButton = ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.DamageButton");
    this._damageButton.property = LanguageMgr.GetTranslation("tank.view.personalinfoII.damage");
    this._damageButton.detail = LanguageMgr.GetTranslation("tank.view.personalinfoII.damageDetail");
    ShowTipManager.Instance.addTip(this._damageButton);
    this.addChild(this._damageButton);
    this._armorTxt = ComponentFactory.Instance.creatComponentByStylename("personInfoViewArmorText");
    this.addChild(this._armorTxt);
    this._armorButton = ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.ArmorButton");
    this._armorButton.property = LanguageMgr.GetTranslation("tank.view.personalinfoII.recovery");
    this._armorButton.detail = LanguageMgr.GetTranslation("tank.view.personalinfoII.recoveryDetail");
    ShowTipManager.Instance.addTip(this._armorButton);
    this.addChild(this._armorButton);
    this._HPText = ComponentFactory.Instance.creatComponentByStylename("personInfoViewHPText");
    this.addChild(this._HPText);
    this._hpButton = ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.HPButton");
    this._hpButton.property = LanguageMgr.GetTranslation("tank.view.personalinfoII.hp");
    this._hpButton.detail = LanguageMgr.GetTranslation("tank.view.personalinfoII.hpDetail");
    ShowTipManager.Instance.addTip(this._hpButton);
    this.addChild(this._hpButton);
    this._vitality = ComponentFactory.Instance.creatComponentByStylename("personInfoViewVitalityText");
    this.addChild(this._vitality);
    this._vitalityBuntton = ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.VitalityButton");
    this._vitalityBuntton.property = LanguageMgr.GetTranslation("tank.view.personalinfoII.energy");
    this._vitalityBuntton.detail = LanguageMgr.GetTranslation("tank.view.personalinfoII.energyDetail");
    ShowTipManager.Instance.addTip(this._vitalityBuntton);
    this.addChild(this._vitalityBuntton);
    this._storeBtn = ComponentFactory.Instance.creatComponentByStylename("personInfoViewStoreButton");
    this._storeBtn.tipData = LanguageMgr.GetTranslation("tank.view.shortcutforge.tip");
    this.addChild(this._storeBtn);
    this._hiddenControlsBg = ComponentFactory.Instance.creatBitmap("asset.shop.HiddenControlsBg");
    this._showEquip.addChild(this._hiddenControlsBg);
    this._hiddenControlsBg.x = 321;
    this._hiddenControlsBg.y = 285;
    this._hideGlassBtn = ComponentFactory.Instance.creatComponentByStylename("personanHideHatCheckBox");
    this._showEquip.addChild(this._hideGlassBtn);
    this._hideHatBtn = ComponentFactory.Instance.creatComponentByStylename("personanHideGlassCheckBox");
    this._showEquip.addChild(this._hideHatBtn);
    this._hideSuitBtn = ComponentFactory.Instance.creatComponentByStylename("personanHideSuitCheckBox");
    this._showEquip.addChild(this._hideSuitBtn);
    this._hideWingBtn = ComponentFactory.Instance.creatComponentByStylename("personanHideWingCheckBox");
    this._showEquip.addChild(this._hideWingBtn);
    this._achvBtn = ComponentFactory.Instance.creatComponentByStylename("personInfoViewAchvButton");
    if (PathManager.solveAchieveEnable()) {
      this._showEquip.addChild(this._achvBtn);
    }
    this._achvLight = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this._achvBtn, "bagAndInfo.info.achvBtnAsset", "asset.core.lightII_mc", new Point(0, 0), new Point(3, 1));
    if (TaskManager.achievementQuest && TaskManager.achievementQuest.data && TaskManager.achievementQuest.data.progress[0] <= 0 && $is(this._info, SelfInfo)) {
      this._achvLight.play();
    }
    else {
      this._achvLight.stop();
    }
    this._addFriendBtn = ComponentFactory.Instance.creatComponentByStylename("personInfoViewAddFriendButton");
    this.addChild(this._addFriendBtn);
    this._buyAvatar = ComponentFactory.Instance.creatComponentByStylename("personInfoView.buyAvatarBtn");
    this._showEquip.addChild(this._buyAvatar);
    this._cellContent = new Sprite();
    this._showEquip.addChild(this._cellContent);
    this._playerInfoEffortHonorView = new PlayerInfoEffortHonorView();
    if (PathManager.solveAchieveEnable()) {
      this.addChild(this._playerInfoEffortHonorView);
    }
    this._buff = ComponentFactory.Instance.creatCustomObject("asset.bagAndInfo.buff");
    this._showEquip.addChild(this._buff);
    this._reputeField = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.info.ReputeField");
    this.addChild(this._reputeField);
    this._gesteField = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.info.GesteField");
    this.addChild(this._gesteField);
    this._offerLabel = ComponentFactory.Instance.creatBitmap("bagAndInfo.info.OfferLabel");
    this.addChild(this._offerLabel);
    this._offerSourcePosition = new Point(this._offerLabel.x, this._offerLabel.y);
    this._dutyField = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.info.DutyField");
    this.addChild(this._dutyField);
    this._openNecklacePtetrochemicalView = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.bag.NecklacePtetrochemicalView.OpenBtn");
    //ExternalInterface.call("console.log", "openNecklace", _openNecklacePtetrochemicalView);
    //ExternalInterface.call("console.log", "NecklaceEnable", PathManager.NecklaceEnable);
    if (!PathManager.NecklaceEnable) {
      this._openNecklacePtetrochemicalView.x = 999;
      this._openNecklacePtetrochemicalView.y = 999;
    }
    this.addChild(this._openNecklacePtetrochemicalView);
    this._fineSuitIcon = ComponentFactory.Instance.creatComponentByStylename("fineSuit.tips.Icon");
    this._showEquip.addChild(this._fineSuitIcon);
  }

  __createCardView(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.CARD_SYSTEM) {
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__createCardView"));
      this.createCardEquip();
    }
  }

  createCardEquip(): void {
    try {
      this._cardEquipView = ComponentFactory.Instance.creatCustomObject("cardEquipView");
      this._showCard.addChild(this._cardEquipView);
      if (this._info) {
        this._cardEquipView.playerInfo = this._info;
      }
      this._cardEquipView.clickEnable = this._switchShowII;
      return;
    } catch (e: any) {
      UIModuleLoader.Instance.addUIModlue(UIModuleTypes.CARD_SYSTEM);
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__createCardView"));
      return;
    }
  }

  switchShow(param1: boolean): void {
    this._showEquip.visible = !param1;
    if (param1 && this._cardEquipView == null) {
      this.createCardEquip();
    }
    this._showCard.visible = param1;
    if (this._showSelfOperation && this._showEquip.visible) {
      this._openNecklacePtetrochemicalView.visible = true;
    }
    else {
      this._openNecklacePtetrochemicalView.visible = false;
    }
  }

  cardEquipShine(param1: CardInfo): void {
    if (param1.templateInfo.Property8 == "1") {
      this._cardEquipView.shineMain();
    }
    else {
      this._cardEquipView.shineVice();
    }
  }

  switchShowII(param1: boolean): void {
    this._switchShowII = !param1;
    this.switchShow(param1);
    if (this._cardEquipView) {
      this._cardEquipView.clickEnable = this._showSelfOperation;
    }
    this._addFriendBtn.visible = !param1;
    if (this._info.ID == PlayerManager.Instance.Self.ID) {
      this._addFriendBtn.visible = false;
    }
  }

  initProperties(): void {
    this._storeBtn.transparentEnable = true;
    this._hideHatBtn.text = LanguageMgr.GetTranslation("shop.ShopIITryDressView.hideHat");
    this._hideGlassBtn.text = LanguageMgr.GetTranslation("tank.view.changeColor.ChangeColorLeftView.glass");
    this._hideSuitBtn.text = LanguageMgr.GetTranslation("tank.view.changeColor.ChangeColorLeftView.suit");
    this._hideWingBtn.text = LanguageMgr.GetTranslation("tank.view.changeColor.ChangeColorLeftView.wing");
  }

  initPos(): void {
    this._cellPos = [ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos1"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos2"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos3"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos4"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos5"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos6"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos7"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos8"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos9"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos10"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos11"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos12"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos13"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos14"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos15"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos16"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos17"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos18"), ComponentFactory.Instance.creatCustomObject("bagAndInfo.info.equip.pos19")];
  }

  initEvents(): void {
    this._storeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__storeBtnClickHandler"));
    this._achvBtn.addEventListener(MouseEvent.CLICK, $m(this, "__achvBtnClickHandler"));
    this._addFriendBtn.addEventListener(MouseEvent.CLICK, $m(this, "__addFriendClickHandler"));
    this._buyAvatar.addEventListener(MouseEvent.CLICK, $m(this, "__buyAvatarClickHandler"));
    this._hideGlassBtn.addEventListener(MouseEvent.CLICK, $m(this, "__hideGlassClickHandler"));
    this._hideHatBtn.addEventListener(MouseEvent.CLICK, $m(this, "__hideHatClickHandler"));
    this._hideSuitBtn.addEventListener(MouseEvent.CLICK, $m(this, "__hideSuitClickHandler"));
    this._hideWingBtn.addEventListener(MouseEvent.CLICK, $m(this, "__hideWingClickHandler"));
    TaskManager.addEventListener(TaskEvent.CHANGED, $m(this, "__lightPlay"));
    this._bagDefinitionGroup.addEventListener(Event.CHANGE, $m(this, "_definitionGroupChange"));
    this._openNecklacePtetrochemicalView.addEventListener(MouseEvent.CLICK, $m(this, "__openNecklacePtetrochemicalView"));
  }

  removeEvent(): void {
    this._storeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__storeBtnClickHandler"));
    this._achvBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__achvBtnClickHandler"));
    this._addFriendBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__addFriendClickHandler"));
    this._buyAvatar.removeEventListener(MouseEvent.CLICK, $m(this, "__buyAvatarClickHandler"));
    this._hideGlassBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__hideGlassClickHandler"));
    this._hideHatBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__hideHatClickHandler"));
    this._hideSuitBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__hideSuitClickHandler"));
    this._hideWingBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__hideWingClickHandler"));
    if (this._info) {
      this._info.Bag.removeEventListener(BagEvent.UPDATE, $m(this, "__updateCells"));
      this._info.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__changeHandler"));
    }
    TaskManager.removeEventListener(TaskEvent.CHANGED, $m(this, "__lightPlay"));
    PlayerManager.Instance.removeEventListener(PlayerManager.VIP_STATE_CHANGE, $m(this, "__upVip"));
    this._bagDefinitionGroup.removeEventListener(Event.CHANGE, $m(this, "_definitionGroupChange"));
    this._openNecklacePtetrochemicalView.removeEventListener(MouseEvent.CLICK, $m(this, "__openNecklacePtetrochemicalView"));
  }

  __lightPlay(param1: TaskEvent): void {
    if (!this.showSelfOperation || !($is(this._info, SelfInfo)) || this._info.ZoneID != PlayerManager.Instance.Self.ZoneID && this._info.ZoneID != 0) {
      return;
    }
    if (TaskManager.achievementQuest.data && TaskManager.achievementQuest.data.progress[0] <= 0) {
      this._achvLight.play();
    }
    else {
      this._achvLight.stop();
    }
  }

  __storeBtnClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (WeakGuildManager.Instance.switchUserGuide && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.OLD_PLAYER)) {
      if (PlayerManager.Instance.Self.Grade < 3) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.functionLimitTip", 3));
        return;
      }
    }
    BagStore.instance.show();
    BagStore.instance.isFromBagFrame = true;
  }

  __achvBtnClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._info && PlayerManager.Instance.Self.ID != this._info.ID) {
      EffortManager.Instance.lookUpEffort(this._info.ID);
    }
    else if (!EffortManager.Instance.getMainFrameVisible()) {
      EffortManager.Instance.isSelf = true;
      EffortManager.Instance.switchVisible();
    }
    BagAndInfoManager.Instance.hideBagAndInfo();
    PlayerInfoViewControl.closeView();
  }

  __addFriendClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    IMController.Instance.addFriend(this._info.NickName);
  }

  __buyAvatarClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    ShopBuyManager.Instance.buyAvatar(this._info);
  }

  __hideGlassClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendHideLayer(EquipType.GLASS, this._hideGlassBtn.selected);
  }

  __hideHatClickHandler(param1: Event): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendHideLayer(EquipType.HEAD, this._hideHatBtn.selected);
  }

  __hideSuitClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendHideLayer(EquipType.SUITS, this._hideSuitBtn.selected);
  }

  __hideWingClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendHideLayer(EquipType.WING, this._hideWingBtn.selected);
  }

  creatCells(): void {
    var _loc2_: PersonalInfoCell = null;
    this._cells = [];
    var _loc1_: number = 0;
    while (_loc1_ < 19) {
      _loc2_ = $as(CellFactory.instance.createPersonalInfoCell(_loc1_), PersonalInfoCell);
      _loc2_.addEventListener(CellEvent.ITEM_CLICK, $m(this, "__cellClickHandler"));
      _loc2_.addEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClickHandler"));
      _loc2_.x = Number(this._cellPos[_loc1_].x);
      _loc2_.y = Number(this._cellPos[_loc1_].y);
      this._cellContent.addChild(_loc2_);
      this._cells.push(_loc2_);
      _loc1_++;
    }
  }

  clearCells(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._cells.length) {
      if (this._cells[_loc1_]) {
        this._cells[_loc1_].removeEventListener(CellEvent.ITEM_CLICK, $m(this, "__cellClickHandler"));
        this._cells[_loc1_].removeEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClickHandler"));
        if (this._cells[_loc1_].parent) {
          this._cells[_loc1_].parent.removeChild($as(this._cells[_loc1_], PersonalInfoCell));
        }
        this._cells[_loc1_].dispose();
        this._cells[_loc1_] = null;
      }
      _loc1_++;
    }
  }

  set info(param1: PlayerInfo) {
    PlayerInfoViewControl.currentPlayer = param1;
    if (this._info == param1) {
      return;
    }
    if (this._info) {
      this._info.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__changeHandler"));
      PlayerManager.Instance.removeEventListener(PlayerManager.VIP_STATE_CHANGE, $m(this, "__upVip"));
      this._info.Bag.removeEventListener(BagEvent.UPDATE, $m(this, "__updateCells"));
      this._info = null;
    }
    this._info = param1;
    if (this._info) {
      this._info.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__changeHandler"));
      PlayerManager.Instance.addEventListener(PlayerManager.VIP_STATE_CHANGE, $m(this, "__upVip"));
      this._info.Bag.addEventListener(BagEvent.UPDATE, $m(this, "__updateCells"));
      if (this._cardEquipView) {
        this._cardEquipView.playerInfo = this._info;
      }
    }
    this.updateView();
  }

  __changeHandler(param1: PlayerPropertyEvent): void {
    this.updatePersonInfo();
    this.updateHide();
    this.updateIcons();
    if (this._info && this._characterSprite) {
      this._characterSprite.info = this._info;
    }
  }

  __upVip(param1: Event): void {
    this.__changeHandler(null);
  }

  __updateCells(param1: BagEvent): void {
    var _loc2_: any = null;
    var _loc3_: number = 0;
    for (_loc2_ of $keys(param1.changedSlots)) {
      _loc3_ = int(_loc2_);
      if (_loc3_ <= BagInfo.PERSONAL_EQUIP_COUNT) {
        this._cells[_loc3_].info = this._info.Bag.getItemAt(_loc3_);
      }
      if (GemstoneManager.Instance.getByPlayerInfoList(_loc3_, this._info.ID)) {
        if (this._cells[_loc3_].info) {
          ($as(this._cells[_loc3_].info, InventoryItemInfo)).gemstoneList = GemstoneManager.Instance.getByPlayerInfoList(_loc3_, this._info.ID);
        }
      }
    }
  }

  __cellClickHandler(param1: CellEvent): void {
    var _loc2_: PersonalInfoCell = null;
    if (this._showSelfOperation) {
      _loc2_ = $as(param1.data, PersonalInfoCell);
      _loc2_.dragStart();
    }
  }

  __cellDoubleClickHandler(param1: CellEvent): void {
    var _loc2_: PersonalInfoCell = null;
    var _loc3_: InventoryItemInfo = null;
    if (this._showSelfOperation) {
      _loc2_ = $as(param1.data, PersonalInfoCell);
      if (_loc2_ && _loc2_.info) {
        _loc3_ = $as(_loc2_.info, InventoryItemInfo);
        SocketManager.Instance.out.sendMoveGoods(BagInfo.EQUIPBAG, _loc3_.Place, BagInfo.EQUIPBAG, -1, _loc3_.Count);
      }
    }
  }

  updateView(): void {
    this.updateCharacter();
    this.updateCells();
    this.updatePersonInfo();
    this.updateHide();
    this.updateIcons();
    this.updateShowOperation();
  }

  updateHide(): void {
    if (this._info) {
      this._hideGlassBtn.selected = this._info.getGlassHide();
      this._hideHatBtn.selected = this._info.getHatHide();
      this._hideSuitBtn.selected = this._info.getSuitesHide();
      this._hideWingBtn.selected = this._info.wingHide;
    }
  }

  updateCharacter(): void {
    if (this._info) {
      if (this._character) {
        this._character.dispose();
        this._character = null;
      }
      this._character = $as(CharactoryFactory.createCharacter(this._info, "room"), RoomCharacter);
      this._character.showGun = false;
      this._character.show(false, -1);
      this._character.x = 267;
      this._character.y = 121;
      this._showEquip.addChildAt(this._character, 0);
      if (!this._characterSprite) {
        this._characterSprite = new TexpInfoTipArea();
        this._characterSprite.x = this._character.x;
        this._characterSprite.y = this._character.y;
        this._characterSprite.scaleX = -1;
        this._showEquip.addChildAt(this._characterSprite, 0);
      }
      this._characterSprite.info = this._info;
    }
    else {
      this._character.dispose();
      this._character = null;
      ObjectUtils.disposeObject(this._characterSprite);
      this._characterSprite = null;
    }
  }

  updateCells(): void {
    var _loc1_: PersonalInfoCell = null;
    var _loc2_: InventoryItemInfo = null;
    for (_loc1_ of $each(this._cells)) {
      _loc2_ = this._info.Bag.getItemAt(_loc1_.place);
      _loc1_.info = this._info == null ? null : _loc2_;
      //this._info.Bag.getItemAt(_loc1_.place);
      if (_loc2_) {
        _loc2_.gemstoneList = GemstoneManager.Instance.getByPlayerInfoList(_loc1_.place, this._info.ID);
      }
    }
    if (PlayerManager.Instance.Self.Bag.items.get(12)) {
      if (!this._openNecklacePtetrochemicalView.parent) {
        this.addChild(this._openNecklacePtetrochemicalView);
      }
    }
    else if (this._openNecklacePtetrochemicalView.parent) {
      this._openNecklacePtetrochemicalView.parent.removeChild(this._openNecklacePtetrochemicalView);
    }
  }

  allowLvIconClick(): void {
    if (this._levelIcon) {
      this._levelIcon.allowClick();
    }
  }

  updateIcons(): void {
    var _loc1_: number = 0;
    if (this._info) {
      if (this._levelIcon == null) {
        this._levelIcon = ComponentFactory.Instance.creatCustomObject("asset.bagAndInfo.levelIcon");
      }
      this._levelIcon.setSize(LevelIcon.SIZE_BIG);
      _loc1_ = 1;
      if (StateManager.currentStateType == StateType.FIGHTING || StateManager.currentStateType == StateType.TRAINER || StateManager.currentStateType == StateType.FIGHT_LIB_GAMEVIEW) {
        _loc1_ = GameManager.Instance.Current.findLivingByPlayerID(this._info.ID, this._info.ZoneID) == null ? int(int(-1)) : int(int(GameManager.Instance.Current.findLivingByPlayerID(this._info.ID, this._info.ZoneID).team));
      }
      this._levelIcon.setInfo(this._info.Grade, this._info.Repute, this._info.WinCount, this._info.TotalCount, this._info.FightPower, this._info.Offer, true, false, _loc1_);
      this._showEquip.addChild(this._levelIcon);
      if (this._info.ID == PlayerManager.Instance.Self.ID || this._info.IsVIP) {
        if (this._vipIcon == null) {
          this._vipIcon = ComponentFactory.Instance.creatCustomObject("asset.bagAndInfo.VipIcon");
          this._iconContainer.addChild(this._vipIcon);
        }
        this._vipIcon.setInfo(this._info);
        if (!this._info.IsVIP) {
          this._vipIcon.filters = ComponentFactory.Instance.creatFilters("grayFilter");
        }
        else {
          this._vipIcon.filters = null;
        }
      }
      else if (this._vipIcon) {
        this._vipIcon.dispose();
        this._vipIcon = null;
      }
      if (this._info.SpouseID > 0) {
        if (this._marriedIcon == null) {
          this._marriedIcon = ComponentFactory.Instance.creatCustomObject("asset.bagAndInfo.MarriedIcon");
        }
        this._marriedIcon.tipData = { "nickName": this._info.SpouseName, "gender": this._info.Sex };
        this._iconContainer.addChild(this._marriedIcon);
      }
      else if (this._marriedIcon) {
        this._marriedIcon.dispose();
        this._marriedIcon = null;
      }
      if (this._info.shouldShowAcademyIcon() && this.getShowAcademyIcon()) {
        if (this._academyIcon == null) {
          this._academyIcon = ComponentFactory.Instance.creatCustomObject("bagAndInfo.AcademyIcon");
          this._academyIcon.tipData = this._info;
          this._academyIcon.visible = true;
          this._iconContainer.addChild(this._academyIcon);
        }
      }
      else if (this._academyIcon) {
        this._academyIcon.dispose();
        this._academyIcon = null;
      }
      if (this._info.ConsortiaID > 0 && this._info.badgeID > 0) {
        if (this._badge == null) {
          this._badge = new Badge();
          this._badge.badgeID = this._info.badgeID;
          this._badge.showTip = true;
          this._badge.tipData = this._info.ConsortiaName;
          this._iconContainer.addChild(this._badge);
        }
      }
      else if (this._badge) {
        this._badge.dispose();
        this._badge = null;
      }
      if (this._fineSuitIcon) {
        this._fineSuitIcon.tipData = this._info.fineSuitExp;
      }
    }
    else {
      if (this._levelIcon) {
        this._levelIcon.dispose();
        this._levelIcon = null;
      }
      if (this._vipIcon) {
        this._vipIcon.dispose();
        this._vipIcon = null;
      }
      if (this._marriedIcon) {
        this._marriedIcon.dispose();
        this._marriedIcon = null;
      }
      if (this._academyIcon) {
        this._academyIcon.dispose();
        this._academyIcon = null;
      }
      if (this._badge) {
        this._badge.dispose();
        this._badge = null;
      }
    }
  }

  updatePersonInfo(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    if (this._info == null) {
      return;
    }
    this._reputeField.text = this._info == null ? "" : this._info.Repute.toString();
    this._gesteField.text = this._info == null ? "" : this._info.Offer.toString();
    this._dutyField.text = this._info.DutyName == null || this._info.DutyName == "" ? "" : (this._info.ConsortiaID > 0 ? "< " + this._info.DutyName + " >" : "");
    this._honorNameTxt.text = this._info.honor == null ? "" : this._info.honor;
    this._nickNameTxt.text = this._info.NickName == null ? "" : this._info.NickName;
    if (this._info.IsVIP) {
      ObjectUtils.disposeObject(this._vipName);
      this._vipName = VipController.instance.getVipNameTxt(114, this._info.typeVIP);
      this._vipName.x = this._nickNameTxt.x;
      this._vipName.y = this._nickNameTxt.y;
      this._vipName.text = this._nickNameTxt.text;
      this.addChild(this._vipName);
      DisplayUtils.removeDisplay(this._nickNameTxt);
    }
    else {
      this.addChild(this._nickNameTxt);
      DisplayUtils.removeDisplay(this._vipName);
    }
    this._consortiaTxt.text = this._info.ConsortiaName == null ? "" : (this._info.ConsortiaID > 0 ? this._info.ConsortiaName : "");
    this._dutyField.x = this._consortiaTxt.x + this._consortiaTxt.width + 6;
    if (this._info.ConsortiaID > 0 && this._dutyField.x + this._dutyField.width > this._offerSourcePosition.x) {
      this._offerLabel.x = this._dutyField.x + this._dutyField.width;
    }
    else {
      this._offerLabel.x = this._offerSourcePosition.x + 32;
    }
    this._gesteField.x = this._offerLabel.x + this._offerLabel.width + 4;
    this._offerLabel.visible = this._gesteField.visible = this._info.ID == PlayerManager.Instance.Self.ID;
    this._levelTxt.text = this._info == null ? "" : this._info.Grade.toString();
    if (this._info.ZoneID != 0 && this._info.ZoneID != PlayerManager.Instance.Self.ZoneID) {
      this._attackTxt.htmlText = this.getHtmlTextByString(String(this._info.Attack <= 0 ? "" : this._info.Attack), 0);
      this._defenceTxt.htmlText = this.getHtmlTextByString(String(this._info.Defence <= 0 ? "" : this._info.Defence), 0);
      this._agilityTxt.htmlText = this.getHtmlTextByString(String(this._info.Agility <= 0 ? "" : this._info.Agility), 0);
      this._luckTxt.htmlText = this.getHtmlTextByString(String(this._info.Luck <= 0 ? "" : this._info.Luck), 0);
      this._damageTxt.htmlText = this.getHtmlTextByString(String(Math.round(StaticFormula.getDamage(this._info)) <= 0 ? "" : Math.round(StaticFormula.getDamage(this._info))), 1);
      this._armorTxt.htmlText = this.getHtmlTextByString(String(StaticFormula.getRecovery(this._info) <= 0 ? "" : StaticFormula.getRecovery(this._info)), 1);
      this._HPText.htmlText = this.getHtmlTextByString(String(StaticFormula.getMaxHp(this._info)), 1);
      this._vitality.htmlText = this.getHtmlTextByString(String(StaticFormula.getEnergy(this._info) <= 0 ? "" : StaticFormula.getEnergy(this._info)), 1);
      if (this._info.isSelf) {
        this._battle.htmlText = this.getHtmlTextByString(String(this._info.FightPower), 2);
      }
      else if (StateManager.currentStateType == StateType.FIGHTING || StateManager.currentStateType == StateType.TRAINER || StateManager.currentStateType == StateType.FIGHT_LIB_GAMEVIEW) {
        if (GameManager.Instance.Current.findLivingByPlayerID(this._info.ID, this._info.ZoneID) != null && GameManager.Instance.Current.findLivingByPlayerID(this._info.ID, this._info.ZoneID).team == GameManager.Instance.Current.selfGamePlayer.team) {
          this._battle.htmlText = this.getHtmlTextByString(this._info == null ? "" : this._info.FightPower.toString(), 2);
        }
        else {
          this._battle.htmlText = "";
        }
      }
    }
    else {
      if (StateManager.currentStateType == StateType.FIGHTING || StateManager.currentStateType == StateType.TRAINER || StateManager.currentStateType == StateType.FIGHT_LIB_GAMEVIEW) {
        if (RoomManager.Instance.current.selfRoomPlayer.playerInfo.ID == this._info.ID) {
          this._battle.htmlText = this.getHtmlTextByString(this._info == null ? "" : this._info.FightPower.toString(), 2);
        }
        else if (GameManager.Instance.Current.findLivingByPlayerID(this._info.ID, this._info.ZoneID) != null && GameManager.Instance.Current.findLivingByPlayerID(this._info.ID, this._info.ZoneID).team == GameManager.Instance.Current.selfGamePlayer.team) {
          this._battle.htmlText = this.getHtmlTextByString(this._info == null ? "" : this._info.FightPower.toString(), 2);
        }
        else {
          this._battle.htmlText = "";
        }
      }
      else {
        this._battle.htmlText = this.getHtmlTextByString(this._info == null ? "" : this._info.FightPower.toString(), 2);
      }
      this._attackTxt.htmlText = this._info == null ? "" : this.getHtmlTextByString(String(this._info.Attack < 0 ? 0 : this._info.Attack), 0);
      this._agilityTxt.htmlText = this._info == null ? "" : this.getHtmlTextByString(String(this._info.Agility < 0 ? 0 : this._info.Agility), 0);
      this._defenceTxt.htmlText = this._info == null ? "" : this.getHtmlTextByString(String(this._info.Defence < 0 ? 0 : this._info.Defence), 0);
      this._luckTxt.htmlText = this._info == null ? "" : this.getHtmlTextByString(String(this._info.Luck < 0 ? 0 : this._info.Luck), 0);
      this._damageTxt.htmlText = this._info == null ? "" : this.getHtmlTextByString(String(Math.round(StaticFormula.getDamage(this._info))), 1);
      this._armorTxt.htmlText = this._info == null ? "" : this.getHtmlTextByString(String(StaticFormula.getRecovery(this._info)), 1);
      this._HPText.htmlText = this._info == null ? "" : this.getHtmlTextByString(String(StaticFormula.getMaxHp(this._info)), 1);
      this._vitality.htmlText = this._info == null ? "" : this.getHtmlTextByString(String(StaticFormula.getEnergy(this._info)), 1);
    }
    if (this._info) {
      this._progressLevel.setProgress(Experience.getExpPercent(this._info.Grade, this._info.GP) * 100, 100);
      _loc1_ = int(Experience.expericence[this._info.Grade] - Experience.expericence[this._info.Grade - 1]);
      _loc2_ = int(this._info.GP - Experience.expericence[this._info.Grade - 1]);
      _loc2_ = _loc2_ > _loc1_ ? int(int(_loc1_)) : int(int(_loc2_));
      if (StateManager.currentStateType == StateType.FIGHTING && this._info.ZoneID != 0 && this._info.ZoneID != PlayerManager.Instance.Self.ZoneID) {
        this._progressLevel.tipData = "0/" + _loc1_;
      }
      else if (_loc2_ > 0 && this._info.Grade < 50) {
        this._progressLevel.tipData = _loc2_ + "/" + _loc1_;
      }
      else if (this._info.Grade == 50) {
        this._progressLevel.tipData = "0/1";
      }
      else {
        this._progressLevel.tipData = "0/" + _loc1_;
      }
    }
    if (this._info && this._info.ID == PlayerManager.Instance.Self.ID) {
      this._definitionGroupChange();
    }
  }

  getHtmlTextByString(param1: string, param2: number): string {
    param2 |= 0;
    var _loc3_: string = null;
    var _loc4_: string = null;
    switch (param2) {
      case 0:
        _loc3_ = "<TEXTFORMAT LEADING=\'2\'><P ALIGN=\'CENTER\'><FONT FACE=\'Arial\' SIZE=\'15\' COLOR=\'#000000\' LETTERSPACING=\'0\' KERNING=\'0\'><B>";
        _loc4_ = "</B></FONT></P></TEXTFORMAT>";
        break;
      case 1:
        _loc3_ = "<TEXTFORMAT LEADING=\'-1\'><P ALIGN=\'CENTER\'><FONT FACE=\'Tahoma\' SIZE=\'14\' COLOR=\'#fff4ba\' LETTERSPACING=\'0\' KERNING=\'1\'><B>";
        _loc4_ = "</B></FONT></P></TEXTFORMAT>";
        break;
      case 2:
        _loc3_ = "<TEXTFORMAT LEADING=\'-1\'><P ALIGN=\'CENTER\'><FONT FACE=\'Tahoma\' SIZE=\'14\' COLOR=\'#fff000\' LETTERSPACING=\'0\' KERNING=\'1\'><B>";
        _loc4_ = "</B></FONT></P></TEXTFORMAT>";
    }
    return _loc3_ + param1 + _loc4_;
  }

  dispose(): void {
    EffectManager.Instance.removeEffect(this._achvLight);
    this._achvLight = null;
    this.removeEvent();
    this.clearCells();
    if (this.parent) {
      this.parent.removeChild(this);
    }
    ObjectUtils.disposeObject(this._attackTxt);
    this._attackTxt = null;
    ObjectUtils.disposeObject(this._agilityTxt);
    this._agilityTxt = null;
    ObjectUtils.disposeObject(this._defenceTxt);
    this._defenceTxt = null;
    ObjectUtils.disposeObject(this._luckTxt);
    this._luckTxt = null;
    ObjectUtils.disposeObject(this._damageTxt);
    this._damageTxt = null;
    ObjectUtils.disposeObject(this._armorTxt);
    this._armorTxt = null;
    ObjectUtils.disposeObject(this._HPText);
    this._HPText = null;
    ObjectUtils.disposeObject(this._vitality);
    this._vitality = null;
    ObjectUtils.disposeObject(this._badge);
    this._badge = null;
    ObjectUtils.disposeObject(this._iconContainer);
    this._iconContainer = null;
    if (this._attackButton) {
      ShowTipManager.Instance.removeTip(this._attackButton);
      ObjectUtils.disposeObject(this._attackButton);
      this._attackButton = null;
    }
    if (this._agilityButton) {
      ShowTipManager.Instance.removeTip(this._agilityButton);
      ObjectUtils.disposeObject(this._agilityButton);
      this._agilityButton = null;
    }
    if (this._defenceButton) {
      ShowTipManager.Instance.removeTip(this._defenceButton);
      ObjectUtils.disposeObject(this._defenceButton);
      this._defenceButton = null;
    }
    if (this._luckButton) {
      ShowTipManager.Instance.removeTip(this._luckButton);
      ObjectUtils.disposeObject(this._luckButton);
      this._luckButton = null;
    }
    if (this._damageButton) {
      ShowTipManager.Instance.removeTip(this._damageButton);
      ObjectUtils.disposeObject(this._damageButton);
      this._damageButton = null;
    }
    if (this._armorButton) {
      ShowTipManager.Instance.removeTip(this._armorButton);
      ObjectUtils.disposeObject(this._armorButton);
      this._armorButton = null;
    }
    if (this._hpButton) {
      ShowTipManager.Instance.removeTip(this._hpButton);
      ObjectUtils.disposeObject(this._hpButton);
      this._hpButton = null;
    }
    if (this._vitalityBuntton) {
      ShowTipManager.Instance.removeTip(this._vitalityBuntton);
      ObjectUtils.disposeObject(this._vitalityBuntton);
      this._vitalityBuntton = null;
    }
    ObjectUtils.disposeObject(this._vipName);
    this._vipName = null;
    ObjectUtils.disposeObject(this._academyIcon);
    this._academyIcon = null;
    if (this._buff) {
      this._buff.dispose();
    }
    this._buff = null;
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._showEquip);
    this._showEquip = null;
    ObjectUtils.disposeObject(this._showCard);
    this._showCard = null;
    ObjectUtils.disposeObject(this._cardEquipView);
    this._cardEquipView = null;
    ObjectUtils.disposeObject(this._honorNameTxt);
    this._honorNameTxt = null;
    ObjectUtils.disposeObject(this._nickNameTxt);
    this._nickNameTxt = null;
    ObjectUtils.disposeObject(this._consortiaTxt);
    this._consortiaTxt = null;
    ObjectUtils.disposeObject(this._battle);
    this._battle = null;
    ObjectUtils.disposeObject(this._levelTxt);
    this._levelTxt = null;
    ObjectUtils.disposeObject(this._attackTxt);
    this._attackTxt = null;
    ObjectUtils.disposeObject(this._agilityTxt);
    this._agilityTxt = null;
    ObjectUtils.disposeObject(this._defenceTxt);
    this._defenceTxt = null;
    ObjectUtils.disposeObject(this._luckTxt);
    this._luckTxt = null;
    ObjectUtils.disposeObject(this._character);
    this._character = null;
    ObjectUtils.disposeObject(this._characterSprite);
    this._characterSprite = null;
    ObjectUtils.disposeObject(this._progressLevel);
    this._progressLevel = null;
    ObjectUtils.disposeObject(this._reputeField);
    this._reputeField = null;
    ObjectUtils.disposeObject(this._gesteField);
    this._gesteField = null;
    ObjectUtils.disposeObject(this._dutyField);
    this._dutyField = null;
    ObjectUtils.disposeObject(this._levelIcon);
    this._levelIcon = null;
    ObjectUtils.disposeObject(this._vipIcon);
    this._vipIcon = null;
    ObjectUtils.disposeObject(this._marriedIcon);
    this._marriedIcon = null;
    if (this._hiddenControlsBg) {
      ObjectUtils.disposeObject(this._hiddenControlsBg);
    }
    this._hiddenControlsBg = null;
    ObjectUtils.disposeObject(this._hideGlassBtn);
    this._hideGlassBtn = null;
    ObjectUtils.disposeObject(this._hideHatBtn);
    this._hideHatBtn = null;
    ObjectUtils.disposeObject(this._hideSuitBtn);
    this._hideSuitBtn = null;
    ObjectUtils.disposeObject(this._hideWingBtn);
    this._hideWingBtn = null;
    ObjectUtils.disposeObject(this._storeBtn);
    this._storeBtn = null;
    ObjectUtils.disposeObject(this._achvBtn);
    this._achvBtn = null;
    ObjectUtils.disposeObject(this._addFriendBtn);
    this._addFriendBtn = null;
    ObjectUtils.disposeObject(this._buyAvatar);
    this._buyAvatar = null;
    ObjectUtils.disposeObject(this._bagDefinitionBtnI);
    this._bagDefinitionBtnI = null;
    ObjectUtils.disposeObject(this._bagDefinitionGroup);
    this._bagDefinitionGroup = null;
    ObjectUtils.disposeObject(this._bagDefinitionBtnII);
    this._bagDefinitionBtnII = null;
    ObjectUtils.disposeObject(this._playerInfoEffortHonorView);
    this._playerInfoEffortHonorView = null;
    ObjectUtils.disposeObject(this._cellContent);
    this._cellContent = null;
    ObjectUtils.disposeObject(this._offerLabel);
    this._offerLabel = null;
    ObjectUtils.disposeObject(this._openNecklacePtetrochemicalView);
    this._openNecklacePtetrochemicalView = null;
    ObjectUtils.disposeObject(this._dragDropArea);
    this._dragDropArea = null;
    ObjectUtils.disposeAllChildren(this);
    this._info = null;
    ObjectUtils.disposeObject(this._fineSuitIcon);
    this._fineSuitIcon = null;
  }

  startShine(param1: ItemTemplateInfo): void {
    var _loc2_: any[] = null;
    var _loc3_: number = 0;
    if (param1.NeedSex == 0 || param1.NeedSex == (!!PlayerManager.Instance.Self.Sex ? 1 : 2)) {
      _loc2_ = this.getCellIndex(param1).split(",");
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length) {
        if (int(_loc2_[_loc3_]) >= 0) {
          ($as(this._cells[int(_loc2_[_loc3_])], PersonalInfoCell)).shine();
        }
        _loc3_++;
      }
    }
  }

  stopShine(): void {
    var _loc1_: PersonalInfoCell = null;
    for (_loc1_ of $each(this._cells)) {
      ($as(_loc1_, PersonalInfoCell)).stopShine();
    }
    if (this._cardEquipView) {
      this._cardEquipView.stopShine();
    }
  }

  getCellIndex(param1: ItemTemplateInfo): string {
    if (EquipType.isWeddingRing(param1)) {
      return "9,10,16";
    }
    switch (param1.CategoryID) {
      case EquipType.HEAD:
        return "0";
      case EquipType.GLASS:
        return "1";
      case EquipType.HAIR:
        return "2";
      case EquipType.EFF:
        return "3";
      case EquipType.CLOTH:
        return "4";
      case EquipType.FACE:
        return "5";
      case EquipType.ARM:
        return "6";
      case EquipType.ARMLET:
      case EquipType.TEMPARMLET:
        return "7,8";
      case EquipType.RING:
      case EquipType.TEMPRING:
        return "9,10";
      case EquipType.SUITS:
        return "11";
      case EquipType.NECKLACE:
        return "12";
      case EquipType.WING:
        return "13";
      case EquipType.CHATBALL:
        return "14";
      case EquipType.OFFHAND:
        return "15";
      case EquipType.HEALSTONE:
        return "18";
      case EquipType.TEMPWEAPON:
        return "6";
      case EquipType.BADGE:
        return "17";
      default:
        return "-1";
    }
  }

  get showSelfOperation(): boolean {
    return this._showSelfOperation;
  }

  set showSelfOperation(param1: boolean) {
    this._showSelfOperation = param1;
    this.updateShowOperation();
  }

  updateShowOperation(): void {
    this._honorNameTxt.visible = !this.showSelfOperation;
    this._playerInfoEffortHonorView.visible = this.showSelfOperation;
    this._storeBtn.visible = this._showSelfOperation;
    this._buff.visible = this._showSelfOperation;
    this._achvBtn.visible = this._info && (this._info.ZoneID == 0 || this._info.ZoneID == PlayerManager.Instance.Self.ZoneID) && this._achvEnable;
    if (this._achvBtn.visible && TaskManager.achievementQuest && TaskManager.achievementQuest.data && TaskManager.achievementQuest.data.progress[0] <= 0 && $is(this._info, SelfInfo)) {
      this._achvLight.play();
    }
    else {
      this._achvLight.stop();
    }
    this._buyAvatar.visible = !this._showSelfOperation && this._info != null && (this._info.ZoneID == 0 || this._info.ZoneID == PlayerManager.Instance.Self.ZoneID) && PlayerManager.Instance.Self.Grade > 2 && StateManager.currentStateType != StateType.FIGHTING && StateManager.currentStateType != StateType.FIGHT_LIB_GAMEVIEW && StateManager.currentStateType != StateType.TRAINER && StateManager.currentStateType != StateType.HOT_SPRING_ROOM && StateManager.currentStateType != StateType.CHURCH_ROOM && StateManager.currentStateType != StateType.ROOM_LOADING;
    this._hiddenControlsBg.visible = this._hideGlassBtn.visible = this._hideHatBtn.visible = this._hideSuitBtn.visible = this._hideWingBtn.visible = this._showSelfOperation;
    this._addFriendBtn.visible = !this._showSelfOperation && this._info != null && this._info.ID != PlayerManager.Instance.Self.ID && (this._info.ZoneID == 0 || this._info.ZoneID == PlayerManager.Instance.Self.ZoneID);
    if (this._showSelfOperation && this._showEquip.visible) {
      this._openNecklacePtetrochemicalView.visible = true;
    }
    else {
      this._openNecklacePtetrochemicalView.visible = false;
    }
    if (StateManager.currentStateType == StateType.FIGHTING || StateManager.currentStateType == StateType.FIGHT_LIB_GAMEVIEW) {
      if (this._openNecklacePtetrochemicalView.parent) {
        this._openNecklacePtetrochemicalView.parent.removeChild(this._openNecklacePtetrochemicalView);
      }
    }
    else {
      if (!this._openNecklacePtetrochemicalView.parent && PlayerManager.Instance.Self.Bag.items.get(12)) {
        this.addChild(this._openNecklacePtetrochemicalView);
      }
    }
    if (!this._info || this._info.ID != PlayerManager.Instance.Self.ID || !this._showSelfOperation) {
      this._bagDefinitionBtnI.visible = false;
      this._bagDefinitionBtnII.visible = false;
      return;
    }
    this._bagDefinitionBtnI.visible = true;
    this._bagDefinitionBtnII.visible = true;
    if (this._info) {
      if (this._info.IsShowConsortia && this._info.ConsortiaName) {
        this._bagDefinitionGroup.selectIndex = 1;
      }
      else if (!this._info.IsShowConsortia && EffortManager.Instance.getHonorArray().length > 0) {
        this._bagDefinitionGroup.selectIndex = 0;
      }
      else if (!this._info.IsShowConsortia && this._info.ConsortiaName) {
        this._bagDefinitionGroup.selectIndex = 1;
      }
      else if (this._info.IsShowConsortia && EffortManager.Instance.getHonorArray().length > 0) {
        this._bagDefinitionGroup.selectIndex = 0;
      }
      else {
        this._bagDefinitionBtnI.visible = false;
        this._bagDefinitionBtnII.visible = false;
      }
    }
  }

  getShowAcademyIcon(): boolean {
    if (StateManager.currentStateType == StateType.FIGHTING || StateManager.currentStateType == StateType.FIGHT_LIB_GAMEVIEW) {
      if (this._info.apprenticeshipState != AcademyManager.NONE_STATE) {
        return true;
      }
      return false;
    }
    if (this._info.ID == PlayerManager.Instance.Self.ID) {
      return true;
    }
    if (this._info.apprenticeshipState != AcademyManager.NONE_STATE) {
      return true;
    }
    return false;
  }

  setAchvEnable(param1: boolean): void {
    this._achvEnable = param1;
    this.updateShowOperation();
  }

  _definitionGroupChange(param1: Event = null): void {
    if (param1 != null) {
      SoundManager.instance.play("008");
    }
    var _loc2_: any[] = EffortManager.Instance.getHonorArray();
    if (_loc2_.length < 1 && !this._info.ConsortiaName) {
      this._bagDefinitionBtnI.visible = false;
      this._bagDefinitionBtnII.visible = false;
      return;
    }
    if (this._bagDefinitionGroup.selectIndex == 0) {
      if (_loc2_.length < 1) {
        if (param1) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.bagInfo.notDesignation"));
        }
        this._bagDefinitionGroup.selectIndex = 1;
      }
      else if (param1) {
        PlayerManager.Instance.Self.IsShowConsortia = false;
      }
    }
    else if (!this._info.ConsortiaName) {
      if (param1) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.bagInfo.notSociaty"));
      }
      this._bagDefinitionGroup.selectIndex = 0;
    }
    else if (param1) {
      PlayerManager.Instance.Self.IsShowConsortia = true;
    }
    if (param1) {
      SocketManager.Instance.out.sendChangeDesignation(PlayerManager.Instance.Self.IsShowConsortia);
    }
  }

  getList(param1: number): GemstListInfo[] {
    param1 |= 0;
    var _loc2_: number = 0;
    while (_loc2_ < 5) {
      if (PlayerManager.Instance.gemstoneInfoList[_loc2_]) {
        if (param1 == PlayerManager.Instance.gemstoneInfoList[_loc2_].equipPlace) {
          return PlayerManager.Instance.gemstoneInfoList[_loc2_].list;
        }
      }
      _loc2_++;
    }
    return null;
  }

  __openNecklacePtetrochemicalView(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    this._necklacePtetrochemicalView = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.bag.necklacePtetrochemicalView");
    this._necklacePtetrochemicalView.show();
    this._necklacePtetrochemicalView.addEventListener(FrameEvent.RESPONSE, $m(this, "__onNecklacePtetrochemicalClose"));
  }

  __onNecklacePtetrochemicalClose(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK || param1.responseCode == FrameEvent.CANCEL_CLICK) {
      SoundManager.instance.playButtonSound();
      this._necklacePtetrochemicalView.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onNecklacePtetrochemicalClose"));
      ObjectUtils.disposeObject(this._necklacePtetrochemicalView);
      this._necklacePtetrochemicalView = null;
    }
  }

}
$class(PlayerInfoView, "bagAndInfo.info.PlayerInfoView", {
  implements: [Disposeable],
  fields(this: PlayerInfoView) {
    this._info ??= null;
    this._showSelfOperation ??= false;
    this._cellPos ??= null;
    this._honorNameTxt ??= null;
    this._playerInfoEffortHonorView ??= null;
    this._nickNameTxt ??= null;
    this._consortiaTxt ??= null;
    this._dutyField ??= null;
    this._storeBtn ??= null;
    this._reputeField ??= null;
    this._gesteField ??= null;
    this._iconContainer ??= null;
    this._levelIcon ??= null;
    this._vipIcon ??= null;
    this._marriedIcon ??= null;
    this._academyIcon ??= null;
    this._badge ??= null;
    this._bagDefinitionGroup ??= null;
    this._bagDefinitionBtnI ??= null;
    this._bagDefinitionBtnII ??= null;
    this._battle ??= null;
    this._levelTxt ??= null;
    this._hiddenControlsBg ??= null;
    this._hideHatBtn ??= null;
    this._hideGlassBtn ??= null;
    this._hideSuitBtn ??= null;
    this._hideWingBtn ??= null;
    this._achvBtn ??= null;
    this._achvLight ??= null;
    this._achvEnable = true;
    this._addFriendBtn ??= null;
    this._buyAvatar ??= null;
    this._attackTxt ??= null;
    this._agilityTxt ??= null;
    this._defenceTxt ??= null;
    this._luckTxt ??= null;
    this._attackButton ??= null;
    this._agilityButton ??= null;
    this._defenceButton ??= null;
    this._luckButton ??= null;
    this._damageTxt ??= null;
    this._damageButton ??= null;
    this._armorTxt ??= null;
    this._armorButton ??= null;
    this._HPText ??= null;
    this._hpButton ??= null;
    this._vitality ??= null;
    this._vitalityBuntton ??= null;
    this._textLevelPrpgress ??= null;
    this._progressLevel ??= null;
    this._cellContent ??= null;
    this._character ??= null;
    this._cells ??= null;
    this._buff ??= null;
    this._dragDropArea ??= null;
    this._offerLabel ??= null;
    this._offerSourcePosition ??= null;
    this._vipName ??= null;
    this._showEquip ??= null;
    this._showCard ??= null;
    this._cardEquipView ??= null;
    this._bg ??= null;
    this._characterSprite ??= null;
    this._switchShowII = true;
    this._openNecklacePtetrochemicalView ??= null;
    this._necklacePtetrochemicalView ??= null;
    this._fineSuitIcon ??= null;
  },
  describe: "a:info:ddt.data.player::PlayerInfo:writeonly;a:showSelfOperation:Boolean:readwrite",
});
