// Gerado de `ddt/data/goods/ItemTemplateInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";

export class ItemTemplateInfo extends EventDispatcher {
  declare TemplateID: number;
  declare CategoryID: number;
  declare Name: string;
  declare Description: string;
  declare Attack: number;
  declare Defence: number;
  declare Luck: number;
  declare Agility: number;
  declare Level: number;
  declare Pic: string;
  declare NeedLevel: number;
  declare NeedSex: number;
  declare AddTime: string;
  declare Gold: number;
  declare Money: number;
  declare Quality: number;
  declare PayType: number;
  declare BuyTyte: number;
  declare Price1: number;
  declare Value1: number;
  declare Agio1: number;
  declare Price2: number;
  declare Value2: number;
  declare Agio2: number;
  declare Price3: number;
  declare Value3: number;
  declare Agio3: number;
  declare FusionType: number;
  declare FusionRate: number;
  declare FusionNeedRate: number;
  declare Sort: number;
  declare MaxCount: number;
  declare Property1: string;
  declare Property2: string;
  declare Property3: string;
  declare Property4: string;
  declare Property5: string;
  declare Property6: string;
  declare Property7: string;
  declare Property8: string;
  declare CanDrop: boolean;
  declare CanDelete: boolean;
  declare CanEquip: boolean;
  declare CanUse: boolean;
  declare CanStrengthen: boolean;
  declare StrengthenTimes: number;
  declare CanCompose: boolean;
  declare IsVouch: boolean;
  declare BindType: number;
  declare Data: string;
  declare Hole: string;
  declare RefineryLevel: number;
  declare ReclaimType: number;
  declare ReclaimValue: number;
  declare CanRecycle: number;
  declare SuitId: number;
  declare ThingsFrom: string;

  constructor() {
    super();
    $init(this);
  }

  getStyleIndex(): string {
    return this.Property1;
  }

  getStyleClass(): string {
    return this.Property2;
  }

}
$class(ItemTemplateInfo, "ddt.data.goods.ItemTemplateInfo", {
  fields(this: ItemTemplateInfo) {
    this.TemplateID ??= 0;
    this.CategoryID ??= NaN;
    this.Name ??= null;
    this.Description ??= null;
    this.Attack ??= 0;
    this.Defence ??= 0;
    this.Luck ??= 0;
    this.Agility ??= 0;
    this.Level ??= NaN;
    this.Pic = "prop.png";
    this.NeedLevel ??= NaN;
    this.NeedSex ??= NaN;
    this.AddTime ??= null;
    this.Gold ??= NaN;
    this.Money ??= NaN;
    this.Quality ??= 0;
    this.PayType ??= 0;
    this.BuyTyte ??= 0;
    this.Price1 ??= 0;
    this.Value1 ??= 0;
    this.Agio1 ??= NaN;
    this.Price2 ??= 0;
    this.Value2 ??= 0;
    this.Agio2 ??= NaN;
    this.Price3 ??= 0;
    this.Value3 ??= 0;
    this.Agio3 ??= NaN;
    this.FusionType ??= 0;
    this.FusionRate ??= 0;
    this.FusionNeedRate ??= 0;
    this.Sort ??= 0;
    this.MaxCount ??= 0;
    this.Property1 ??= null;
    this.Property2 ??= null;
    this.Property3 ??= null;
    this.Property4 ??= null;
    this.Property5 ??= null;
    this.Property6 ??= null;
    this.Property7 ??= null;
    this.Property8 ??= null;
    this.CanDrop ??= false;
    this.CanDelete ??= false;
    this.CanEquip ??= false;
    this.CanUse ??= false;
    this.CanStrengthen ??= false;
    this.StrengthenTimes ??= 0;
    this.CanCompose ??= false;
    this.IsVouch ??= false;
    this.BindType ??= 0;
    this.Data ??= null;
    this.Hole ??= null;
    this.RefineryLevel ??= 0;
    this.ReclaimType ??= 0;
    this.ReclaimValue ??= 0;
    this.CanRecycle ??= 0;
    this.SuitId ??= 0;
    this.ThingsFrom = "";
  },
  describe: "v:TemplateID:int;v:CategoryID:Number;v:Name:String;v:Description:String;v:Attack:int;v:Defence:int;v:Luck:int;v:Agility:int;v:Level:Number;v:Pic:String;v:NeedLevel:Number;v:NeedSex:Number;v:AddTime:String;v:Gold:Number;v:Money:Number;v:Quality:int;v:PayType:int;v:BuyTyte:int;v:Price1:int;v:Value1:int;v:Agio1:Number;v:Price2:int;v:Value2:int;v:Agio2:Number;v:Price3:int;v:Value3:int;v:Agio3:Number;v:FusionType:int;v:FusionRate:int;v:FusionNeedRate:int;v:Sort:int;v:MaxCount:int;v:Property1:String;v:Property2:String;v:Property3:String;v:Property4:String;v:Property5:String;v:Property6:String;v:Property7:String;v:Property8:String;v:CanDrop:Boolean;v:CanDelete:Boolean;v:CanEquip:Boolean;v:CanUse:Boolean;v:CanStrengthen:Boolean;v:StrengthenTimes:int;v:CanCompose:Boolean;v:IsVouch:Boolean;v:BindType:int;v:Data:String;v:Hole:String;v:RefineryLevel:int;v:ReclaimType:int;v:ReclaimValue:int;v:CanRecycle:int;v:SuitId:int;v:ThingsFrom:String",
});
