// Gerado de `ddt/data/quest/QuestCondition.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class QuestCondition {
  declare _description: string;
  declare _type: number;
  declare _param1: number;
  declare _param2: number;
  declare _questId: number;
  declare _conId: number;
  declare isOpitional: boolean;

  constructor(param1: number, param2: number, param3: number, param4: string = "", param5: number = 0, param6: number = 0) {
    param1 |= 0; param2 |= 0; param3 |= 0; param5 |= 0; param6 |= 0;
    $init(this);
    this._questId = param1;
    this._conId = param2;
    this._description = param4;
    this._type = param3;
    this._param1 = param5;
    this._param2 = param6;
  }

  get target(): number {
    if (this._type == 20 && this._param1 != 3) {
      if (!this._param2) {
        return 0;
      }
    }
    return this._param2;
  }

  get param(): number {
    if (!this._param1) {
      return 0;
    }
    return this._param1;
  }

  get param2(): number {
    if (!this._param2) {
      return 0;
    }
    return this._param2;
  }

  get description(): string {
    if (this._description == "") {
      return "no description";
    }
    return this._description;
  }

  get type(): number {
    return this._type;
  }

  tos(): string {
    return this._description;
  }

  get questID(): number {
    return this._questId;
  }

  get ConID(): number {
    return this._conId;
  }

}
$class(QuestCondition, "ddt.data.quest.QuestCondition", {
  fields(this: QuestCondition) {
    this._description ??= null;
    this._type ??= 0;
    this._param1 ??= 0;
    this._param2 ??= 0;
    this._questId ??= 0;
    this._conId ??= 0;
    this.isOpitional ??= false;
  },
  describe: "v:isOpitional:Boolean;a:target:int:readonly;a:param:int:readonly;a:param2:int:readonly;a:description:String:readonly;a:type:int:readonly;a:questID:int:readonly;a:ConID:int:readonly",
});
