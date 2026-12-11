/*:
 * @target MZ
 * @plugindesc Changes the Valencia Fisherman's front-view image with remaining HP.
 * @requiredAssets img/enemies/ValenciaFisherman-HP010-Healed
 * @requiredAssets img/enemies/ValenciaFisherman-HP025-Frustrated
 * @requiredAssets img/enemies/ValenciaFisherman-HP050-Distressed
 * @requiredAssets img/enemies/ValenciaFisherman-HP075-Angry
 * @requiredAssets img/enemies/ValenciaFisherman-HP100-Possessed
 * @help Select ValenciaFisherman-HP100-Possessed as the enemy's database image.
 * The image changes at or below 75%, 50%, 25%, and 10% of maximum HP.
 * Recovering HP reverses the changes. Each troop member uses its own HP.
 * Set the fisherman's skills and ratings in Database > Enemies > Action Patterns.
 * HP patterns include their upper endpoint and exclude a positive lower endpoint.
 * Crossing a cutoff before the fisherman acts updates his queued attack choices.
 */
(() => {
    "use strict";

    const stages = [
        { maxRate: 0.10, name: "ValenciaFisherman-HP010-Healed" },
        { maxRate: 0.25, name: "ValenciaFisherman-HP025-Frustrated" },
        { maxRate: 0.50, name: "ValenciaFisherman-HP050-Distressed" },
        { maxRate: 0.75, name: "ValenciaFisherman-HP075-Angry" },
        { maxRate: 1.00, name: "ValenciaFisherman-HP100-Possessed" }
    ];
    const possessed = stages[stages.length - 1].name;

    function inHpRange(rate, pattern) {
        return (pattern.conditionParam1 === 0 || rate > pattern.conditionParam1) &&
            rate <= pattern.conditionParam2;
    }

    const meetsCondition = Game_Enemy.prototype.meetsCondition;
    Game_Enemy.prototype.meetsCondition = function(pattern) {
        const eligible = meetsCondition.call(this, pattern);
        if (eligible && pattern.conditionType === 2 && this.battlerName() === possessed) {
            return inHpRange(this.hpRate(), pattern);
        }
        return eligible;
    };

    const selectAllActions = Game_Enemy.prototype.selectAllActions;
    Game_Enemy.prototype.selectAllActions = function(patterns) {
        selectAllActions.call(this, patterns);
        if (this.battlerName() === possessed) {
            this.mzkp_fishermanPlannedRate = this.hpRate();
        }
    };

    const prepare = Game_Action.prototype.prepare;
    Game_Action.prototype.prepare = function() {
        const enemy = this.subject();
        const planned = enemy.mzkp_fishermanPlannedRate;
        if (planned !== undefined && !this._forcing && !enemy.isConfused() &&
            enemy.isEnemy() && enemy.battlerName() === possessed) {
            const current = enemy.hpRate();
            const patterns = enemy.enemy().actions;
            // MZ chooses actions before faster battlers can change this enemy's HP.
            if (current !== planned && patterns.some(pattern => pattern.conditionType === 2 &&
                inHpRange(planned, pattern) !== inHpRange(current, pattern))) {
                enemy.selectAllActions(patterns.filter(pattern => enemy.isActionValid(pattern)));
            }
        }
        prepare.call(this);
    };

    const loadBitmap = Sprite_Enemy.prototype.loadBitmap;
    Sprite_Enemy.prototype.loadBitmap = function(name) {
        loadBitmap.call(this, name);
        this.mzkp_fishermanBitmaps = null;
        if (name === possessed && !$gameSystem.isSideView()) {
            this.mzkp_fishermanBitmaps = stages.map(stage => ImageManager.loadEnemy(stage.name));
        }
    };

    const updateBitmap = Sprite_Enemy.prototype.updateBitmap;
    Sprite_Enemy.prototype.updateBitmap = function() {
        updateBitmap.call(this);
        if (this.mzkp_fishermanBitmaps) {
            const rate = this._enemy.hpRate();
            const index = stages.findIndex(stage => rate <= stage.maxRate);
            const bitmap = this.mzkp_fishermanBitmaps[index];
            // Swapping only the bitmap lets MZ finish its normal collapse or appear effect.
            if (bitmap && bitmap !== this.bitmap && bitmap.isReady()) {
                this.bitmap = bitmap;
            }
        }
    };
})();
